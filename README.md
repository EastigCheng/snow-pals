# 东东的滑雪搭子
唯一编辑入口 https://snow-pals-kit-86.chirpytiger1024.chatgpt.site/ 。先更新原站并核验 /api/feed，再同步到 https://eastigcheng.github.io/snow-pals/ 。
GitHub Pages 使用只读副本。先显示本地 data.json，原站可达时刷新。GitHub Actions 每 15 分钟检查一次原站数据，变更时更新本地副本并发布。调度可能延迟。
页面改动须从已发布原站复制对应 app 组件到 ui（保留 client.tsx），并将 public 图片同步至 images，之后执行 npm install 和 node build.cjs，核对两边再发布。
