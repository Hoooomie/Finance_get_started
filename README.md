# 股海图志 · 股票入门交互课

[打开课程](https://hoooomie.github.io/Finance_get_started/) · [第一课](https://hoooomie.github.io/Finance_get_started/#lesson/1) · [实验室](https://hoooomie.github.io/Finance_get_started/#lab)

从一家虚构航运商行的融资开始，用八课学习股权、市场定价、财报、估值、风险、分散投资、交易成本和投资判断。配有 15 个互动实验、16 道小测、股市简史、书目和术语表。

## 使用

下载整个仓库并解压，用现代浏览器打开 `index.html` 即可。保留同级脚本、样式和 `art/` 目录。无需安装依赖。外部参考资料需联网。

首页可切换图文和列表视图。海景右上角或页脚可以关闭动效，网页也会遵循系统的「减少动态效果」设置。

进度、收藏和笔记保存在当前浏览器。切换设备或网站地址时，先在「我的学习」下载 JSON 备份，再到新地址恢复。请勿把个人备份提交到公开仓库。

## 维护

GitHub Pages 从 `main` 分支根目录发布。修改后推送到该分支即可更新。

- `course.js` 包含课程、题目和主要资料来源。
- `experiments.js` 和 `plates.js` 包含计算实验和交互图解。
- `atlas.js` 处理页面结构、导航和学习记录，`motion.js` 处理阅读位置和交互动效。
- `tokens.css` 定义颜色和字体，`style.css` 控制排版与响应式布局。
- `*-data.js` 包含简史、术语和书目。字体许可见 [OFL.txt](art/OFL.txt)。

本项目用于投资者教育，不接入真实账户。交易示例采用沪市主板普通 A 股的简化假设，实际交易请核对最新规则和券商费率。
