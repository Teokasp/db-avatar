# DB Avatar

A project-based learning workspace connecting team sprints with individual practice. Pick a team task, try a different way of working, compare the outcome with a criterion and use the reflection in a second attempt. Russian UI. Single-browser demo with synthetic team data.

## Run locally

With Node.js 22+ run `node serve.mjs` and open http://127.0.0.1:8765/ in a modern browser. No credentials, account, model API or installation required.

## Try it in two minutes

1. Open **СРТ-менеджер** on the home page. On narrow screens use **☰ Разделы → Задачи**.
2. Add a task or pick an example. Click **Открыть в Аватаре**.
3. Choose a role, describe the situation, action and observable criterion. Click **Начать пробу**. An open task moves to **В работе**.
4. Record what happened and the next step. Click **Сохранить разбор**. Reload and open **Открыть Аватара → Повторить с изменениями**. The next step becomes the action for a new attempt.
5. In **СРТ-менеджер** explore **Календарь** and **Гипотезы**. Mark the task complete separately. Finishing a reflection does not establish that the group task is done.

## Как это устроено

Кабинет Doing Business объединяет расписание, материалы, рабочую группу и Аватара. Аватар задаёт способ действия в конкретной ситуации. История проб показывает, как менялись решения участника. Это прототип цифрового двойника. Наблюдения вводит сам участник. Автоматической оценки компетенций здесь нет.

| Files | Purpose |
| --- | --- |
| index.html, practice.js, practice.css | DB dashboard, practice history, repeat attempts and task handoff |
| srt.html, studio.js, calendar-panel.js, hypotheses.js | Adapted member interface of the team's SRT manager, calendar and hypotheses |
| demo.js, avatar.svg | Local fixtures, task board and browser storage adapter |
| serve.mjs | Local server with a static asset allowlist |
| worker.mjs, worker.test.mjs | Separate optional DB Worker source and isolated tests with mock storage |
| smoke.cjs | Browser scenario for Playwright and Google Chrome |

## Scope and privacy

Adapted from the Doing Business and SRT team projects by «Единороги». This independent demo is not an official university service. The dashboard includes historical demo dates. Sprint examples use the current date. Some legacy panels illustrate the original program with sample content. Summary and archive start empty.

Data stays in this browser profile, including localStorage and IndexedDB. The two views share an origin. Reflections are omitted from the task UI, but there is no security boundary between views. Use fictional data only. Clear site data to reset. No Telegram collector, real messages, shared backend, live mentor chat, notifications, production credentials or deployment workflows are included. Shared file uploads are outside the demo. The optional Worker is not mounted by serve.mjs.

## Tests

Run `node worker.test.mjs` for the Worker suite. For the browser scenario start the local server, install Playwright separately in a development environment with Chrome, then run `node smoke.cjs`. Set WIDTH=390 to exercise a narrow viewport.
