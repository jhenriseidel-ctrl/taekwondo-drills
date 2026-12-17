// Builds /upsell-1, /upsell-2, /upsell-3 (simple upsell pages: YES / NO on the first screen) and /thank-you.   node _upsells/build.mjs
// The only YES / NO on the page is Hotmart's widget (one-click upsell). Never add checkout links here.
// index.html is never written, only read for its fonts. Images: mockups/mock.mjs -> images.py.
import fs from "fs"; import path from "path"; import crypto from "crypto"; import { fileURLToPath } from "url";
const here = path.dirname(fileURLToPath(import.meta.url)), root = path.join(here, "..");
const css = fs.readFileSync(path.join(here, "upsell.css"), "utf8").replace(/\r/g, "").replace(/\/\*[\s\S]*?\*\//g, "").replace(/\n\s*/g, "\n").trim();
const fonts = fs.readFileSync(path.join(root, "index.html"), "utf8").split("\n").filter((l) => /^\s*@font-face/.test(l)).map((l) => l.trim()).join("\n");
const img = (n) => `/assets/upsell/${n}.webp?v=${crypto.createHash("md5").update(fs.readFileSync(path.join(root, "assets/upsell", n + ".webp"))).digest("hex").slice(0, 6)}`;
const check = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12 5 5 9-11"/></svg>';

// The official code, byte for byte as Hotmart gives it.
const WIDGET = `<!-- HOTMART - Sales Funnel Widget -->
<!--- sales funnel container --->
<div id="hotmart-sales-funnel"></div>

<!--- script load and setup --->
<script src="https://checkout.hotmart.com/lib/hotmart-checkout-elements.js"></script>
<script>
checkoutElements.init('salesFunnel').mount('#hotmart-sales-funnel')
</script>
<!-- HOTMART - Sales Funnel Widget -->`;
// Own event names only, so ad campaign numbers (PageView, InitiateCheckout, Purchase) stay clean.
const pixel = (u) => `<script>
!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
fbq('set','autoConfig',false,'1028690856799275');fbq('init','1028690856799275');
fbq('trackCustom','UpsellView',{content_name:'${u.name}',value:${u.price},currency:'USD'});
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
</head>`;
const foot = "<footer><p>© 2026 Taekwondo Coach Toolkit. Independent coaching resource. It does not replace qualified Taekwondo instruction or appropriate supervision.</p></footer>";

const page = (u) => { const sm = `${img(u.k + "-wide-sm")} 680w, ${img(u.k + "-wide")} 1080w`, lg = img(u.k + "-hero"); return `${head(u.name, u.sub, `<link rel="preconnect" href="https://pay.hotmart.com">\n<link rel="preload" as="image" type="image/webp" media="(max-width:899px)" imagesrcset="${sm}" imagesizes="calc(100vw - 32px)" fetchpriority="high">\n`)}
<body class="${u.k}">
<div class="top"><p>${u.bar}</p></div>
<main>
<div class="hd"><h1>${u.h1}</h1><p class="sub">${u.sub}</p></div>
<div class="shot"><picture><source media="(min-width:900px)" srcset="${lg}" width="1080" height="1080"><img src="${img(u.k + "-wide")}" srcset="${sm}" sizes="calc(100vw - 32px)" width="1080" height="558" alt="${u.alt}" fetchpriority="high"></picture>${u.tag ? `<p class="tag"><b>${u.tag[0]}</b>${u.tag[1]}</p>` : ""}</div>
<div class="ask" id="yes">
<div class="price"><h2>${u.add}</h2><p class="amt"><b>$${u.price}</b><span>one time<br>yours to keep</span></p><p class="math">${u.math}</p></div>
<p class="go"><i></i>Tap YES to add it to your order<i></i></p>
${WIDGET}
</div>
<div class="more">
<div class="vs">
<div class="off"><h3>${u.vs[0]}</h3>${u.vs[1].map((x) => `<p>${x}</p>`).join("")}</div>
<div class="on"><h3>${u.vs[2]}</h3>${u.vs[3].map((x) => `<p>${x}</p>`).join("")}</div>
</div>
<h3 class="get">Say YES and you get all of this</h3>
<ul>${u.list.map(([t, d]) => `<li>${check}<span><b>${t}</b>${d}</span></li>`).join("")}</ul>
<p class="deal">${u.deal}</p>
<a class="up" href="#yes"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20V4M5 11l7-7 7 7"/></svg>Take me to the YES button</a>
<p class="small">${u.small}</p>
</div>
</main>
${foot}
${pixel(u)}
<script>document.querySelector('.up').addEventListener('click',function(e){e.preventDefault();var y=document.getElementById('yes');scrollTo(0,y.getBoundingClientRect().top+scrollY-10)})</script>
</body>
</html>
`; };

// Honest offers only: no invented discounts, deadlines or testimonials. The math lines are plain division of the price.
const U = [
{
  k: "u1", name: "Taekwondo Progress Passport", price: "15", bar: "<b>Wait, Coach!</b> One thing your students will love",
  h1: "“Mom, look what I <em>earned</em> today!”", sub: "End every class with a kid running to the car to show off a new stamp.",
  alt: "Taekwondo Progress Passport with skill stamps, a challenge card and a parent update on a phone",
  add: "Add the Progress Passport", tag: ["50¢", "per student*"], math: "Print it for a class of 30 and it costs you <b>50¢ per student</b>.",
  vs: ["The ride home today", ["“How was class?”", "“Good.”"], "The ride home with the Passport", ["“How was class?”", "“I got my BALANCE stamp! Next one is Quick Feet!”"]],
  list: [["Student Progress Passports", "Printable, editable, ready to stamp"], ["12 skill challenges", "Always a next stamp to chase"], ["Whole-class progress tracker", "See who earned what at a glance"], ["12 parent update messages", "Copy, add the name, send"], ["Customizable student goals", "Every kid knows what to work on"], ["Your school’s name on it", "Parents see your school, not ours"]],
  deal: "They go home proud. Parents see the progress. You look like the most organized coach in town.",
  small: "*$15 ÷ 30 students. Works with any belt system. Digital files you print yourself. 7-day guarantee.",
},
{
  k: "u2", name: "The First 6 Weeks of Taekwondo", price: "39.90", bar: "<b>One more, Coach:</b> keep the kids you sign up",
  h1: "He loved his first class. Then he <em>never came back.</em>", sub: "Have the next six weeks ready before the next new kid walks in.",
  alt: "The First 6 Weeks program: six-week plan on a tablet, welcome checklist, progress review and follow-up messages",
  add: "Add The First 6 Weeks", tag: ["6 weeks", "already planned"], math: "Pay once. Use it for <b>every new student</b> you ever sign up.",
  vs: ["A new kid, no plan", ["Great first class.", "Misses Tuesday. Nobody calls.", "Gone."], "A new kid, with the plan", ["Great first class.", "“We missed Noah on Tuesday! See you Thursday?”", "He’s back on the mat."]],
  list: [["First lesson outline", "Walk into day one with a plan"], ["Editable 6-week calendar", "Know what every week is for"], ["New student welcome resources", "Kids and parents feel at home"], ["Attendance follow-up messages", "Copy and send when someone misses"], ["First progress review template", "Show parents what changed"], ["Six-week onboarding framework", "The same strong start for everyone"]],
  deal: "Think about what one student pays you in a month. Keep just one who would have left, and this can pay for itself.",
  small: "Adapt it to your schedule and belt system. Digital files. Results depend on your school. 7-day guarantee.",
},
{
  k: "u3", name: "Taekwondo School Edition", price: "97", bar: "<b>Last one:</b> for schools with a teaching team",
  h1: "Take the night off. Class still runs <em>your way.</em>", sub: "One shared playbook for every instructor on your team.",
  alt: "Taekwondo School Edition resource package on a laptop with the implementation guide, progress record and handover template",
  add: "Upgrade to School Edition", tag: ["1 license", "your whole team"], math: "Covers every instructor at one location. Team of 4? <b>About $24 each</b>.",
  vs: ["Your night off today", ["“Coach, where did we stop?”", "“Who’s ready for the next skill?”", "Your phone never stops."], "With School Edition", ["They open the handover sheet.", "They teach the routine you set.", "You eat dinner."]],
  list: [["School Edition resource package", "Everything in one place"], ["Editable materials with your brand", "Your school’s name on every sheet"], ["Student progress resources", "Every instructor sees the same record"], ["Instructor handover templates", "Where we stopped, who to watch"], ["Shared coaching routine templates", "One way of running class"], ["Practical implementation guide", "First steps, in order"], ["License for all instructors", "One location, one payment"]],
  deal: "You built the school. It shouldn’t stop every time you step off the mat.",
  small: "Files and templates, not software. One school location, no resale. 7-day guarantee.",
},
];
const put = (d, s) => { fs.mkdirSync(path.join(root, d), { recursive: true }); fs.writeFileSync(path.join(root, d, "index.html"), s); console.log(d, Math.round(s.length / 1024) + " KB"); };
U.forEach((u, i) => put(`upsell-${i + 1}`, page(u)));
const APP = "https://taekwondodrillsapp.lovable.app/", PDF = "/thank-you/Taekwondo-Coach-Toolkit-Access.pdf";
put("thank-you", `${head("Your toolkit is ready", "Open your Taekwondo Coach Toolkit.")}
<body class="u1"><div class="top"><p><b>Thank you, Coach!</b> Your order is complete</p></div>
<main class="ty"><h1>Your Taekwondo toolkit is ready</h1><p class="sub">Open the app and pick an activity for your next class.</p>
<div class="ask"><a class="btn" href="${APP}" target="_blank" rel="noopener">Open my Taekwondo app</a>
<a class="btn alt" href="${PDF}" download>Download my access PDF</a>
<p class="small">The PDF has your app link and a quick start guide. Keep it on your phone.</p></div>
<div class="more"><ul><li>${check}<span>Works on your phone, tablet or computer</span></li><li>${check}<span>Save the app link to your browser favorites</span></li><li>${check}<span>Hotmart also emails you the access to everything you ordered, including any extras you added</span></li></ul>
<p class="small">No email yet? Check your spam and promotions folders.</p></div></main>
${foot}</body></html>
`);
