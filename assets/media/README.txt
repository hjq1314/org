【音视频目录说明】
这里放页面内联播放的音频 / 视频文件。

支持格式：
- 音频：MP3（通用）、WAV、OGG
- 视频：MP4（H.264，通用）、WebM

在 HTML 中引用示例：

音频：
<audio controls src="assets/media/demo.mp3"></audio>

视频：
<video controls src="assets/media/demo.mp4" poster="assets/img/hero.svg"></video>

注意：
1. 大体积视频不建议放进 Git 仓库；超大安装包 / 视频应放到 GitHub Release，
   页面用 Release 下载链接引用。
2. 未放媒体文件时，页面不引用对应标签即可，不影响站点运行。
