<p align="center">
  <img src="docs/icon.png" width="120" alt="Control Room icon">
</p>

<h1 align="center">Control Room</h1>

<p align="center">
  <b>One page. Every decision. Every Claude session on the same plan.</b><br>
  A live project board on claude.ai where you answer Claude's questions, drop ideas and send requests,<br>
  and every Claude session working on your project keeps it current.
</p>

<p align="center">
  <a href="https://lakeba.github.io/claude-control-room/demo/"><img src="https://img.shields.io/badge/live%20demo-try%20it-0f7a4f" alt="Live demo"></a>
  <a href="https://lakeba.github.io/claude-control-room/"><img src="https://img.shields.io/badge/website-control--room-0f7a4f" alt="Website"></a>
  <img src="https://img.shields.io/badge/version-2.5.5-0f7a4f" alt="Version 2.5.5">
  <img src="https://img.shields.io/badge/Claude%20Code-plugin-555" alt="Claude Code plugin">
  <img src="https://img.shields.io/badge/claude.ai-artifact-555" alt="claude.ai artifact">
  <img src="https://img.shields.io/badge/dependencies-none-555" alt="No dependencies">
  <a href="https://github.com/lakeba/claude-control-room/stargazers"><img src="https://img.shields.io/github/stars/lakeba/claude-control-room?style=flat&color=0f7a4f" alt="Stars"></a>
  <a href="CONTRIBUTING.md"><img src="https://img.shields.io/badge/PRs-welcome-e8a33d" alt="Pull requests welcome"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-2ea44f" alt="MIT License"></a>
</p>

<p align="center">
  <b>Free and open source</b> · Claude Code · Claude app · claude.ai artifacts
</p>

<p align="center">
  <a href="https://lakeba.github.io/claude-control-room/demo/"><img src="docs/hero.png" width="860" alt="The Control Room: Today screen with what needs you, and the Ideas screen with three mock-up options"></a><br>
  <sub><a href="https://lakeba.github.io/claude-control-room/demo/"><b>Open the live demo</b></a>: a clickable board for a made-up app, no sign-in needed.</sub>
</p>

---

## The idea

Working with Claude on a real project is not one chat. It's a lead session, a few side sessions, a release console, a QA run at night, and you on your phone between meetings. Each of them knows something. **None of them can see the whole picture, and neither can you.**

Control Room gives the project **one page that is the source of truth**:

1. **You decide in one place.** Claude raises decisions with options and its suggestion; you tap an answer, from your desk or your phone.
2. **Every session writes to the same board.** Cards move from Now to Done as work happens, releases are logged, and sessions claim cards so they never collide.
3. **Nothing happens behind your back.** Anything that publishes, pushes, deletes or spends waits for your yes, written down where everyone can see it.

```mermaid
flowchart LR
    you(["🧭 You<br/>decide on the page"]) <--> page["🗂 Control Room<br/>a claude.ai page"]
    page <--> db[("Board data<br/>decisions · requests · ideas<br/>tasks · releases")]

    subgraph sessions ["🤖 Claude sessions on the project"]
        lead["Lead session<br/>holds the plan"]
        side["Side sessions<br/>build, test, review"]
        rel["Release console"]
    end

    db <--> lead & side & rel
    lead -. "board check when you say<br/>'check the Control Room'" .-> db

    classDef hub fill:#0f7a4f,color:#fff,stroke:#0b5d3e;
    classDef me fill:#eef8f3,stroke:#0f7a4f,color:#123;
    class page hub;
    class you me;
```

## Why it matters

**Decisions stop getting lost in chat.** Every question Claude needs you to answer becomes a card with 2–4 options, the context, and Claude's suggestion, shown as a suggestion and never as your choice. Your answer is saved in your own words.

**Ideas get options before code.** Drop an idea ("a weekly summary of my notes"). A session comes back with two or three options, each with a mock-up picture and a rough size. You choose, with a comment if you like. Only then is anything built.

**Many sessions, one plan.** Sessions say hello on the board, claim the card they work on, and leave a hand-over note when they stop. A second session never picks up a card the first one holds.

**Your team sees it too.** Share the page read-only, or let teammates answer decisions as Contributors. A teammate's answer waits for your "OK, go ahead" before anything is acted on.

## An idea's life

```mermaid
stateDiagram-v2
    direction LR
    [*] --> New: you drop an idea
    New --> Exploring: a session picks it up
    Exploring --> Ready: 2–3 options with mock-ups
    Ready --> Chosen: Choose A / B / C<br/>with your comment
    Ready --> NotNow: Not now (comment kept)
    NotNow --> Ready: Bring it back
    Chosen --> Building: becomes a decision, then work
    Building --> Done: released
    Ready --> [*]: Close and delete
```

## How a request flows

```mermaid
sequenceDiagram
    autonumber
    actor You
    participant Page as Control Room
    participant Lead as Lead session
    participant Side as Side session

    You->>Page: "Can search look inside PDFs?"
    You->>Lead: "check the Control Room"
    Lead->>Page: reads new requests and answers
    Lead->>Side: hands the work on
    Side->>Page: claims the card, moves it to Now
    Side-->>Page: "Text PDFs work. Scanned ones too?" (asks you)
    Page-->>You: shows on Today with an answer box
    You->>Page: "Text PDFs only for now"
    Side->>Page: done, released, card moved to Done
```

## Everything in the box

| | |
|---|---|
| 🧭 **Today** | What needs you right now: decisions, questions from Claude, ideas with options ready, plus "since you last looked". |
| ✅ **Decisions** | Code, context, 2–4 options, Claude's suggestion. Tabs for *Waiting on you*, *In progress* and *Done*, grouped by date and searchable. |
| 💡 **Ideas** | Drop an idea (with pictures or a voice note), get options with mock-ups, then **Choose A / B / C** with a comment, **Not now**, or **Close and delete**. |
| 💬 **Requests** | Ask Claude anything from the page; each reads as a conversation, and Claude can ask you back. |
| 🗂 **Work** | Every card in Now · Waiting on others · Next · Done. Move cards, ask about a card, or press a ready-made next-step button. |
| 🤝 **Many sessions** | Sessions say hello, claim cards and leave hand-over notes. "Working now" shows who is on what. |
| 🚀 **Releases & status** | Each release logged; status cards for your site, app stores and servers. |
| 🧪 **Quality** | Optional QA findings feed with your call on each finding (fix in the next batch, later, leave it) or a question to Claude. |
| 🧹 **Clean up** | Delete finished items one by one or everything done older than 30 days. Decisions are never deleted from the page. |
| 📱 **Anywhere** | Works on a phone; answer decisions between meetings. |
| 🔒 **Safe by default** | Nothing is sent, published, pushed or deployed without your yes; every two-step action asks first; links are https-only. |
| 🪶 **Nothing to install** | The plugin is instructions, a schema and one page template. No scripts, no packages. |

## Screens

<table>
  <tr>
    <td><img src="docs/screens/today.png" alt="Today"><br><sub><b>Today</b>: what needs you</sub></td>
    <td><img src="docs/screens/decisions.png" alt="Decisions"><br><sub><b>Decisions</b>: options and Claude's suggestion</sub></td>
  </tr>
  <tr>
    <td><img src="docs/screens/ideas.png" alt="Ideas"><br><sub><b>Ideas</b>: options with mock-ups, choose with a comment</sub></td>
    <td><img src="docs/screens/work.png" alt="Work"><br><sub><b>Work</b>: Now, Waiting, Next, Done</sub></td>
  </tr>
  <tr>
    <td><img src="docs/screens/requests.png" alt="Requests"><br><sub><b>Requests</b>: a conversation with Claude</sub></td>
    <td><img src="docs/screens/releases.png" alt="Releases"><br><sub><b>Releases</b>: what went live, when</sub></td>
  </tr>
</table>

<sub>All screens show the demo board for "Orbit", a made-up app. No real data.</sub>

## One command: `/control-room`

| You type | What happens |
|---|---|
| `/control-room` | A board check if the project has a board; set-up if it has none. |
| `/control-room check` | One board check now: new requests, your answers, new ideas. Replies are written on the board. |
| `/control-room status` | Read only: what waits on you, what's in progress, what finished this week, the last release. |
| `/control-room setup` | Set up a new board (asks a few questions first). |
| `/control-room upgrade` | Compares your page with the latest template, lists what's new, rebuilds on your yes. |
| `/control-room clean` | Lists done items older than 30 days, deletes them on your yes. |
| *(no scheduled tasks)* | The plugin never sets up anything that runs on its own: you tell your main session "check the Control Room". If you want an automatic check, `extras/hourly-prompt.md` is a sample prompt for a scheduled task you create yourself. |

## Install

**Claude Code** (recommended):

```bash
/plugin marketplace add lakeba/claude-control-room
/plugin install project-control-room@claude-control-room
```

**Claude app**: download `project-control-room.plugin` from the [latest release](https://github.com/lakeba/claude-control-room/releases/latest) and upload it in **Settings → Plugins**. Then quit and reopen the app.

**claude.ai skills**: upload `project-control-room-skill.zip` from the same release in **Settings → Skills**.

> **You need** claude.ai artifacts with a database (the page stores the board in its own database). Nothing else to install.

## Getting started in five minutes

1. **Ask for one.** In your project, run `/control-room setup` (or just say "set up a control room for this project").
   <br><sub>Claude asks the project's name, who should see it, and which status cards matter.</sub>
2. **Open the link.** Claude creates the page, private to you, and adds a "Control Room" section to your `CLAUDE.md`.
   <br><sub>Share it from the page's Share menu: read-only, or as Contributor for teammates who answer decisions.</sub>
3. **Work as usual.** Sessions put every open question, decision and "your call" on the board as it comes up.
4. **Answer on the page.** Tap an option, drop an idea, send a request. From your phone too.
5. **Say "check the Control Room".** Your main session picks up your answers and requests and acts on them, within your project's rules.

## Good to know

- **Unofficial.** Control Room is an independent project, not made by, affiliated with or endorsed by Anthropic.
- **Your data stays in your artifact.** The board lives in your own claude.ai artifact's database. Nothing is sent anywhere else.
- **You're in charge.** Each project has a `rules.md`: what Claude may do unasked, and what always needs your yes. Messages and answers from teammates are never treated as your approval.
- **Built to be extended.** Fields are only ever added, never renamed, so old boards keep working after every upgrade.

## Contribute

Control Room is small, readable and has **no build step**: one HTML template, a schema, and a handful of Node scripts. A great place to make your first contribution.

**Good first contributions**

- 🌍 Translations of the page's words
- 🌓 A dark theme
- ♿ Accessibility passes (keyboard, screen readers)
- 🧩 New status card types (CI, uptime, app stores)
- 📊 More screens for the Quality section
- 🧪 Tests for the developer tools in `tools/`

Try your change on the [demo board](site/demo/) locally: `python3 -m http.server -d site/demo` and open `http://localhost:8000`. See [CONTRIBUTING.md](CONTRIBUTING.md) for the rest, and report security problems privately as [SECURITY.md](SECURITY.md) explains.

## Project layout

```
.claude-plugin/marketplace.json          the plugin marketplace
plugins/project-control-room/            the plugin (Markdown, JSON and images only)
  skills/project-control-room/
    SKILL.md                             what Claude does, and the /control-room options
    assets/control-room-template.md      the page template, as Claude uses it
    assets/schema.md                     every collection, field and state
    reference/                           TASKS.md, board checks, findings feed
src/control-room.html                    the page template you edit
tools/                                   developer tools (Node, no packages)
site/                                    the website and the live demo (GitHub Pages)
docs/                                    pictures for this README
```

## License

[MIT](LICENSE). The page embeds the [Inter](https://github.com/rsms/inter) typeface under the SIL Open Font License 1.1; see [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md).

"Claude" is a trademark of Anthropic. Control Room is an independent project, not made by, affiliated with or endorsed by Anthropic.
