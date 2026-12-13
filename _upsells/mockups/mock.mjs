// Product mockups for the 3 upsells, drawn in HTML so every word stays sharp.
// node mock.mjs <out dir> [shot ids]  -> one 1200x1200 PNG per shot
import { spawn } from "child_process"; import fs from "fs"; import path from "path"; import { fileURLToPath } from "url";
const here = path.dirname(fileURLToPath(import.meta.url));
const P = Object.fromEntries(["belts", "belts2", "kick", "poomsae"].map((n) => [n, `data:image/jpeg;base64,${fs.readFileSync(path.join(here, n + ".jpg")).toString("base64")}`]));
const kick = (c = "#fff", s = 60) => `<svg width="${s}" height="${s}" viewBox="0 0 100 100" fill="none" stroke="${c}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"><circle cx="33" cy="17" r="9" fill="${c}" stroke="none"/><path d="M38 34 46 56 41 92M46 56 66 44 91 22M39 36 59 37 66 26M38 35 25 47 35 56"/></svg>`;
const I = {
  check: '<path d="m5 12 5 5 9-11"/>', star: '<path d="m12 3 2.7 5.8 6.3.8-4.6 4.4 1.2 6.3L12 17.2l-5.600 3.100 1.200-6.300L3 9.600l6.300-.8z"/>',
  cal: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>', flag: '<path d="M6 21V4h12l-3 4 3 4H6"/>',
  shield: '<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"/>', user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1-5 4-7 8-7s7 2 8 7"/>',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/>', bolt: '<path d="M13 2 5 13h6l-1 9 9-12h-6z"/>',
  swap: '<path d="M4 8h14l-4-4M20 16H6l4 4"/>', list: '<path d="M9 6h11M9 12h11M9 18h11M4 6h.1M4 12h.1M4 18h.1"/>',
  book: '<path d="M4 4h6a2 2 0 0 1 2 2v14a3 3 0 0 0-2-1H4zM20 4h-6a2 2 0 0 0-2 2v14a3 3 0 0 1 2-1h6z"/>', pen: '<path d="m4 20 1-5L16 4l4 4L9 19z"/>',
  heart: '<path d="M12 20C5 15 3 12 3 8.500A4.500 4.500 0 0 1 12 7a4.500 4.500 0 0 1 9 1.500C21 12 19 15 12 20z"/>',
};
const ic = (n, s = 40, c = "currentColor") => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round">${I[n]}</svg>`;

/* paper components */
const head = (t, s = "", tone = "") => `<div class="ph ${tone}"><div>${kick("#fff", 58)}</div><div><b>${t}</b><small>${s}</small></div></div>`;
const row = (t, on = 1) => `<div class="row"><span class="bx ${on ? "on" : ""}">${on ? ic("check", 24, "#fff") : ""}</span><span>${t}</span></div>`;
const cover = (t1, t2, sub, foot = "Your School Name", tone = "") => `<div class="cover ${tone}"><div class="spine"></div><div class="ring">${kick("#fff", 150)}</div><em>${t1}</em><h1>${t2}</h1><p>${sub}</p><footer>${foot}</footer></div>`;
const stamp = (n, t, on = 1, r = 0) => `<div class="stp ${on ? "on" : ""}" style="--r:${r}deg"><span>${on ? ic(n, 54, "#E3262B") : ""}</span><b>${t}</b></div>`;
const face = `<div class="av" style="background-image:url(${P.belts});background-size:720%;background-position:81.500% 45%"></div>`;
const idCard = (l1) => `<div class="id">${face}<div><label>${l1}</label><b>Mia</b><label>Current belt</label><b class="belt"><u style="background:#1f7a3f"></u>Green</b></div></div>`;
const spread = `<div class="spread"><div class="pg"><div class="pt">My Passport</div>${idCard("Name")}<label>My next goal</label><div class="hand">Hold my side kick<br>for 5 seconds</div><label>My coach says</label><div class="hand sm">Great balance today!<br>Keep that guard up.</div></div><div class="pg"><div class="pt">Skill Stamps</div><div class="stps">${stamp("shield", "Guard Up", 1, -8)}${stamp("target", "Target Kick", 1, 6)}${stamp("star", "Balance", 1, -4)}${stamp("bolt", "Quick Feet", 1, 9)}${stamp("flag", "Poomsae", 0)}${stamp("heart", "Focus", 0)}</div></div></div>`;
const chal = (n, i, t, g, a, b) => `<div class="chal"><div class="ct"><span>Challenge ${n}</span>${ic(i, 56, "#fff")}</div><h3>${t}</h3><p>${g}</p>${row(a)}${row(b, 0)}<div class="sg">Coach initials</div></div>`;
const c1 = chal("01", "shield", "Guard Up", "Keep both hands up for a full round.", "Hands by the chin", "Guard after each kick");
const c4 = chal("04", "target", "Target Kick", "Hit the paddle 5 times with control.", "Land on balance", "Both sides");
const c7 = chal("07", "star", "Steady Balance", "Hold one knee up for 10 seconds.", "Eyes forward", "Both legs");
const dots = (s) => [...s].map((c) => `<td><u class="${c == "1" ? "y" : c == "2" ? "h" : ""}"></u></td>`).join("");
const tracker = `<div class="sheet">${head("Whole-Class Progress Tracker", "Class: Tuesday Kids &nbsp;·&nbsp; Month: ________")}<table><tr><th>Student</th><th>Guard</th><th>Kicks</th><th>Balance</th><th>Footwork</th><th>Poomsae</th></tr>${[["Mia", "11112"], ["Noah", "11210"], ["Ava", "12110"], ["Lucas", "11120"], ["Emma", "11111"], ["Ethan", "12200"], ["Zoe", "11012"], ["Leo", "21100"]].map(([n, d]) => `<tr><td>${n}</td>${dots(d)}</tr>`).join("")}</table><div class="key"><span><u class="y"></u>Got it</span><span><u class="h"></u>Working on it</span><span><u></u>Next</span></div></div>`;
const phone = (title, body) => `<div class="phone"><div class="scr"><div class="isl"></div><div class="bar">${title}</div><div class="bd">${body}</div></div></div>`;
const bub = (t, me = 1) => `<div class="bub ${me ? "me" : ""}">${t}</div>`;
const tablet = (x) => `<div class="tablet"><div class="ts">${x}</div></div>`;
const weeks = [["Welcome &amp; Confidence", "heart"], ["Building Familiarity", "user"], ["Developing Consistency", "cal"], ["Celebrating Progress", "star"], ["Strengthening Engagement", "bolt"], ["Reviewing Achievements", "flag"]];
const six = `<div>${head("First 6 Weeks", "Student: Noah &nbsp;·&nbsp; Start date: ________", "gold")}<div class="wk">${weeks.map(([t, i], k) => `<div class="${k < 3 ? "dn" : ""}"><span>Week ${k + 1}</span>${ic(i, 44, k < 3 ? "#fff" : "#b8892b")}<b>${t}</b></div>`).join("")}</div></div>`;
const calr = `<div class="sheet">${head("6-Week Calendar", "Editable &nbsp;·&nbsp; New student: Noah", "gold")}<table class="cal"><tr><th></th><th>Class A</th><th>Class B</th><th>Coach note</th></tr>${[["1", "Welcome + stance", "Guard up", "Learn his name"], ["2", "Front kick", "Partner drill", "Pair with Mia"], ["3", "Target kicks", "Footwork", "Check attendance"], ["4", "Two-kick combo", "Balance game", "Share a win"], ["5", "Team relay", "Poomsae start", "Set a new goal"], ["6", "Skill recap", "Progress review", "Talk to parents"]].map((r) => `<tr><td><b class="w">${r[0]}</b></td><td>${r[1]}</td><td>${r[2]}</td><td class="nt">${r[3]}</td></tr>`).join("")}</table></div>`;
const steps = (a, x = "") => `<div class="steps ${x}">${a.map(([t, s], i) => `<div><u>${i + 1}</u><div><b>${t}</b><span>${s}</span></div></div>`).join("")}</div>`;
const first = `<div class="sheet">${head("First Lesson Outline", "Before, during and after class one", "gold")}${steps([["Say hello", "Meet the family. Learn the name."], ["Tour the mat", "Where to stand. When to bow."], ["One first win", "A simple kick they can do today."], ["Buddy up", "Pair with a friendly classmate."], ["Close it well", "High five. Say what comes next."]])}</div>`;
const welcome = `<div class="sheet">${head("Welcome Checklist", "New student resources", "gold")}<div class="ck">${row("Greet the student by name")}${row("Show parents where to sit")}${row("Explain the bow and the belt")}${row("Hand over the welcome note")}${row("Introduce a class buddy", 0)}${row("Confirm the next class", 0)}</div></div>`;
const review = `<div class="sheet">${head("First Progress Review", "Week 6 &nbsp;·&nbsp; Student: Noah", "gold")}<div class="rv">${[["Stance and guard", 4], ["Front kick", 4], ["Balance", 3], ["Listening", 5], ["Confidence", 4]].map(([t, n]) => `<div class="rt"><b>${t}</b><span>${[1, 2, 3, 4, 5].map((k) => `<u class="${k <= n ? "g" : ""}"></u>`).join("")}</span></div>`).join("")}<label>What we are proud of</label><div class="hand">He asked to go first!</div><label>Next goal</label><div class="hand">Round kick on both sides</div></div></div>`;
const frame = `<div class="sheet">${head("Onboarding Framework", "Every new student, same clear path", "gold")}<div class="fl">${[["Welcome", "Week 1"], ["Settle in", "Weeks 2-3"], ["Celebrate", "Weeks 4-5"], ["Review", "Week 6"]].map(([a, b], i) => `<div><u>${i + 1}</u><b>${a}</b><span>${b}</span></div>`).join("")}</div><div class="own"><b>Who does what</b>${row("Lead instructor: first lesson")}${row("Assistant: attendance follow-up")}${row("Lead instructor: week 6 review")}</div></div>`;
const hand = `<div class="sheet">${head("Instructor Handover", "Class: Tuesday Kids &nbsp;·&nbsp; Covering: ________", "lux")}<div class="ho"><label>Where we left off</label><p>Round kick on both sides. Balance still shaky.</p><label>Students to watch</label><p><b>Noah</b> is new, week 2. Keep him next to Mia.</p><p><b>Leo</b> is coming back from a sore ankle.</p><label>Parents expecting an update</label><p>Ava's dad asked about her next goal.</p><label>Next class</label><p>Pad relay, then the skill check.</p></div></div>`;
const routine = `<div class="sheet">${head("Shared Coaching Routine", "Same shape, every instructor", "lux")}${steps([["Bow in and roll call", "Names first, every class."], ["Warm-up game", "Pick one everybody knows."], ["Skill of the day", "Same cue words for everyone."], ["Partner work", "Pads, targets or footwork."], ["Recap and bow out", "One win per student."]], "lx")}</div>`;
const fs6 = [["Branded Student Materials", "pen"], ["Student Progress", "star"], ["Instructor Handover", "swap"], ["Coaching Routines", "list"], ["Implementation Guide", "book"], ["School License", "shield"]];
const win = `<div class="win"><aside>${kick("#d9ae55", 70)}<b>School Edition</b><span class="on">All files</span><span>Student sheets</span><span>Staff sheets</span><span>Guide</span></aside><main><h4>School Edition Resource Package</h4><div class="fs">${fs6.map(([f, i]) => `<div>${ic(i, 58, "#c8973a")}<b>${f}</b></div>`).join("")}</div></main></div>`;
const laptop = (x) => `<div class="lap"><div class="ls">${x}</div><div class="lb"></div></div>`;
const lic = `<div class="lic"><div class="in">${kick("#d9ae55", 110)}<em>Taekwondo School Edition</em><h2>Single-Location<br>School License</h2><p>For the instructors of one school location</p><div class="sn">Your School Name</div></div></div>`;
const brand = `<div class="edit"><div class="tb"><span>${ic("pen", 32, "#222")} School name and colors</span><span class="sw"><u style="background:#111"></u><u style="background:#8f1418"></u><u style="background:#1d3f8f"></u><u style="background:#1f6b3a"></u></span></div><div class="cv">${cover("Student", "Progress<br>Book", "Belt: __________", '<span class="sel">Your School Name</span>', "lux")}</div></div>`;
const prog = `<div class="sheet">${head("Student Progress Record", "Shared with every instructor", "lux")}<div class="sr">${idCard("Student")}${[["Kicking", 4], ["Balance", 4], ["Poomsae", 3], ["Focus", 5]].map(([t, n]) => `<div class="br"><b>${t}</b><s><u style="width:${n * 20}%"></u></s></div>`).join("")}<label>Last note, Coach Sam</label><div class="hand">Ready for side kick combos</div></div></div>`;
const guide = cover("Practical", "Implementation<br>Guide", "Your first steps, in order", "School Edition", "lux");
const rollout = `<div class="sheet">${head("Roll-out Plan", "One school location", "lux")}<div class="ck">${row("Choose your materials")}${row("Add your school name")}${row("Walk the team through it")}${row("Start with one class", 0)}${row("Review and adjust", 0)}</div></div>`;

/* scenes: h placed at x,y with width w, rotation r, zoom k (w is the width BEFORE zoom) */
const at = (x, y, w, r, h, z = 1, k = 1) => `<div class="at" style="left:${x}px;top:${y}px;transform:rotate(${r}deg);z-index:${z}"><div style="zoom:${k};width:${w}px">${h}</div></div>`;
const sc = (tone, h) => (id) => `<section id="${id}" class="${tone}"><div class="bgp" style="background-image:url(${tone.startsWith("lux") ? P.poomsae : tone.startsWith("gold") ? P.belts2 : P.kick})"></div><div class="flo"></div>${h}</section>`;
const note = (s, b, p, tone = "") => `<div class="note ${tone}"><span>${s}</span><b>${b}</b><p>${p}</p></div>`;
const passport = cover("Taekwondo", "Progress<br>Passport", "This passport belongs to: Mia");
const medals = `<div class="medals">${["shield", "star", "bolt"].map((n) => `<span>${ic(n, 74, "#fff")}</span>`).join("")}</div>`;
const momChat = bub("Hi Ana! Quick update from class.") + bub("Mia earned her <b>Balance</b> stamp today. She held it the full 10 seconds.") + bub("Next goal: a 5-second side kick hold.") + bub("Thank you, Coach! She was so proud.", 0);
const missChat = bub("Hi Ana, we missed Noah on Tuesday!") + bub("His class buddy asked about him.") + bub("See you Thursday? We start target kicks.") + bub("He was sick, but he'll be there!", 0);
const S = {
  // landscape heroes for phones, where YES / NO has to fit on the first screen
  "u1-wide": sc("red wide", at(40, 60, 560, -6, passport, 2, 0.66) + at(300, 60, 890, 2, spread, 3, 0.8) + at(880, 50, 520, 5, phone("Parent update", momChat), 2, 0.52)),
  "u2-wide": sc("gold wide", at(40, 60, 760, -5, welcome, 1, 0.6) + at(270, 40, 820, 0, tablet(six), 3, 0.78) + at(850, 60, 520, 6, phone("Follow-up", missChat), 4, 0.52)),
  "u3-wide": sc("lux wide", at(30, 70, 560, -5, guide, 3, 0.62) + at(300, 60, 940, 0, laptop(win), 2, 0.74) + at(800, 250, 860, 4, hand, 4, 0.4)),
  "u1-hero": sc("red", at(50, 50, 560, -7, passport, 2, 0.8) + at(800, 50, 520, 6, phone("Parent update", momChat), 2, 0.66) + at(335, 400, 890, 3, spread, 3, 0.94) + at(30, 880, 460, -6, c4, 4, 0.7) + at(590, 985, 500, -2, medals, 5, 0.95)),
  "u1-passport": sc("red", at(60, 200, 890, -2, spread, 2, 1.21)),
  "u1-challenges": sc("red", at(60, 90, 460, -5, c1, 1, 1.08) + at(630, 110, 460, 4, c4, 2, 1.08) + at(350, 560, 460, -1, c7, 3, 1.08)),
  "u1-tracker": sc("red", at(70, 140, 1060, -1, tablet(tracker), 2)),
  "u1-messages": sc("red", at(80, 100, 520, -4, phone("Parent update", momChat), 2, 1.04) + at(690, 190, 440, 4, note("Message 03", "Skill earned", "Hi [parent name]! [student] earned the [skill] stamp today."), 3) + at(670, 640, 440, -3, note("Message 07", "New goal set", "[student] is now working on [goal]. Ask for a demo at home!"), 4)),
  "u1-goals": sc("red", at(80, 90, 640, -4, `<div class="sheet">${head("My Goals", "Student: Mia")}<div class="rv"><label>This month I want to</label><div class="hand">Hold my side kick</div><label>I will practice by</label><div class="hand">Balancing while I brush my teeth</div><label>My coach will look for</label>${row("Knee up first")}${row("Foot pulled back")}${row("Steady landing", 0)}</div></div>`, 2) + at(650, 420, 560, 5, cover("Taekwondo", "Progress<br>Passport", "This passport belongs to:", '<span class="sel">Your School Name</span>'), 3, 0.86)),
  "u2-hero": sc("gold", at(40, 110, 820, -8, first, 1, 0.46) + at(760, 60, 820, 8, calr, 1, 0.46) + at(190, 90, 820, 0, tablet(six), 3) + at(40, 700, 760, -6, welcome, 4, 0.54) + at(430, 690, 760, 2, review, 5, 0.5) + at(820, 610, 520, 7, phone("Follow-up", missChat), 6, 0.6)),
  "u2-calendar": sc("gold", at(60, 170, 1080, -1, tablet(calr), 2)),
  "u2-first": sc("gold", at(190, 110, 820, -2, first, 2)),
  "u2-welcome": sc("gold", at(60, 110, 760, -4, welcome, 2) + at(660, 740, 470, 4, note("Welcome note", "Great first day, Noah!", "Next class, look for your buddy and bring your best bow.", "gold"), 3)),
  "u2-messages": sc("gold", at(80, 100, 520, -4, phone("Follow-up", missChat), 2, 1.04) + at(690, 190, 440, 4, note("Attendance", "First missed class", "Hi [parent name], we missed [student] on [day]. Everything okay?", "gold"), 3) + at(670, 650, 440, -3, note("Attendance", "Welcome back", "So good to see [student] on the mat again today!", "gold"), 4)),
  "u2-review": sc("gold", at(190, 120, 820, 2, review, 2)),
  "u2-framework": sc("gold", at(130, 170, 940, -1, frame, 2)),
  "u3-hero": sc("lux", at(130, 60, 940, 0, laptop(win), 2) + at(50, 590, 820, -6, prog, 4, 0.5) + at(760, 600, 860, 6, hand, 4, 0.47) + at(415, 640, 560, 1, guide, 5, 0.66)),
  "u3-package": sc("lux", at(90, 270, 1020, 0, laptop(win), 2)),
  "u3-branded": sc("lux", at(140, 90, 920, 0, brand, 2)),
  "u3-progress": sc("lux", at(190, 130, 820, -2, prog, 2)),
  "u3-handover": sc("lux", at(170, 110, 860, 2, hand, 2)),
  "u3-routine": sc("lux", at(190, 110, 820, -2, routine, 2)),
  "u3-guide": sc("lux", at(80, 150, 560, -5, guide, 2) + at(570, 440, 760, 4, rollout, 3, 0.74)),
  "u3-license": sc("lux", at(120, 290, 960, -2, lic, 2)),
};

const out = path.resolve(process.argv[2]); fs.mkdirSync(out, { recursive: true });
const want = process.argv.slice(3), ids = Object.keys(S).filter((k) => !want.length || want.includes(k));
const f = path.join(out, "_mock.html");
fs.writeFileSync(f, `<!doctype html><meta charset=utf-8><style>${fs.readFileSync(path.join(here, "mock.css"), "utf8")}</style>${ids.map((k) => S[k](k)).join("")}`);
const exe = ["C:/Program Files/Google/Chrome/Application/chrome.exe", "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe"].find(fs.existsSync);
const c = spawn(exe, ["--headless=new", "--disable-gpu", "--remote-debugging-port=9391", "--user-data-dir=" + process.env.TEMP + "/mk" + Date.now(), "about:blank"], { stdio: "ignore" });
const sl = (ms) => new Promise((r) => setTimeout(r, ms)); await sl(2500);
const t = await (await fetch("http://127.0.0.1:9391/json/new?about:blank", { method: "PUT" })).json();
const ws = new WebSocket(t.webSocketDebuggerUrl); await new Promise((r) => (ws.onopen = r));
let id = 0; const p = {}; ws.onmessage = (e) => { const m = JSON.parse(e.data); if (m.id) p[m.id](m.result); };
const s = (method, params = {}) => new Promise((r) => { p[++id] = r; ws.send(JSON.stringify({ id, method, params })); });
await s("Emulation.setDeviceMetricsOverride", { width: 1200, height: 1200, deviceScaleFactor: 1, mobile: false });
await s("Page.enable"); await s("Page.navigate", { url: "file:///" + f.replace(/\\/g, "/") }); await sl(4000);
// centre each scene on its own content
await s("Runtime.evaluate", { expression: `document.querySelectorAll("section").forEach(q=>{const a=[...q.querySelectorAll(".at")],o=q.getBoundingClientRect(),b=a.map(e=>e.getBoundingClientRect());const H=q.offsetHeight/2,dx=600-(Math.min(...b.map(r=>r.left))+Math.max(...b.map(r=>r.right)))/2+o.left,dy=H-(Math.min(...b.map(r=>r.top))+Math.max(...b.map(r=>r.bottom)))/2+o.top;a.forEach(e=>{e.style.left=parseFloat(e.style.left)+dx+"px";e.style.top=parseFloat(e.style.top)+dy+"px"})})` }); await sl(300);
for (let i = 0; i < ids.length; i++) {
  const a = await s("Page.captureScreenshot", { format: "png", captureBeyondViewport: true, clip: { ...(await s("Runtime.evaluate", { returnByValue: true, expression: `(()=>{const r=document.getElementById("${ids[i]}").getBoundingClientRect();return{x:0,y:r.top+scrollY,width:1200,height:r.height}})()` })).result.value, scale: 1 } });
  fs.writeFileSync(path.join(out, ids[i] + ".png"), Buffer.from(a.data, "base64"));
}
fs.unlinkSync(f); c.kill(); console.log(ids.length, "shots"); process.exit(0);
