// Worker db-lk: отдаёт прототип личного кабинета только после входа по паролю.
// Общий пароль — секрет SITE_PASSWORD (кабинет студента).
// Пароль организатора — секрет ADMIN_PASSWORD (режим админа: загрузка в Ленту, Лекции, Материалы).
// Значения секретов знает только координатор. Без SITE_PASSWORD сайт закрыт для всех (fail-closed).
// Загрузки хранятся в Cloudflare KV (привязка CONTENT): список записей и файлы до 25 МБ.

const COOKIE = "lk_session";
const SESSION_DAYS = 30;

const SECURITY_HEADERS = {
  "X-Robots-Tag": "noindex, nofollow, noarchive",
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "no-referrer",
  "X-Frame-Options": "DENY",
  "Cache-Control": "no-store",
};

const enc = new TextEncoder();

async function hmac(secret, data) {
  const key = await crypto.subtle.importKey(
    "raw", enc.encode("db-lk-session:" + secret),
    { name: "HMAC", hash: "SHA-256" }, false, ["sign"]
  );
  const sig = await crypto.subtle.sign("HMAC", key, enc.encode(data));
  return [...new Uint8Array(sig)].map(b => b.toString(16).padStart(2, "0")).join("");
}

async function sha256(text) {
  return new Uint8Array(await crypto.subtle.digest("SHA-256", enc.encode(text)));
}

// Сравнение без утечки по времени: сравниваем хеши фиксированной длины.
async function sameSecret(a, b) {
  const [x, y] = await Promise.all([sha256(a), sha256(b)]);
  let diff = 0;
  for (let i = 0; i < x.length; i++) diff |= x[i] ^ y[i];
  return diff === 0;
}

function getCookie(request, name) {
  const raw = request.headers.get("Cookie") || "";
  for (const part of raw.split(";")) {
    const [k, ...v] = part.trim().split("=");
    if (k === name) return v.join("=");
  }
  return null;
}

// Сессия студента: «срок.подпись», подпись ключом из общего пароля.
// Сессия админа: «срок.a.подпись», подпись ключом из обоих паролей — смена любого из них обнуляет вход админа.
async function makeSession(secret, now = Date.now(), role = "student") {
  const exp = now + SESSION_DAYS * 86400 * 1000;
  if (role === "admin") return exp + ".a." + (await hmac(secret, exp + ".a"));
  return exp + "." + (await hmac(secret, String(exp)));
}

async function validSession(secret, value, now = Date.now()) {
  if (!value || !value.includes(".")) return false;
  const [exp, sig] = value.split(".");
  if (!/^\d+$/.test(exp) || Number(exp) < now) return false;
  return sameSecret(sig, await hmac(secret, exp));
}

const adminKey = env => env.SITE_PASSWORD + "\n" + env.ADMIN_PASSWORD;

// Роль по cookie: "admin", "student" или null.
async function sessionRole(env, value, now = Date.now()) {
  if (!value) return null;
  const p = value.split(".");
  if (p.length === 2) return (await validSession(env.SITE_PASSWORD, value, now)) ? "student" : null;
  if (p.length === 3 && p[1] === "a" && env.ADMIN_PASSWORD) {
    if (!/^\d+$/.test(p[0]) || Number(p[0]) < now) return null;
    return (await sameSecret(p[2], await hmac(adminKey(env), p[0] + ".a"))) ? "admin" : null;
  }
  return null;
}

function withHeaders(response, extra = {}) {
  const r = new Response(response.body, response);
  for (const [k, v] of Object.entries({ ...SECURITY_HEADERS, ...extra })) r.headers.set(k, v);
  return r;
}

function html(body, status = 200, extra = {}) {
  return withHeaders(new Response(body, {
    status, headers: { "Content-Type": "text/html; charset=utf-8" },
  }), extra);
}

function redirect(location, extra = {}) {
  return withHeaders(new Response(null, { status: 303, headers: { Location: location } }), extra);
}

// Эмблема ВШБ (векторный контур с логотипа) и полный логотип для страницы входа
const EMBLEM = `<svg viewBox="0 0 140 127" aria-hidden="true"><path class="p1" d="M22.5 5.2 L17.2 5.5 L14.5 6.8 L10.2 10.0 L6.2 15.2 L3.8 21.5 L2.0 28.8 L0.5 43.0 L0.0 43.5 L0.0 63.2 L0.5 63.8 L1.0 72.0 L3.0 88.5 L5.8 100.8 L6.2 105.0 L8.0 111.0 L13.2 124.5 L14.5 125.8 L14.8 123.8 L13.8 120.5 L13.0 110.8 L13.0 97.8 L13.8 88.2 L16.2 73.0 L21.8 54.5 L22.5 53.5 L25.5 44.8 L26.5 43.0 L27.2 39.8 L30.8 31.2 L32.5 25.2 L33.5 19.8 L33.2 15.8 L31.8 11.8 L30.2 9.8 L26.0 6.2Z"/><path class="p2" d="M123.8 6.5 L120.0 3.2 L115.0 1.0 L113.2 0.8 L112.5 0.0 L107.0 0.0 L106.2 0.8 L104.8 1.0 L101.8 2.5 L98.8 5.0 L90.5 14.5 L79.5 31.2 L78.8 33.2 L69.0 47.8 L68.8 48.8 L57.8 64.0 L45.0 79.0 L34.5 89.5 L31.5 91.8 L31.0 93.0 L33.0 92.5 L37.5 89.8 L44.2 86.8 L50.8 83.0 L53.0 82.2 L78.2 67.8 L98.8 53.8 L110.0 44.2 L120.5 33.2 L125.8 24.5 L126.8 21.8 L127.5 15.8 L126.2 10.5Z"/><path class="p3" d="M138.5 110.8 L138.5 107.0 L136.8 103.2 L133.8 100.5 L131.2 99.0 L127.5 98.0 L122.5 98.0 L120.2 98.5 L94.8 107.0 L81.8 110.0 L74.5 111.0 L66.5 111.5 L51.0 111.0 L39.2 109.2 L35.5 108.0 L33.2 108.0 L34.5 109.2 L45.2 114.8 L60.5 120.8 L76.2 124.2 L90.5 125.8 L100.5 125.8 L109.2 125.0 L117.8 123.5 L125.5 121.5 L130.2 119.5 L135.0 116.2 L136.8 114.2Z"/></svg>`;
const VSHB_LOGO = "avatar.svg";

function page({ error = "", closed = false } = {}) {
  const form = closed
    ? `<p class="note">Доступ ещё не настроен. Координатор задаёт пароль в настройках Cloudflare.</p>`
    : `<form method="post" action="/login" id="f">
        <label for="pw">Пароль команды</label>
        <div class="field${error ? " bad" : ""}">
          <svg class="lock" viewBox="0 0 24 24"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>
          <input id="pw" name="password" type="password" autocomplete="current-password" required autofocus placeholder="••••••••">
          <button type="button" class="eye" aria-label="Показать пароль" onclick="const i=document.getElementById('pw');i.type=i.type==='password'?'text':'password';this.classList.toggle('on')"><svg viewBox="0 0 24 24"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg></button>
        </div>
        ${error ? `<p class="err" role="alert">${error}</p>` : ""}
        <button type="submit" class="go"><span>Войти</span><svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg><i class="spin"></i></button>
      </form>`;
  return `<!doctype html>
<html lang="ru"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow, noarchive">
<meta name="theme-color" content="#12204a">
<title>Вход · Прототип личного кабинета · Doing Business</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Onest:wght@400;500;600&display=swap" rel="stylesheet">
<style>
:root{--accent:#0071e3;--ink:#eef2fb;--ink-2:#b8c3dc;--ink-3:#8d99b8;--line:rgba(150,180,255,.18);--ease:cubic-bezier(.22,1,.36,1)}
*{box-sizing:border-box}
html,body{height:100%}
body{margin:0;min-height:100vh;display:flex;flex-direction:column;color:var(--ink);overflow-x:hidden;
 background:linear-gradient(160deg,#1f3a85,#16295f 45%,#0f1d47);
 font:15px/1.5 "Onest",-apple-system,BlinkMacSystemFont,"Segoe UI",system-ui,sans-serif;-webkit-font-smoothing:antialiased}
.strip{position:relative;z-index:3;padding:7px 18px;font-size:12px;font-weight:500;color:#ffd99a;background:rgba(40,30,10,.55);border-bottom:1px solid rgba(255,210,140,.18);text-align:center}
.sky{position:fixed;inset:0;pointer-events:none;overflow:hidden;z-index:0}
.glow{position:absolute;border-radius:50%;filter:blur(70px);opacity:.55}
.g1{width:520px;height:520px;left:-140px;top:-120px;background:#2f6bff;animation:drift1 18s ease-in-out infinite alternate}
.g2{width:460px;height:460px;right:-120px;bottom:-140px;background:#1b4fd1;animation:drift2 22s ease-in-out infinite alternate}
@keyframes drift1{to{transform:translate(120px,80px)}}@keyframes drift2{to{transform:translate(-100px,-60px)}}
.wm{position:absolute;right:4vw;top:calc(50% - min(20vw,250px));width:min(40vw,500px);opacity:.07}
.wm svg{width:100%;height:auto;fill:#fff;animation:wmspin 90s linear infinite}
@keyframes wmspin{to{transform:rotate(360deg)}}
main{position:relative;z-index:2;flex:1;display:grid;place-items:center;padding:32px 20px}
.card{width:100%;max-width:400px;padding:32px 28px 28px;border-radius:24px;background:rgba(20,38,92,.55);border:1px solid var(--line);
 box-shadow:inset 0 1px 0 rgba(255,255,255,.08),0 40px 80px -40px rgba(0,0,0,.6);backdrop-filter:blur(18px) saturate(140%);-webkit-backdrop-filter:blur(18px) saturate(140%);
 animation:rise .7s var(--ease) both}
@keyframes rise{from{opacity:0;transform:translateY(16px) scale(.98)}to{opacity:1;transform:none}}
.brand{display:flex;align-items:center;gap:14px}
.mark{width:44px;height:44px;border-radius:12px;background:var(--accent);display:grid;place-items:center;font-weight:600;font-size:16px;letter-spacing:-.03em;color:#fff;box-shadow:0 8px 24px -8px rgba(0,113,227,.8)}
.vshb{height:28px;width:auto;filter:brightness(0) invert(1);opacity:.9}
.sep{width:1px;height:28px;background:var(--line)}
h1{font-size:26px;font-weight:600;letter-spacing:-.02em;margin:28px 0 6px;line-height:1.15}
.sub{color:var(--ink-3);font-size:14px;margin:0 0 24px}
label{display:block;font-size:13px;font-weight:500;color:var(--ink-2);margin-bottom:8px}
.field{position:relative;display:flex;align-items:center;border-radius:12px;background:rgba(255,255,255,.06);border:1px solid var(--line);transition:border-color .2s,box-shadow .2s,background-color .2s}
.field:focus-within{border-color:#4d8dff;box-shadow:0 0 0 4px rgba(77,141,255,.18);background:rgba(255,255,255,.09)}
.field.bad{border-color:#ff8a80;animation:shake .4s var(--ease)}
@keyframes shake{20%{transform:translateX(-6px)}40%{transform:translateX(5px)}60%{transform:translateX(-3px)}80%{transform:translateX(2px)}}
.field svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}
.lock{position:absolute;left:14px;color:var(--ink-3);pointer-events:none}
input{flex:1;min-width:0;font:inherit;font-size:15px;padding:13px 44px 13px 42px;border:0;background:transparent;color:var(--ink);outline:none;letter-spacing:.04em}
input::placeholder{color:var(--ink-3);opacity:.6}
.eye{position:absolute;right:6px;width:34px;height:34px;border:0;border-radius:9px;background:none;color:var(--ink-3);cursor:pointer;display:grid;place-items:center;transition:color .2s,background-color .2s}
.eye:hover,.eye.on{color:var(--ink);background:rgba(255,255,255,.08)}
.go{position:relative;width:100%;margin-top:16px;font:inherit;font-weight:600;font-size:15px;height:48px;border:0;border-radius:12px;background:var(--accent);color:#fff;cursor:pointer;
 display:flex;align-items:center;justify-content:center;gap:8px;box-shadow:0 12px 28px -12px rgba(0,113,227,.9);transition:background-color .2s,transform .12s}
.go:hover{background:#1a82f0}.go:active{transform:scale(.985)}
.go svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;transition:transform .25s var(--ease)}
.go:hover svg{transform:translateX(3px)}
.go .spin{position:absolute;width:20px;height:20px;border-radius:50%;border:2px solid rgba(255,255,255,.35);border-top-color:#fff;opacity:0}
.go.wait span,.go.wait svg{opacity:0}.go.wait .spin{opacity:1;animation:sp .7s linear infinite}
@keyframes sp{to{transform:rotate(360deg)}}
.err{color:#ffb4ad;font-size:13px;margin:10px 0 0}
.note{color:var(--ink-2);font-size:14px;margin:0}
.foot{margin-top:24px;padding-top:16px;border-top:1px solid var(--line);font-size:12.5px;color:var(--ink-3)}
@media(max-width:520px){.card{padding:28px 20px 22px}h1{font-size:23px}.wm{right:-30vw;width:110vw;opacity:.06}}
@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
</style></head>
<body>
<div class="strip"><b>Прототип</b> · демо-данные · не официальный кабинет ВШБ</div>
<div class="sky" aria-hidden="true"><div class="glow g1"></div><div class="glow g2"></div><div class="wm">${EMBLEM}</div></div>
<main><div class="card">
  <div class="brand"><div class="mark">db</div><span class="sep"></span><img class="vshb" src="${VSHB_LOGO}" alt="Высшая школа бизнеса МГУ"></div>
  <h1>Личный кабинет<br>Doing Business</h1>
  <p class="sub">Прототип команды «Единороги». Вход для своих.</p>
  ${form}
  <div class="foot">Поток 2025/26 · ВШБ МГУ имени М. В. Ломоносова</div>
</div></main>
<script>const f=document.getElementById('f');if(f)f.addEventListener('submit',()=>f.querySelector('.go').classList.add('wait'));</script>
</body></html>`;
}

/* ---------- Загрузки организатора: API поверх KV ---------- */

const MAX_FILE = 25 * 1024 * 1024; // предел значения в KV
const SECTIONS = ["feed", "lect", "mat"];
const MAT_KINDS = ["slides", "read", "tpl", "task"];
// Какие файлы можно показывать в браузере. Остальные отдаются только на скачивание.
const INLINE_TYPES = /^(image\/(png|jpe?g|gif|webp|avif)|video\/(mp4|webm|quicktime)|audio\/(mpeg|mp4|ogg|wav|webm)|application\/pdf)$/;

function json(data, status = 200) {
  return withHeaders(new Response(JSON.stringify(data), {
    status, headers: { "Content-Type": "application/json; charset=utf-8" },
  }));
}

const str = (v, max) => String(v ?? "").replace(/\r/g, "").trim().slice(0, max);

function cleanLink(v) {
  const s = str(v, 1000);
  if (!s) return "";
  try { const u = new URL(s); return /^https?:$/.test(u.protocol) ? u.href : null; } catch { return null; }
}

const newId = () => Date.now().toString(36) + "-" + crypto.randomUUID().slice(0, 8);

async function loadItems(env) {
  return (await env.CONTENT.get("items", "json")) || [];
}

async function saveItems(env, items) {
  await env.CONTENT.put("items", JSON.stringify(items));
}

// Проверка полей формы. Возвращает { item } или { error }.
function readFields(form, prev = {}) {
  const sec = str(form.get("sec") ?? prev.sec, 10);
  if (!SECTIONS.includes(sec)) return { error: "Неизвестный раздел" };
  const t = str(form.get("t"), 200);
  if (!t) return { error: "Нужен заголовок" };
  const link = cleanLink(form.get("link"));
  if (link === null) return { error: "Ссылка должна начинаться с http:// или https://" };
  const kind = str(form.get("kind"), 10);
  return {
    item: {
      sec, t,
      sum: str(form.get("sum"), 3000),
      lecturer: str(form.get("lecturer"), 120),
      topic: str(form.get("topic"), 200),
      kind: sec === "mat" ? (MAT_KINDS.includes(kind) ? kind : "read") : "",
      link,
      tr: sec === "lect" ? str(form.get("tr"), 200000) : "",
      dur: sec === "lect" ? Math.max(0, Math.min(86400, parseInt(form.get("dur"), 10) || 0)) : 0,
    },
  };
}

async function storeFile(env, file) {
  if (!file || typeof file === "string" || !file.size) return { file: null };
  if (file.size > MAX_FILE) return { error: "Файл больше 25 МБ" };
  const id = newId();
  const meta = { name: str(file.name, 200) || "файл", type: str(file.type, 100) || "application/octet-stream", size: file.size };
  await env.CONTENT.put("file:" + id, await file.arrayBuffer(), { metadata: meta });
  return { file: { id, ...meta } };
}

async function serveFile(env, id, request) {
  const got = await env.CONTENT.getWithMetadata("file:" + id, "arrayBuffer");
  if (!got || !got.value) return json({ error: "Файл не найден" }, 404);
  const meta = got.metadata || {};
  const inline = INLINE_TYPES.test(meta.type || "");
  const type = inline ? meta.type : "application/octet-stream";
  const buf = got.value;
  const headers = {
    "Content-Type": type,
    "Accept-Ranges": "bytes",
    "Content-Disposition": (inline ? "inline" : "attachment") + "; filename*=UTF-8''" + encodeURIComponent(meta.name || "file"),
    "Cache-Control": "private, max-age=3600",
  };
  // Встроенный просмотрщик PDF в Chrome не работает в песочнице, остальным типам она не мешает.
  if (type !== "application/pdf") headers["Content-Security-Policy"] = "sandbox; default-src 'none'; img-src 'self'; media-src 'self'";
  // Перемотка видео: браузеры просят файл кусками (Range).
  const m = /^bytes=(\d*)-(\d*)$/.exec(request.headers.get("Range") || "");
  if (m && (m[1] || m[2])) {
    let start = m[1] ? Number(m[1]) : buf.byteLength - Number(m[2]);
    let end = m[1] && m[2] ? Number(m[2]) : buf.byteLength - 1;
    start = Math.max(0, start); end = Math.min(end, buf.byteLength - 1);
    if (start > end) return withHeaders(new Response(null, { status: 416, headers: { "Content-Range": "bytes */" + buf.byteLength } }));
    return withHeaders(new Response(buf.slice(start, end + 1), {
      status: 206, headers: { "Content-Range": `bytes ${start}-${end}/${buf.byteLength}` },
    }), headers);
  }
  return withHeaders(new Response(buf), headers);
}

async function api(request, env, role, url) {
  const path = url.pathname;
  const method = request.method;
  const storage = !!env.CONTENT;

  if (path === "/api/me" && method === "GET") return json({ role, storage });
  if (!storage) return json({ error: "Хранилище не подключено", storage: false }, 503);

  const fileMatch = path.match(/^\/api\/file\/([\w-]{1,60})$/);
  if (fileMatch && method === "GET") return serveFile(env, fileMatch[1], request);

  if (path === "/api/items" && method === "GET") return json({ items: await loadItems(env) });

  const itemMatch = path.match(/^\/api\/items(?:\/([\w-]{1,60}))?$/);
  if (!itemMatch) return json({ error: "Не найдено" }, 404);
  if (!["POST", "PUT", "DELETE"].includes(method)) return json({ error: "Метод не поддерживается" }, 405);

  // Менять содержимое может только админ, и только со своего сайта.
  if (role !== "admin") return json({ error: "Только для организатора" }, 403);
  const origin = request.headers.get("Origin");
  if (origin && origin !== url.origin) return json({ error: "Чужой источник запроса" }, 403);

  const id = itemMatch[1];
  const items = await loadItems(env);

  if (method === "DELETE") {
    const i = items.findIndex(x => x.id === id);
    if (i < 0) return json({ error: "Запись не найдена" }, 404);
    const [gone] = items.splice(i, 1);
    await saveItems(env, items);
    if (gone.file) await env.CONTENT.delete("file:" + gone.file.id);
    return json({ ok: true });
  }

  const form = await request.formData().catch(() => null);
  if (!form) return json({ error: "Нужна форма" }, 400);

  if (method === "POST") {
    if (id) return json({ error: "Не найдено" }, 404);
    const { item, error } = readFields(form);
    if (error) return json({ error }, 400);
    const up = await storeFile(env, form.get("file"));
    if (up.error) return json({ error: up.error }, 413);
    const now = Date.now();
    const rec = { id: newId(), ...item, file: up.file, created: now, updated: now };
    items.unshift(rec);
    await saveItems(env, items);
    return json({ item: rec }, 201);
  }

  // PUT: правка своей записи
  const i = items.findIndex(x => x.id === id);
  if (!id || i < 0) return json({ error: "Запись не найдена" }, 404);
  const { item, error } = readFields(form, items[i]);
  if (error) return json({ error }, 400);
  const up = await storeFile(env, form.get("file"));
  if (up.error) return json({ error: up.error }, 413);
  let file = items[i].file;
  if (up.file || form.get("dropFile") === "1") {
    if (file) await env.CONTENT.delete("file:" + file.id);
    file = up.file;
  }
  items[i] = { ...items[i], ...item, file, updated: Date.now() };
  await saveItems(env, items);
  return json({ item: items[i] });
}

const cookieHeader = value =>
  `${COOKIE}=${value}; Path=/; Max-Age=${SESSION_DAYS * 86400}; HttpOnly; Secure; SameSite=Lax`;

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const secret = env.SITE_PASSWORD;

    if (!secret) return html(page({ closed: true }), 503);

    if (url.pathname === "/logout") {
      return redirect("/login", { "Set-Cookie": `${COOKIE}=; Path=/; Max-Age=0; HttpOnly; Secure; SameSite=Lax` });
    }

    if (url.pathname === "/login") {
      if (request.method === "POST") {
        const form = await request.formData().catch(() => null);
        const given = String(form?.get("password") || "");
        // Пароль админа проверяется первым; он должен отличаться от общего.
        if (given && env.ADMIN_PASSWORD && await sameSecret(given, env.ADMIN_PASSWORD)) {
          const value = await makeSession(adminKey(env), Date.now(), "admin");
          return redirect("/?welcome", { "Set-Cookie": cookieHeader(value) });
        }
        if (given && await sameSecret(given, secret)) {
          const value = await makeSession(secret);
          return redirect("/?welcome", { "Set-Cookie": cookieHeader(value) });
        }
        // Небольшая пауза затрудняет перебор паролей.
        await new Promise(r => setTimeout(r, 800));
        return html(page({ error: "Неверный пароль." }), 401);
      }
      if (await sessionRole(env, getCookie(request, COOKIE))) return redirect("/");
      return html(page());
    }

    const role = await sessionRole(env, getCookie(request, COOKIE));
    if (!role) {
      return request.method === "GET" && (request.headers.get("Accept") || "").includes("text/html")
        ? redirect("/login")
        : withHeaders(new Response("Нужен вход", { status: 401 }));
    }

    if (url.pathname.startsWith("/api/")) return api(request, env, role, url);

    const asset = await env.ASSETS.fetch(request);
    return withHeaders(asset, { "Cache-Control": "private, no-cache" });
  },
};

export const _test = { makeSession, validSession, sameSecret, sessionRole };
