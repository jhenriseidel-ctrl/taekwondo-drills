// Builds /upsell-1, /upsell-2, /upsell-3 and /thank-you.   node _upsells/build.mjs
// Copy lives here; look in upsell.css, behaviour in upsell.js, images from images.py. index.html is never written, only read for its fonts.
import fs from "fs"; import path from "path"; import crypto from "crypto"; import { fileURLToPath } from "url";
const here = path.dirname(fileURLToPath(import.meta.url)), root = path.join(here, "..");
const css = fs.readFileSync(path.join(here, "upsell.css"), "utf8").replace(/\/\*[\s\S]*?\*\//g, "").replace(/\n\s*/g, "\n").trim();
const js = fs.readFileSync(path.join(here, "upsell.js"), "utf8").trim();
const fonts = fs.readFileSync(path.join(root, "index.html"), "utf8").split("\n").filter((l) => /^\s*@font-face/.test(l)).map((l) => l.trim()).join("\n");
const P = {
  check: '<path d="m5 12 5 5 9-11"/>', x: '<path d="M6 6l12 12M18 6 6 18"/>', star: '<path d="m12 3 2.700 5.800 6.300.8-4.600 4.400 1.200 6.300L12 17.200l-5.600 3.100 1.200-6.300L3 9.600l6.300-.8z"/>',
  cal: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>', flag: '<path d="M6 21V4h12l-3 4 3 4H6"/>', shield: '<path d="M12 3 4 6v6c0 5 3.500 8 8 9 4.500-1 8-4 8-9V6z"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1-5 4-7 8-7s7 2 8 7"/>', target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/>', swap: '<path d="M4 8h14l-4-4M20 16H6l4 4"/>',
  list: '<path d="M9 6h11M9 12h11M9 18h11M4 6h.1M4 12h.1M4 18h.1"/>', book: '<path d="M4 4h6a2 2 0 0 1 2 2v14a3 3 0 0 0-2-1H4zM20 4h-6a2 2 0 0 0-2 2v14a3 3 0 0 1 2-1h6z"/>',
  pen: '<path d="m4 20 1-5L16 4l4 4L9 19z"/>', heart: '<path d="M12 20C5 15 3 12 3 8.500A4.500 4.500 0 0 1 12 7a4.500 4.500 0 0 1 9 1.500C21 12 19 15 12 20z"/>', chat: '<path d="M4 5h16v11H10l-5 4v-4H4z"/>',
  print: '<path d="M7 9V3h10v6M7 17H4V9h16v8h-3"/><path d="M7 14h10v7H7z"/>', l: '<path d="m15 5-7 7 7 7"/>', r: '<path d="m9 5 7 7-7 7"/>', zoom: '<circle cx="11" cy="11" r="7"/><path d="m16 16 5 5M8 11h6M11 8v6"/>', box: '<path d="M3 8l9-5 9 5v9l-9 5-9-5zM3 8l9 5 9-5M12 13v9"/>',
};
const ic = (n, s = 24) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n]}</svg>`;
const img = (n) => `/assets/upsell/${n}.webp?v=${crypto.createHash("md5").update(fs.readFileSync(path.join(root, "assets/upsell", n + ".webp"))).digest("hex").slice(0, 6)}`;
const size = (n) => { const b = fs.readFileSync(path.join(root, "assets/upsell", n + ".webp")); return [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff]; };
const photo = (n, alt) => { const [w, h] = size(n); return `<img class="pic rv" src="${img(n)}" width="${w}" height="${h}" alt="${alt}" loading="lazy" decoding="async">`; };
const set = (n) => `srcset="${img(n + "-sm")} 680w, ${img(n)} 1080w"`;

// The official widget code, byte for byte as Hotmart gives it.
const WIDGET_BOX = `<!-- HOTMART - Sales Funnel Widget -->
<!--- sales funnel container --->
<div id="hotmart-sales-funnel"></div>
`;
const WIDGET_JS = `<!--- script load and setup --->
<script src="https://checkout.hotmart.com/lib/hotmart-checkout-elements.js"></script>
<script>
checkoutElements.init('salesFunnel').mount('#hotmart-sales-funnel')
</script>
<!-- HOTMART - Sales Funnel Widget -->`;
// Hotmart opens these pages with its own parameters. Without them (preview, direct visit) the widget only shows an error,
// so the box is taken out before its script runs and plain buttons take its place. ?widget=1 forces it on, ?widget=0 off.
const MODE = `<script>
(function(){var t=window.UPSELL_TRACK=/^(utm_|fb|gclid|gbraid|wbraid|ttclid|_ga|_gl|src$|sck$|xcod|_vercel|x-vercel|checkoutMode|ref$|ad|campaign|placement)/i,q=new URLSearchParams(location.search),w=q.get("widget"),l=false;
q.forEach(function(v,k){if(k!="widget"&&!t.test(k))l=true});if(w!==null)l=w=="1";window.UPSELL_LIVE=l;
var f=document.getElementById("fallback"),b=document.getElementById("funnel");if(l){f.remove();b.hidden=false}else{b.remove()}})();
</script>`;
const PIXEL = `<script>
!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
fbq('set','autoConfig',false,'1028690856799275');fbq('init','1028690856799275');
</script>`;

const head = (title, desc, extra = "") => `<!DOCTYPE html>
<html lang="en-US">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${desc}">
<meta name="robots" content="noindex, nofollow">
<meta name="theme-color" content="#0b0b0b">
<link rel="icon" href="data:,">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
${extra}<style>
${fonts}
${css}
</style>
<script>document.documentElement.classList.add("js")</script>
</head>`;
const DISC = "This is an independent coaching and class-planning resource. It does not replace qualified Taekwondo instruction, dojang safety rules or appropriate supervision.";
const foot = `<footer><div class="w"><p>${DISC}</p><p>© 2026 Taekwondo Coach Toolkit. All rights reserved.</p></div></footer>`;

const page = (u) => `${head(u.name, u.desc, `<link rel="preload" as="image" type="image/webp" imagesrcset="${img(u.k + "-hero-sm")} 680w, ${img(u.k + "-hero")} 1080w" imagesizes="(min-width:900px) 520px, calc(100vw - 40px)" fetchpriority="high">\n`)}
<body class="${u.k}" data-product="${u.name}" data-value="${u.value}">
<div class="top"><div class="in"><p>${u.bar}</p><div class="seq" role="img" aria-label="Optional offer ${u.n} of 3">${[1, 2, 3].map((i) => `<i class="${i <= u.n ? "on" : ""}"></i>`).join("")}<span>${u.n} of 3</span></div></div></div>
<main>
<section class="hero"><div class="g">
<div class="t"><h1>${u.h1}</h1>${u.h1b ? `<p class="h1b">${u.h1b}</p>` : ""}<p class="sub" style="margin-top:14px">${u.sub}</p></div>
<img class="shot" src="${img(u.k + "-hero")}" ${set(u.k + "-hero")} sizes="(min-width:900px) 520px, calc(100vw - 40px)" width="1080" height="1080" alt="${u.alt}" fetchpriority="high">
<div class="buy"><p class="price"><b>$${u.price}</b><span>one-time payment</span></p><a class="btn" href="#decide">${u.cta}</a><p class="small">Digital files. 7-day guarantee.</p></div>
</div></section>
<section class="prob"><div class="w">${u.problem}</div></section>
<section class="alt"><div class="w rv"><h2>${u.carH}</h2><p class="mut" style="margin-bottom:22px">${u.carP}</p></div>
<div class="car"><div class="trk" tabindex="0" role="group" aria-label="Sample pages">
${u.shots.map(([n, t, p]) => `<figure><button type="button" data-big="${img(`${u.k}-${n}`)}" aria-label="Zoom in: ${t}"><img src="${img(`${u.k}-${n}-sm`)}" width="680" height="680" alt="${t} sample" loading="lazy" decoding="async"><span class="zm">${ic("zoom", 20)}</span></button><figcaption><b>${t}</b><span>${p}</span></figcaption></figure>`).join("\n")}
</div><div class="nav"><button type="button" id="pv" aria-label="Previous">${ic("l")}</button><output>1 / ${u.shots.length}</output><button type="button" id="nx" aria-label="Next">${ic("r")}</button></div></div></section>
<section><div class="w"><h2 class="rv">${u.incH}</h2><ul class="inc">
${u.inc.map(([i, t, p]) => `<li class="rv"><span class="ico">${ic(i)}</span><div><h3>${t}</h3><p>${p}</p></div></li>`).join("\n")}
</ul>${u.incX || ""}</div></section>
<section class="alt"><div class="w">${u.use}<ul class="ben rv">${u.ben.map((b) => `<li>${ic("check")}<span>${b}</span></li>`).join("")}</ul></div></section>
<section class="offer"><div class="w"><div class="box"><img src="${img(u.k + "-hero")}" ${set(u.k + "-hero")} sizes="(min-width:660px) 576px, calc(100vw - 44px)" width="1080" height="1080" alt="" loading="lazy" decoding="async"><div class="bd">
<h2>${u.name.replace("The First 6 Weeks of Taekwondo", "The First 6 Weeks<br>of Taekwondo")}</h2>
<ul class="sum">${u.sum.map((b) => `<li>${ic("check", 20)}<span>${b}</span></li>`).join("")}</ul>
<p class="price"><b>$${u.price}</b><span>USD, one-time payment</span></p>
<div id="decide">
<div id="fallback"><a class="btn" data-pay href="${u.pay}">${u.cta}</a><p class="small" style="text-align:center">Opens Hotmart's secure checkout.</p><a class="decline" data-next href="${u.next}">${u.no}</a></div>
<div id="funnel" hidden><p class="lead">${u.ask}</p>
${WIDGET_BOX}<p class="small" id="slow" hidden>Buttons not showing? Refresh this page to load them again.</p></div>
</div>
</div></div></div></section>
<section class="alt"><div class="w"><div class="gua rv"><div class="seal">7<small>days</small></div><div><h3>7-day guarantee</h3><p>${u.gua}</p></div></div>
<h2>Quick questions</h2>
${u.faq.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join("\n")}
</div></section>
</main>
${foot}
<div class="stk"><a class="btn" href="#decide">${u.stk}</a></div>
<dialog aria-label="Sample page, enlarged"><div class="zw"><img src="data:," alt=""></div><button type="button" class="cl" aria-label="Close">${ic("x")}</button></dialog>
${MODE}
${PIXEL}
<script>
${js}
</script>
${WIDGET_JS}
</body>
</html>
`;

const PAYQ = (p) => ["How does the payment work?", `It is one payment of US$${p}. No subscription and no renewals. You confirm it with Hotmart, the same platform that handles the rest of your order. Depending on your country, Hotmart may show the total in your currency and add local taxes.`];
const ACCESS = ["How do I get it?", "Hotmart emails your access details once the payment is confirmed. Everything is digital, so nothing ships to your door."];

const U = [
{
  k: "u1", n: 1, name: "Taekwondo Progress Passport", value: 15, price: "15", pay: "https://pay.hotmart.com/E108913952I", next: "/upsell-2",
  desc: "Student passports, skill challenges and parent updates for your Taekwondo classes.",
  bar: "One optional add-on before you go",
  h1: "“Coach, how did I do today?”", h1b: "Give your students an answer they can take home.",
  sub: "Turn every Taekwondo class into visible progress with ready-to-use student passports, skill challenges and parent updates.",
  alt: "Taekwondo Progress Passport with skill stamps, a challenge card and a parent update on a phone",
  cta: "YES! ADD MY PROGRESS PASSPORT FOR $15", stk: "Add the Passport for $15", no: "No thanks, I’ll continue without the Progress Passport.", ask: "Add the Progress Passport to your order?",
  problem: `${photo("photo-class", "Instructor smiling at two young students after class")}
<div class="rv"><h2>You saw it. Did they?</h2>
<p>Class ends. Shoes go on. One kid hangs back and asks if he’s getting better.</p>
<p>He is. His guard stayed up the whole round, and last month it didn’t. You tell him “good job, buddy,” and the next class is already lining up.</p>
<p class="quote">In the car, mom asks how it went. He says “good.”</p>
<p>She watched him kick pads for 45 minutes. She didn’t see what changed, because nobody showed her. And the next belt test could be months away.</p>
<p><strong>The Progress Passport fills the weeks in between.</strong> The skill gets a stamp, the next goal gets written down, and it all goes home in the kid’s bag.</p></div>`,
  carH: "Take a look inside", carP: "Sample pages. Tap any of them to zoom in.",
  shots: [["passport", "The student passport", "Current belt, next goal, coach’s note and skill stamps."], ["challenges", "Skill challenges", "Small, clear targets you can check during class."], ["tracker", "Whole-class tracker", "See who’s ready and who needs another week."], ["messages", "Parent updates", "Fill in the name and the skill, then send."], ["goals", "Student goals", "One thing to work on until the next stamp."]],
  incH: "What you’re adding",
  inc: [["print", "Printable Student Progress Passports", "Print them and hand them out at your next class."], ["pen", "Editable Student Progress Passports", "Change the skills, belts and wording to match how you teach."], ["target", "12 Taekwondo Skill Challenges", "Give kids something specific to earn between belt tests."], ["list", "Whole-Class Progress Tracker", "Every student’s progress in one place, so nobody gets overlooked."], ["chat", "12 Customizable Parent Update Messages", "Tell parents what their child achieved without starting from a blank screen."], ["flag", "Customizable Student Goals", "Each kid knows what to practice next."], ["shield", "School Name Personalization", "Put your school’s name on the passport they carry home."]],
  use: `<h2 class="rv">How it fits into your next class</h2><ol class="use">
<li class="rv"><span class="stmp" style="--r:-8deg">${ic("target", 38)}</span><div><h3>Pick one challenge</h3><p>Say “both hands up for the whole round.” The kids know exactly what you’re looking for.</p></div></li>
<li class="rv"><span class="stmp" style="--r:6deg">${ic("star", 38)}</span><div><h3>Stamp the passport</h3><p>When a student gets it, mark it on the spot. A sticker or your initials work too.</p></div></li>
<li class="rv"><span class="stmp" style="--r:-4deg">${ic("chat", 38)}</span><div><h3>Send the update</h3><p>Open a message, add the name and the skill, and let mom or dad know.</p></div></li></ol>`,
  ben: ["Make student progress visible", "Give kids new goals to work toward", "Help parents understand their child’s development", "Organize achievements in one place", "Make student feedback easier", "Reinforce motivation between belt tests"],
  sum: ["Printable and editable student passports", "12 skill challenges", "Whole-class progress tracker", "12 parent update messages", "Customizable student goals", "Your school name on the materials"],
  gua: "Use it in your next few classes. If it isn’t right for your students, ask Hotmart for a refund within 7 days of your purchase.",
  faq: [["Didn’t I just buy something like this?", "What you just ordered helps you decide what to teach. The Passport is for after the drill: it shows each student, and their parents, what improved."], ["Will it work with my belt system?", "Yes. Belts, skills and goals can be changed, so you can follow the order your own school uses."], ACCESS, ["Do I need a special printer or app?", "No. A regular printer is enough for the passports. The editable files are easiest to change on a computer."], PAYQ("15")],
},
{
  k: "u2", n: 2, name: "The First 6 Weeks of Taekwondo", value: 39.9, price: "39.90", pay: "https://pay.hotmart.com/E108914032N", next: "/upsell-3",
  desc: "A clear path for every new Taekwondo student, from the first class to the first progress review.",
  bar: "One more option, for the next kid who walks in",
  h1: "What Happens After a New Student’s First Taekwondo Class?",
  sub: "Give every beginner a clear path through their first six weeks, from their first day on the mat to their first progress review.",
  alt: "The First 6 Weeks program: six-week plan on a tablet, welcome checklist, progress review and follow-up messages",
  cta: "YES! GIVE ME THE 6-WEEK PROGRAM FOR $39.90", stk: "Get the 6-week program, $39.90", no: "No thanks, I’ll continue without the 6-week program.", ask: "Add the 6-week program to your order?",
  problem: `${photo("photo-welcome", "Instructor welcoming a smiling white-belt student")}
<div class="rv"><h2>Day one is easy. Then comes week two.</h2>
<p>The new kid gets a warm hello, a borrowed dobok and a first kick. Everybody’s smiling.</p>
<p>After that, what happens depends on how busy you are that evening. You’ve probably seen a few of these:</p></div>
<ul class="sit">
<li class="rv"><h3>The shy one</h3><p>He holds dad’s hand at the edge of the mat and won’t step on.</p></li>
<li class="rv"><h3>The beginner in a class that’s already moving</h3><p>Twelve kids know the warm-up. One is copying the kid in front, half a second late.</p></li>
<li class="rv"><h3>The parent with a fair question</h3><p>“So, how’s she doing?” You know she’s doing fine. You’d just like to have something to show.</p></li>
<li class="rv"><h3>The empty spot in line</h3><p>He missed Tuesday. Then Thursday. You meant to text.</p></li>
<li class="rv"><h3>The plan in your head</h3><p>Every new student gets a different start, because you make it up as you go.</p></li></ul>`,
  carH: "See the program", carP: "Sample pages. Tap any of them to zoom in.",
  shots: [["calendar", "Editable 6-week calendar", "Move the weeks around to match your schedule."], ["first", "First lesson outline", "What to do before, during and after class one."], ["welcome", "Welcome resources", "The small things that make a kid feel expected."], ["messages", "Attendance follow-up", "The text you meant to send, already written."], ["review", "First progress review", "A simple page to go over with the family."], ["framework", "Onboarding framework", "The whole path, and who takes care of what."]],
  incH: "Everything in the program",
  inc: [["flag", "First Lesson Outline", "Walk into a student’s first class knowing how it starts, flows and ends."], ["cal", "Editable 6-Week Calendar", "Lay out the first six weeks, then adjust them to your class days."], ["heart", "New Student Welcome Resources", "Make new students and their parents feel they’re in the right place."], ["chat", "Attendance Follow-Up Messages", "Check in after a missed class without staring at a blank text."], ["star", "First Progress Review Template", "Sit down with parents and point to what their child can do now."], ["list", "Six-Week Student Onboarding Framework", "Give every beginner the same good start, no matter who’s teaching."]],
  use: `<div class="rv"><h2>Six weeks, one step at a time</h2><p>A suggested path. Keep it as it is, or change the order, the pace and the skills to fit your school.</p></div><ol class="path">
${[["Welcome &amp; Confidence", "Learn the name, show them the mat, and end on one thing they did well."], ["Building Familiarity", "Same warm-up, same buddy, same spot in line. The room starts to feel normal."], ["Developing Consistency", "Two classes a week become routine. If one gets missed, the message is ready."], ["Celebrating Progress", "Point out something they couldn’t do on day one. Let them show it."], ["Strengthening Engagement", "Give them a new goal and a small role, like leading a stretch."], ["Reviewing Achievements", "Go over the progress review with the student and their parents, then talk about what’s next."]].map(([t, p], i) => `<li class="rv"><u>${i + 1}</u><h3>${t}</h3><p>${p}</p></li>`).join("\n")}</ol>`,
  ben: ["Give beginners a structured introduction", "Make new students feel welcome", "Organize the first six weeks", "Simplify attendance follow-up", "Improve communication with parents", "Create a consistent onboarding experience"],
  sum: ["First lesson outline", "Editable 6-week calendar", "New student welcome resources", "Attendance follow-up messages", "First progress review template", "Six-week student onboarding framework"],
  gua: "Plan your next beginner’s first weeks with it. If it doesn’t fit the way you teach, ask Hotmart for a refund within 7 days of your purchase.",
  faq: [["Is this another set of drills?", "No. It organizes everything around the drills: the first lesson, the welcome, the follow-up and the first review. You keep teaching the techniques you already teach."], ["My beginners join a mixed class. Will it still work?", "Yes. You can follow one new student through the six weeks while the rest of the class carries on."], ["Can I change the calendar?", "Yes, it’s editable. Adjust it for one, two or three classes a week, and use the belts and skills of your own system."], ACCESS, ["What do I need to open it?", "A phone, tablet or computer. Changes are easiest to make on a computer, and you can print the pages you want on paper."], PAYQ("39.90")],
},
{
  k: "u3", n: 3, name: "Taekwondo School Edition", value: 97, price: "97", pay: "https://pay.hotmart.com/D108914062X", next: "/thank-you",
  desc: "A shared set of resources for the instructors of one Taekwondo school.",
  bar: "Last option, for schools with more than one instructor",
  h1: "What Happens to Your Taekwondo Classes When You’re Not There?",
  sub: "Give your instructors a shared set of resources to keep student progress, class routines and communication organized across your school.",
  alt: "Taekwondo School Edition resource package on a laptop with the implementation guide, progress record and handover template",
  cta: "YES! UPGRADE TO SCHOOL EDITION FOR $97", stk: "Get School Edition for $97", no: "No thanks, I’ll continue without School Edition.", ask: "Add School Edition to your order?",
  problem: `<div class="rv"><h2>Your school shouldn’t live in your head</h2><p>You’re home with a fever. Your assistant is covering the kids’ class.</p></div>
<div class="msg rv"><time>Thursday, 5:40 PM</time><p>Hey, who’s testing for yellow?</p><p>And where did you guys stop on Tuesday?</p><p>Ava’s dad is here asking about her next goal</p><p class="me">Give me a sec</p></div>
<div class="rv"><p>Your assistant can teach. What’s missing is everything you know and never wrote down: who’s new, who’s coming back from a sore ankle, what you promised a parent last week.</p></div>
<div class="cmp"><div class="rv"><h3>Every instructor on their own</h3><ul>${["Each class runs a different way", "Notes sit in three phones", "Parents hear different answers", "The handover is a text at 5:40"].map((x) => `<li>${ic("x", 20)}<span>${x}</span></li>`).join("")}</ul></div>
<div class="yes rv"><h3>One shared set</h3><ul>${["The same routine to start from", "One progress record per student", "The same wording for parents", "A handover page filled in before class"].map((x) => `<li>${ic("check", 20)}<span>${x}</span></li>`).join("")}</ul></div></div>`,
  carH: "Inside School Edition", carP: "Sample pages. Tap any of them to zoom in.",
  shots: [["package", "Resource package", "All the files for your school, in one place."], ["branded", "School-branded materials", "Put your name and colors on what students receive."], ["progress", "Student progress", "Any instructor can see where a student stands."], ["handover", "Instructor handover", "What the next instructor needs to know before class."], ["routine", "Shared coaching routine", "The same structure, whoever is teaching."], ["guide", "Implementation guide", "What to set up first, and what can wait."], ["license", "Single-location license", "Covers the instructors of one school."]],
  incH: "What your school receives",
  inc: [["box", "School Edition Resource Package", "One set of materials your whole team works from."], ["pen", "Editable School-Branded Student Materials", "What students take home carries your school’s name."], ["star", "Student Progress Resources", "Keep each student’s progress clear to every instructor."], ["swap", "Instructor Handover Templates", "Pass a class to someone else in one page."], ["list", "Shared Coaching Routine Templates", "Agree on how classes run, then let each instructor teach."], ["book", "Practical Implementation Guide", "Roll it out in steps, without stopping your classes."], ["flag", "Customizable School Resources", "Adapt the wording, belts and details to your school."], ["shield", "Single-Location School License", "Share the materials with the instructors at your location."]],
  incX: `<div class="cmp"><div class="yes rv"><h3>Your license covers</h3><ul>${["All instructors at one school location", "Printing materials for your own students", "Adding your school’s name and colors"].map((x) => `<li>${ic("check", 20)}<span>${x}</span></li>`).join("")}</ul></div><div class="rv"><h3>It doesn’t cover</h3><ul>${["Reselling the materials", "Sharing them outside your school", "Additional locations"].map((x) => `<li>${ic("x", 20)}<span>${x}</span></li>`).join("")}</ul></div></div>
<p class="soft">School Edition is a set of files and templates. It isn’t management software: it won’t bill members, take attendance or send messages for you.</p>`,
  use: `${photo("photo-team", "Head instructor going over a clipboard with the team")}<div class="rv"><h2>Start with one class</h2><p>You don’t have to change the whole school on Monday.</p></div><ol class="plan">
<li class="rv"><div><h3>Add your school’s name</h3><p>Choose the materials you’ll use first and make them yours.</p></div></li>
<li class="rv"><div><h3>Walk your instructors through them</h3><p>Use the guide to show the routine, the progress pages and the handover.</p></div></li>
<li class="rv"><div><h3>Try it with one group</h3><p>Pick the class that changes hands most often. Fill in the handover before each lesson.</p></div></li>
<li class="rv"><div><h3>Adjust, then add the next class</h3><p>Keep what worked for your team and move on to the next group.</p></div></li></ol>`,
  ben: ["Create consistent teaching routines", "Organize communication between instructors", "Customize resources with your school identity", "Simplify instructor handovers", "Keep student progress organized", "Give your team access to shared materials", "Implement the resources across one school location"],
  sum: ["School Edition resource package", "Editable school-branded student materials", "Student progress resources", "Instructor handover templates", "Shared coaching routine templates", "Practical implementation guide", "Customizable school resources", "Single-location school license"],
  gua: "Go through the materials with your instructors. If they’re not right for your school, ask Hotmart for a refund within 7 days of your purchase.",
  faq: [["I only have one assistant. Is it still worth it?", "It can be, if that person ever runs a class without you. If you teach every class yourself and plan to keep it that way, you probably don’t need School Edition."], ["How many instructors can use it?", "All the instructors who teach at your one licensed location."], ["I have two schools. Does one license cover both?", "No. The license is for a single location. Reselling the files or sharing them outside your school isn’t allowed."], ["Is this software?", "No. You get files and templates to edit, print and share with your team. There’s no system to install."], ["Can we add our name and belt system?", "Yes. You can add your school’s name and adapt the belts, skills and wording."], ACCESS, PAYQ("97")],
},
];
const put = (d, s) => { fs.mkdirSync(path.join(root, d), { recursive: true }); fs.writeFileSync(path.join(root, d, "index.html"), s); console.log(d, Math.round(s.length / 1024) + " KB"); };
for (const u of U) put(`upsell-${u.n}`, page(u));
put("thank-you", `${head("Thank you", "Your Taekwondo Coach Toolkit order.")}
<body class="u1"><div class="top"><div class="in"><p>Taekwondo Coach Toolkit</p></div></div>
<main class="ty"><section><div class="w"><h1>Thank you, Coach.</h1><p class="h1b" style="margin-top:16px">You’re all done here. Your next step is in your inbox.</p>
<ol><li>Look for an email from Hotmart at the address you used to buy.</li><li>Open it to access your materials. Anything you added to your order is delivered by Hotmart too.</li><li>Can’t find it? Check your spam and promotions folders, and give it a few minutes.</li></ol>
<p class="mut" style="margin-top:26px">See you on the mat.</p></div></section></main>
${foot}</body></html>
`);
