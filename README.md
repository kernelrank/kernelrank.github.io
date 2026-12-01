# KernelRank

国产加速卡**算子优化能力排行榜** —— 各家模型在昇腾、PPU 等国产芯片上生成算子的性能与正确性排名。

纯静态站点，无构建步骤，无依赖。改 JSON 即改榜。

## 本地预览

```bash
python3 -m http.server -d . 8000
# 打开 http://localhost:8000
```

不能直接双击 `index.html` 打开 —— `fetch()` 在 `file://` 下会被 CORS 拦掉。

## 加一条成绩

编辑 `data/leaderboard.json` 的 `entries`：

```json
{
  "backend": "ascend-950pr",
  "model": "Some Model",
  "org": "Some Lab",
  "score": 89.95,
  "speedup": 2.41,
  "pass_rate": 1.0,
  "ops_passed": 58,
  "ops_total": 60,
  "levels": { "l1": 94.2, "l2": 91.0, "l3": 88.4, "l4": 86.1, "l5": 79.8 },
  "date": "2026-12-01",
  "submission": "https://example.com/evidence"
}
```

| 字段 | 含义 |
| --- | --- |
| `backend` | 对应 `backends[].id`，决定落在哪个芯片的 tab 下 |
| `score` | 总分，`30 + 70 × perf_ratio`；正确性未全通记 0 |
| `speedup` | 相对官方基线的几何平均加速比 |
| `pass_rate` | 通过全部精度用例的算子占比，0–1 |
| `levels` | 分级得分，缺的级别写 `0` 或省略，表格显示 `·` |
| `submission` | 可复现材料链接，有则 Date 变成超链接 |

真实数据填好后，把顶层 `"placeholder": true` 改成 `false`，页面上的「占位中」横幅就会消失。

## 加一块芯片

往 `backends` 里加一项。`"status": "planned"` 的 tab 会灰掉不可点，接入后改成 `"active"`。

```json
{ "id": "ppu", "name": "PPU", "vendor": "厂商", "stack": "软件栈", "status": "active" }
```

## 题目集

`data/tasks.json` 是算子清单，按 L1–L5 分级，当前 60 个，取自 CANNBench 官方题目集。

## 部署

推到 `main` 后由 GitHub Pages 直接发布（Settings → Pages → Deploy from a branch → `main` / `/root`）。
`.nojekyll` 已就位，避免 Jekyll 吞掉下划线开头的路径。
