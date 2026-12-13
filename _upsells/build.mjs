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
<h1>${u.h1}</h1>
<picture class="shot"><source media="(min-width:900px)" srcset="${lg}" width="1080" height="1080"><img src="${img(u.k + "-wide")}" srcset="${sm}" sizes="calc(100vw - 32px)" width="1080" height="558" alt="${u.alt}" fetchpriority="high"></picture>
<div class="ask">
<div class="price"><h2>${u.add}</h2><p><b>$${u.price}</b> one-time payment</p></div>
${WIDGET}
</div>
<div class="more">
<p class="sub">${u.sub}</p>
<ul>${u.list.map((b) => `<li>${check}<span>${b}</span></li>`).join("")}</ul>
<p class="small">${u.small}</p>
</div>
</main>
${foot}
${pixel(u)}
</body>
</html>
`; };

const U = [
{
  k: "u1", name: "Taekwondo Progress Passport", price: "15", bar: "<b>Wait, Coach!</b> Add this before you go",
  h1: "“Coach, how did I do today?”", sub: "Give your students an answer they can take home: a passport that shows what they earned and what comes next.",
  alt: "Taekwondo Progress Passport with skill stamps, a challenge card and a parent update on a phone",
  add: "Add the Progress Passport",
  list: ["Student Progress Passports, printable and editable", "12 Taekwondo skill challenges", "Whole-class progress tracker", "12 parent update messages", "Customizable student goals", "Your school’s name on it"],
  small: "Works with any belt system. Digital files. 7-day guarantee.",
},
{
  k: "u2", name: "The First 6 Weeks of Taekwondo", price: "39.90", bar: "<b>One more, Coach:</b> for the next kid who walks in",
  h1: "What happens after a new student’s first class?", sub: "Give every beginner a clear path, from their first day on the mat to their first progress review.",
  alt: "The First 6 Weeks program: six-week plan on a tablet, welcome checklist, progress review and follow-up messages",
  add: "Add The First 6 Weeks of Taekwondo",
  list: ["First lesson outline", "Editable 6-week calendar", "New student welcome resources", "Attendance follow-up messages", "First progress review template", "Six-week onboarding framework"],
  small: "Adapt it to your schedule and belt system. Digital files. 7-day guarantee.",
},
{
  k: "u3", name: "Taekwondo School Edition", price: "97", bar: "<b>Last one:</b> for schools with a teaching team",
  h1: "What happens to your classes when you’re not there?", sub: "Give your instructors one shared set of resources for student progress, class routines and handovers.",
  alt: "Taekwondo School Edition resource package on a laptop with the implementation guide, progress record and handover template",
  add: "Upgrade to School Edition",
  list: ["School Edition resource package", "Editable materials with your school’s brand", "Student progress resources", "Instructor handover templates", "Shared coaching routine templates", "Practical implementation guide", "License for all instructors at one location"],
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
