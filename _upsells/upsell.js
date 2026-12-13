(function () {
  var D = document, $ = function (s) { return D.querySelector(s); }, all = function (s) { return [].slice.call(D.querySelectorAll(s)); };
  var B = D.body.dataset, live = window.UPSELL_LIVE, q = new URLSearchParams(location.search);
  var ev = function (n) { if (window.fbq && B.product) fbq("trackCustom", n, { content_name: B.product, value: +B.value, currency: "USD" }); };
  ev("UpsellView");

  // Links: the checkout gets only campaign parameters, the next step of the preview keeps the whole query string.
  all("a[data-pay]").forEach(function (a) {
    var u = new URL(a.href);
    q.forEach(function (v, k) { if (window.UPSELL_TRACK.test(k)) u.searchParams.set(k, v); });
    a.href = u; a.addEventListener("click", function () { ev("UpsellAccept"); });
  });
  all("a[data-next]").forEach(function (a) { a.href = a.getAttribute("href") + location.search; a.addEventListener("click", function () { ev("UpsellDecline"); }); });

  // Every call to action leads to the one place where the answer counts.
  var decide = $("#decide");
  all('a[href="#decide"]').forEach(function (a) {
    a.addEventListener("click", function (e) {
      e.preventDefault(); ev("UpsellCTA");
      decide.scrollIntoView({ block: "center" });
      setTimeout(function () { decide.classList.remove("pulse"); void decide.offsetWidth; decide.classList.add("pulse"); }, 650);
    });
  });

  // In the funnel the YES / NO buttons are Hotmart's. If they never answer, say what to do; never offer a way out that skips the funnel.
  if (live && decide) {
    var ok = false;
    addEventListener("message", function (e) { if (/(^|\.)hotmart\.com$/.test((function () { try { return new URL(e.origin).hostname; } catch (_) { return ""; } })())) ok = true; });
    setTimeout(function () { if (!ok) $("#slow").hidden = false; }, 12000);
  }

  // Carousel
  var t = $(".trk");
  if (t) {
    var f = all(".trk figure"), n = $(".nav output"), pv = $("#pv"), nx = $("#nx"), tick;
    var step = function () { return f[1].offsetLeft - f[0].offsetLeft; };
    var at = function () { return t.scrollLeft + t.clientWidth >= t.scrollWidth - 4 ? f.length - 1 : Math.round(t.scrollLeft / step()); };
    var show = function () { var i = at(); n.textContent = i + 1 + " / " + f.length; pv.disabled = t.scrollLeft < 8; nx.disabled = i == f.length - 1; };
    pv.onclick = function () { t.scrollBy({ left: -step(), behavior: "smooth" }); };
    nx.onclick = function () { t.scrollBy({ left: step(), behavior: "smooth" }); };
    t.addEventListener("scroll", function () { clearTimeout(tick); tick = setTimeout(show, 60); }, { passive: true });
    addEventListener("resize", show); show();

    var d = $("dialog"), zw = $(".zw"), zi = $(".zw img");
    all(".trk button").forEach(function (b) {
      b.onclick = function () { zw.classList.remove("big"); zi.src = b.dataset.big; zi.alt = b.querySelector("img").alt; d.showModal(); };
    });
    zw.onclick = function () { zw.classList.toggle("big"); if (zw.classList.contains("big")) { zw.scrollLeft = zw.clientWidth / 2; zw.scrollTop = zw.clientHeight / 4; } };
    d.onclick = function (e) { if (e.target == d || e.target.closest(".cl")) d.close(); };
  }

  // Reveal on scroll + sticky button
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }); }, { rootMargin: "0px 0px -8% 0px" });
    all(".rv").forEach(function (e) { io.observe(e); });
    var s = $(".stk");
    if (s) {
      var hb = false, of = false, put = function () { s.classList.toggle("on", hb && !of); s.inert = !(hb && !of); };
      new IntersectionObserver(function (e) { hb = !e[0].isIntersecting && e[0].boundingClientRect.top < 0; put(); }).observe($(".hero .buy"));
      new IntersectionObserver(function (e) { of = e[0].isIntersecting || e[0].boundingClientRect.top < 0; put(); }).observe($(".offer")); put();
    }
  } else all(".rv").forEach(function (e) { e.classList.add("in"); });
})();
