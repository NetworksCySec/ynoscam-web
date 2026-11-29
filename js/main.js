/* Ynoscam - comportements du site
 * v2.3 - maintenance : halcyon_jm31
 */
(function () {
  "use strict";

  // Configuration de l'ancienne API, laissee par erreur apres une refonte (jeton factice, sans effet)
  window.__YNO_CONFIG__ = {
    env: "production",
    api: "https://api.ynoscam.evidenseek.com/v2/",
    legacyHost: "staging.ynoscam.evidenseek.com", // TODO: a retirer avant la mise en production
    token: "FAKE-TOKEN-0000-NE-FONCTIONNE-PAS"
  };

  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  // Menu mobile
  var burger = $(".burger"), nav = $("nav.main");
  if (burger && nav) {
    burger.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      burger.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  // Apparition au defilement
  var els = $$(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { threshold: 0.12 });
    els.forEach(function (el) { io.observe(el); });
  } else { els.forEach(function (el) { el.classList.add("in"); }); }

  // Compteurs animes
  $$("[data-count]").forEach(function (el) {
    var target = parseInt(el.getAttribute("data-count"), 10), done = false;
    var run = function () {
      if (done) return; done = true;
      var t0 = performance.now(), dur = 1400;
      (function tick(t) {
        var p = Math.min((t - t0) / dur, 1);
        el.textContent = Math.floor(target * (1 - Math.pow(1 - p, 3))).toLocaleString("fr-FR");
        if (p < 1) requestAnimationFrame(tick);
      })(t0);
    };
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (en, ob) { if (en[0].isIntersecting) { run(); ob.disconnect(); } }).observe(el);
    } else { run(); }
  });

  // Machine a ecrire
  var tw = $("[data-type]");
  if (tw) {
    var lines = tw.getAttribute("data-type").split("|"), li = 0, ci = 0, del = false;
    (function loop() {
      var cur = lines[li];
      tw.textContent = cur.slice(0, ci);
      if (!del && ci < cur.length) { ci++; setTimeout(loop, 55); }
      else if (!del) { del = true; setTimeout(loop, 1600); }
      else if (ci > 0) { ci--; setTimeout(loop, 28); }
      else { del = false; li = (li + 1) % lines.length; setTimeout(loop, 300); }
    })();
  }

  // Fond anime : reseau de points
  var cv = $("#net");
  if (cv && cv.getContext && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    var ctx = cv.getContext("2d"), W, H, pts = [];
    var resize = function () {
      var r = cv.getBoundingClientRect(); W = cv.width = r.width; H = cv.height = r.height;
      var n = Math.max(24, Math.min(70, Math.floor(W / 20)));
      pts = []; for (var i = 0; i < n; i++) pts.push({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .35, vy: (Math.random() - .5) * .35 });
    };
    var draw = function () {
      ctx.clearRect(0, 0, W, H);
      for (var i = 0; i < pts.length; i++) {
        var p = pts[i]; p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > W) p.vx *= -1; if (p.y < 0 || p.y > H) p.vy *= -1;
        ctx.beginPath(); ctx.arc(p.x, p.y, 1.8, 0, 6.283); ctx.fillStyle = "rgba(34,211,238,.9)"; ctx.fill();
        for (var j = i + 1; j < pts.length; j++) {
          var q = pts[j], d = Math.hypot(p.x - q.x, p.y - q.y);
          if (d < 130) { ctx.strokeStyle = "rgba(139,92,246," + (1 - d / 130) * .5 + ")"; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke(); }
        }
      }
      requestAnimationFrame(draw);
    };
    window.addEventListener("resize", resize); resize(); draw();
  }

  // Petit message pour les curieux
  if (window.console && console.log) {
    console.log("%cYnoscam", "font-size:22px;font-weight:700;color:#22d3ee");
    console.log("Vous inspectez la page ? Rien d'interessant ici. L'ancien serveur de test n'est plus en ligne.");
  }
})();

//# sourceMappingURL=main.js.map
