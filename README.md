# 圣诞夜 · 雪国八音盒

一座可以拖动旋转、会下雪、会亮灯的 3D 玻璃雪景球，配有 Wham!《Last Christmas》与 Mariah Carey《All I Want for Christmas Is You》两首圣诞金曲。

📱 在线体验（手机、电脑均可）：https://oixiao.github.io/snowglobe-noel-2026/

## 怎么玩

- 点「摇响八音盒」开始：首次点播才按需读取第一首的在线音频，随后灯串、树灯与雪片会随音乐亮起、旋转。
- 拖动旋转、滚轮或双指缩放、双击复位；底部可切歌、暂停、静音、下一场雪。
- 切到第二首时才下载第二首；在线音频为 128 kbps MP3 副本，约 4MB/首，比本地 320 kbps 原版轻 60%，方便手机加载。
- 为了国内网络访问更稳，入口 HTML 留在 GitHub Pages（约 10KB），样式、脚本、字体与 WebP 海报走 jsDelivr 的 Fastly 节点，音频走 TestingCF 节点（固定引用本仓库的 `v1` 标签）。如果 jsDelivr 某天在你所在网络不可用，页面资源也都在本仓库同路径下，可自行换回 GitHub Pages 直连。
- 请不要直接双击本仓库里的 `index.html` 用 `file://` 打开：浏览器会在 `file://` 下拦截音频与 Web Audio；离线完整版在主人的本地电脑上。

## 说明

- 两首录音的版权归原艺人、唱片公司及相应权利人所有，来自本人已下载的 MP3，仅作个人、非商业的圣诞分享；请勿商用或二次分发。
- 场景、界面、代码与字体子集等由项目原创/裁剪，字体为 Noto Serif SC（OFL），Three.js 为 MIT。
- 页面设置了 `noindex` 与 `robots.txt`，不希望被搜索引擎收录；请只在亲友之间私下分享。
- 原始 320 kbps 母带保存在主人本地离线版中，在线仓库只放 128 kbps 转码副本，不回传源文件。
