# Control Room page template (version 2.5.8)

This is the page Claude publishes as a project's Control Room. Use it exactly as it is, with three blanks filled in:

| Blank | Replace every copy with |
|---|---|
| `{{PROJECT}}` | The project's name, HTML-escaped (`&` `<` `>` `"` `'` as entities). |
| `{{SEARCH}}` | One sentence that describes the board, HTML-escaped. |
| `{{FEEDBACK_URL}}` | The project's feedback inbox address (a secure web address), or nothing. It sits inside a script, so write each backslash, quote, `<`, `>` and `&` in it as `\x` followed by its two hex digits (for example `&` becomes `\x26`). |

The page is everything between the opening line (four backticks and the word html) and the closing line (four backticks). Copy it with your file tools rather than retyping it, and never print it in chat.

````html
<!doctype html><html><head><meta charset=utf8><meta name="control-room-version" content="2.5.8"><meta name=viewport content="width=device-width,initial-scale=1,viewport-fit=cover"><style>:root{color-scheme:light;box-sizing:border-box;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}html{scroll-padding-top:env(safe-area-inset-top,0px)}body{margin:0;padding:0;font:14px -apple-system,BlinkMacSystemFont,sans-serif;background:#fff;color:#000}img{max-width:100%}[hidden]:not([hidden=until-found i]){display:none!important}</style></head><body>
<title>{{PROJECT}} Control Room</title>
<meta name="claude:search" content="{{SEARCH}}">
<meta name="claude:viewport-fit-sides" content="cover">
<style>

/* The {{PROJECT}} Control Room: the project's one board (Control Room template 2.5.8). The data lives in this page's own database
   (decisions, requests, tasks, status/now, quality/now, releases, links); Claude writes it as work happens, the owner
   answers decisions and sends requests here or from any Claude chat, the team reads. Developer-portal look.
   2.0: a side menu with one view at a time (Today, Decisions, Requests, Work, Quality, Releases, Links) and search across the board. */
:root{--bg:#FBFCFB;--surface:#FFFFFF;--surface2:#F4F6F5;--fg:#16201B;--fg2:#3F4A44;--muted:#5F6B65;--line:#E6EAE8;--line2:#D9DFDB;--brand:#00774C;--brandline:#0B8F5C;--brandsoft:#E6F6EE;--brandtext:#00774C;--dots:#DCE2DE;--warn:#9A5A12;--warnbg:#FDF3E3;--bad:#C2362B;--badbg:#FCECEA;--debt:#5B4BD6;--debtbg:#EEECFD;--sans:ui-sans-serif,system-ui,-apple-system,"Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif;--mono:ui-monospace,"SF Mono",Menlo,monospace;color-scheme:light}
@media (prefers-color-scheme:dark){:root:not([data-theme="light"]){--bg:#0E1311;--surface:#141A17;--surface2:#19201C;--fg:#EDF2EF;--fg2:#C9D3CD;--muted:#8E9A93;--line:#232C27;--line2:#2D3832;--brand:#0B7D52;--brandline:#45D37F;--brandsoft:#13261D;--brandtext:#7FDCA5;--dots:#26302B;--warn:#F2BC74;--warnbg:#2E2414;--bad:#F5A199;--badbg:#341A17;--debt:#B2A8F6;--debtbg:#1F1C33;color-scheme:dark}}
:root[data-theme="dark"]{--bg:#0E1311;--surface:#141A17;--surface2:#19201C;--fg:#EDF2EF;--fg2:#C9D3CD;--muted:#8E9A93;--line:#232C27;--line2:#2D3832;--brand:#0B7D52;--brandline:#45D37F;--brandsoft:#13261D;--brandtext:#7FDCA5;--dots:#26302B;--warn:#F2BC74;--warnbg:#2E2414;--bad:#F5A199;--badbg:#341A17;--debt:#B2A8F6;--debtbg:#1F1C33;color-scheme:dark}
*{box-sizing:border-box;min-width:0}
body{margin:0;background:var(--bg);color:var(--fg);font:15px/1.55 var(--sans);-webkit-font-smoothing:antialiased;padding-left:max(16px,env(safe-area-inset-left,0px));padding-right:max(16px,env(safe-area-inset-right,0px));padding-block:0 56px}
.wrap{max-width:1180px;margin:0 auto;display:flex;flex-direction:column;gap:30px}
header.top{padding-block:28px 0;display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-end;gap:12px}
h1{margin:0;font-weight:400;font-size:clamp(26px,3.4vw,36px);letter-spacing:-.015em;line-height:1.1}h1 em{font-style:normal;color:var(--brandtext)}
.sub{margin:6px 0 0;color:var(--muted);max-width:70ch}
.stamp{font-size:13px;color:var(--muted)}
h2{margin:0;font-weight:500;font-size:19px;display:flex;align-items:center;gap:10px}
.n{font-size:12px;font-weight:500;padding:1px 8px;border-radius:99px;background:var(--surface2);border:1px solid var(--line);color:var(--fg2)}
.n.warn{background:var(--warnbg);color:var(--warn);border-color:transparent}
.band{display:flex;flex-direction:column;gap:12px}
.hint{margin:-4px 0 0;color:var(--muted);font-size:14px;max-width:75ch}
.note{color:var(--muted);font-size:14px;padding:14px 16px;border:1px dashed var(--line2);border-radius:8px}
.card{background:var(--surface);border:1px solid var(--line2);border-radius:8px;box-shadow:0 1px 2px rgb(0 0 0/.04)}
/* now: node cards on the dotted canvas */
.map{border:1px solid var(--line);border-radius:8px;background-color:var(--surface);background-image:radial-gradient(var(--dots) 1px,transparent 1px);background-size:14px 14px;padding:16px}
.nodes{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,250px),1fr));gap:12px}
.node{background:var(--surface);border:1px solid var(--line2);border-radius:8px;box-shadow:0 1px 2px rgb(0 0 0/.04);display:flex;flex-direction:column}
.nb{display:flex;gap:10px;align-items:center;padding:10px 12px}
.ni{width:32px;height:32px;border-radius:6px;display:grid;place-items:center;flex:none;background:var(--surface2);border:1px solid var(--line);color:var(--fg2)}
.ni svg{width:16px;height:16px}.ni.g{background:var(--brand);border-color:var(--brandline);color:#fff}.ni.w{background:var(--warnbg);border-color:transparent;color:var(--warn)}
.node b{display:block;font-weight:500;font-size:14px}.node small{display:block;color:var(--muted);font-size:12.5px}
.nf{border-top:1px solid var(--line);padding:8px 12px;font-size:13.5px;color:var(--fg2);display:flex;flex-direction:column;gap:4px;flex:1}
/* pills */
.pill{display:inline-flex;align-items:center;gap:6px;font-size:12px;font-weight:500;padding:1px 8px;border-radius:99px;border:1px solid var(--line2);background:var(--surface2);color:var(--fg2);white-space:nowrap}
.pill i{width:7px;height:7px;border-radius:50%;background:var(--muted)}
.pill.ok i{background:var(--brandline)}.pill.wait i{background:var(--warn)}.pill.bad i{background:var(--bad)}.pill.doing i{background:var(--debt)}
.pill.ok{color:var(--brandtext)}.pill.bad{color:var(--bad)}
/* decisions */
.decs{display:grid;gap:6px}
.dec .act{gap:10px}.dec .tt .code{margin-right:4px}
.dec.done{opacity:.85}
.dh{display:flex;flex-wrap:wrap;gap:6px 10px;align-items:baseline}
.code{font:500 12px var(--mono);background:var(--surface2);border:1px solid var(--line);border-radius:5px;padding:1px 6px}
.dt{font-weight:500;font-size:15.5px;flex:1 1 260px}
.raised{font-size:12px;color:var(--muted)}
.ctx{margin:0;color:var(--muted);font-size:14px;max-width:80ch}
.atts{display:flex;flex-wrap:wrap;gap:10px;align-items:flex-start;margin:6px 0}.att{display:flex;flex-direction:column;gap:4px;max-width:100%}.att img{display:block;width:auto;height:auto;max-width:260px;max-height:190px;object-fit:contain;border-radius:6px;border:1px solid var(--line2);background:var(--surface);cursor:zoom-in}.att audio{width:280px;max-width:100%}.att video{width:320px;max-width:100%;border-radius:6px;border:1px solid var(--line2)}.att small{color:var(--muted);font-size:12px;max-width:320px;overflow-wrap:anywhere}.att a.file{font-size:13.5px}
.opts{display:grid;gap:6px;margin:0;padding:0;list-style:none}
.opt{all:unset;box-sizing:border-box;display:grid;grid-template-columns:auto 1fr;gap:10px;align-items:start;padding:8px 10px;border-radius:6px;border:1px solid var(--line2);cursor:pointer;width:100%;font-size:14px}
.opt:hover{border-color:var(--brandline)}.opt:focus-visible{outline:2px solid var(--brandline);outline-offset:2px}
.opt[aria-pressed="true"]{border-color:var(--brandline);background:var(--brandsoft)}
.opt .k{font:500 12px var(--mono);min-width:22px;height:22px;border-radius:5px;display:grid;place-items:center;background:var(--surface2);border:1px solid var(--line)}
.opt[aria-pressed="true"] .k{background:var(--brand);color:#fff;border-color:var(--brandline)}
.sug{font-size:13px;color:var(--brandtext);background:var(--brandsoft);border-radius:6px;padding:6px 10px}
.out{font-size:13.5px;color:var(--fg2);background:var(--surface2);border-radius:6px;padding:8px 10px}
textarea,input[type=text]{width:100%;border:1px solid var(--line2);border-radius:6px;padding:8px 10px;background:var(--surface);color:inherit;font:inherit;font-size:14px}
textarea{min-height:60px;resize:vertical}
textarea:focus,input:focus{outline:2px solid var(--brandline);outline-offset:1px}
.row{display:flex;flex-wrap:wrap;gap:8px;align-items:center}
.btn{all:unset;cursor:pointer;font-size:13px;font-weight:500;padding:7px 14px;border-radius:6px;border:1px solid var(--line2);background:var(--surface);color:var(--fg);min-height:20px}
.btn:hover{background:var(--surface2)}.btn:focus-visible{outline:2px solid var(--brandline);outline-offset:2px}
.btn.primary{background:var(--brand);border-color:var(--brandline);color:#fff}.btn.primary:hover{filter:brightness(1.08)}
.btn[disabled]{opacity:.55;cursor:not-allowed}
.msg{font-size:13px;color:var(--muted)}
details.more>summary{cursor:pointer;color:var(--muted);font-size:14px;padding:4px 0}
details.req>summary{cursor:pointer;display:flex;flex-wrap:wrap;gap:8px;align-items:center}
details.req>summary .rt{flex:1 1 240px;min-width:0;font-weight:600}
details.req[open]>summary{margin-bottom:8px}
/* requests */
.ask{padding:14px 16px;display:grid;gap:8px}
.reqs{display:grid;gap:8px}
.req{padding:10px 14px;display:grid;gap:4px}
.req .rq{font-size:14.5px}.req .rr{font-size:13.5px;color:var(--fg2);border-left:2px solid var(--brandline);padding-left:10px}
.req .meta{font-size:12px;color:var(--muted);display:flex;gap:8px;flex-wrap:wrap;align-items:center}
/* board */
.tabs{display:flex;flex-wrap:wrap;gap:6px}
.tab{all:unset;cursor:pointer;font-size:13.5px;padding:6px 12px;border-radius:6px;border:1px solid var(--line2);background:var(--surface);display:inline-flex;gap:8px;align-items:center}
.tab[aria-selected="true"]{background:var(--brand);border-color:var(--brandline);color:#fff}
.tab:focus-visible{outline:2px solid var(--brandline);outline-offset:2px}
.tab .c{font-size:12px;opacity:.8}
.tasks{display:grid;gap:6px}
.task{padding:0}.task>summary{list-style:none;cursor:pointer;display:flex;gap:10px;align-items:center;padding:10px 14px;font-size:14.5px}
.task>summary::-webkit-details-marker{display:none}
.task>summary:focus-visible{outline:2px solid var(--brandline);outline-offset:-2px;border-radius:8px}
.task .tt{flex:1}.task .who{font-size:12px;color:var(--muted)}
.task .body{border-top:1px solid var(--line);padding:10px 14px;font-size:13.5px;color:var(--fg2);white-space:pre-line}
.task .act{border-top:1px solid var(--line);padding:10px 14px;display:grid;gap:10px}
.task .act .sug{white-space:pre-line}
.task .act .row .msg{flex-basis:100%}
.task .moves{display:flex;flex-wrap:wrap;gap:6px;align-items:center}
.task .moves span{font-size:12px;color:var(--muted);margin-right:2px}
.btn.sm{padding:4px 10px;font-size:12.5px}
.task .askrow{display:flex;gap:6px}.task .askrow input{flex:1}
.relitems{margin:0;padding-left:20px;display:grid;gap:4px;font-size:14px;color:var(--fg2)}.relmeta{display:flex;flex-wrap:wrap;gap:6px 18px;font-size:12.5px;color:var(--muted)}.relmeta b{font-weight:500;color:var(--fg2)}
.task .hasreq{font-size:12.5px;color:var(--muted)}
.chipnew{font-size:11px;font-weight:500;color:var(--brandtext);background:var(--brandsoft);border-radius:99px;padding:0 7px}
/* quality */
.q{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,1fr);gap:12px}
.scores{padding:14px 16px;display:grid;gap:8px}
.sc{display:grid;grid-template-columns:150px 1fr 54px;gap:10px;align-items:center;font-size:13.5px}
.bar{height:10px;border-radius:99px;background:var(--surface2);border:1px solid var(--line);overflow:hidden}
.bar span{display:block;height:100%;background:var(--brand);border-radius:99px}
.sc .v{font:500 13px var(--mono);text-align:right}.sc .v small{color:var(--muted);font-weight:400}
.gate{padding:14px 16px;display:grid;gap:10px;align-content:start}
.gate .big{font-size:26px;font-weight:500}
.sev{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px}
.sev div{background:var(--surface2);border:1px solid var(--line);border-radius:6px;padding:6px 8px;font-size:12px;color:var(--muted)}
.sev b{display:block;font:500 18px var(--sans);color:var(--fg)}
.trend svg{width:100%;height:auto;display:block}
/* tables */
.tbl{overflow-x:auto;border:1px solid var(--line2);border-radius:8px;background:var(--surface)}
table{border-collapse:collapse;width:100%;font-size:14px}
th,td{text-align:left;padding:9px 12px;border-bottom:1px solid var(--line);vertical-align:top}
th{font-weight:500;font-size:12.5px;color:var(--muted);background:var(--surface2)}
tr:last-child td{border-bottom:0}
td.mono{font-family:var(--mono);font-size:12.5px;white-space:nowrap}
.links{display:flex;flex-wrap:wrap;gap:8px}
.links a{font-size:13.5px;color:var(--fg);text-decoration:none;border:1px solid var(--line2);background:var(--surface);border-radius:6px;padding:6px 10px}
.links a:hover{border-color:var(--brandline);color:var(--brandtext)}
a{color:var(--brandtext)}
.preview{background:var(--warnbg);color:var(--warn);border-radius:8px;padding:10px 14px;font-size:14px}
.finds{display:grid;gap:8px}
.finding .id{font:500 12.5px var(--mono);color:var(--muted);white-space:nowrap}
.finding .area{font-size:12px;color:var(--muted)}
.finding dl{margin:0;display:grid;grid-template-columns:150px minmax(0,1fr);gap:6px 14px;border-top:1px solid var(--line);padding:10px 14px;font-size:13.5px}
.finding dt{color:var(--muted);font-size:12.5px}.finding dd{margin:0;color:var(--fg2);overflow-wrap:anywhere;white-space:pre-line}
.qbar{display:flex;flex-wrap:wrap;gap:8px;align-items:center}
.qbar select,.qbar input{font:inherit;font-size:13.5px;padding:6px 10px;border-radius:6px;border:1px solid var(--line2);background:var(--surface);color:var(--fg)}
.call{font-size:12px;font-weight:500;padding:1px 8px;border-radius:99px;background:var(--brandsoft);color:var(--brandtext);white-space:nowrap}
.call.sug{background:transparent;border:1px dashed var(--line2);color:var(--muted)}
@media (max-width:760px){.finding dl{grid-template-columns:1fr}.finding .area{display:none}}
@media (max-width:760px){.q{grid-template-columns:1fr}.sc{grid-template-columns:110px 1fr 48px}}
.stamp.stale{color:#b42318}
.topr{display:flex;flex-direction:column;align-items:flex-end;gap:6px}
@media (max-width:760px){.topr{align-items:flex-start}}
.ver{font-size:12px;font-weight:600;color:var(--brandtext);background:var(--brandsoft);border:1px solid var(--brandline);border-radius:99px;padding:1px 9px}
.news{display:flex;gap:12px;align-items:flex-start;justify-content:space-between;background:var(--brandsoft);border:1px solid var(--brandline);border-radius:8px;padding:12px 16px;font-size:14px}
.news ul{margin:6px 0 0;padding-left:18px}.news button{font:inherit;font-size:13px;background:none;border:1px solid var(--brandline);border-radius:6px;padding:3px 10px;cursor:pointer;color:var(--brandtext);white-space:nowrap}
.line{margin:0;font-size:15px;font-style:italic;color:var(--muted)}
.foot{color:var(--muted);font-size:12px;text-align:center;padding:8px 0 28px}.foot a{color:inherit}
/* ---- Control Room 2: side menu, top bar, one view at a time ---- */
body{padding:0}
.sr-only{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
.app{display:grid;grid-template-columns:244px minmax(0,1fr);min-height:100vh}
.side{position:sticky;top:0;align-self:start;height:100vh;overflow:auto;background:var(--surface);border-right:1px solid var(--line);padding:18px 12px 14px;display:flex;flex-direction:column;gap:16px}
.brand{display:flex;gap:10px;align-items:flex-start;padding:0 6px}
.logo{width:34px;height:34px;border-radius:8px;background:var(--brand);border:1px solid var(--brandline);color:#fff;display:grid;place-items:center;font-weight:600;font-size:15px;flex:none}
.brand b{display:block;font-weight:500;font-size:15px;line-height:1.25;margin-bottom:4px}.brand b em{font-style:normal;color:var(--brandtext)}
.menu{display:flex;flex-direction:column;gap:2px}
.mi{all:unset;box-sizing:border-box;cursor:pointer;display:flex;align-items:center;gap:10px;min-height:38px;padding:0 10px;border-radius:6px;color:var(--fg2);font-size:14px;font-weight:500}
.mi svg{width:18px;height:18px;flex:none}
.mi:hover{background:var(--surface2)}
.mi[aria-current="page"]{background:var(--brandsoft);color:var(--brandtext)}
.mi:focus-visible{outline:2px solid var(--brandline);outline-offset:-2px}
.mi .c{margin-left:auto;font-size:12px;font-weight:600;min-width:20px;height:20px;padding:0 6px;border-radius:99px;display:inline-flex;align-items:center;justify-content:center;background:var(--warnbg);color:var(--warn)}
.mi .c.bad{background:var(--badbg);color:var(--bad)}
.live{margin-top:auto;background:var(--surface2);border:1px solid var(--line);border-radius:8px;padding:10px 12px;display:grid;gap:8px;font-size:13px}
.live>b{font-weight:500}
.live .s{display:flex;gap:8px;align-items:flex-start}.live .s i{width:8px;height:8px;border-radius:50%;background:var(--brandline);margin-top:6px;flex:none}.live .s small{display:block;color:var(--muted);font-size:12px}
.sidefoot{font-size:12px;color:var(--muted);padding:0 6px}.sidefoot a{color:inherit}
.mainc{display:flex;flex-direction:column;min-width:0}
.topbar{position:sticky;top:0;z-index:5;display:flex;flex-wrap:wrap;gap:10px 14px;align-items:center;padding:12px 28px;background:var(--bg);border-bottom:1px solid var(--line)}
.search{flex:1 1 300px;display:flex;align-items:center;gap:8px;height:38px;padding:0 12px;border:1px solid var(--line2);border-radius:6px;background:var(--surface);color:var(--muted)}
.search svg{width:16px;height:16px;flex:none}.search input{border:0;padding:0;background:transparent;outline:none;font:inherit;font-size:14px;color:var(--fg);width:100%}
.search:focus-within{outline:2px solid var(--brandline);outline-offset:1px}
.barr{display:flex;flex-wrap:wrap;gap:8px 12px;align-items:center}
.view{padding:24px 28px 56px;max-width:1260px;width:100%;display:flex;flex-direction:column;gap:22px}
.vh{display:flex;flex-wrap:wrap;gap:12px;align-items:flex-end;justify-content:space-between}
.vh p{margin:6px 0 0;color:var(--muted);max-width:72ch}
.today{display:grid;grid-template-columns:minmax(0,1.75fr) minmax(0,1fr);gap:20px;align-items:start}
.queue{display:grid;gap:10px}
.qi{padding:14px 16px;display:grid;gap:8px}
.qi .h{display:flex;flex-wrap:wrap;gap:6px 8px;align-items:center;font-size:12.5px;color:var(--muted)}
.qi h3{margin:0;font-size:16px;font-weight:500;line-height:1.35}
.qi .ex{margin:0;color:var(--fg2);font-size:14px;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden;white-space:pre-line}
.qd>summary{list-style:none;cursor:pointer;display:grid;gap:8px;border-radius:6px}.qd>summary::-webkit-details-marker{display:none}
.qd>summary:focus-visible{outline:2px solid var(--brandline);outline-offset:4px}
.qd .tog{font-size:13px;font-weight:500;color:var(--brandtext);display:inline-flex;align-items:center;gap:4px}.qd .tog::before{content:'Show details';}.qd[open] .tog::before{content:'Hide details';}
.qd .tog svg{width:14px;height:14px;transition:transform .15s}.qd[open] .tog svg{transform:rotate(180deg)}
.qd[open] .ex{display:none}
.qd .full{display:grid;gap:10px;padding-top:10px;font-size:14px;color:var(--fg2)}.qd .full p{margin:0;white-space:pre-line;overflow-wrap:anywhere}.qd .full dl{margin:0;display:grid;grid-template-columns:130px minmax(0,1fr);gap:6px 12px;font-size:13.5px}.qd .full dt{color:var(--muted)}.qd .full dd{margin:0;white-space:pre-line;overflow-wrap:anywhere}
.qd .full .opts li{font-size:13.5px}
a.ln{color:var(--brandtext);overflow-wrap:anywhere}
dialog.lb{border:0;padding:0;border-radius:10px;background:var(--surface);color:var(--fg);max-width:min(1200px,96vw);max-height:94vh;box-shadow:0 20px 60px rgb(0 0 0/.35)}
dialog.lb::backdrop{background:rgb(8 14 11/.72)}
.lb .lbh{display:flex;gap:10px;align-items:center;justify-content:space-between;padding:10px 14px;border-bottom:1px solid var(--line);font-size:14px}
.lb .lbh span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.lb img{display:block;max-width:min(1200px,96vw);max-height:calc(94vh - 60px);object-fit:contain;margin:0 auto;background:var(--surface2)}
/* ideas */
.inew{padding:14px 16px;display:grid;gap:10px}.inew h2{font-size:16px}
.ideas{display:grid;gap:12px}
.idea{padding:16px 18px;display:grid;gap:12px}.idea h3{margin:0;font-size:17px;font-weight:500;line-height:1.35}
.idea .h{display:flex;flex-wrap:wrap;gap:6px 8px;align-items:center;font-size:12.5px;color:var(--muted)}
.idea .tx{margin:0;color:var(--fg2);white-space:pre-line;overflow-wrap:anywhere}
.iopts{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:12px}
.iopt{display:flex;flex-direction:column;gap:8px;padding:12px;border-radius:8px;border:1px solid var(--line2);background:var(--surface)}
.iopt.sug{border:2px solid var(--brandline);padding:11px}.iopt.on{background:var(--brandsoft)}
.iopt .shot{display:block;border-radius:6px;border:1px solid var(--line);background:var(--surface2);overflow:hidden;aspect-ratio:16/10}
.iopt .shot img{width:100%;height:100%;object-fit:contain;display:block}
.iopt .shot.none{display:grid;place-items:center;color:var(--muted);font-size:12.5px;text-align:center;padding:8px;text-decoration:none}a.shot.none:hover{color:var(--brand)}
.iopt .k{width:24px;height:24px;flex:none;border-radius:6px;display:inline-grid;place-items:center;font:600 12px var(--mono);background:var(--surface2);border:1px solid var(--line)}
.iopt.sug .k{background:var(--brand);color:#fff;border-color:var(--brandline)}
.iopt .t{display:flex;gap:8px;align-items:center;font-weight:500;line-height:1.3}
.iopt .d{margin:0;font-size:13.5px;color:var(--fg2);white-space:pre-line}
.iopt .m{display:flex;flex-wrap:wrap;gap:6px;align-items:center;font-size:12.5px;color:var(--muted)}
.iopt .b{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-top:auto}.iopt .b .btn{margin-left:auto}
.badge-sug{font-weight:600;color:var(--brandtext);background:var(--brandsoft);border-radius:99px;padding:1px 8px}
.ichg{display:flex;flex-wrap:wrap;gap:8px;align-items:center}.ichg input{flex:1 1 320px}
.ipicked{font-size:13.5px;color:var(--fg2);background:var(--surface2);border-radius:6px;padding:8px 10px}
.ddetail{scroll-margin-top:80px}
.dgrp{margin:10px 2px 2px;font-size:12.5px;font-weight:500;color:var(--muted)}.dgrp:first-child{margin-top:0}
@media (max-width:760px){.qd .full dl{grid-template-columns:1fr}}
.qi .files{color:var(--brandtext);font-weight:500}
.lnk{all:unset;cursor:pointer;color:var(--brandtext);font-size:13px;font-weight:500;padding:6px 4px}.lnk:hover{text-decoration:underline}.lnk:focus-visible{outline:2px solid var(--brandline)}
.sidecol{display:grid;gap:14px}
.feed{padding:14px 16px;display:grid;gap:10px}
.fe{display:grid;grid-template-columns:54px 1fr;gap:10px;font-size:13.5px}.fe time{color:var(--muted);font-size:12.5px;font-variant-numeric:tabular-nums}.fe small{display:block;color:var(--muted);font-size:12px}
.feed .earlier{font-size:12px;color:var(--muted);border-top:1px solid var(--line);padding-top:8px}
.split{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.7fr);gap:18px;align-items:start}
.dlist{display:grid;gap:6px}
.di{all:unset;box-sizing:border-box;cursor:pointer;display:grid;gap:4px;padding:10px 12px;border-radius:8px;border:1px solid var(--line2);background:var(--surface);width:100%}
.di:hover{border-color:var(--brandline)}.di:focus-visible{outline:2px solid var(--brandline);outline-offset:1px}
.di[aria-current="true"]{border:2px solid var(--brandline);padding:9px 11px}
.di .h{display:flex;gap:8px;align-items:center;font-size:12px;color:var(--muted)}.di .h .pill{margin-left:auto}
.di b{font-weight:500;font-size:14px;line-height:1.35}
.ddetail{padding:20px 22px;display:grid;gap:14px}
.ddetail .dhd{display:flex;flex-wrap:wrap;gap:8px;align-items:center;font-size:13px;color:var(--muted)}
.ddetail h2{font-size:21px;line-height:1.3;display:block}
.ddetail .act{display:grid;gap:12px}
.board{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px;align-items:start}
.col{background:var(--surface2);border:1px solid var(--line);border-radius:8px;padding:10px;display:grid;gap:8px}
.col>h3{margin:2px 4px;font-size:14px;font-weight:500;display:flex;justify-content:space-between;gap:8px}.col>h3 span{color:var(--muted);font-weight:400}
.col .task>summary{flex-wrap:wrap;gap:6px 8px;padding:9px 11px;font-size:13.5px}
.col .task .tt{flex-basis:100%;order:3}
.col .task .act,.col .task .body{padding:10px 11px}
.thread{display:grid;gap:8px;padding:2px 0 4px}
.bub{max-width:min(82%,760px);padding:9px 12px;border-radius:8px;font-size:14px;white-space:pre-line;overflow-wrap:anywhere}
.bub small{display:block;font-size:12px;color:var(--muted);margin-bottom:2px}
.bub.me{justify-self:start;background:var(--surface2);border:1px solid var(--line);border-bottom-left-radius:2px}
.bub.cl{justify-self:end;background:var(--brandsoft);border-bottom-right-radius:2px}.bub.cl small{color:var(--brandtext)}
.replyrow{display:flex;gap:8px}.replyrow input{flex:1}
.timeline{position:relative;display:grid;gap:8px;padding-left:24px}
.timeline::before{content:"";position:absolute;left:8px;top:10px;bottom:10px;width:2px;background:var(--line2)}
.timeline .rel{position:relative}
.timeline .rel::before{content:"";position:absolute;left:-21px;top:15px;width:10px;height:10px;border-radius:50%;background:var(--brandline);box-shadow:0 0 0 3px var(--bg)}
dialog.askd{border:0;border-radius:10px;padding:0;width:min(540px,94vw);background:var(--surface);color:var(--fg);box-shadow:0 20px 60px rgb(0 0 0/.25)}
dialog.askd::backdrop{background:rgb(10 20 15/.45)}
.askd form{padding:20px;display:grid;gap:12px}
.askd h2{font-size:20px}
.sres{display:grid;gap:6px}
.sr{all:unset;box-sizing:border-box;cursor:pointer;display:flex;flex-wrap:wrap;gap:6px 10px;align-items:center;padding:10px 12px;border:1px solid var(--line2);border-radius:8px;background:var(--surface);width:100%}
.sr:hover{border-color:var(--brandline)}.sr:focus-visible{outline:2px solid var(--brandline)}
.sr .t{flex:1 1 300px;font-size:14px}
@media (max-width:1060px){.today,.split{grid-template-columns:1fr}.ddetail{position:static}.board{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media (max-width:760px){.app{grid-template-columns:1fr}.side{position:static;height:auto;padding:12px;gap:10px}.menu{flex-direction:row;overflow-x:auto;gap:4px;padding-bottom:2px}.mi{flex:none}.live,.sidefoot{display:none}.topbar{position:static;padding:10px 14px}.view{padding:18px 14px 40px}.board{grid-template-columns:1fr}}
</style>

<div class="app">
<nav class="side" aria-label="Control Room">
  <div class="brand"><span class="logo" id="logo" aria-hidden="true"></span><div><b>{{PROJECT}} <em>Control Room</em></b><span class="ver" title="Control Room template version">Control Room 2.5.8</span></div></div>
  <div class="menu" id="menu" role="list"></div>
  <div class="live" id="live" hidden></div>
  <div class="sidefoot"><a href="#" id="news-show">What’s new</a></div>
</nav>
<div class="mainc">
  <header class="topbar">
    <label class="search"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM20 20l-4-4"/></svg><span class="sr-only">Search the whole board</span><input type="search" id="gq" placeholder="Search decisions, requests, work, findings… (D12, QA-7, words)" autocomplete="off"></label>
    <div class="barr"><span><span class="stamp" id="stamp">Loading…</span><span id="fbnew"></span></span><button type="button" class="btn primary" id="askopen">+ Ask Claude</button></div>
  </header>
  <p class="preview" id="preview" hidden>Preview: no live data yet. Saving and requests work once this page is published with its database.</p>

  <section class="view" data-view="today" aria-labelledby="h-today">
    <div class="news" id="news" hidden><div><b>New in Control Room 2.5.8</b><ul><li><b>Links to single items</b>: click a decision and copy the page’s address to share it; the link opens that decision. Requests, ideas and work cards have links too.</li><li><b>Decisions</b> has three tabs (Waiting on you, In progress, Done), grouped by date; when nothing waits it says so and shows the latest.</li><li>Pictures on cards and idea options open in a <b>pop-up</b>; Esc or Close shuts it.</li><li><b>Choose this</b> on an idea, and the answer buttons on Today, now ask you to confirm before saving.</li><li><b>Ideas</b>: drop an idea; the main session answers with two or three options and mock-ups, and you choose the one to build. Ideas with options ready also show on Today.</li><li><b>Needs you</b> tiles open to show their full text and details, and links in them are clickable.</li><li>In <b>Decisions</b> the details box lines up with the decision you click.</li><li>A <b>menu</b> on the left: Today, Decisions, Requests, Work, Quality, Releases and Links, each on its own screen, with counts of what waits on you.</li><li><b>Today</b> puts everything that needs you in one list, where you can answer it, plus what happened since you last looked.</li><li><b>Search</b> at the top finds anything on the board.</li><li><b>Ask Claude</b> is on every screen. Requests read as conversations, and you can answer Claude's questions from the board.</li></ul></div><button type="button" id="news-ok">Got it</button></div>
    <div class="vh"><div><h1 id="h-today">Today</h1><p class="line" id="nowline" hidden></p></div></div>
    <div class="today">
      <section class="band" aria-labelledby="h-needs"><h2 id="h-needs">Needs you <span class="n warn" id="n-needs">0</span></h2><div class="queue" id="queue"></div></section>
      <div class="sidecol"><section class="card feed" aria-labelledby="h-feed"><h2 id="h-feed">Since you last looked</h2><div id="feed" class="feed" style="padding:0"></div></section></div>
    </div>
    <section class="band" aria-labelledby="h-now"><h2 id="h-now">Now</h2><div class="map"><div class="nodes" id="now"></div></div></section>
  </section>

  <section class="view" data-view="decisions" aria-labelledby="h-dec" hidden>
    <div class="vh"><div><h1 id="h-dec">Decisions</h1><p>Pick an option (or write a note) and save. Claude acts on it at the next board check.</p></div><div class="row"><div class="tabs" id="dtabs" role="tablist" aria-label="Decision lists"></div><input type="text" id="dq" placeholder="Search decisions" aria-label="Search decisions" style="max-width:220px"></div></div>
    <div class="split"><div><div class="dlist" id="dlist"></div><div class="row" id="dmore" style="margin-top:8px"></div></div><article class="card ddetail" id="ddetail" aria-live="polite"></article></div>
  </section>

  <section class="view" data-view="ideas" aria-labelledby="h-ideas" hidden>
    <div class="vh"><div><h1 id="h-ideas">Ideas</h1><p>Drop an idea here. The main session turns it into two or three options, each with a mock-up and its advice. You choose; only the option you pick gets built.</p></div></div>
    <form class="card inew" id="iform"><h2>New idea</h2><label for="itext" class="sr-only">Your idea</label><textarea id="itext" maxlength="3000" placeholder="e.g. Investors should see a simple chart of their returns on the home page"></textarea>
      <div class="row"><label class="btn" for="ifile">Attach a picture or voice note</label><input type="file" id="ifile" multiple accept="image/*,audio/*,video/*,application/pdf" class="sr-only"><span class="msg" id="ifiles"></span><label class="msg" style="display:inline-flex;gap:6px;align-items:center"><input type="checkbox" id="imock" checked> Ask for mock-ups</label><button class="btn primary" type="submit" style="margin-left:auto">Send the idea</button></div><span class="msg" id="imsg" role="status"></span></form>
    <div class="tabs" id="itabs" role="tablist" aria-label="Ideas by stage"></div>
    <div class="ideas" id="ideas"></div>
  </section>

  <section class="view" data-view="requests" aria-labelledby="h-req" hidden>
    <div class="vh"><div><h1 id="h-req">Requests</h1><p>Anything you want done or answered. Each one reads as a conversation with Claude; finished ones stay under Done.</p></div></div>
    <form class="card ask askform" id="askform"><label for="ask" class="msg">New request</label><textarea id="ask" maxlength="2000" placeholder="e.g. Show me where the release stands, or start the next round"></textarea><div class="row"><button class="btn primary" type="submit">Send to Claude</button><span class="msg am" role="status"></span></div></form>
    <div class="tabs" id="rtabs" role="tablist" aria-label="Request lists"></div>
    <div class="reqs" id="reqs"></div>
  </section>

  <section class="view" data-view="work" aria-labelledby="h-board" hidden>
    <div class="vh"><div><h1 id="h-board">Work</h1><p>Every card, by where it stands. Open one to move it, or ask Claude about it.</p></div><input type="text" id="q" placeholder="Search the work" aria-label="Search the work" style="max-width:260px"></div>
    <div id="board"></div>
  </section>

  <section class="view" data-view="quality" aria-labelledby="h-qual" hidden>
    <div class="vh"><div><h1 id="h-qual">Quality</h1><p>The latest QA run and the release gate, then every finding and your call on it.</p></div><span class="n" id="q-run"></span></div>
    <div class="q"><div class="card scores" id="scores"></div><div class="card gate" id="gate"></div></div>
    <section class="band" aria-labelledby="h-qa" hidden><h2 id="h-qa">QA findings <span class="n warn" id="n-qa">0</span></h2><p class="hint">Every finding QA has raised, as QA's register says it (updated with each QA run). Open one to read it and tell Claude what to do: fix it in the next batch, leave it, or ask about it. Claude picks it up at the next board check.</p>
      <div class="qbar"><div class="tabs" id="qtabs" role="tablist" aria-label="Findings by status"></div><select id="qsev" aria-label="Severity"><option value="">Every severity</option><option>Blocker</option><option>Critical</option><option>Major</option><option>Minor</option><option>Polish</option><option>Question</option></select><input type="text" id="qq" placeholder="Search: QA-12, words…" aria-label="Search the findings" style="max-width:240px"></div>
      <p class="msg" id="qmeta" role="status"></p><div class="finds" id="finds"></div><div class="row" id="qmore"></div></section>
  </section>

  <section class="view" data-view="releases" aria-labelledby="h-rel" hidden>
    <div class="vh"><div><h1 id="h-rel">Releases</h1><p>Newest first. Open a release to see everything that went out with it.</p></div></div>
    <div class="timeline rels" id="rels"></div>
  </section>

  <section class="view" data-view="links" aria-labelledby="h-links" hidden>
    <div class="vh"><div><h1 id="h-links">Links</h1><p>The project's places: sites, repositories, documents.</p></div></div>
    <div class="links" id="links"></div>
  </section>

  <section class="view" data-view="search" aria-labelledby="h-search" hidden>
    <div class="vh"><div><h1 id="h-search">Search</h1><p id="smeta"></p></div></div>
    <div class="sres" id="sres"></div>
  </section>
</div>
</div>

<dialog class="lb" id="lb" aria-label="Picture"><div class="lbh"><span id="lbcap"></span><span style="display:flex;gap:8px;align-items:center;flex:none"><a class="ln" id="lbmock" target="_blank" rel="noopener" hidden>Open the mock-up ↗</a><button type="button" class="btn sm" data-lbclose>Close</button></span></div><img id="lbimg" alt=""></dialog>
<dialog class="askd" id="askd" aria-labelledby="h-askd">
  <form class="askform" method="dialog"><h2 id="h-askd">Ask Claude</h2><p class="msg" style="margin:0">It becomes a request on the board. Claude picks it up at the next board check and replies under Requests.</p><label for="ask2" class="msg">Your request</label><textarea id="ask2" maxlength="2000" rows="5" placeholder="e.g. Where does the release stand?"></textarea><div class="row"><button class="btn primary" type="submit" value="send">Send to Claude</button><button class="btn" type="button" data-close>Close</button><span class="msg am" role="status"></span></div></form>
</dialog>
<script>
const SNAPSHOT = null;
const G = { box: '<path d="M21 8 12 3 3 8v8l9 5 9-5zM3 8l9 5 9-5M12 13v8"/>', rocket: '<path d="M4 20l4-1 9-9a3 3 0 0 0-4-4l-9 9z"/><path d="M14 6l4 4"/>', pulse: '<path d="M3 12h4l3-8 4 16 3-8h4"/>', phone: '<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/>', shield: '<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"/><path d="m9 12 2 2 4-4"/>',
  today: '<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>', decisions: '<path d="M9 11l3 3 8-8"/><path d="M20 12v7a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h11"/>', requests: '<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.4A8 8 0 1 1 21 12z"/>', work: '<path d="M4 4h4v16H4zM10 4h4v10h-4zM16 4h4v13h-4z"/>', quality: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/>', releases: '<path d="M5 12l7-8 7 8M12 4v16"/>', ideas: '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.8 1-2.5A6 6 0 0 0 12 3z"/>', links: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>' };
const ic = (n) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${G[n] ?? G.box}</svg>`;
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
// An option's letter or number (the `key` field of decisions' and ideas' options).
const optKey = (o) => o?.key;
// Text with its links made clickable: [label](link) and bare web addresses become <a> (new tab); everything else is escaped.
const linkify = (raw) => {
  const s = String(raw ?? ''), re = /\[([^\]\n]{1,200})\]\((https?:\/\/[^\s)]+)\)|https?:\/\/[^\s<>"'`]+/g; let out = '', i = 0, m;
  while ((m = re.exec(s))) {
    let href, label, end = re.lastIndex;
    if (m[1]) { label = m[1]; href = m[2]; } else { href = m[0]; const t = href.match(/[.,;:!?)\]]+$/); if (t) { href = href.slice(0, -t[0].length); end -= t[0].length; re.lastIndex = end; } label = href; }
    out += esc(s.slice(i, m.index)) + `<a class="ln" href="${esc(href)}" target="_blank" rel="noopener noreferrer">${esc(label)}</a>`; i = end;
  }
  return out + esc(s.slice(i));
};
// Files on a card: `attachments` [{url, name, kind: image|audio|video|file, from}] and the older `picture` (a link). Only secure web links and /_blob/ links are shown.
const safeUrl = (u) => { u = String(u ?? '').trim(); return /^https:\/\//i.test(u) || u.startsWith('/_blob/') ? u : ''; };
function attHtml(x) {
  const list = Array.isArray(x?.attachments) ? x.attachments : [];
  const items = list.map((a) => {
    const url = safeUrl(a?.url); if (!url) return '';
    const name = String(a.name || url.split('/').pop() || 'file'), cap = [a.from, name].filter(Boolean).map(esc).join(' · ');
    const k = String(a.kind || '').toLowerCase();
    const body = k === 'image' ? `<a href="${esc(url)}" data-zoom="${esc(url)}" data-cap="${esc([a.from, name].filter(Boolean).join(' · '))}" title="Open full size"><img src="${esc(url)}" alt="${esc(name)}" loading="lazy"></a>`
      : k === 'audio' ? `<audio controls preload="none" src="${esc(url)}" aria-label="${esc(name)}"></audio>`
      : k === 'video' ? `<video controls preload="metadata" src="${esc(url)}" aria-label="${esc(name)}"></video>`
      : `<a class="file" href="${esc(url)}" target="_blank" rel="noopener">📎 ${esc(name)}</a>`;
    return `<div class="att">${body}${k === 'file' || !k ? (a.from ? `<small>${esc(a.from)}</small>` : '') : `<small>${cap}</small>`}</div>`;
  }).join('');
  const pic = safeUrl(x?.picture);
  return items || pic ? `<div class="atts">${items}${pic ? `<div class="att"><a class="file" href="${esc(pic)}" target="_blank" rel="noopener">🖼 Picture</a></div>` : ''}</div>` : '';
}
const nFiles = (x) => (Array.isArray(x?.attachments) ? x.attachments.filter((a) => safeUrl(a?.url)).length : 0) + (safeUrl(x?.picture) ? 1 : 0);
const url = (u) => (/^https:\/\//.test(String(u ?? '')) ? esc(u) : '#');
const $ = (id) => document.getElementById(id);
// Optional feedback inbox (board.json feedback.url): status/now.feedback {count, checked} and decisions' feedback {id, from, date, attachments}.
const FEEDBACK_URL = '{{FEEDBACK_URL}}'.startsWith('{{') ? '' : '{{FEEDBACK_URL}}';
const fbLink = (inner, note, title) => FEEDBACK_URL ? `<a href="${esc(FEEDBACK_URL + (note != null ? (FEEDBACK_URL.includes('?') ? '&' : '?') + 'note=' + encodeURIComponent(note) : ''))}" target="_blank" rel="noopener"${title ? ` title="${esc(title)}"` : ''}>${inner}</a>` : `<span${title ? ` title="${esc(title)}"` : ''}>${inner}</span>`;
const MONS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
// One date style everywhere: "8 Dec", or "8 Dec, 14:31" when there is a time; the year only when it is not this year.
const fmtDate = (v) => {
  if (v == null || v === '') return '';
  const s = String(v).trim(), yNow = new Date().getFullYear();
  const out = (d, mo, y, hh, mm) => `${d} ${MONS[mo]}${y && y !== yNow ? ' ' + y : ''}${hh != null ? `, ${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}` : ''}`;
  if (/^\d{4}-\d{2}-\d{2}T/.test(s)) { const t = new Date(s); if (!isNaN(t)) return out(t.getDate(), t.getMonth(), t.getFullYear(), t.getHours(), t.getMinutes()); }
  let m = s.match(/^(\d{4})-(\d{2})-(\d{2})$/); if (m) return out(+m[3], +m[2] - 1, +m[1]);
  m = s.match(/^(?:\w{3},? )?(\d{1,2}) (\w{3})\w*,?(?: (\d{4}))?/);
  if (m && MONS.includes(m[2])) return out(+m[1], MONS.indexOf(m[2]), m[3] ? +m[3] : null);
  return s;
};
// The same inputs as a time, for sorting and "since you last looked" (0 when unknown).
const toMs = (v) => {
  if (v == null || v === '') return 0; const s = String(v).trim();
  if (/^\d{4}-\d{2}-\d{2}/.test(s)) { const t = Date.parse(s); return isNaN(t) ? 0 : t; }
  const m = s.match(/^(?:\w{3},? )?(\d{1,2}) (\w{3})\w*,?(?: (\d{4}))?(?:,? (\d{1,2}):(\d{2}))?/);
  if (m && MONS.includes(m[2])) return new Date(m[3] ? +m[3] : new Date().getFullYear(), MONS.indexOf(m[2]), +m[1], m[4] ? +m[4] : 0, m[5] ? +m[5] : 0).getTime();
  return 0;
};
const LISTS = [['now', 'Now'], ['waiting', 'Waiting on others'], ['next', 'Next'], ['done', 'Done']];
// Tasks synced before 7 Dec use `section` (active, waiting, someday, done); newer ones use `list`.
const listOf = (t) => (t.list === 'dropped' ? 'done' : t.list) ?? (t.section === 'done' ? 'done' : t.section === 'waiting' || /^Your call/.test(t.title ?? '') ? 'waiting' : 'next');
const whoOf = (t) => t.who ?? (/^Your call/.test(t.title ?? '') ? 'You' : t.section === 'someday' ? 'Someday' : '');
const STATE = { ok: 'ok', live: 'ok', done: 'ok', wait: 'wait', waiting: 'wait', new: 'wait', open: 'wait', doing: 'doing', seen: 'doing', bad: 'bad', 'needs-you': 'bad' };
const pill = (s, label) => `<span class="pill ${STATE[s] ?? ''}"><i></i>${esc(label ?? s)}</span>`;
const VIEWS = [['today', 'Today'], ['decisions', 'Decisions'], ['ideas', 'Ideas'], ['requests', 'Requests'], ['work', 'Work'], ['quality', 'Quality'], ['releases', 'Releases'], ['links', 'Links']];
const st = { now: null, quality: null, decisions: [], requests: [], tasks: [], releases: [], links: [], q: '', canWrite: null, me: null, owner: false, names: {}, findings: null, calls: {}, qtab: 'open', qq: '', sessions: [],
  ideas: [], itab: null, view: 'today', dtab: 'waiting', dq: '', dec: null, dlimit: 30, rtab: 'open', wall: {}, gq: '', back: 'today' };
let db = null; const drafts = {};
// The message line next to a button: the nearest [data-box]'s .bm, else the element with the given id.
const msgFor = (el, id) => el.closest('[data-box]')?.querySelector('.bm') ?? $(id) ?? { set textContent(v) {} };
// When the viewer last opened the board (this browser), for "Since you last looked".
let lastSeen = 0; try { lastSeen = Number(localStorage.getItem('cr-last-seen')) || 0; } catch {}
if (!lastSeen) lastSeen = Date.now() - 24 * 3600e3;
setTimeout(() => { try { localStorage.setItem('cr-last-seen', String(Date.now())); } catch {} }, 15000);

// ---- views and menu ----
// A link can open one item: #D47, or the id of a request, an idea or a work card. It waits until the board has loaded.
let want = null; const loaded = new Set();
const setHash = (h) => { if (location.hash.slice(1) !== h) history.replaceState(null, '', '#' + h); };
const linkId = (id) => /^[A-Za-z0-9-]+$/.test(id ?? '') && !VIEWS.some(([k]) => k === id) ? id : null;
function findItem(h) {
  const k = h.toLowerCase(), is = (x) => String(x ?? '').toLowerCase() === k;
  const d = st.decisions.find((x) => is(x.code)); if (d) return ['decisions', d.code];
  const i = st.ideas.find((x) => is(x.code) || is(x.id)); if (i) return ['ideas', i.id];
  const r = st.requests.find((x) => is(x.id)); if (r) return ['requests', r.id];
  const t = st.tasks.find((x) => is(x.id)); if (t) return ['work', t.title, t.id];
  return null;
}
function openWanted(part) {
  if (part) loaded.add(part);
  if (!want) return;
  const f = findItem(want);
  if (f) { go(f[0] + ':' + f[1]); if (f[2]) { setHash(f[2]); requestAnimationFrame(() => { const c = document.querySelector(`details.task[data-id="${CSS.escape(f[2])}"]`); if (c) { c.open = true; c.scrollIntoView({ block: 'center' }); } }); } }
  else if (loaded.size === 4) { want = null; setHash(st.view); }
}
function openHash(opts) {
  const h = location.hash.slice(1);
  if (!h || VIEWS.some(([k]) => k === h)) { show(h || 'today', opts); return; }
  show('today', { ...opts, wait: h }); openWanted();
}
function show(v, opts = {}) {
  want = opts.wait ?? null;
  if (!VIEWS.some(([k]) => k === v) && v !== 'search') v = 'today';
  if (v !== 'search') st.back = v;
  st.view = v;
  document.querySelectorAll('.view').forEach((s) => { s.hidden = s.dataset.view !== v; });
  renderMenu();
  if (!opts.keepScroll) window.scrollTo(0, 0);
  if (v !== 'search' && !want) setHash(opts.hash ?? v);
}
const openDecsList = () => st.decisions.filter((d) => d.status === 'open' || needsOk(d));
function needsList() {
  const items = [];
  openDecsList().sort((a, b) => (a.num ?? 0) - (b.num ?? 0)).forEach((d) => items.push({ kind: 'dec', d }));
  st.requests.filter((r) => r.status === 'needs-you').sort((a, b) => toMs(b.at || b.created) - toMs(a.at || a.created)).forEach((r) => items.push({ kind: 'req', r }));
  ideasReady().forEach((i) => items.push({ kind: 'idea', i }));
  const calls = st.calls ?? {};
  (st.findings?.records ?? []).filter((r) => (r.sev === 'Blocker' || r.sev === 'Critical') && qkind(r) === 'open' && !calls[r.id]?.call).forEach((r) => items.push({ kind: 'qa', r }));
  return items;
}
function renderMenu() {
  const needs = needsList().length, decs = openDecsList().length, reqs = st.requests.filter((r) => r.status === 'needs-you').length;
  const crit = (st.findings?.records ?? []).filter((r) => (r.sev === 'Blocker' || r.sev === 'Critical') && (qkind(r) === 'open')).length;
  const counts = { today: [needs, ''], decisions: [decs, ''], ideas: [ideasReady().length, ''], requests: [reqs, 'bad'], quality: [crit, 'bad'] };
  $('menu').innerHTML = VIEWS.map(([k, l]) => { const [n, tone] = counts[k] ?? [0, '']; return `<button type="button" class="mi" role="listitem" data-view="${k}" ${st.view === k ? 'aria-current="page"' : ''}>${ic(k)}<span>${l}</span>${n ? `<span class="c ${tone}" aria-label="${n} waiting">${n}</span>` : ''}</button>`; }).join('');
}
function go(target) {
  const [v, id] = String(target).split(/:(.*)/s);
  if (v === 'decisions' && id) { const d = st.decisions.find((x) => x.code === id); if (d) { st.dtab = openDecsList().includes(d) ? 'waiting' : d.status === 'answered' ? 'progress' : 'done'; st.dtabSet = true; st.dec = id; st.dq = ''; $('dq').value = ''; } renderDecisions(); }
  if (v === 'work' && id) { st.q = id; $('q').value = id; renderTasks(); }
  if (v === 'quality' && id) { st.qtab = 'all'; st.qq = id; $('qq').value = id; renderFindings(); }
  if (v === 'ideas' && id) { const i = (st.ideas ?? []).find((x) => x.id === id); if (i) { st.itab = istage(i); st.itabSet = true; } renderIdeas(); }
  if (v === 'requests' && id) { const r = st.requests.find((x) => x.id === id); st.rtab = r?.status === 'done' ? 'done' : 'open'; openReq.add(id); renderRequests(); }
  st.gq = ''; $('gq').value = '';
  show(v, { hash: ['decisions', 'ideas', 'requests'].includes(v) ? linkId(id) : null });
  if (v === 'ideas' && id) requestAnimationFrame(() => document.querySelector(`[data-iid="${CSS.escape(id)}"]`)?.scrollIntoView({ block: 'start' }));
  if (v === 'requests' && id) requestAnimationFrame(() => document.querySelector(`details.req[data-id="${CSS.escape(id)}"]`)?.scrollIntoView({ block: 'center' }));
  if (v === 'decisions' && id) requestAnimationFrame(() => { document.querySelector(`[data-dsel="${CSS.escape(id)}"]`)?.scrollIntoView({ block: 'center' }); alignDetail(true); });
}

// Sessions working from the board (sessions/<id>, see schema.md). Seen in the last 2 hours and not ended = live.
const liveSessions = () => (st.sessions ?? []).filter((x) => !x.ended && x.lastSeen && Date.now() - new Date(x.lastSeen) < 2 * 3600e3);
const workOf = (w) => { const ids = Array.isArray(w) ? w : w ? [w] : []; return ids.map((id) => st.tasks.find((k) => k.id === id)?.title ?? id).join(', '); };
function sessionsCard(card) {
  const live = liveSessions();
  const lines = live.map((x) => { const w = workOf(x.working); return `<span>${pill('doing', x.kind === 'hourly' ? 'Hourly check' : (x.where ?? 'Claude'))} ${x.kind === 'hourly' ? 'last ran ' + esc(fmtDate(x.lastSeen)) : esc(x.name ?? x.id)}${w ? ' · ' + esc(w) : ''}</span>`; });
  return card('box', live.length ? 'g' : '', 'Sessions', live.length ? `${live.length} working from the board` : 'None signed in right now', lines.length ? lines : ['<span>Sessions sign in here when they start work from the board.</span>']);
}
function renderLive() {
  const live = liveSessions();
  $('live').hidden = !live.length;
  $('live').innerHTML = live.length ? `<b>Working now</b>${live.map((x) => { const w = workOf(x.working); return `<div class="s"><i aria-hidden="true"></i><div>${esc(x.kind === 'hourly' ? 'Hourly check' : (x.name ?? x.id))}<small>${esc(x.kind === 'hourly' ? 'last ran ' + fmtDate(x.lastSeen) : (w || x.where || ''))}</small></div></div>`; }).join('')}` : '';
}
function renderNow() {
  const n = st.now; renderLive();
  if (!n) { $('now').innerHTML = '<p class="note">No status yet.</p>'; return; }
  const card = (icon, g, t, s, lines) => `<div class="node"><div class="nb"><span class="ni ${g}">${ic(icon)}</span><div><b>${esc(t)}</b><small>${esc(s)}</small></div></div><div class="nf">${lines.join('')}</div></div>`;
  $('now').innerHTML = [
    card('box', 'g', 'Being built', `${(n.building ?? []).length} in progress`, (n.building ?? []).map((b) => `<span>${pill('doing', b.where ?? 'Mac')} ${esc(b.text)}</span>`).concat((n.building ?? []).length ? [] : ['<span>Nothing in progress</span>'])),
    card('rocket', '', 'Last release', n.lastRelease ? `${esc(fmtDate(n.lastRelease.date))} · ${esc(n.lastRelease.commit)}` : '—', n.lastRelease ? [`<span>${esc(n.lastRelease.what)}</span>`] : []),
    card('pulse', (n.site ?? n.beta)?.state === 'ok' ? '' : 'w', (n.site?.label ?? 'The live site'), (n.site ?? n.beta)?.checked ? `checked ${esc(fmtDate((n.site ?? n.beta).checked))}` : '', [`<span>${pill((n.site ?? n.beta)?.state ?? 'wait', (n.site ?? n.beta)?.state === 'ok' ? 'Healthy' : 'Needs a look')} ${esc((n.site ?? n.beta)?.text)}</span>`]),
    sessionsCard(card),
    ...((n.extra ?? []).map((x) => card(x.icon ?? 'box', '', x.title, x.subtitle ?? '', (x.lines ?? []).map((s) => `<span>${pill(s.state, s.label)} ${esc(s.text)}</span>`)))),
  ].join('');
  const fb = n.feedback;
  $('fbnew').innerHTML = fb && fb.count ? ` · ${fbLink(pill('wait', `New feedback ${Number(fb.count)}`), null, `Counted at the last board check${fb.checked ? ` at ${fmtDate(fb.checked)}` : ''}. Claude acts on notes only when you ask.`)}` : '';
  $('nowline').hidden = !n.line; $('nowline').textContent = n.line ?? '';
  // checkedAt is written by every run of the hourly check; over 2 hours old means the check may be off.
  const stale = n.checkedAt && Date.now() - new Date(n.checkedAt) > 2 * 3600e3;
  $('stamp').textContent = [n.updated ? `Updated ${fmtDate(n.updated)}` : '', n.checkedAt ? `checked ${fmtDate(n.checkedAt)}` : ''].filter(Boolean).join(' · ');
  $('stamp').classList.toggle('stale', false); void stale; // no warning: a board may have no hourly check (2.3.3)
}

// ---- Today ----
// Needs-you tiles open (a native details) to show the full text, links and details; their state survives re-renders.
const openQ = new Set();
document.addEventListener('toggle', (e) => { const d = e.target; if (d?.classList?.contains('qd')) d.open ? openQ.add(d.dataset.qk) : openQ.delete(d.dataset.qk); }, true);
const chev = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>';
function renderToday() {
  const items = needsList();
  $('n-needs').textContent = items.length;
  $('h-today').textContent = items.length ? `${items.length} thing${items.length === 1 ? '' : 's'} need${items.length === 1 ? 's' : ''} you` : 'Nothing needs you right now';
  const typed = Object.fromEntries([...document.querySelectorAll('#queue [data-rin]')].filter((i) => i.value).map((i) => [i.dataset.rin, i.value]));
  // key: tile id; preview: plain text shown closed (no links inside the summary); full: what opens; below: always shown (answer box); actions: buttons.
  const qi = ({ key: tileId, head, title, preview, full, below = '', actions = '', open }) => `<article class="card qi" data-box><details class="qd" data-qk="${esc(tileId)}" ${openQ.has(tileId) ? 'open' : ''}><summary>${head}<h3>${esc(title)}</h3>${preview ? `<p class="ex">${esc(preview)}</p>` : ''}${full ? `<span class="tog">${chev}</span>` : ''}</summary>${full ? `<div class="full">${full}</div>` : ''}</details>${below}<div class="row">${actions}<button type="button" class="lnk" data-go="${esc(open)}">Open →</button><span class="msg bm" role="status"></span></div></article>`;
  const dl = (rows) => { const r = rows.filter(([, v]) => v != null && String(v).trim() !== ''); return r.length ? `<dl>${r.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${linkify(v)}</dd>`).join('')}</dl>` : ''; };
  $('queue').innerHTML = items.length ? items.map(safe((it) => {
    if (it.kind === 'dec') { const d = it.d, f = nFiles(d) || Number(d.feedback?.attachments) || 0;
      const head = `<div class="h">${pill('wait', needsOk(d) ? (st.owner ? 'Needs your OK' : 'Waiting for the owner’s OK') : 'Decision')}<span class="code">${esc(d.code)}</span><span>${esc(fmtDate(d.raised))}</span>${d.feedback ? `<span>· from feedback #${esc(d.feedback.id)}${d.feedback.from ? ` (${esc(d.feedback.from)})` : ''}</span>` : ''}${f ? `<span class="files">· ${f} file${f === 1 ? '' : 's'}</span>` : ''}</div>`;
      const sug = String(d.suggestion ?? '').match(/^\s*(\w+)\b/)?.[1];
      const acts = needsOk(d) ? (st.owner && st.writer ? `<button type="button" class="btn primary" data-ok="${esc(d.code)}">OK, go ahead</button>` : '')
        : st.writer ? (d.options ?? []).slice(0, 3).map((o) => `<button type="button" class="btn${optKey(o) === sug ? ' primary' : ''}" data-qpick="${esc(d.code)}" data-opt="${esc(optKey(o))}" title="${esc(o.detail ?? '')}">${esc(optKey(o))} · ${esc(String(o.label).slice(0, 60))}${optKey(o) === sug ? ' ✓ suggested' : ''}</button>`).join('') : '';
      const opts = (d.options ?? []).length ? `<ul class="opts">${d.options.map((o) => `<li><b>${esc(optKey(o))}</b> · ${linkify(o.label)}${o.detail ? ` <span class="msg">· ${linkify(o.detail)}</span>` : ''}</li>`).join('')}</ul>` : '';
      const full = `${d.context ? `<p>${linkify(d.context)}</p>` : ''}${attHtml(d)}${opts}${d.suggestion ? `<div class="sug">Claude suggests: ${linkify(d.suggestion)}</div>` : ''}${needsOk(d) ? `<div class="out"><b>${esc(who(d))}:</b> ${linkify([picksOf(d).join(', '), d.answer].filter(Boolean).join(' · '))}</div>` : ''}`;
      return qi({ key: 'd:' + d.code, head, title: d.title, preview: d.context, full, actions: acts, open: 'decisions:' + d.code }); }
    if (it.kind === 'idea') { const i = it.i, ops = i.options ?? [], sug = ideaSug(i);
      const head = `<div class="h">${pill('wait', 'Idea: options ready')}${i.code ? `<span class="code">${esc(i.code)}</span>` : ''}<span>${ops.length} option${ops.length === 1 ? '' : 's'}${i.session ? ' from ' + esc(i.session) : ''}</span></div>`;
      const full = `<p>${linkify(i.text)}</p><ul class="opts">${ops.map((o) => `<li><b>${esc(optKey(o))}</b> · ${linkify(o.label)}${o.detail ? ` <span class="msg">· ${linkify(o.detail)}</span>` : ''}${optKey(o) === sug ? ' <span class="badge-sug">Claude suggests</span>' : ''}</li>`).join('')}</ul>`;
      return qi({ key: 'i:' + i.id, head, title: ideaTitle(i), preview: i.text, full, actions: `<button type="button" class="btn primary" data-go="ideas:${esc(i.id)}">See the options and choose</button>`, open: 'ideas:' + i.id }); }
    if (it.kind === 'req') { const r = it.r;
      const head = `<div class="h">${pill('bad', 'Claude asks you')}<span>${esc(fmtDate(r.at || r.created))}</span>${r.session ? `<span>· ${esc(r.session)}</span>` : ''}</div>`;
      const full = `${r.reply ? `<p><b>Claude:</b> ${linkify(r.reply)}</p>` : ''}<p><b>${esc(r.by ?? 'You')}:</b> ${linkify(r.text)}</p>${attHtml(r)}`;
      const below = st.writer ? `<div class="replyrow"><input type="text" data-rin="${esc(r.id)}" placeholder="Answer Claude" aria-label="Answer Claude about ${esc(reqTitle(r))}"><button type="button" class="btn sm primary" data-rreply="${esc(r.id)}">Send</button></div>` : '';
      return qi({ key: 'r:' + r.id, head, title: reqTitle(r), preview: r.reply || r.text, full, below, open: 'requests:' + r.id }); }
    const r = it.r, c = st.calls?.[r.id];
    const head = `<div class="h">${pill('bad', r.sev)}<span class="code">${esc(r.id)}</span><span>${esc(r.area ?? '')}</span>${c?.proposed ? `<span>· Claude suggests: ${esc(CALLS[c.proposed] ?? c.proposed)}</span>` : ''}</div>`;
    const acts = st.writer ? Object.entries(CALLS).map(([k, l]) => `<button type="button" class="btn${c?.proposed === k ? ' primary' : ''}" data-fcall="${esc(r.id)}" data-k="${k}">${esc(l)}</button>`).join('') : '';
    const full = `${c?.proposed && c.why ? `<div class="sug">Claude suggests ${esc(CALLS[c.proposed] ?? c.proposed)}: ${linkify(c.why)}</div>` : ''}${dl([['Status', r.status], ...FIELDS.map(([k, l]) => [l, r[k]])])}${attHtml({ attachments: [...(Array.isArray(r.attachments) ? r.attachments : []), ...(Array.isArray(c?.attachments) ? c.attachments : [])], picture: r.picture || c?.picture })}`;
    return qi({ key: 'f:' + r.id, head, title: r.title ?? r.id, preview: r.actual || r.impact || '', full, actions: acts, open: 'quality:' + r.id });
  })).join('') : '<p class="note">Nothing needs you. Claude is on it.</p>';
  for (const [id, v] of Object.entries(typed)) { const i = document.querySelector(`#queue [data-rin="${CSS.escape(id)}"]`); if (i) i.value = v; }
  renderFeed();
}
function renderFeed() {
  const ev = [];
  st.releases.forEach((r) => { const t = toMs(r.at || r.date); if (t) ev.push({ t, text: `Released: ${relParts(r).head}`, who: 'release' }); });
  st.decisions.forEach((d) => {
    const done = toMs(d.doneAt), ans = toMs(d.answeredAt), raised = toMs(d.raisedAt || d.raised);
    if (done) ev.push({ t: done, text: `${d.code} done: ${d.outcome || d.result || d.title}`, who: 'decision' });
    else if (ans) ev.push({ t: ans, text: `${d.code} answered: ${d.title}`, who: d.byOwner === false ? 'a teammate' : 'you' });
    if (raised && d.status === 'open') ev.push({ t: raised, text: `New decision ${d.code}: ${d.title}`, who: 'Claude' });
  });
  st.requests.forEach((r) => { const a = toMs(r.at || r.created), dn = toMs(r.doneAt);
    if (dn) ev.push({ t: dn, text: `Done: ${reqTitle(r)}`, who: 'request' });
    if (a) ev.push({ t: a, text: `${r.by === 'On the board' ? 'You asked' : 'Asked'}: ${reqTitle(r)}`, who: r.by ?? 'request' }); });
  (st.ideas ?? []).forEach((i) => { const r = toMs(i.readyAt), a = toMs(i.at); if (r) ev.push({ t: r, text: `Options ready for your idea: ${ideaTitle(i)}`, who: i.session ?? 'Claude' }); else if (a) ev.push({ t: a, text: `New idea: ${ideaTitle(i)}`, who: i.by ?? 'you' }); });
  st.tasks.forEach((t) => { if (listOf(t) === 'done') { const u = toMs(t.updated); if (u) ev.push({ t: u, text: `Done: ${t.title}`, who: t.claimedBy ?? 'work' }); } });
  ev.sort((a, b) => b.t - a.t);
  const now = Date.now(), fresh = ev.filter((e) => e.t > lastSeen && e.t <= now + 3600e3).slice(0, 10);
  const when = (t) => { const d = new Date(t), n = new Date(); return d.toDateString() === n.toDateString() ? `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}` : `${d.getDate()} ${MONS[d.getMonth()]}`; };
  const row = (e) => `<div class="fe"><time>${esc(when(e.t))}</time><div>${esc(String(e.text).slice(0, 160))}<small>${esc(e.who)}</small></div></div>`;
  $('feed').innerHTML = fresh.length ? fresh.map(row).join('') : `<p class="msg" style="margin:0">Nothing new since ${esc(fmtDate(new Date(lastSeen).toISOString()))}.</p>${ev.length ? `<div class="earlier">Earlier</div>${ev.slice(0, 5).map(row).join('')}` : ''}`;
}

// ---- Decisions ----
let userNs = null;
const needsOk = (d) => d.status === 'answered' && d.byOwner === false && !d.okAt;
const who = (d) => !d.answeredBy || d.answeredBy === st.me ? 'Your answer' : `Answer from ${st.names[d.answeredBy] || 'a teammate'}`;
async function loadNames() {
  const miss = [...new Set(st.decisions.map((d) => d.answeredBy).filter((i) => i && !(i in st.names)))];
  if (!miss.length || !userNs?.profiles) return;
  miss.forEach((i) => { st.names[i] = ''; });
  try { const ps = await userNs.profiles(miss); miss.forEach((i) => { st.names[i] = ps?.[i]?.name || ''; }); renderDecisions(); } catch {}
}
// One card with odd data never blanks a whole list.
const safe = (f) => (x) => { try { return f(x); } catch (e) { console.error('Control Room card', x?.code ?? x?.id ?? x?.d?.code ?? x?.r?.id, e); return `<div class="card"><p class="msg" style="padding:10px 14px;margin:0">${esc(x?.code ?? x?.id ?? '')} couldn’t be shown. Claude will fix its data.</p></div>`; } };
// `picked` is normally a list of option keys; older or hand-written answers store one text ("2", "other: …").
const picksOf = (d) => Array.isArray(d.picked) ? d.picked.map(String) : d.picked != null && d.picked !== '' ? [String(d.picked)] : [];
const decState = (d) => d.status === 'done' ? ['done', 'Done'] : needsOk(d) ? ['wait', st.owner ? 'Needs your OK' : 'Waiting for the owner’s OK'] : d.status === 'answered' ? ['doing', 'Answered'] : ['open', 'Waiting on you'];
function decInner(d) {
  const dr = drafts[d.code] ??= { pick: new Set(picksOf(d)), note: d.answer ?? '' };
  const done = d.status === 'done' || d.status === 'answered';
  const opts = (d.options ?? []).map((o) => `<li><button type="button" class="opt" data-dec="${esc(d.code)}" data-opt="${esc(optKey(o))}" aria-pressed="${dr.pick.has(optKey(o))}" ${done ? 'disabled' : ''}><span class="k">${esc(optKey(o))}</span><span>${esc(o.label)}${o.detail ? ` <span class="msg">· ${esc(o.detail)}</span>` : ''}</span></button></li>`).join('');
  return `${d.context ? `<p class="ctx" style="white-space:pre-line">${linkify(d.context)}</p>` : ''}${d.feedback ? `<p class="msg" style="margin:0">${fbLink(`From feedback #${esc(d.feedback.id)}`, d.feedback.id)}${d.feedback.from ? ` · ${esc(d.feedback.from)}` : ''}${d.feedback.date ? `, ${esc(d.feedback.date)}` : ''}${Number(d.feedback.attachments) > 0 ? ` · 📎 ${Number(d.feedback.attachments)} attachment${Number(d.feedback.attachments) === 1 ? '' : 's'}` : ''}</p>` : ''}${attHtml(d)}${opts && !done ? `<ul class="opts">${opts}</ul>` : ''}${d.suggestion && !done ? `<div class="sug">Claude suggests: ${esc(d.suggestion)}</div>` : ''}
    ${done ? `<div class="out"><b>${d.status === 'done' ? 'Outcome' : esc(who(d))}:</b>${d.status === 'done' && d.answeredBy && d.answeredBy !== st.me ? ` <span class="msg">(${esc(who(d).replace('Answer from ', 'answered by '))})</span>` : ''} ${esc(d.outcome || d.result || [picksOf(d).join(', '), d.answer].filter(Boolean).join(' · '))}</div>` : st.writer ? `<textarea data-note="${esc(d.code)}" aria-label="Note for ${esc(d.code)}" placeholder="Anything to add (optional)">${esc(dr.note)}</textarea><div class="row"><button type="button" class="btn primary" data-save="${esc(d.code)}">Save answer</button><span class="msg" id="m-${esc(d.code)}"></span></div>` : ''}${needsOk(d) && st.owner ? `<div class="row"><button type="button" class="btn primary" data-ok="${esc(d.code)}">OK, go ahead</button><span class="msg" id="ok-${esc(d.code)}"></span></div>` : ''}`;
}
function decLists() {
  const waiting = openDecsList().sort((a, b) => (a.num ?? 0) - (b.num ?? 0));
  // Newest first by number: `raised` may be written as text ("8 Dec"), which doesn't sort as a date.
  const newest = (a, b) => (Number(b.num) || 0) - (Number(a.num) || 0) || String(b.code ?? '').localeCompare(String(a.code ?? ''), undefined, { numeric: true });
  const rest = st.decisions.filter((d) => !waiting.includes(d));
  // In progress: answered, Claude still acting on it. Done: finished (or anything older without a status).
  const progress = rest.filter((d) => d.status === 'answered').sort(newest), done = rest.filter((d) => d.status !== 'answered').sort(newest);
  return { waiting, progress, done, decided: [...progress, ...done] };
}
// When a decision last moved, for grouping: done, answered, then raised.
const decWhen = (d) => toMs(d.doneAt) || toMs(d.answeredAt) || toMs(d.raisedAt || d.raised);
const decGroup = (t) => { if (!t) return 'Older'; const now = new Date(), d = new Date(t), day = 864e5;
  if (d.toDateString() === now.toDateString()) return 'Today';
  if (now - d < 7 * day) return 'This week';
  if (d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear()) return 'Earlier this month';
  return 'Older'; };
function renderDecisions() {
  const typedNotes = Object.fromEntries([...document.querySelectorAll('[data-note]')].map((i) => [i.dataset.note, i.value]));
  for (const [k, v] of Object.entries(typedNotes)) { if (drafts[k]) drafts[k].note = v; }
  const { waiting, progress, done } = decLists();
  if (st.dtab === 'decided') st.dtab = 'done';
  // Opens on Waiting on you when something waits, else In progress, else Done, until the viewer picks a tab.
  if (!st.dtabSet) st.dtab = waiting.length ? 'waiting' : progress.length ? 'progress' : 'done';
  $('dtabs').innerHTML = [['waiting', 'Waiting on you', waiting.length], ['progress', 'In progress', progress.length], ['done', 'Done', done.length]].map(([k, l, n]) => `<button type="button" class="tab" role="tab" data-dtab="${k}" aria-selected="${st.dtab === k}">${l}<span class="c">${n}</span></button>`).join('');
  const words = st.dq.trim().toLowerCase().split(/\s+/).filter(Boolean);
  let rows = st.dtab === 'waiting' ? waiting : st.dtab === 'progress' ? progress : done;
  if (words.length) rows = st.decisions.filter((d) => { const hay = `${d.code} ${d.title ?? ''} ${d.context ?? ''} ${d.outcome ?? ''}`.toLowerCase(); return words.every((w) => hay.includes(w)); }).sort((a, b) => (Number(b.num) || 0) - (Number(a.num) || 0));
  if (!rows.some((d) => d.code === st.dec)) st.dec = rows[0]?.code ?? null;
  const emptyWaiting = !words.length && st.dtab === 'waiting' && !rows.length;
  const shown = rows.slice(0, st.dlimit);
  const item = (d) => { const [s, l] = decState(d); return `<button type="button" class="di" data-dsel="${esc(d.code)}" aria-current="${st.dec === d.code}"><span class="h"><span class="code">${esc(d.code)}</span><span>${esc(fmtDate(d.doneAt || d.answeredAt || d.raised))}</span>${nFiles(d) ? '<span>📎</span>' : ''}${pill(s, l)}</span><b>${esc(d.title)}</b></button>`; };
  let last = null;
  const grouped = st.dtab === 'waiting' || words.length ? shown.map(safe(item)) : shown.map(safe((d) => { const g = decGroup(decWhen(d)); const h = g !== last ? `<p class="dgrp">${esc(g)}</p>` : ''; last = g; return h + item(d); }));
  $('dlist').innerHTML = emptyWaiting
    ? `<div class="card" style="padding:14px 16px;display:grid;gap:8px"><b style="font-weight:500">Nothing is waiting on you.</b><span class="msg">${progress.length} in progress (Claude is acting on your answers) · ${done.length} done.</span>${[...progress, ...done].slice(0, 5).length ? `<span class="msg" style="margin-top:4px">Latest:</span>${[...progress, ...done].sort((a, b) => decWhen(b) - decWhen(a)).slice(0, 5).map(safe(item)).join('')}` : ''}</div>`
    : grouped.length ? grouped.join('') : `<p class="note">${words.length ? 'No decision matches.' : st.dtab === 'progress' ? 'Nothing in progress: every answer has been acted on.' : 'No decisions yet.'}</p>`;
  $('dmore').innerHTML = rows.length > st.dlimit ? `<button type="button" class="btn" data-dmore>Show ${Math.min(30, rows.length - st.dlimit)} more (${rows.length - st.dlimit} left)</button>` : '';
  const d = emptyWaiting ? null : st.decisions.find((x) => x.code === st.dec);
  $('ddetail').hidden = !d;
  if (!d) $('ddetail').style.marginTop = '0px';
  if (d) { $('ddetail').innerHTML = safe((d) => { const [s, l] = decState(d); return `<div class="dhd">${pill(s, l)}<span class="code">${esc(d.code)}</span><span>raised ${esc(fmtDate(d.raised))}</span>${d.answeredAt ? `<span>· answered ${esc(fmtDate(d.answeredAt))}</span>` : ''}${d.doneAt ? `<span>· done ${esc(fmtDate(d.doneAt))}</span>` : ''}</div><h2>${esc(d.title)}</h2><div class="act">${decInner(d)}</div>`; })(d); }
  loadNames(); renderMenu(); renderToday();
  if (parseFloat($('ddetail').style.marginTop) > 0) requestAnimationFrame(() => alignDetail(false));
}
// Line the details box up with the decision clicked in the list (side by side), or bring it into view when the layout stacks.
function alignDetail(scroll) {
  const dd = $('ddetail'), btn = st.dec && document.querySelector(`[data-dsel="${CSS.escape(st.dec)}"]`);
  if (dd.hidden) { dd.style.marginTop = '0px'; return; }
  const stacked = getComputedStyle(dd.parentElement).gridTemplateColumns.split(' ').length < 2;
  if (stacked) { dd.style.marginTop = '0px'; if (scroll) dd.scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
  if (!btn) { dd.style.marginTop = '0px'; return; }
  const off = Math.max(0, btn.getBoundingClientRect().top - $('dlist').getBoundingClientRect().top);
  dd.style.marginTop = off + 'px';
  if (scroll) { const r = dd.getBoundingClientRect(); if (r.top < 70 || r.top > window.innerHeight - 120) dd.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
}

// ---- Clean-up (2.3.2): done items can be deleted for good, one at a time or all older than 30 days. Decisions are never deleted here.
const oldDays = 30;
const isOld = (d) => { const t = toMs(d); return !!t && Date.now() - t > oldDays * 864e5; };
const bulkHtml = (col, n, what) => `<div class="row bulkdel" data-box><button type="button" class="btn sm" data-bulkdel="${col}">Delete ${what} older than ${oldDays} days (${n})</button><span class="msg bm" role="status"></span></div>`;
const bulkList = (col) => col === 'requests' ? st.requests.filter((r) => r.status === 'done' && isOld(r.doneAt || r.repliedAt || r.at || r.created))
  : col === 'tasks' ? st.tasks.filter((t) => listOf(t) === 'done' && isOld(t.updated))
  : (st.ideas ?? []).filter((i) => ['done', 'notnow'].includes(i.status) && isOld(i.notNowAt || i.readyAt || i.at));
// ---- Requests ----
const REQLABEL = { new: 'New, waiting for the next board check', seen: 'Seen', doing: 'In progress', done: 'Done', 'needs-you': 'Claude asks you' };
const reqTitle = (r) => r.title || (String(r.text ?? '').length > 110 ? String(r.text).slice(0, 107).trimEnd() + '…' : String(r.text ?? ''));
const openReq = new Set();
function renderRequests() {
  document.querySelectorAll('details.req').forEach((d) => { d.open ? openReq.add(d.dataset.id) : openReq.delete(d.dataset.id); });
  const typed = Object.fromEntries([...document.querySelectorAll('#reqs [data-rin]')].filter((i) => i.value).map((i) => [i.dataset.rin, i.value]));
  const rs = [...st.requests].sort((a, b) => toMs(b.at || b.created) - toMs(a.at || a.created) || String(b.at ?? '').localeCompare(String(a.at ?? '')));
  const label = REQLABEL;
  const open = rs.filter((r) => r.status !== 'done'), done = rs.filter((r) => r.status === 'done');
  $('rtabs').innerHTML = [['open', 'Open', open.length], ['done', 'Done', done.length]].map(([k, l, n]) => `<button type="button" class="tab" role="tab" data-rtab="${k}" aria-selected="${st.rtab === k}">${l}<span class="c">${n}</span></button>`).join('');
  const card = (r) => `<details class="card req" data-id="${esc(r.id)}" ${openReq.has(r.id) || r.status === 'needs-you' ? 'open' : ''} data-box><summary>${pill(r.status, label[r.status] ?? r.status)}<span class="rt">${esc(reqTitle(r))}</span><span class="msg">${esc(fmtDate(r.at || r.created))}</span></summary>
    <div class="thread"><div class="bub me"><small>${esc(r.by ?? 'You')}</small>${linkify(r.text)}</div>${attHtml(r)}${r.reply ? `<div class="bub cl"><small>Claude${r.session ? ' · ' + esc(r.session) : ''}</small>${linkify(r.reply)}</div>` : ''}</div>
    ${r.status === 'needs-you' && st.writer ? `<div class="replyrow"><input type="text" data-rin="${esc(r.id)}" placeholder="Answer Claude" aria-label="Answer Claude"><button type="button" class="btn sm primary" data-rreply="${esc(r.id)}">Send</button></div><span class="msg bm" role="status"></span>` : ''}${r.status === 'done' && st.writer ? `<div class="row"><button type="button" class="btn sm" data-del="requests/${esc(r.id)}" data-what="this request">Delete</button></div><span class="msg bm" role="status"></span>` : ''}</details>`;
  const rows = st.rtab === 'open' ? open : done;
  const oldDone = done.filter((r) => isOld(r.doneAt || r.repliedAt || r.at || r.created)).length;
  $('reqs').innerHTML = (st.rtab === 'done' && st.writer && oldDone ? bulkHtml('requests', oldDone, 'done requests') : '') + (rows.length ? rows.map(safe(card)).join('') : `<p class="note">${st.rtab === 'open' ? (rs.length ? 'Nothing open. Everything you asked is done.' : 'No requests yet.') : 'Nothing done yet.'}</p>`);
  for (const [id, v] of Object.entries(typed)) { const i = document.querySelector(`#reqs [data-rin="${CSS.escape(id)}"]`); if (i) i.value = v; }
  renderMenu(); renderToday();
}

// ---- Work ----
function taskHtml(t) {
  const here = listOf(t);
  return `<details class="card task" data-id="${esc(t.id)}" ${openTasks.has(t.id) ? 'open' : ''}><summary>${pill(here === 'done' ? 'done' : here === 'now' ? 'doing' : here === 'waiting' ? 'wait' : 'open', whoOf(t) || (here === 'now' ? (t.claimedBy ? 'Claude · ' + t.claimedBy : 'Claude') : here === 'done' ? 'Done' : 'To do'))}<span class="tt">${esc(t.title)}${t.suggest && here !== 'done' ? ' <span class="chipnew">suggestion</span>' : ''}</span><span class="who">${esc(fmtDate(t.updated))}</span></summary>${t.detail ? `<div class="body">${esc(t.detail)}</div>` : ''}${attHtml(t) ? `<div class="body">${attHtml(t)}</div>` : ''}${taskActions(t)}</details>`;
}
let openTasks = new Set();
function renderTasks() {
  openTasks = new Set([...document.querySelectorAll('details.task[open]')].map((d) => d.dataset.id));
  const typed = Object.fromEntries([...document.querySelectorAll('[data-taskask]')].filter((i) => i.value).map((i) => [i.dataset.taskask, i.value]));
  const focused = document.activeElement?.dataset?.taskask;
  const q = st.q.trim().toLowerCase();
  const sorted = (rows, k) => rows.sort(k === 'done' ? (a, b) => toMs(b.updated) - toMs(a.updated) : (a, b) => (a.order ?? 999) - (b.order ?? 999) || toMs(b.updated) - toMs(a.updated));
  if (q) {
    const rows = st.tasks.filter((t) => `${t.title} ${t.detail ?? ''}`.toLowerCase().includes(q));
    $('board').innerHTML = `<p class="msg">${rows.length} card${rows.length === 1 ? '' : 's'} match “${esc(st.q)}”.</p><div class="tasks">${rows.length ? sorted(rows, 'now').map(safe(taskHtml)).join('') : '<p class="note">Nothing matches.</p>'}</div>`;
  } else {
    $('board').innerHTML = `<div class="board">${LISTS.map(([k, l]) => { const rows = sorted(st.tasks.filter((t) => listOf(t) === k), k); const lim = st.wall[k] ? rows.length : 12;
      return `<section class="col" aria-label="${esc(l)}"><h3>${esc(l)}<span>${rows.length}</span></h3>${rows.length ? rows.slice(0, lim).map(safe(taskHtml)).join('') : '<p class="msg" style="margin:4px">Nothing here.</p>'}${rows.length > lim ? `<button type="button" class="btn sm" data-wall="${k}">Show all ${rows.length}</button>` : ''}${k === 'done' && st.writer && bulkList('tasks').length ? bulkHtml('tasks', bulkList('tasks').length, 'done cards') : ''}</section>`; }).join('')}</div>`;
  }
  for (const [id, v] of Object.entries(typed)) { const i = document.querySelector(`[data-taskask="${CSS.escape(id)}"]`); if (i) i.value = v; }
  if (focused) document.querySelector(`[data-taskask="${CSS.escape(focused)}"]`)?.focus();
}
const MOVES = [['now', 'Now'], ['next', 'Next'], ['waiting', 'Waiting'], ['done', 'Done'], ['dropped', 'Not needed']];
function taskActions(t) {
  if (!st.writer) return t.suggest && listOf(t) !== 'done' ? `<div class="act"><div class="sug">Claude suggests: ${esc(t.suggest)}</div></div>` : '';
  const open = st.requests.filter((r) => r.taskId === t.id && r.status !== 'done');
  const acts = (t.actions ?? []).slice(0, 4).map((a, i) => `<button type="button" class="btn sm ${i ? '' : 'primary'}" data-tact="${esc(t.id)}" data-i="${i}">${esc(a.label)}</button>`).join('');
  const here = listOf(t);
  return `<div class="act">
    ${t.suggest && here !== 'done' ? `<div class="sug">Claude suggests: ${esc(t.suggest)}</div>` : ''}
    ${acts ? `<div class="row">${acts}</div>` : ''}
    ${open.length ? `<div class="hasreq">${open.length === 1 ? 'A request about this is with Claude' : `${open.length} requests about this are with Claude`}: ${esc(String(open[0].text).slice(0, 90))}</div>` : ''}
    <div class="askrow"><input type="text" data-taskask="${esc(t.id)}" placeholder="Ask Claude about this, or tell it what to do" aria-label="Ask Claude about ${esc(t.title)}"><button type="button" class="btn sm" data-tsend="${esc(t.id)}">Send</button></div>
    <div class="moves"><span>Move to</span>${MOVES.filter(([k]) => k !== here).map(([k, l]) => `<button type="button" class="btn sm" data-tmove="${esc(t.id)}" data-to="${k}">${l}</button>`).join('')}${here === 'done' ? `<button type="button" class="btn sm" data-del="tasks/${esc(t.id)}" data-what="this card" style="margin-left:auto">Delete</button>` : ''}</div>
    <div class="msg" id="tm-${esc(t.id)}"></div>
  </div>`;
}
async function sendRequest(text, extra) {
  const id = 'r' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5);
  await db.doc('requests/' + id).set({ text, status: 'new', by: 'On the board', at: new Date().toISOString(), ...extra });
}

// ---- Quality, findings, releases, links ----
function renderQuality() {
  const q = st.quality; if (!q) { $('scores').innerHTML = '<p class="note">No QA run yet.</p>'; return; }
  $('q-run').textContent = `${q.run} · ${q.date}`;
  $('scores').innerHTML = (q.scores ?? []).map((s) => `<div class="sc"><span>${esc(s.area)}</span><span class="bar" role="img" aria-label="${esc(s.area)} ${s.now} of 10"><span style="width:${Math.max(0, Math.min(10, Number(s.now))) * 10}%"></span></span><span class="v">${esc(s.now)}<small>${s.was !== s.now ? ` ${s.now > s.was ? '▲' : '▼'}${esc(s.was)}` : ''}</small></span></div>`).join('');
  const h = q.history ?? []; const chartW = 300, chartH = 70, max = Math.max(1, ...h.map((x) => Math.max(x.open, x.verified)));
  const line = (k) => h.map((x, i) => `${(i / Math.max(1, h.length - 1)) * chartW},${chartH - (x[k] / max) * (chartH - 6)}`).join(' ');
  const c = q.counts ?? {};
  $('gate').innerHTML = `<div class="row">${pill(q.gate === 'GO' ? 'ok' : 'bad', `Gate: ${q.gate}`)}</div><div class="msg">${esc(q.gateWhy)}</div>
    <div class="sev">${[['Blocker', c.blocker], ['Critical', c.critical], ['Major', c.major], ['Minor', c.minor], ['Polish', c.polish], ['Question', c.question]].map(([l, v]) => `<div><b>${esc(v ?? 0)}</b>${l}</div>`).join('')}</div>
    <div class="msg">${esc(c.open)} open · ${esc(c.verified)} verified of ${esc(c.total)} findings</div>
    ${h.length > 1 ? `<div class="trend"><svg viewBox="0 0 ${chartW} ${chartH + 14}" role="img" aria-label="Open and verified findings by QA run"><polyline points="${line('open')}" fill="none" stroke="var(--warn)" stroke-width="2"/><polyline points="${line('verified')}" fill="none" stroke="var(--brandline)" stroke-width="2"/><text x="0" y="${chartH + 12}" font-size="10" fill="var(--muted)">${esc(h[0].run)}</text><text x="${chartW}" y="${chartH + 12}" font-size="10" fill="var(--muted)" text-anchor="end">${esc(h[h.length - 1].run)}</text></svg><div class="msg"><span style="color:var(--warn)">━</span> open · <span style="color:var(--brandline)">━</span> verified</div></div>` : ''}`;
}
function relParts(r) {
  let w = String(r.what ?? '').trim(); let asked = '';
  const m = w.match(/^Owner:\s*([^.]*)\.\s*/i); if (m) { asked = m[1].trim(); w = w.slice(m[0].length); }
  const items = []; let depth = 0, cur = '';
  for (let i = 0; i < w.length; i++) { const ch = w[i]; if (ch === '(') depth++; if (ch === ')') depth = Math.max(0, depth - 1);
    const brk = depth === 0 && ((ch === ';' && w[i + 1] === ' ') || (ch === '.' && w[i + 1] === ' ' && /[A-Z0-9]/.test(w[i + 2] ?? '')));
    if (brk) { items.push(cur); cur = ''; i++; } else cur += ch; }
  items.push(cur); for (let i = items.length - 1; i >= 0; i--) { items[i] = items[i].replace(/\.$/, '').trim(); if (!items[i]) items.splice(i, 1); }
  let head = items[0] ?? ''; if (head.length > 110) head = head.slice(0, 107).trimEnd() + '…';
  const c = String(r.commit ?? ''); const hash = (c.match(/[0-9a-f]{7,}/i) ?? [''])[0];
  const branch = (c.match(/(?:branch\s+)?([\w.-]+\/[\w./-]+)/) ?? ['', ''])[1];
  const pushed = /pushed/i.test(c), dirty = /uncommitted/i.test(c);
  const b = String(r.backup ?? ''); const nodb = !b || /none/i.test(b);
  const bk = nodb ? 'No database change, no backup needed' : 'Backup ' + b;
  return { asked, items, head, hash, branch, pushed, dirty, bk, nodb };
}
let openRels = new Set(), rlimit = 20;
function renderReleases() {
  openRels = new Set([...document.querySelectorAll('details.rel[open]')].map((d) => d.dataset.id));
  const MON = { Jan: 0, Feb: 1, Mar: 2, Apr: 3, May: 4, Jun: 5, Jul: 6, Aug: 7, Sep: 8, Oct: 9, Nov: 10, Dec: 11 };
  const when = (r) => { if (r.at) { const t = Date.parse(r.at); if (!isNaN(t)) return t; } const m = String(r.date ?? '').match(/(\d{1,2}) (\w{3})\w* (\d{4})(?:, (\d{1,2}):(\d{2}) ?(am|pm))?/i); if (!m) return toMs(r.date); let h = m[4] ? (+m[4] % 12) + (/pm/i.test(m[6]) ? 12 : 0) : 0; return new Date(+m[3], MON[m[2]] ?? 0, +m[1], h, m[5] ? +m[5] : 0).getTime(); };
  const all = [...st.releases].sort((a, b) => when(b) - when(a) || String(b.id ?? '').localeCompare(String(a.id ?? '')));
  const rs = all.slice(0, rlimit);
  $('rels').innerHTML = rs.length ? rs.map(safe((r) => { const p = relParts(r);
    const more = p.items.length > 1 ? `<span class="chipnew">+${p.items.length - 1} more</span>` : '';
    return `<details class="card task rel" data-id="${esc(r.id)}" ${openRels.has(r.id) ? 'open' : ''}><summary>${pill('ok', fmtDate(r.date || r.at))}<span class="tt">${esc(p.head)} ${more}</span><span class="who mono">${esc(p.hash)}</span></summary>
    <div class="act">${p.asked ? `<div class="sug">You asked: ${esc(p.asked)}</div>` : ''}<ul class="relitems">${p.items.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
    <div class="relmeta"><span><b>Commit</b> <span class="mono">${esc(p.hash || r.commit || '—')}</span>${p.dirty ? ' + uncommitted changes' : ''}</span>${p.branch ? `<span><b>Branch</b> <span class="mono">${esc(p.branch)}</span>${p.pushed ? ' · pushed' : ''}</span>` : ''}<span><b>Database</b> ${esc(p.bk)}</span></div></div></details>`; })).join('') + (all.length > rlimit ? `<button type="button" class="btn" data-rmore style="justify-self:start">Show older releases (${all.length - rlimit})</button>` : '') : '<p class="note">No releases recorded.</p>';
  renderFeed();
}
function renderLinks() { $('links').innerHTML = (st.links ?? []).length ? st.links.map((l) => `<a href="${url(l.url)}" target="_blank" rel="noopener">${esc(l.label)} ↗</a>`).join('') : '<p class="note">No links yet.</p>'; }
// QA findings (optional): the register is findings.json, published beside this page; the owner's call on a finding is
// findings/<id> in the board's database, and each call is also a request (with findingId) for the hourly check.
const QSTATUS = [['proposed', 'Claude suggests'], ['open', 'Open'], ['retest', 'Fixed, to re-test'], ['calls', 'Your calls'], ['verified', 'Verified'], ['wontfix', 'Won’t fix'], ['parked', 'Parked'], ['all', 'All']];
const SEV = ['Blocker', 'Critical', 'Major', 'Minor', 'Polish', 'Question'];
const SEVTONE = { Blocker: 'bad', Critical: 'bad', Major: 'wait', Minor: 'open', Polish: 'open', Question: 'doing' };
const CALLS = { fix: 'Fix in the next batch', later: 'Later', leave: 'Leave it (won’t fix)' };
const FIELDS = [['page', 'Where'], ['role', 'Who and screen'], ['steps', 'Steps'], ['expected', 'Expected'], ['actual', 'What happens'], ['impact', 'Why it matters'], ['rec', 'QA suggests'], ['from', 'Found in'], ['evidence', 'Evidence']];
// Parked: set aside with the work it concerns; not counted as open, back if that work returns.
const qkind = (r) => (/^verified/i.test(r.status) ? 'verified' : /won/i.test(r.status) ? 'wontfix' : /^parked/i.test(r.status) ? 'parked' : /fixed/i.test(r.status) ? 'retest' : 'open');
let qlimit = 40;
function renderFindings() {
  const F = st.findings; if (!F) { $('finds').innerHTML = `<p class="note">${st.findingsError ? 'The findings couldn’t load. Reopen the page in a minute.' : 'Loading the findings…'}</p>`; return; }
  const openIds = new Set([...document.querySelectorAll('details.finding[open]')].map((d) => d.dataset.id));
  const typed = Object.fromEntries([...document.querySelectorAll('[data-fask]')].filter((i) => i.value).map((i) => [i.dataset.fask, i.value]));
  const focused = document.activeElement?.dataset?.fask;
  const recs = F.records ?? [], calls = st.calls ?? {};
  const inTab = (r, k) => (k === 'all' ? true : k === 'calls' ? Boolean(calls[r.id]?.call) : k === 'proposed' ? Boolean(calls[r.id]?.proposed && !calls[r.id]?.call && qkind(r) === 'open') : qkind(r) === k);
  $('n-qa').textContent = recs.filter((r) => qkind(r) === 'open' || qkind(r) === 'retest').length;
  $('qtabs').innerHTML = QSTATUS.map(([k, l]) => `<button type="button" class="tab" role="tab" data-qtab="${k}" aria-selected="${st.qtab === k}">${l}<span class="c">${recs.filter((r) => inTab(r, k)).length}</span></button>`).join('');
  const sev = $('qsev').value, words = st.qq.trim().toLowerCase().split(/\s+/).filter(Boolean);
  let rows = recs.filter((r) => inTab(r, st.qtab) && (!sev || r.sev === sev));
  if (words.length) rows = rows.filter((r) => { const hay = `${r.id} ${r.title ?? ''} ${r.area} ${r.actual ?? ''} ${r.page ?? ''}`.toLowerCase(); return words.every((w) => hay.includes(w)); });
  rows.sort((a, b) => (SEV.indexOf(a.sev) - SEV.indexOf(b.sev)) || b.num - a.num);
  $('qmeta').textContent = `${rows.length} shown · QA's latest run ${F.latest ?? ''}${F.builtAt ? ` · register read ${fmtDate(F.builtAt)}` : ''}`;
  const bulk = st.qtab === 'proposed' && st.writer && rows.length ? `<div class="card" data-box style="padding:12px 14px;display:grid;gap:6px"><div class="row"><button type="button" class="btn primary" data-qaccept>Accept all ${rows.length} suggestions shown</button><span class="msg bm" id="qaccept-m" role="status"></span></div><p class="msg" style="margin:0">Use the severity filter to accept one group at a time. Open any finding to change its call first.</p></div>` : '';
  $('finds').innerHTML = bulk + (rows.length ? rows.slice(0, qlimit).map(safe((r) => {
    const c = calls[r.id], open = st.requests.filter((x) => x.findingId === r.id && x.status !== 'done');
    return `<details class="card task finding" data-id="${esc(r.id)}" ${openIds.has(r.id) ? 'open' : ''}><summary>${pill(SEVTONE[r.sev] ?? 'open', r.sev)}<span class="id">${esc(r.id)}</span><span class="tt">${esc(r.title ?? '')}</span>${c?.call ? `<span class="call">${esc(CALLS[c.call] ?? c.call)}</span>` : c?.proposed ? `<span class="call sug">Suggested: ${esc(CALLS[c.proposed] ?? c.proposed)}</span>` : ''}<span class="area">${esc(r.status)}</span></summary>
      <dl>${c?.proposed ? `<dt>Claude suggests</dt><dd><b>${esc(CALLS[c.proposed] ?? c.proposed)}</b>${c.why ? ` · ${esc(c.why)}` : ''}</dd>` : ''}<dt>Area</dt><dd>${esc(r.area)}</dd><dt>Status</dt><dd>${esc(r.status)}</dd>${FIELDS.filter(([k]) => r[k]).map(([k, l]) => `<dt>${l}</dt><dd>${esc(r[k])}</dd>`).join('')}${(r.notes ?? []).map((n) => `<dt>${esc(n.label)}</dt><dd>${esc(n.text)}</dd>`).join('')}</dl>
      <div class="act" data-box>${attHtml({ attachments: [...(Array.isArray(r.attachments) ? r.attachments : []), ...(Array.isArray(c?.attachments) ? c.attachments : [])], picture: r.picture || c?.picture })}${open.length ? `<div class="hasreq">${open.length === 1 ? 'A request about this is with Claude' : `${open.length} requests about this are with Claude`}: ${esc(open[0].text)}</div>` : ''}
        ${st.writer ? `<div class="row">${Object.entries(CALLS).map(([k, l]) => `<button type="button" class="btn sm${c?.call === k ? ' primary' : ''}" data-fcall="${esc(r.id)}" data-k="${k}" aria-pressed="${c?.call === k}">${l}</button>`).join('')}</div>
        <div class="row"><input type="text" data-fask="${esc(r.id)}" placeholder="Ask Claude about ${esc(r.id)}…" aria-label="Ask Claude about ${esc(r.id)}" style="flex:1;min-width:200px"><button type="button" class="btn sm" data-fsend="${esc(r.id)}">Send</button><span class="msg bm" id="fm-${esc(r.id)}" role="status"></span></div>` : ''}</div></details>`;
  })).join('') : '<p class="note">No finding matches.</p>');
  $('qmore').innerHTML = rows.length > qlimit ? `<button type="button" class="btn" data-qmore>Show ${Math.min(40, rows.length - qlimit)} more (${rows.length - qlimit} left)</button>` : '';
  for (const [id, v] of Object.entries(typed)) { const i = document.querySelector(`[data-fask="${CSS.escape(id)}"]`); if (i) i.value = v; }
  if (focused) document.querySelector(`[data-fask="${CSS.escape(focused)}"]`)?.focus();
  renderMenu(); renderToday();
}
const loadFindings = () => fetch('findings.json', { cache: 'no-store' }).then((r) => (r.ok ? r.json() : Promise.reject(r.status))).then((j) => { st.findings = j; $('h-qa').closest('section').hidden = false; renderFindings(); }, () => { st.findingsError = true; $('h-qa').closest('section').hidden = true; });

// ---- Search across the board ----
// ---- Ideas (ideas/<id>, see schema.md): the owner drops an idea, a session answers with options and mock-ups, the owner chooses.
const ISTAGE = [['new', 'New'], ['exploring', 'Being explored'], ['ready', 'Options ready'], ['chosen', 'Chosen'], ['notnow', 'Not now']];
const istage = (i) => (['chosen', 'building', 'done'].includes(i.status) ? 'chosen' : ['exploring', 'ready', 'notnow'].includes(i.status) ? i.status : 'new');
const ideasReady = () => (st.ideas ?? []).filter((i) => i.status === 'ready' && (i.options ?? []).length);
const ideaTitle = (i) => i.title || (String(i.text ?? '').length > 110 ? String(i.text).slice(0, 107).trimEnd() + '…' : String(i.text ?? ''));
const ideaSug = (i) => String(i.suggestion ?? '').match(/^\s*(\w+)\b/)?.[1] ?? (i.options ?? []).find((o) => o.suggested)?.key;
const ISTAT = { new: ['wait', 'New, waiting for the next board check'], exploring: ['doing', 'Being explored'], ready: ['wait', 'Options ready'], chosen: ['ok', 'Chosen'], building: ['doing', 'Being built'], done: ['ok', 'Done'], notnow: ['open', 'Not now'] };
function renderIdeas() {
  const list = [...(st.ideas ?? [])].sort((a, b) => toMs(b.readyAt || b.at) - toMs(a.readyAt || a.at));
  // Opens on the first stage that has ideas (Options ready first), until the viewer picks a tab.
  if (!st.itabSet) st.itab = ['ready', 'new', 'exploring', 'chosen', 'notnow'].find((k) => list.some((i) => istage(i) === k)) ?? 'new';
  const typed = Object.fromEntries([...document.querySelectorAll('[data-inote]')].filter((x) => x.value).map((x) => [x.dataset.inote, x.value]));
  $('itabs').innerHTML = ISTAGE.map(([k, l]) => `<button type="button" class="tab" role="tab" data-itab="${k}" aria-selected="${st.itab === k}">${l}<span class="c">${list.filter((i) => istage(i) === k).length}</span></button>`).join('');
  const rows = list.filter((i) => istage(i) === st.itab);
  const oldIdeas = ['chosen', 'notnow'].includes(st.itab) && st.writer ? bulkList('ideas').filter((i) => istage(i) === st.itab).length : 0;
  $('ideas').innerHTML = (oldIdeas ? bulkHtml('ideas', oldIdeas, st.itab === 'notnow' ? 'Not now ideas' : 'done ideas') : '') + (rows.length ? rows.map(safe((i) => {
    const [tone, lab] = ISTAT[i.status] ?? ISTAT.new, sug = ideaSug(i), ops = i.options ?? [];
    const shotOf = (o) => safeUrl(o.image) || (Array.isArray(o.attachments) ? o.attachments.map((a) => a?.kind === 'image' && safeUrl(a.url)).find(Boolean) : '') || '';
    // Picture boxes only when there is something to show: a picture or a mock-up link on some option, or mock-ups asked for.
    const boxes = !!i.mockups || ops.some((o) => shotOf(o) || safeUrl(o.mockup));
    const noShots = i.mockups && i.status === 'ready' && ops.length && !ops.some((o) => shotOf(o) || safeUrl(o.mockup));
    const opt = (o) => { const shot = shotOf(o);
      const mock = safeUrl(o.mockup), on = i.chosen?.key === o.key;
      const none = !boxes ? '' : mock ? `<a class="shot none" href="${esc(mock)}" target="_blank" rel="noopener">${esc(String(o.imageNote ?? '')) || 'Mock-up on its own page'} ↗</a>`
        : `<span class="shot none">${esc(String(o.imageNote ?? '')) || (['new', 'exploring'].includes(i.status) ? 'Mock-up coming' : 'No mock-up for this option')}</span>`;
      return `<div class="iopt${optKey(o) === sug ? ' sug' : ''}${on ? ' on' : ''}">${shot ? `<a class="shot" href="${esc(shot)}" data-zoom="${esc(shot)}" data-cap="Option ${esc(optKey(o))} · ${esc(String(o.label ?? ''))}" data-mock="${esc(mock)}" title="Open the picture"><img src="${esc(shot)}" alt="Mock-up of option ${esc(optKey(o))}" loading="lazy"></a>` : none}
        <div class="t"><span class="k">${esc(optKey(o))}</span><span>${linkify(o.label)}</span></div>${o.detail ? `<p class="d">${linkify(o.detail)}</p>` : ''}
        <div class="m">${o.cost ? `<span>${esc(o.cost)}</span>` : ''}${optKey(o) === sug ? '<span class="badge-sug" style="margin-left:auto">Claude suggests</span>' : ''}</div>
        <div class="b">${mock ? `<a class="ln" href="${esc(mock)}" target="_blank" rel="noopener">Open the mock-up ↗</a>` : ''}${i.status === 'ready' && st.writer ? `<button type="button" class="btn sm${optKey(o) === sug ? ' primary' : ''}" data-ichoose="${esc(i.id)}" data-opt="${esc(optKey(o))}">Choose this</button>` : ''}</div></div>`; };
    return `<article class="card idea" data-box data-iid="${esc(i.id)}"><div class="h">${pill(tone, lab)}${i.code ? `<span class="code">${esc(i.code)}</span>` : ''}<span>${esc(i.by ?? 'You')}, ${esc(fmtDate(i.at))}${i.session ? ` · ${esc(i.status === 'exploring' ? 'picked up by ' : 'options from ')}${esc(i.session)}` : ''}</span></div>
      <h3>${esc(ideaTitle(i))}</h3>${i.title ? `<p class="tx">${linkify(i.text)}</p>` : ''}${attHtml(i)}
      ${i.status === 'exploring' ? `<div class="ipicked">${esc(i.session ?? 'A session')} is working out the options. They appear here when ready.</div>` : ''}
      ${i.reply ? `<div class="sug">${linkify(i.reply)}</div>` : ''}
      ${noShots ? '<p class="ipicked">Mock-ups were asked for, but none were added. Ask Claude for them before you choose, or choose from the text.</p>' : ''}
      ${ops.length && i.status !== 'notnow' ? `<div class="iopts">${ops.map(opt).join('')}</div>` : ''}
      ${i.chosen ? `<div class="ipicked"><b>Chosen:</b> ${esc(optKey(i.chosen))}${i.chosen.note ? ` · with your change: ${linkify(i.chosen.note)}` : ''}${i.decision ? ` · decision ${esc(i.decision)}` : ''}${i.status === 'building' ? ' · being built' : i.status === 'done' ? ' · done' : ' · Claude picks it up at the next board check'}</div>` : ''}
      ${i.status === 'notnow' && i.notNowNote ? `<div class="ipicked"><b>Your comment:</b> ${linkify(i.notNowNote)}</div>` : ''}
      ${i.status === 'ready' && st.writer ? `<div class="ichg"><input type="text" data-inote="${esc(i.id)}" placeholder="Your comment (optional): e.g. B, but keep the chart on the Portfolio page" aria-label="Your comment on the option you choose"></div>
        <div class="ichg">${ops.map((o) => `<button type="button" class="btn${optKey(o) === sug ? ' primary' : ''}" data-ichoose="${esc(i.id)}" data-opt="${esc(optKey(o))}">Choose ${esc(optKey(o))}</button>`).join('')}<button type="button" class="btn" data-inotnow="${esc(i.id)}">Not now</button><button type="button" class="btn" data-idel="${esc(i.id)}" style="margin-left:auto">Close and delete</button></div>` : ''}
      ${['notnow', 'new', 'done'].includes(i.status) && st.writer ? `<div class="row">${i.status === 'notnow' ? `<button type="button" class="btn sm" data-ireopen="${esc(i.id)}">Bring it back</button>` : ''}<button type="button" class="btn sm" data-idel="${esc(i.id)}">Close and delete</button></div>` : ''}
      <span class="msg bm" role="status"></span></article>`;
  })).join('') : `<p class="note">${st.itab === 'ready' ? 'No options waiting for you.' : 'No ideas at this stage.'}${list.length ? ` ${list.length} idea${list.length === 1 ? ' is' : 's are'} in the other tabs.` : ''}</p>`);
  for (const [id, v] of Object.entries(typed)) { const x = document.querySelector(`[data-inote="${CSS.escape(id)}"]`); if (x) x.value = v; }
  renderMenu(); renderToday();
}
function renderSearch() {
  const words = st.gq.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const hit = (s) => { const h = String(s ?? '').toLowerCase(); return words.every((w) => h.includes(w)); };
  const res = [];
  st.decisions.forEach((d) => { if (hit(`${d.code} ${d.title} ${d.context ?? ''} ${d.outcome ?? ''}`)) res.push({ k: 'Decision', id: d.code, t: d.title, go: 'decisions:' + d.code, n: Number(d.num) || 0, s: decState(d) }); });
  st.requests.forEach((r) => { if (hit(`${r.id} ${r.title ?? ''} ${r.text ?? ''} ${r.reply ?? ''}`)) res.push({ k: 'Request', id: '', t: reqTitle(r), go: 'requests:' + r.id, n: toMs(r.at) / 1e9, s: [r.status, REQLABEL[r.status] ?? r.status] }); });
  st.tasks.forEach((t) => { if (hit(`${t.title} ${t.detail ?? ''}`)) res.push({ k: 'Work', id: '', t: t.title, go: 'work:' + t.title, n: toMs(t.updated) / 1e9, s: ['open', LISTS.find(([k]) => k === listOf(t))?.[1] ?? ''] }); });
  (st.findings?.records ?? []).forEach((r) => { if (hit(`${r.id} ${r.title ?? ''} ${r.area ?? ''}`)) res.push({ k: 'Finding', id: r.id, t: r.title ?? '', go: 'quality:' + r.id, n: r.num ?? 0, s: [SEVTONE[r.sev] ?? 'open', r.sev] }); });
  (st.ideas ?? []).forEach((i) => { if (hit(`${i.code ?? ''} ${i.title ?? ''} ${i.text ?? ''} ${(i.options ?? []).map((o) => o.label).join(' ')}`)) res.push({ k: 'Idea', id: i.code ?? '', t: ideaTitle(i), go: 'ideas:' + i.id, n: 0, s: ISTAT[i.status] ?? ISTAT.new }); });
  st.releases.forEach((r) => { if (hit(`${r.what ?? ''} ${r.commit ?? ''}`)) res.push({ k: 'Release', id: '', t: relParts(r).head, go: 'releases', n: 0, s: ['ok', fmtDate(r.date || r.at)] }); });
  const exact = res.filter((x) => x.id && x.id.toLowerCase() === st.gq.trim().toLowerCase());
  const list = [...exact, ...res.filter((x) => !exact.includes(x))].slice(0, 60);
  $('h-search').textContent = `Search: “${st.gq.trim()}”`;
  $('smeta').textContent = `${res.length} result${res.length === 1 ? '' : 's'}${res.length > 60 ? ', the first 60 shown' : ''}.`;
  $('sres').innerHTML = list.length ? list.map((x) => `<button type="button" class="sr" data-go="${esc(x.go)}"><span class="pill">${esc(x.k)}</span>${x.id ? `<span class="code">${esc(x.id)}</span>` : ''}<span class="t">${esc(x.t)}</span>${pill(x.s[0], x.s[1])}</button>`).join('') : '<p class="note">Nothing on the board matches.</p>';
}

const all = () => { renderNow(); renderDecisions(); renderIdeas(); renderRequests(); renderTasks(); renderQuality(); renderReleases(); renderLinks(); renderFindings(); renderMenu(); renderToday(); };

// ---- actions ----
async function saveDecision(code, picked, note, m) {
  if (!db) { m.textContent = 'Saving works once this page is published with its database.'; return false; }
  m.textContent = 'Saving…';
  try { await db.doc('decisions/' + code).update({ picked, answer: note, status: 'answered', answeredAt: new Date().toISOString(), answeredBy: st.me || '', byOwner: !!st.owner }); m.textContent = 'Saved. Claude picks it up at the next board check.'; return true; }
  catch (err) { m.textContent = err?.code === 'permission_denied' || st.canWrite === false ? 'You can read this board but not answer. Ask the owner to share it with you as Contributor.' : 'Not saved. Try again in a moment.'; return false; }
}
document.addEventListener('click', async (e) => {
  const z = e.target.closest('[data-zoom]');
  if (z) { e.preventDefault(); const src = safeUrl(z.dataset.zoom); if (!src) return; $('lbimg').src = src; $('lbimg').alt = z.dataset.cap || 'Picture'; $('lbcap').textContent = z.dataset.cap || ''; const mk = safeUrl(z.dataset.mock); $('lbmock').hidden = !mk; if (mk) $('lbmock').href = mk; $('lb').showModal(); return; }
  if (e.target.closest('[data-lbclose]') || e.target === $('lb')) { $('lb').close(); return; }
  const mv = e.target.closest('.mi[data-view]'); if (mv) { st.gq = ''; $('gq').value = ''; show(mv.dataset.view); return; }
  const g = e.target.closest('[data-go]'); if (g) { go(g.dataset.go); return; }
  const it = e.target.closest('[data-itab]'); if (it) { st.itab = it.dataset.itab; st.itabSet = true; renderIdeas(); return; }
  const ic_ = e.target.closest('[data-ichoose]');
  if (ic_) { const id = ic_.dataset.ichoose, pick = ic_.dataset.opt, i = st.ideas.find((x) => x.id === id), m = msgFor(ic_), note = document.querySelector(`[data-inote="${CSS.escape(id)}"]`)?.value.trim() ?? ''; if (!db || !i) return;
    // Two steps: the first click asks, so a stray click never records a choice.
    if (!ic_.dataset.sure) { m.innerHTML = `Choose option ${esc(pick)} for “${esc(ideaTitle(i))}”${note ? ' with your change' : ''}? <button type="button" class="btn sm primary" data-ichoose="${esc(id)}" data-opt="${esc(pick)}" data-sure="1">Yes, choose ${esc(pick)}</button> <button type="button" class="btn sm" data-nevermind>Cancel</button>`; m.querySelector('[data-sure]')?.focus(); return; }
    ic_.disabled = true; m.textContent = 'Saving…';
    try { const chosen = { key: pick, note, at: new Date().toISOString(), by: st.me || '' }; await db.doc('ideas/' + id).update({ status: 'chosen', chosen });
      await sendRequest(`Idea ${i.code ?? ''} "${ideaTitle(i)}": chose ${pick}${note ? ` with this change: ${note}` : ''}.`, { ideaId: id, action: 'idea-chosen' }); m.textContent = 'Chosen. Claude picks it up at the next board check.'; }
    catch { m.textContent = st.canWrite === false ? 'Only the owner can choose here.' : 'Not saved. Try again in a moment.'; ic_.disabled = false; } return; }
  if (e.target.closest('[data-nevermind]')) { const m = msgFor(e.target.closest('[data-nevermind]')); m.textContent = 'Cancelled.'; return; }
  const inn = e.target.closest('[data-inotnow]');
  if (inn) { const id = inn.dataset.inotnow, m = msgFor(inn), note = document.querySelector(`[data-inote="${CSS.escape(id)}"]`)?.value.trim() ?? ''; if (!db) return;
    // Two steps, and a typed comment is kept with the idea, so "Not now" never throws away what was written.
    if (!inn.dataset.sure) { m.innerHTML = `Put this idea in Not now${note ? ', keeping your comment' : ''}? Nothing is chosen. <button type="button" class="btn sm primary" data-inotnow="${esc(id)}" data-sure="1">Yes, not now</button> <button type="button" class="btn sm" data-nevermind>Cancel</button>`; m.querySelector('[data-sure]')?.focus(); return; }
    inn.disabled = true;
    try { await db.doc('ideas/' + id).update({ status: 'notnow', notNowAt: new Date().toISOString(), ...(note ? { notNowNote: note } : {}) }); } catch { m.textContent = 'Not saved. Try again in a moment.'; inn.disabled = false; } return; }
  const idl = e.target.closest('[data-idel]');
  if (idl) { const id = idl.dataset.idel, i = st.ideas.find((x) => x.id === id), m = msgFor(idl); if (!db || !i) return;
    if (!idl.dataset.sure) { m.innerHTML = `Close and delete “${esc(ideaTitle(i))}” for good? It leaves the board and cannot be brought back. <button type="button" class="btn sm primary" data-idel="${esc(id)}" data-sure="1">Yes, delete it</button> <button type="button" class="btn sm" data-nevermind>Cancel</button>`; m.querySelector('[data-sure]')?.focus(); return; }
    idl.disabled = true; m.textContent = 'Deleting…';
    try { await db.doc('ideas/' + id).delete(); if (i.status !== 'done') await sendRequest(`Idea ${i.code ?? ''} "${ideaTitle(i)}" closed and deleted from the board. Stop any work on it.`, { ideaId: id, action: 'idea-deleted' }); }
    catch { m.textContent = st.canWrite === false ? 'Only the owner can delete ideas.' : 'Not deleted. Try again in a moment.'; idl.disabled = false; } return; }
  const dl = e.target.closest('[data-del]');
  if (dl) { const path = dl.dataset.del, m = msgFor(dl, 'tm-' + path.split('/')[1]); if (!db) return;
    if (!dl.dataset.sure) { m.innerHTML = `Delete ${esc(dl.dataset.what || 'this')} for good? It cannot be brought back. <button type="button" class="btn sm primary" data-del="${esc(path)}" data-what="${esc(dl.dataset.what || '')}" data-sure="1">Yes, delete</button> <button type="button" class="btn sm" data-nevermind>Cancel</button>`; m.querySelector('[data-sure]')?.focus(); return; }
    dl.disabled = true; m.textContent = 'Deleting…';
    try { await db.doc(path).delete(); } catch { m.textContent = st.canWrite === false ? 'Only the owner can delete here.' : 'Not deleted. Try again in a moment.'; dl.disabled = false; } return; }
  const bd = e.target.closest('[data-bulkdel]');
  if (bd) { const col = bd.dataset.bulkdel, m = msgFor(bd), list = bulkList(col).filter((x) => col !== 'ideas' || istage(x) === st.itab); if (!db || !list.length) return;
    if (!bd.dataset.sure) { m.innerHTML = `Delete ${list.length} for good? They cannot be brought back. <button type="button" class="btn sm primary" data-bulkdel="${col}" data-sure="1">Yes, delete ${list.length}</button> <button type="button" class="btn sm" data-nevermind>Cancel</button>`; m.querySelector('[data-sure]')?.focus(); return; }
    bd.disabled = true; let n = 0;
    try { for (const x of list) { await db.doc(`${col}/${x.id}`).delete(); n++; m.textContent = `Deleting ${n} of ${list.length}…`; } m.textContent = `Deleted ${n}.`; }
    catch { m.textContent = `Deleted ${n} of ${list.length}. Try again for the rest.`; bd.disabled = false; } return; }
  const ire = e.target.closest('[data-ireopen]');
  if (ire) { const id = ire.dataset.ireopen, i = st.ideas.find((x) => x.id === id), m = msgFor(ire); if (!db || !i) return; ire.disabled = true;
    try { await db.doc('ideas/' + id).update({ status: (i.options ?? []).length ? 'ready' : 'new', notNowAt: null }); } catch { m.textContent = 'Not saved. Try again in a moment.'; ire.disabled = false; } return; }
  const ds = e.target.closest('[data-dsel]'); if (ds) { st.dec = ds.dataset.dsel; setHash(linkId(st.dec) ?? 'decisions'); renderDecisions(); document.querySelector(`[data-dsel="${CSS.escape(st.dec)}"]`)?.focus({ preventScroll: true }); alignDetail(true); return; }
  const dt = e.target.closest('[data-dtab]'); if (dt) { st.dtab = dt.dataset.dtab; st.dtabSet = true; st.dq = ''; $('dq').value = ''; st.dlimit = 30; st.dec = null; $('ddetail').style.marginTop = '0px'; renderDecisions(); return; }
  if (e.target.closest('[data-dmore]')) { st.dlimit += 30; renderDecisions(); return; }
  const rt = e.target.closest('[data-rtab]'); if (rt) { st.rtab = rt.dataset.rtab; renderRequests(); return; }
  const wa = e.target.closest('[data-wall]'); if (wa) { st.wall[wa.dataset.wall] = true; renderTasks(); return; }
  if (e.target.closest('[data-rmore]')) { rlimit += 30; renderReleases(); return; }
  if (e.target.closest('#askopen')) { $('askd').showModal(); $('ask2').focus(); return; }
  if (e.target.closest('[data-close]')) { $('askd').close(); return; }
  const qp = e.target.closest('[data-qpick]');
  if (qp) { const code = qp.dataset.qpick, m = msgFor(qp), d = st.decisions.find((x) => x.code === code);
    if (!qp.dataset.sure) { const o = (d?.options ?? []).find((x) => String(x.key) === qp.dataset.opt); m.innerHTML = `Answer ${esc(code)} with ${esc(qp.dataset.opt)}${o ? ` · ${esc(String(o.label).slice(0, 60))}` : ''}? <button type="button" class="btn sm primary" data-qpick="${esc(code)}" data-opt="${esc(qp.dataset.opt)}" data-sure="1">Yes, save</button> <button type="button" class="btn sm" data-nevermind>Cancel</button>`; m.querySelector('[data-sure]')?.focus(); return; }
    qp.disabled = true; if (await saveDecision(code, [qp.dataset.opt], '', m)) { drafts[code] = { pick: new Set([qp.dataset.opt]), note: '' }; } qp.disabled = false; return; }
  const rr = e.target.closest('[data-rreply]');
  if (rr) { const id = rr.dataset.rreply, inp = rr.parentElement.querySelector('[data-rin]'), m = msgFor(rr), r = st.requests.find((x) => x.id === id), text = inp?.value.trim();
    if (!text) { m.textContent = 'Write your answer first.'; return; } if (!db) return; rr.disabled = true; m.textContent = 'Sending…';
    try { await sendRequest(`${text} (answer to: ${reqTitle(r ?? {})})`, { replyTo: id }); inp.value = ''; m.textContent = 'Sent. Claude picks it up at the next board check.'; } catch { m.textContent = 'Not sent. Try again in a moment.'; } finally { rr.disabled = false; } return; }
  const ok = e.target.closest('[data-ok]');
  if (ok) { const code = ok.dataset.ok, m = msgFor(ok, 'ok-' + code); if (!db) return; ok.disabled = true; m.textContent = 'Saving…';
    try { await db.doc('decisions/' + code).update({ okAt: new Date().toISOString(), okBy: st.me || '' }); m.textContent = 'OK given. Claude acts on it at the next board check.'; } catch { m.textContent = 'Not saved. Try again in a moment.'; ok.disabled = false; } return; }
  const qt = e.target.closest('[data-qtab]'); if (qt) { st.qtab = qt.dataset.qtab; qlimit = 40; renderFindings(); return; }
  if (e.target.closest('[data-qmore]')) { qlimit += 40; renderFindings(); return; }
  const qa = e.target.closest('[data-qaccept]');
  if (qa) { const m = msgFor(qa, 'qaccept-m'), calls = st.calls ?? {}, sev = $('qsev').value;
    const ids = (st.findings?.records ?? []).filter((r) => calls[r.id]?.proposed && !calls[r.id]?.call && qkind(r) === 'open' && (!sev || r.sev === sev)).map((r) => r.id);
    if (!db || !ids.length) return; qa.disabled = true; let done = 0;
    try { for (const id of ids) { await db.doc('findings/' + id).set({ ...calls[id], call: calls[id].proposed, at: new Date().toISOString() }); done++; m.textContent = `Saving ${done} of ${ids.length}…`; }
      await sendRequest(`Accepted Claude's suggested calls on ${ids.length} findings: ${ids.join(', ')}`, { action: 'bulk-calls', findingIds: ids }); m.textContent = `Saved ${ids.length}. Claude picks them up at the next board check.`; }
    catch { m.textContent = `Saved ${done} of ${ids.length}. Try again for the rest.`; qa.disabled = false; } return; }
  const fc = e.target.closest('[data-fcall]');
  if (fc) { const id = fc.dataset.fcall, k = fc.dataset.k, r = st.findings?.records?.find((x) => x.id === id), m = msgFor(fc, 'fm-' + id); if (!db || !r) return;
    const undo = st.calls?.[id]?.call === k; fc.disabled = true; m.textContent = 'Saving…';
    try { await db.doc('findings/' + id).set({ ...(st.calls?.[id] ?? {}), call: undo ? '' : k, at: new Date().toISOString() }); if (!undo) await sendRequest(`${id} (${r.sev}): ${CALLS[k]}. ${r.title ?? ''}`, { findingId: id, action: k }); m.textContent = undo ? 'Cleared.' : 'Saved. Claude picks it up at the next board check.'; }
    catch { m.textContent = st.canWrite === false ? 'Only the owner can do this here.' : 'Not saved. Try again in a moment.'; } finally { fc.disabled = false; } return; }
  const fs = e.target.closest('[data-fsend]');
  if (fs) { const id = fs.dataset.fsend, inp = document.querySelector(`[data-fask="${CSS.escape(id)}"]`), m = msgFor(fs, 'fm-' + id), text = inp.value.trim(), r = st.findings?.records?.find((x) => x.id === id); if (!text) { m.textContent = 'Write something first.'; return; } if (!db) return; fs.disabled = true; m.textContent = 'Sending…';
    try { await sendRequest(`${text} (finding ${id}: ${r?.title ?? ''})`, { findingId: id }); inp.value = ''; m.textContent = 'Sent. Claude picks it up at the next board check.'; } catch { m.textContent = 'Not sent. Try again in a moment.'; } finally { fs.disabled = false; } return; }
  const o = e.target.closest('[data-dec][data-opt]'); if (o && !o.disabled) { const d = drafts[o.dataset.dec]; const k = o.dataset.opt; d.pick.has(k) ? d.pick.delete(k) : d.pick.add(k); o.setAttribute('aria-pressed', String(d.pick.has(k))); return; }
  const ta = e.target.closest('[data-tact]');
  if (ta) { const task = st.tasks.find((x) => x.id === ta.dataset.tact); const act = task?.actions?.[Number(ta.dataset.i)]; const m = $('tm-' + task.id); if (!act || !db) return; ta.disabled = true; m.textContent = 'Sending…';
    try { await sendRequest(`${act.ask ?? act.label} (task: ${task.title})`, { taskId: task.id, action: act.label }); m.textContent = 'Sent. Claude picks it up at the next board check.'; } catch { m.textContent = 'Not sent. Try again in a moment.'; } finally { ta.disabled = false; } return; }
  const ts = e.target.closest('[data-tsend]');
  if (ts) { const id = ts.dataset.tsend; const inp = document.querySelector(`[data-taskask="${CSS.escape(id)}"]`); const task = st.tasks.find((x) => x.id === id); const m = $('tm-' + id); const text = inp.value.trim(); if (!text) { m.textContent = 'Write something first.'; return; } if (!db) return; ts.disabled = true; m.textContent = 'Sending…';
    try { await sendRequest(`${text} (task: ${task.title})`, { taskId: id }); inp.value = ''; m.textContent = 'Sent. Claude picks it up at the next board check.'; } catch { m.textContent = 'Not sent. Try again in a moment.'; } finally { ts.disabled = false; } return; }
  const tm = e.target.closest('[data-tmove]');
  if (tm) { const id = tm.dataset.tmove; const m = $('tm-' + id); if (!db) return; tm.disabled = true; m.textContent = 'Moving…';
    try { await db.doc('tasks/' + id).update({ list: tm.dataset.to, updated: new Date().toISOString(), movedBy: 'owner' }); } catch { m.textContent = 'Not moved. Try again in a moment.'; tm.disabled = false; } return; }
  const s = e.target.closest('[data-save]');
  if (s) { const code = s.dataset.save, d = drafts[code], m = $('m-' + code);
    if (!d.pick.size && !d.note.trim()) { m.textContent = 'Pick an option or write a note first.'; return; }
    s.disabled = true; await saveDecision(code, [...d.pick], d.note.trim(), m); s.disabled = false; }
});
document.addEventListener('input', (e) => { const c = e.target.dataset?.note; if (c && drafts[c]) drafts[c].note = e.target.value; });
$('q').addEventListener('input', (e) => { st.q = e.target.value; renderTasks(); });
$('dq').addEventListener('input', (e) => { st.dq = e.target.value; st.dlimit = 30; $('ddetail').style.marginTop = '0px'; renderDecisions(); });
$('qq').addEventListener('input', (e) => { st.qq = e.target.value; qlimit = 40; renderFindings(); });
$('qsev').addEventListener('change', () => { qlimit = 40; renderFindings(); });
$('gq').addEventListener('input', (e) => { st.gq = e.target.value; if (st.gq.trim()) { renderSearch(); if (st.view !== 'search') show('search'); } else show(st.back); });
document.querySelectorAll('.askform').forEach((f) => f.addEventListener('submit', async (e) => {
  e.preventDefault(); const ta = f.querySelector('textarea'), m = f.querySelector('.am'), b = f.querySelector('[type=submit]'), text = ta.value.trim();
  if (!text) { m.textContent = 'Write the request first.'; return; }
  if (!db) { m.textContent = 'Requests work once this page is published with its database. Ask in the chat for now.'; return; }
  b.disabled = true; m.textContent = 'Sending…';
  try { const id = 'r' + Date.now().toString(36); await db.doc('requests/' + id).set({ text, status: 'new', by: 'On the board', at: new Date().toISOString() }); ta.value = ''; m.textContent = 'Sent. Claude picks it up at the next board check.'; }
  catch { m.textContent = st.canWrite === false ? 'Only the owner can send requests here.' : 'Not sent. Try again in a moment.'; }
  finally { b.disabled = false; }
}));
$('ifile').addEventListener('change', () => { const f = [...$('ifile').files]; $('ifiles').textContent = f.length ? f.map((x) => x.name).join(', ') : ''; });
$('iform').addEventListener('submit', async (e) => {
  e.preventDefault(); const text = $('itext').value.trim(), m = $('imsg'), b = e.target.querySelector('[type=submit]');
  if (!text) { m.textContent = 'Write the idea first.'; return; }
  if (!db) { m.textContent = 'Ideas work once this page is published with its database.'; return; }
  b.disabled = true; m.textContent = 'Sending…';
  try {
    const files = [...$('ifile').files], attachments = [];
    if (files.length) { const assets = await window.claude?.use?.('assets').catch?.(() => null);
      if (!assets) m.textContent = 'The files can’t be stored on this board yet; sending the idea without them…';
      else for (const f of files) { const kind = /^image\//.test(f.type) ? 'image' : /^audio\//.test(f.type) ? 'audio' : /^video\//.test(f.type) ? 'video' : 'file';
        try { const a = await assets.upload(f); attachments.push({ url: a.url, name: f.name, kind, from: 'your idea' }); } catch (err) { m.textContent = `${f.name}: ${err?.message ?? 'couldn’t be stored'}`; } } }
    const id = 'i' + Date.now().toString(36);
    await db.doc('ideas/' + id).set({ text, status: 'new', by: 'On the board', at: new Date().toISOString(), mockups: $('imock').checked, ...(attachments.length ? { attachments } : {}) });
    $('itext').value = ''; $('ifile').value = ''; $('ifiles').textContent = ''; st.itab = 'new'; st.itabSet = true; renderIdeas(); m.textContent = 'Sent. The main session picks it up at the next board check.';
  } catch { m.textContent = st.canWrite === false ? 'Only the owner can add ideas here.' : 'Not sent. Try again in a moment.'; }
  finally { b.disabled = false; }
});
window.addEventListener('hashchange', () => { const v = location.hash.slice(1); if (v && v !== st.view) openHash(); });

const useSnapshot = () => {
  if (SNAPSHOT) { Object.assign(st, SNAPSHOT); $('preview').hidden = false; all(); return; }
  $('stamp').textContent = 'Open this page signed in to claude.ai to see the board.';
  ['now', 'queue', 'dlist', 'ideas', 'reqs', 'board', 'scores'].forEach((id) => { $(id).innerHTML = '<p class="note">Sign in to claude.ai to see this.</p>'; });
  document.querySelectorAll('.askform').forEach((f) => { f.hidden = true; }); $('askopen').hidden = true;
};
(async () => {
  const slow = setTimeout(() => { if (!st.now) useSnapshot(); }, 10000);
  db = await window.claude?.use?.('db').catch?.(() => null) ?? null;
  if (!db) { clearTimeout(slow); useSnapshot(); return; }
  try { const user = await window.claude.use('user'); userNs = user; st.canWrite = (await user?.can?.('data.write')) ?? null; st.me = (await user?.id?.()) ?? null; st.owner = !!(await user?.isOwner?.()); } catch {}
  st.writer = st.canWrite !== false;
  if (st.canWrite === false) { document.querySelectorAll('.askform').forEach((f) => { f.hidden = true; }); $('askopen').hidden = true; $('iform').hidden = true; }
  const fail = (id) => () => { $(id).innerHTML = '<p class="note">This part couldn’t load. Reopen the page in a minute.</p>'; };
  db.doc('status/now').onSnapshot((d) => { clearTimeout(slow); st.now = d.exists ? d.data() : null; renderNow(); }, fail('now'));
  db.doc('quality/now').onSnapshot((d) => { st.quality = d.exists ? d.data() : null; renderQuality(); }, fail('scores'));
  db.collection('decisions').onSnapshot((s) => { st.decisions = s.docs.map((d) => ({ code: d.id, ...d.data() })); renderDecisions(); if (st.view === 'search') renderSearch(); openWanted('decisions'); }, fail('dlist'));
  db.collection('ideas').onSnapshot((s) => { st.ideas = s.docs.map((d) => ({ id: d.id, ...d.data() })); renderIdeas(); renderFeed(); openWanted('ideas'); }, () => {});
  db.collection('requests').onSnapshot((s) => { st.requests = s.docs.map((d) => ({ id: d.id, ...d.data() })); renderRequests(); renderTasks(); renderFindings(); renderFeed(); openWanted('requests'); }, fail('reqs'));
  db.collection('tasks').onSnapshot((s) => { st.tasks = s.docs.map((d) => ({ id: d.id, ...d.data() })); renderTasks(); renderLive(); renderFeed(); openWanted('tasks'); }, fail('board'));
  db.collection('releases').onSnapshot((s) => { st.releases = s.docs.map((d) => ({ id: d.id, ...d.data() })); renderReleases(); }, fail('rels'));
  db.collection('findings').onSnapshot((s) => { st.calls = Object.fromEntries(s.docs.map((d) => [d.id, d.data()])); renderFindings(); }, () => {});
  db.collection('sessions').onSnapshot((s) => { st.sessions = s.docs.map((d) => ({ id: d.id, ...d.data() })); renderNow(); }, () => {});
  db.doc('links/all').onSnapshot((d) => { st.links = d.exists ? d.data().items ?? [] : []; renderLinks(); }, () => {});
})();
$('logo').textContent = ('{{PROJECT}}'.startsWith('{{') ? 'C' : '{{PROJECT}}').trim().charAt(0).toUpperCase();
openHash({ keepScroll: true });
loadFindings();
all();
(() => {
  const seenItem = 'cr-news-seen', v = '2.5.8';
  let seen = null; try { seen = localStorage.getItem(seenItem); } catch {}
  $('news').hidden = seen === v;
  $('news-ok').onclick = () => { $('news').hidden = true; try { localStorage.setItem(seenItem, v); } catch {} };
  $('news-show').onclick = (e) => { e.preventDefault(); show('today'); $('news').hidden = false; $('news').scrollIntoView({ behavior: 'smooth', block: 'center' }); };
})();
</script>
</body></html>
````
