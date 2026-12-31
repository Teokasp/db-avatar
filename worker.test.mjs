// Тесты входа: node test/test_worker.mjs
import assert from "node:assert/strict";
import worker, { _test } from "./worker.mjs";

const ASSETS = { fetch: async () => new Response("<html>кабинет</html>", { headers: { "Content-Type": "text/html" } }) };
const env = { SITE_PASSWORD: "верный-пароль-123", ASSETS };
const H = { Accept: "text/html" };
const req = (path, init = {}) => new Request("https://db-lk.example" + path, init);
const login = pw => req("/login", { method: "POST", body: new URLSearchParams({ password: pw }) });
const cookieOf = r => (r.headers.get("Set-Cookie") || "").split(";")[0];

let n = 0;
const t = async (name, fn) => { await fn(); n++; console.log("ok -", name); };

await t("без секрета сайт закрыт", async () => {
  const r = await worker.fetch(req("/", { headers: H }), { ASSETS });
  assert.equal(r.status, 503);
  assert.match(await r.text(), /Доступ ещё не настроен/);
});

await t("без входа — перенаправление на /login", async () => {
  const r = await worker.fetch(req("/", { headers: H }), env);
  assert.equal(r.status, 303);
  assert.equal(r.headers.get("Location"), "/login");
});

await t("без входа файлы не отдаются", async () => {
  const r = await worker.fetch(req("/index.html"), env);
  assert.equal(r.status, 401);
});

await t("страница входа с запретом индексации", async () => {
  const r = await worker.fetch(req("/login", { headers: H }), env);
  assert.equal(r.status, 200);
  assert.equal(r.headers.get("X-Robots-Tag"), "noindex, nofollow, noarchive");
  assert.match(await r.text(), /Пароль команды/);
});

await t("неверный пароль", async () => {
  const r = await worker.fetch(login("не тот"), env);
  assert.equal(r.status, 401);
  assert.equal(r.headers.get("Set-Cookie"), null);
});

await t("верный пароль → сессия → кабинет", async () => {
  const r = await worker.fetch(login("верный-пароль-123"), env);
  assert.equal(r.status, 303);
  const sc = r.headers.get("Set-Cookie");
  assert.match(sc, /HttpOnly/); assert.match(sc, /Secure/);
  const page = await worker.fetch(req("/", { headers: { ...H, Cookie: cookieOf(r) } }), env);
  assert.equal(page.status, 200);
  assert.match(await page.text(), /кабинет/);
  assert.equal(page.headers.get("X-Frame-Options"), "DENY");
});

await t("поддельная и просроченная сессия не проходят", async () => {
  assert.equal(await _test.validSession(env.SITE_PASSWORD, "9999999999999.deadbeef"), false);
  const old = await _test.makeSession(env.SITE_PASSWORD, Date.now() - 31 * 86400 * 1000);
  assert.equal(await _test.validSession(env.SITE_PASSWORD, old), false);
});

await t("смена пароля обнуляет старые сессии", async () => {
  const s = await _test.makeSession("старый");
  assert.equal(await _test.validSession("новый", s), false);
});

await t("выход стирает сессию", async () => {
  const r = await worker.fetch(req("/logout"), env);
  assert.match(r.headers.get("Set-Cookie"), /Max-Age=0/);
});

/* ---------- Роли и загрузки ---------- */

function mockKV() {
  const m = new Map();
  return {
    m,
    async get(k, type) { const v = m.get(k); if (!v) return null; return type === "json" ? JSON.parse(v.value) : v.value; },
    async getWithMetadata(k) { const v = m.get(k); return v ? { value: v.value, metadata: v.metadata } : { value: null, metadata: null }; },
    async put(k, value, opt = {}) { m.set(k, { value, metadata: opt.metadata }); },
    async delete(k) { m.delete(k); },
  };
}
const KV = mockKV();
const env2 = { SITE_PASSWORD: "верный-пароль-123", ADMIN_PASSWORD: "пароль-админа-456", ASSETS, CONTENT: KV };
const sess = async pw => cookieOf(await worker.fetch(login(pw), env2));
const student = await sess("верный-пароль-123");
const admin = await sess("пароль-админа-456");
const api = (path, cookie, init = {}) => worker.fetch(req(path, { ...init, headers: { ...(init.headers || {}), Cookie: cookie } }), env2);
const fd = o => { const f = new FormData(); for (const [k, v] of Object.entries(o)) f.append(k, v); return f; };

await t("пароль решает роль", async () => {
  assert.equal(await (await api("/api/me", student)).json().then(x => x.role), "student");
  assert.equal(await (await api("/api/me", admin)).json().then(x => x.role), "admin");
});

await t("без входа API закрыт", async () => {
  const r = await worker.fetch(req("/api/items"), env2);
  assert.equal(r.status, 401);
});

await t("студент не может загружать, менять и удалять", async () => {
  const r = await api("/api/items", student, { method: "POST", body: fd({ sec: "feed", t: "взлом" }) });
  assert.equal(r.status, 403);
  assert.equal(KV.m.has("items"), false);
  assert.equal((await api("/api/items/x", student, { method: "DELETE" })).status, 403);
  assert.equal((await api("/api/items/x", student, { method: "PUT", body: fd({ sec: "feed", t: "x" }) })).status, 403);
});

let itemId, fileId;
await t("админ загружает материал с файлом, студент его видит", async () => {
  const file = new File([new Uint8Array([37, 80, 68, 70])], "слайды.pdf", { type: "application/pdf" });
  const r = await api("/api/items", admin, { method: "POST", body: fd({ sec: "mat", t: "Слайды", kind: "slides", sum: "кратко", file }) });
  assert.equal(r.status, 201);
  const { item } = await r.json();
  itemId = item.id; fileId = item.file.id;
  assert.equal(item.file.name, "слайды.pdf");
  const list = await (await api("/api/items", student)).json();
  assert.equal(list.items[0].t, "Слайды");
  const f = await api("/api/file/" + fileId, student);
  assert.equal(f.status, 200);
  assert.equal(f.headers.get("Content-Type"), "application/pdf");
});

await t("перемотка видео: файл отдаётся кусками", async () => {
  const r = await api("/api/file/" + fileId, student, { headers: { Range: "bytes=1-2" } });
  assert.equal(r.status, 206);
  assert.equal(r.headers.get("Content-Range"), "bytes 1-2/4");
  assert.equal((await r.arrayBuffer()).byteLength, 2);
});

await t("опасный тип файла отдаётся только на скачивание", async () => {
  const file = new File(["<script>alert(1)</script>"], "x.html", { type: "text/html" });
  const { item } = await (await api("/api/items", admin, { method: "POST", body: fd({ sec: "mat", t: "html", file }) })).json();
  const f = await api("/api/file/" + item.file.id, student);
  assert.equal(f.headers.get("Content-Type"), "application/octet-stream");
  assert.match(f.headers.get("Content-Disposition"), /^attachment/);
  assert.match(f.headers.get("Content-Security-Policy"), /sandbox/);
  await api("/api/items/" + item.id, admin, { method: "DELETE" });
});

await t("проверка полей: заголовок, раздел, ссылка", async () => {
  assert.equal((await api("/api/items", admin, { method: "POST", body: fd({ sec: "feed", t: "" }) })).status, 400);
  assert.equal((await api("/api/items", admin, { method: "POST", body: fd({ sec: "zzz", t: "x" }) })).status, 400);
  assert.equal((await api("/api/items", admin, { method: "POST", body: fd({ sec: "feed", t: "x", link: "javascript:alert(1)" }) })).status, 400);
});

await t("запрос с чужого сайта не проходит даже у админа", async () => {
  const r = await api("/api/items", admin, { method: "POST", headers: { Origin: "https://evil.example" }, body: fd({ sec: "feed", t: "x" }) });
  assert.equal(r.status, 403);
});

await t("админ правит и удаляет запись, файл стирается", async () => {
  const r = await api("/api/items/" + itemId, admin, { method: "PUT", body: fd({ sec: "mat", t: "Слайды v2", dropFile: "1" }) });
  assert.equal(r.status, 200);
  assert.equal((await r.json()).item.t, "Слайды v2");
  assert.equal(KV.m.has("file:" + fileId), false);
  assert.equal((await api("/api/items/" + itemId, admin, { method: "DELETE" })).status, 200);
  assert.equal((await (await api("/api/items", student)).json()).items.length, 0);
});

await t("смена пароля админа обнуляет вход админа", async () => {
  const r = await worker.fetch(req("/api/me", { headers: { Cookie: admin } }), { ...env2, ADMIN_PASSWORD: "другой" });
  assert.equal(r.status, 401);
});

await t("без KV загрузки отвечают понятной ошибкой", async () => {
  const r = await worker.fetch(req("/api/items", { headers: { Cookie: student } }), { SITE_PASSWORD: env2.SITE_PASSWORD, ASSETS });
  assert.equal(r.status, 503);
  assert.equal((await r.json()).storage, false);
});

console.log(`\n${n} тестов прошли`);
