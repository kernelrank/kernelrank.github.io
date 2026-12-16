<div align="center">
  <a href="https://kernelrank.github.io/"><img src="assets/readme/banner.png" alt="KernelRank" width="100%"></a>
  <h3>Benchmarking LLM Kernel Optimization for RSI Infrastructure across GPU, PPU, and NPU</h3>
  <a href="https://kernelrank.github.io/"><img src="assets/readme/project.svg" alt="Project Website" height="40"></a>
  <a href="https://arxiv.org/abs/2612.24105"><img src="assets/readme/paper.svg" alt="arXiv Paper" height="40"></a>
  <a href="https://kernelrank.github.io/#leaderboard"><img src="assets/readme/leaderboard.svg" alt="Leaderboard" height="40"></a>
  <a href="https://kernelrank.github.io/#budgets"><img src="assets/readme/budgets.svg" alt="Search Budgets" height="40"></a>
  <a href="https://kernelrank.github.io/#cost"><img src="assets/readme/cost.svg" alt="API Cost" height="40"></a>
</div>

**How much faster can an LLM make a kernel with feedback from real hardware?** KernelRank gives eight models the same 20 tasks on three accelerators. Each model can test up to 80 implementations per task on each device, using compiler errors, correctness checks, and timing results to guide its revisions. We independently retest the fastest eligible implementation against PyTorch eager on the same device.

<a href="assets/readme/figure-1.png"><img src="assets/readme/figure-1.png" width="100%" alt="KernelRank Figure 1. Model N leads the three-device ranking with 57.83 points. Model A achieves a similar speedup at about 40% of the estimated API cost."></a>

**Figure 1. KernelRank at a glance.** The left panel shows scores on each accelerator and the three-device average. The right panel compares speedup with estimated API cost per task. In the paper, Model N and Model A correspond to Gemini 4 Neon and GPT-6.2 Astra, respectively.

## Cross-platform leaderboard

The overall score gives equal weight to NVIDIA RTX PRO 6000, Zhenwu 810E, and Ascend 950PR. Select a device on the [interactive leaderboard](https://kernelrank.github.io/#leaderboard) to inspect its scores and retest results.

| Rank | Model | Score / 100 | Equivalent speedup | Est. API cost / task |
| ---: | :--- | ---: | ---: | ---: |
| 1 | **Gemini 4 Neon** | **57.83** | 2.01× | $56.06 |
| 2 | GPT-6.2 Astra | 55.62 | 1.91× | $22.34 |
| 3 | Qwen4 Max | 44.68 | 1.61× | $9.51 |
| 4 | DeepSeek V4.1 Flash | 43.59 | 1.55× | $2.11 |
| 5 | Kimi K3.1 Pro | 42.99 | 1.55× | $11.83 |
| 6 | GLM-5.3 | 41.35 | 1.54× | $26.00 |
| 7 | MiniMax M4 | 40.47 | 1.52× | $8.86 |
| 8 | MiniMax M3.1 Flash | 32.85 | 1.39× | $1.04 |

**Reading the results.** The two leading models reach 2.01× and 1.91× equivalent speedup. The second costs about 40% as much per task. The [cost chart](https://kernelrank.github.io/#cost) highlights models for which no cheaper option delivers at least the same speedup.

### How scoring works

- **Latency savings · 80 points.** Each task earns up to 4 points in proportion to the fraction of eager latency saved on retest. A 2× speedup earns 2 points. A slower or unsuccessful implementation earns zero.
- **Correctness · 20 points.** Each task earns 0.75 points for passing the independent retest and 0.25 for a correct first counted candidate.
- **Equivalent speedup** is 1 divided by the fraction of latency remaining after averaging task savings. Estimated API cost is reported separately.

## Explore the data

This repository hosts the bilingual GitHub Pages site and its published data. The budget views track the best correct kernels found during search. The final ranking uses independent retests.

| Data | Contents |
| --- | --- |
| [Leaderboard](data/leaderboard.json) | Overall and per-device scores, latency savings, retest counts, and estimated cost |
| [Search budgets](data/search.json) | Mean savings at 0–80 evaluations and at 1M and 7M reported tokens per task. A null checkpoint falls outside the recorded curve. |
| [Hotspot-20](data/tasks.json) | Operator descriptions, workload sources, task families, and test case counts |

<details>
<summary><strong>Run the website locally</strong></summary>

```sh
git clone https://github.com/kernelrank/kernelrank.github.io.git
cd kernelrank.github.io
python3 -m http.server 8000
```

Open [localhost:8000](http://localhost:8000). No build step is required.

</details>

## Citation

```bibtex
@misc{si2026kernelrank,
  title = {{KernelRank}: Benchmarking {LLM} Kernel Optimization for {RSI} Infrastructure across {GPU}, {PPU}, and {NPU}},
  author = {Si, Yuheng and Lu, Jiacheng and Du, Lingyi and Lyu, Linye and
            Liu, Haoji and Huang, Yuyue and Fang, Weicheng and Wang, Liangyu and
            Zhan, Kun and Ye, Nanfei and Liu, Yu and Zhuo, Cheng and Yin, Xunzhao and Li, Yu},
  year = {2026},
  eprint = {2612.24105},
  archivePrefix = {arXiv},
  primaryClass = {cs.AI},
  url = {https://arxiv.org/abs/2612.24105}
}
```
