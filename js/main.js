/* ============================================================
   main.js —— 全局交互：导航高亮 / 滚动入场动效 / 页脚年份
   纯原生，无依赖
   ============================================================ */

(function () {
  "use strict";

  /* ---------- 1. 导航当前页高亮 ---------- */
  function highlightNav() {
    var page = location.pathname.split("/").pop() || "index.html";
    var links = document.querySelectorAll(".nav-links a");
    links.forEach(function (a) {
      var href = a.getAttribute("href");
      if (href === page) {
        a.classList.add("active");
      } else {
        a.classList.remove("active");
      }
    });
  }

  /* ---------- 2. 滚动入场动效（IntersectionObserver） ---------- */
  function initReveal() {
    var els = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      els.forEach(function (el) { el.classList.add("in"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    els.forEach(function (el) { io.observe(el); });
  }

  /* ---------- 3. 页脚自动年份 ---------- */
  function fillYear() {
    var el = document.getElementById("year");
    if (el) el.textContent = new Date().getFullYear();
  }

  /* ---------- 启动 ---------- */
  document.addEventListener("DOMContentLoaded", function () {
    highlightNav();
    initReveal();
    fillYear();
  });
})();
