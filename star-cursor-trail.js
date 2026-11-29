/**
 * Space D Studios — starry cursor trail
 * Delicate 4-pointed sparkle stars that follow the pointer on fine-pointer
 * desktop devices. Zero dependencies. Safe to include on every page.
 */
(function () {
  "use strict";

  if (window.__spaceDStarTrail) return;
  window.__spaceDStarTrail = true;

  function shouldRun() {
    if (typeof window.matchMedia !== "function") return false;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
    if (!window.matchMedia("(pointer: fine)").matches) return false;
    return true;
  }

  function boot() {
    if (!shouldRun()) return;
    if (document.getElementById("space-d-star-trail")) return;

    var COLORS = ["#FFFDF5", "#FFFDF5", "#FFFDF5", "#F5D996", "#F5D996", "#E9C46A", "#CBE6FF", "#D8CCFF"];
    var MAX_PARTICLES = 65;
    var MIN_STEP = 14;
    var MAX_STEP = 18;
    var MIN_SIZE = 6;
    var MAX_SIZE = 20;
    var MIN_LIFE = 700;
    var MAX_LIFE = 1000;

    var canvas = document.createElement("canvas");
    canvas.id = "space-d-star-trail";
    canvas.setAttribute("aria-hidden", "true");
    canvas.style.cssText =
      "position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:99999;display:block;";
    document.body.appendChild(canvas);

    var ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    var dpr = 1;
    var width = 0;
    var height = 0;
    var particles = [];
    var lastX = null;
    var lastY = null;
    var carried = 0;
    var nextStep = 16;
    var rafId = 0;
    var running = true;

    function hexToRgb(hex) {
      var h = hex.replace("#", "");
      return {
        r: parseInt(h.slice(0, 2), 16),
        g: parseInt(h.slice(2, 4), 16),
        b: parseInt(h.slice(4, 6), 16)
      };
    }

    function resize() {
      dpr = Math.max(1, Math.min(window.devicePixelRatio || 1, 3));
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = width + "px";
      canvas.style.height = height + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function drawSparkle(x, y, size, rotation, color, alpha) {
      var outer = size / 2;
      var waist = outer * 0.13;
      var rgb = hexToRgb(color);

      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rotation);

      // Soft radial glow so the star pops on dark navy
      var glowR = outer * 2.15;
      var glow = ctx.createRadialGradient(0, 0, 0, 0, 0, glowR);
      glow.addColorStop(0, "rgba(" + rgb.r + "," + rgb.g + "," + rgb.b + "," + (alpha * 0.55) + ")");
      glow.addColorStop(0.38, "rgba(" + rgb.r + "," + rgb.g + "," + rgb.b + "," + (alpha * 0.18) + ")");
      glow.addColorStop(1, "rgba(" + rgb.r + "," + rgb.g + "," + rgb.b + ",0)");
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(0, 0, glowR, 0, Math.PI * 2);
      ctx.fill();

      // 4-pointed concave diamond (✦) with thin crisp tips
      ctx.globalAlpha = alpha;
      ctx.beginPath();
      ctx.moveTo(0, -outer);
      ctx.quadraticCurveTo(waist, -waist, outer, 0);
      ctx.quadraticCurveTo(waist, waist, 0, outer);
      ctx.quadraticCurveTo(-waist, waist, -outer, 0);
      ctx.quadraticCurveTo(-waist, -waist, 0, -outer);
      ctx.closePath();
      ctx.fillStyle = color;
      ctx.fill();

      // Bright core glint
      ctx.globalAlpha = alpha * 0.9;
      ctx.fillStyle = "#FFFDF5";
      ctx.beginPath();
      ctx.arc(0, 0, Math.max(0.6, outer * 0.12), 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    }

    function spawn(x, y, dirX, dirY) {
      if (particles.length >= MAX_PARTICLES) particles.shift();

      var scatter = 10 + Math.random() * 14;
      var angle = Math.random() * Math.PI * 2;
      var px = x + Math.cos(angle) * scatter * Math.random();
      var py = y + Math.sin(angle) * scatter * Math.random();

      var size = MIN_SIZE + Math.random() * (MAX_SIZE - MIN_SIZE);
      var life = MIN_LIFE + Math.random() * (MAX_LIFE - MIN_LIFE);
      var color = COLORS[(Math.random() * COLORS.length) | 0];

      // Gentle downward / outward drift
      var outX = dirX * (0.04 + Math.random() * 0.1);
      var outY = dirY * (0.04 + Math.random() * 0.1);
      var vx = outX + (Math.random() - 0.5) * 0.18;
      var vy = outY + 0.08 + Math.random() * 0.22;

      particles.push({
        x: px,
        y: py,
        vx: vx,
        vy: vy,
        size: size,
        rot: Math.random() * Math.PI,
        rotV: (Math.random() - 0.5) * 0.012,
        color: color,
        born: performance.now(),
        life: life,
        phase: Math.random() * Math.PI * 2
      });
    }

    function onMove(event) {
      var x = event.clientX;
      var y = event.clientY;
      if (lastX == null) {
        lastX = x;
        lastY = y;
        spawn(x, y, 0, 1);
        return;
      }

      var dx = x - lastX;
      var dy = y - lastY;
      var dist = Math.hypot(dx, dy);
      lastX = x;
      lastY = y;
      if (!dist) return;

      var nx = dx / dist;
      var ny = dy / dist;
      carried += dist;

      while (carried >= nextStep) {
        carried -= nextStep;
        var count = Math.random() < 0.42 ? 2 : 1;
        var i;
        for (i = 0; i < count; i++) spawn(x, y, nx, ny);
        nextStep = MIN_STEP + Math.random() * (MAX_STEP - MIN_STEP);
      }
    }

    function onLeave() {
      lastX = null;
      lastY = null;
      carried = 0;
    }

    function tick(now) {
      if (!running) return;
      ctx.clearRect(0, 0, width, height);

      var i = 0;
      while (i < particles.length) {
        var p = particles[i];
        var t = (now - p.born) / p.life;
        if (t >= 1) {
          particles.splice(i, 1);
          continue;
        }

        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.rotV;

        // Smooth fade + scale-down, with a soft twinkle
        var fade = 1 - t * t;
        var twinkle = 0.78 + 0.22 * Math.sin(now * 0.014 + p.phase);
        var scale = (1 - t * 0.62) * twinkle;
        var alpha = fade * twinkle;
        if (alpha > 0.02) drawSparkle(p.x, p.y, p.size * scale, p.rot, p.color, alpha);
        i += 1;
      }

      rafId = window.requestAnimationFrame(tick);
    }

    function onMotionChange(event) {
      if (event.matches) teardown();
    }

    var reduceQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (typeof reduceQuery.addEventListener === "function") {
      reduceQuery.addEventListener("change", onMotionChange);
    } else if (typeof reduceQuery.addListener === "function") {
      reduceQuery.addListener(onMotionChange);
    }

    function teardown() {
      running = false;
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("resize", resize);
      if (canvas.parentNode) canvas.parentNode.removeChild(canvas);
    }

    resize();
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerleave", onLeave, { passive: true });
    window.addEventListener("resize", resize, { passive: true });
    rafId = window.requestAnimationFrame(tick);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
