【字体目录说明】
这里放网页字体文件，推荐格式：WOFF2（体积最小、现代浏览器全支持），其次 TTF / OTF。

接入方法（在 css/main.css 顶部加入）：

@font-face {
  font-family: "SiteFont";
  src: url("assets/font/SiteFont.woff2") format("woff2");
  font-weight: 400;
  font-display: swap;
}

然后在 body 或对应元素的 font-family 里引用 "SiteFont" 即可。

注意：
1. 字体文件路径是相对引用它的 CSS 文件位置；当前 CSS 在 css/ 目录，
   若在 CSS 里写路径，应写 ../assets/font/xxx.woff2。
2. 商用字体需确认授权。
3. 未放字体时，页面使用系统默认字体（苹方 / 微软雅黑等），不影响运行。
