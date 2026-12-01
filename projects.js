/* ============================================================
   projects.js —— 从 assets/data/projects.json 读取项目列表并渲染
   兜底：若本地 file:// 或 fetch 被拦，使用内置 fallback 数据
   ============================================================ */

(function () {
  "use strict";

  var FALLBACK = [
    {
      title: "静态站点模板",
      desc: "基于 HTML / CSS / JS 的多页面模板，含导航、卡片与下载区。",
      tags: ["HTML", "CSS", "JS"],
      hue: 250
    },
    {
      title: "Release 文件分发",
      desc: "安装包、压缩包挂在 GitHub Release，页面按钮直链下载。",
      tags: ["GitHub", "Release"],
      hue: 200
    },
    {
      title: "表单收集入口",
      desc: "内嵌第三方智能表单，收集文字反馈与上传文件。",
      tags: ["Form", "iframe"],
      hue: 320
    }
  ];

  /* 生成一张渐变占位缩略图 SVG */
  function thumbSVG(hue) {
    return (
      '<svg viewBox="0 0 400 150" xmlns="http://www.w3.org/2000/svg">' +
      '<defs><linearGradient id="g' + hue + '" x1="0" y1="0" x2="1" y2="1">' +
      '<stop offset="0%" stop-color="hsl(' + hue + ',80%,88%)"/>' +
      '<stop offset="100%" stop-color="hsl(' + (hue + 40) + ',80%,80%)"/>' +
      "</linearGradient></defs>" +
      '<rect width="400" height="150" fill="url(#g' + hue + ')"/>' +
      '<circle cx="330" cy="30" r="46" fill="rgba(255,255,255,0.35)"/>' +
      '<circle cx="60" cy="120" r="30" fill="rgba(255,255,255,0.25)"/>' +
      "</svg>"
    );
  }

  function render(list) {
    var grid = document.getElementById("project-grid");
    if (!grid) return;

    grid.innerHTML = list
      .map(function (p, i) {
        var hue = p.hue || (200 + i * 40);
        var tags = (p.tags || [])
          .map(function (t) { return '<span class="tag">' + t + "</span>"; })
          .join("");
        return (
          '<article class="card project-card reveal in">' +
          '<div class="thumb">' + thumbSVG(hue) + "</div>" +
          "<h3>" + p.title + "</h3>" +
          "<p>" + p.desc + "</p>" +
          '<div class="tags">' + tags + "</div>" +
          "</article>"
        );
      })
      .join("");
  }

  function load() {
    fetch("assets/data/projects.json")
      .then(function (r) {
        if (!r.ok) throw new Error("HTTP " + r.status);
        return r.json();
      })
      .then(function (data) {
        render(data.projects || FALLBACK);
      })
      .catch(function () {
        render(FALLBACK);
      });
  }

  document.addEventListener("DOMContentLoaded", load);
})();
