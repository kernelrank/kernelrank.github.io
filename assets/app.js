"use strict";

const $ = (id) => document.getElementById(id);
const points = (value) => value.toFixed(2);
const speedup = (saving) => `${(1 / (1 - saving)).toFixed(2)}×`;
const usd = (value) => `$${value.toFixed(2)}`;

/* ---------------------------------------------------------------- language */

const STRINGS = {
  zh: {
    toggle: "EN",
    toggleLang: "en",
    description: "KernelRank 在 GPU、PPU 和 NPU 上评测八个大语言模型自主优化算子的能力。这是构建高效递归自我改进（RSI）基础设施的一项基础能力。",
    nav_aria: "站点导航",
    nav_board: "排行榜",
    nav_budgets: "预算对比",
    nav_scoring: "评分规则",
    hero_lede: "自主优化算子是构建更高效的递归自我改进（RSI）基础设施所需的一项基础能力。KernelRank 在三种加速卡上用同一组 20 道题，评测八个大语言模型如何利用硬件反馈改进代码、缩短算子运行时间。总分综合考虑正确性和独立复测确认的耗时节省。",
    hero_cta_board: "查看排行榜",
    hero_cta_paper: "阅读论文",
    fact_tasks: "Hotspot-20 任务",
    fact_cases: "固定测试用例",
    fact_models: "大语言模型",
    fact_budget: "每次搜索的候选评测预算",
    noscript: "请启用 JavaScript 查看交互排行榜。",
    board_title: "KernelRank 排行榜",
    board_filters_aria: "排行榜设备",
    board_table_aria: "模型排名和得分详情",
    board_caption: "完整预算下的发布成绩。API 费用按每题估算，单位为美元。",
    board_context_overall: "跨平台总分是三台设备得分的等权平均。点击列标题可按指标排序。",
    board_context_device: (device) => `${device} · 每个模型在 20 道任务上接受独立复测。`,
    col_rank: "排名",
    col_model: "模型",
    col_score: "总分 / 100",
    col_speed: "速度分 / 80",
    col_correctness: "正确性 / 20",
    col_savings: "平均省时",
    col_speedup: "复测等效加速比",
    col_passed: "通过复测",
    col_cost: "API 费用 / 题",
    budgets_title: "不同搜索预算下的表现",
    budgets_desc: "按相同设备和预算比较搜索阶段的最佳等效加速比。",
    callout_lead: "昇腾上的领先者随预算口径变化。",
    callout_body: "700 万已报告 token 时，Astra 以 1.54× 领先 Neon 的 1.44×。评测满 80 个候选时，Neon 以 1.76× 领先 Astra 的 1.64×。",
    ctrl_device: "设备",
    ctrl_mode: "预算口径",
    mode_candidate: "候选评测次数",
    mode_tokens: "已报告 token",
    ctrl_candidates: "每题候选数",
    ctrl_tokens: "每题 token 预算",
    tokens_1m: "100 万",
    tokens_7m: "700 万",
    search_table_aria: "搜索预算对比结果",
    search_col_saving: "平均耗时节省",
    search_col_speedup: "等效加速比",
    search_uncovered: "未覆盖该预算",
    search_limit_tokens: (budget) => `每题 ${budget ? "700" : "100"} 万已报告 token`,
    search_limit_candidates: (budget) => `每题 ${budget} 次计数候选评测`,
    search_status: (limit) => `${limit}。搜索阶段以同卡 eager 为起点；token 轨迹未覆盖该预算时留空。`,
    cost_title: "性能与 API 成本",
    cost_desc: "每个点代表一个模型。横轴为三台设备的每题平均估算费用，纵轴为独立复测的等效加速比。",
    cost_filters_aria: "成本图设备",
    cost_caption: "连线标出 Pareto 前沿上的模型：在这些点上，其他模型无法以更低成本达到相同或更高的加速。悬停或用键盘聚焦任一模型可看具体数值；切换设备会按该设备的费用与加速重新计算前沿。",
    chart_aria: "各模型的每题平均 API 费用与等效复测加速比散点图，连线为 Pareto 前沿。",
    chart_x: "每题平均估算 API 费用（美元，对数刻度）",
    chart_y: "等效复测加速比",
    tip_cost: "API 费用 / 题：",
    tip_speedup: "复测等效加速比：",
    tip_front: "位于 Pareto 前沿",
    scoring_title: "评分规则",
    scoring_speed_title: "速度分 · 80 分",
    scoring_speed_body: "按独立复测结果计算每题相对于同卡 PyTorch eager 的耗时节省率，再对全部 20 题等权平均。没有通过复测或慢于 eager 的题，速度收益记为零。",
    scoring_correct_title: "正确性 · 20 分",
    scoring_correct_body: "每题通过独立复测得 0.75 分，首个计数候选通过正确性检查再得 0.25 分。两部分分别最高 15 分和 5 分。",
    scoring_speedup_title: "等效加速比",
    scoring_speedup_body: "等效加速比 = 1 ÷ (1 − 平均耗时节省率)。平均省时 50% 对应 2×。搜索曲线按当时的最优合格候选计算，最终榜按独立复测计算。",
    tasks_title: "Hotspot-20 题库",
    tasks_desc: "任务来自语言、图像和视频工作负载，以及通用算子。",
    tasks_summary: "查看 20 道任务及 114 个用例的分布",
    tasks_table_aria: "Hotspot-20 任务清单",
    task_col_task: "任务",
    task_col_family: "分类",
    task_col_workload: "工作负载",
    task_col_cases: "用例数",
    load_error: "评测数据加载失败。请刷新页面后重试。",
    views: (count) => `浏览 ${count} 次`,
  },
  en: {
    toggle: "中文",
    toggleLang: "zh-CN",
    description: "KernelRank benchmarks autonomous kernel optimization by eight LLMs across GPU, PPU, and NPU platforms, evaluating a foundational capability for RSI infrastructure.",
    nav_aria: "Site navigation",
    nav_board: "Leaderboard",
    nav_budgets: "Budgets",
    nav_scoring: "Scoring",
    hero_lede: "Autonomous kernel optimization is a foundational capability for building more efficient infrastructure for recursive self-improvement (RSI). KernelRank tests how well eight LLMs use hardware feedback to speed up the same 20 tasks on three accelerators. Scores combine correctness and independently verified latency savings.",
    hero_cta_board: "View the leaderboard",
    hero_cta_paper: "Read the paper",
    fact_tasks: "Hotspot-20 tasks",
    fact_cases: "fixed test cases",
    fact_models: "language models",
    fact_budget: "candidate evaluations per search",
    noscript: "Enable JavaScript to use the interactive leaderboard.",
    board_title: "KernelRank leaderboard",
    board_filters_aria: "Leaderboard device",
    board_table_aria: "Model ranks and score detail",
    board_caption: "Published results at the full budget. API cost is estimated per task, in US dollars.",
    board_context_overall: "The cross-platform total is the equal-weight mean of the three device scores. Click a column header to sort.",
    board_context_device: (device) => `${device} · every model is independently re-measured on the 20 tasks.`,
    col_rank: "Rank",
    col_model: "Model",
    col_score: "Total / 100",
    col_speed: "Speed / 80",
    col_correctness: "Correctness / 20",
    col_savings: "Mean saving",
    col_speedup: "Re-measured speedup",
    col_passed: "Passed",
    col_cost: "API cost / task",
    budgets_title: "Performance by search budget",
    budgets_desc: "Best equivalent speedup reached during search, compared at the same device and budget.",
    callout_lead: "On Ascend the leader depends on how the budget is measured.",
    callout_body: "At 7M reported tokens, Astra leads with 1.54× against Neon's 1.44×. At a full 80 evaluated candidates, Neon leads with 1.76× against Astra's 1.64×.",
    ctrl_device: "Device",
    ctrl_mode: "Budget measure",
    mode_candidate: "Candidate evaluations",
    mode_tokens: "Reported tokens",
    ctrl_candidates: "Candidates per task",
    ctrl_tokens: "Token budget per task",
    tokens_1m: "1M",
    tokens_7m: "7M",
    search_table_aria: "Search-budget comparison",
    search_col_saving: "Mean latency saved",
    search_col_speedup: "Equivalent speedup",
    search_uncovered: "not covered at this budget",
    search_limit_tokens: (budget) => `${budget ? "7M" : "1M"} reported tokens per task`,
    search_limit_candidates: (budget) => `${budget} counted candidate evaluations per task`,
    search_status: (limit) => `${limit}. Search starts from eager on the same card; a row is left blank where the token trace does not cover the budget.`,
    cost_title: "Performance and API cost",
    cost_desc: "Each point is one model. The horizontal axis is the estimated average cost per task across the three devices; the vertical axis is the equivalent speedup from independent re-measurement.",
    cost_filters_aria: "Cost chart device",
    cost_caption: "The connected points mark the Pareto front: no other model reaches the same or a higher speedup at a lower cost. Hover or focus a model for its numbers; switching device recomputes the front from that device's cost and speedup.",
    chart_aria: "Scatter plot of mean API cost per task against equivalent re-measured speedup for each model, with the Pareto front connected.",
    chart_x: "Mean estimated API cost per task (USD, log scale)",
    chart_y: "Equivalent re-measured speedup",
    tip_cost: "API cost / task: ",
    tip_speedup: "Re-measured speedup: ",
    tip_front: "On the Pareto front",
    scoring_title: "Scoring",
    scoring_speed_title: "Speed · 80 points",
    scoring_speed_body: "From the independent re-measurement, each task's latency saving is taken against PyTorch eager on the same card, then averaged with equal weight over all 20 tasks. A task that fails re-measurement, or runs slower than eager, contributes no speed gain.",
    scoring_correct_title: "Correctness · 20 points",
    scoring_correct_body: "Each task earns 0.75 points for passing the independent re-measurement, and a further 0.25 points when its first counted candidate passes the correctness check — at most 15 and 5 points respectively.",
    scoring_speedup_title: "Equivalent speedup",
    scoring_speedup_body: "Equivalent speedup = 1 ÷ (1 − mean latency saving), so saving 50% on average corresponds to 2×. Search curves use the best qualifying candidate so far; the final board uses the independent re-measurement.",
    tasks_title: "The Hotspot-20 task set",
    tasks_desc: "Tasks are drawn from language, image and video workloads, plus general-purpose operators.",
    tasks_summary: "Show all 20 tasks and how the 114 cases are distributed",
    tasks_table_aria: "Hotspot-20 task list",
    task_col_task: "Task",
    task_col_family: "Category",
    task_col_workload: "Workload",
    task_col_cases: "Cases",
    load_error: "Failed to load the benchmark data. Refresh the page to try again.",
    views: (count, n) => `${count} view${n === 1 ? "" : "s"}`,
  },
};

function initialLanguage() {
  try {
    const saved = localStorage.getItem("kernelrank-lang");
    if (saved === "zh" || saved === "en") return saved;
  } catch (error) { /* storage blocked */ }
  return "en";
}

const state = { backend: "overall", key: "score", descending: true, lang: initialLanguage() };

const t = (key) => (STRINGS[state.lang][key] !== undefined ? STRINGS[state.lang][key] : STRINGS.zh[key]);

/* `vendor` -> `vendor_en` when the English copy exists, Chinese otherwise. */
const field = (object, name) =>
  (state.lang === "en" && object[`${name}_en`]) || object[name];

/* backends are [id, 中文名] or [id, 中文名, English name] */
const backendName = ([, zh, en]) => (state.lang === "en" && en) || zh;

function applyStaticText() {
  document.documentElement.lang = state.lang === "en" ? "en" : "zh-CN";
  document.querySelector('meta[name="description"]').content = t("description");
  const toggle = $("lang-toggle");
  toggle.textContent = t("toggle");
  toggle.lang = t("toggleLang");
  for (const node of document.querySelectorAll("[data-i18n]")) {
    node.textContent = t(node.dataset.i18n);
  }
  for (const node of document.querySelectorAll("[data-i18n-aria-label]")) {
    node.setAttribute("aria-label", t(node.dataset.i18nAriaLabel));
  }
  for (const node of document.querySelectorAll("[data-i18n-alt]")) {
    node.alt = t(node.dataset.i18nAlt);
  }
  renderPageviews();
  if (cost.data) {
    renderCostFilters();
    renderCost();
  }
}

/* Public view counter, served by our own endpoint; stays hidden if it cannot be read. */
let pageviews = null;

function renderPageviews() {
  if (pageviews == null) return;
  const node = $("pageviews");
  node.textContent = t("views")(pageviews.toLocaleString(state.lang === "en" ? "en-US" : "zh-CN"), pageviews);
  node.hidden = false;
}

function loadPageviews() {
  fetch("https://sumeru.site/kr/count.json")
    .then((response) => (response.ok ? response.json() : Promise.reject(response.status)))
    .then((data) => {
      const count = Number(String(data.count).replace(/[^0-9]/g, ""));
      if (Number.isFinite(count)) {
        pageviews = count;
        renderPageviews();
      }
    })
    .catch(() => { /* blocked or offline: leave the footer as it is */ });
}

/* ------------------------------------------------------------------ render */

function element(tag, text, className) {
  const node = document.createElement(tag);
  if (text != null) node.textContent = text;
  if (className) node.className = className;
  return node;
}

function modelCell(row) {
  const cell = element("th");
  cell.scope = "row";
  const label = element("span", null, "model");
  const logo = element("img");
  logo.src = `assets/${row.logo}.svg`;
  logo.alt = "";
  logo.width = 25;
  logo.height = 25;
  label.append(logo, element("span", row.model));
  cell.append(label);
  return cell;
}

function scoreCell(row) {
  const cell = element("td");
  const marker = element("span", null, "score-track");
  marker.setAttribute("aria-hidden", "true");
  for (const key of ["speed", "correctness"]) {
    const segment = element("span", null, key);
    segment.style.width = `${row[key]}%`;
    marker.append(segment);
  }
  cell.append(element("strong", points(row.score), "score-value"), marker);
  return cell;
}

function renderFilters(data, search) {
  $("board-filters").replaceChildren(...data.backends.map((backend) => {
    const button = element("button", backendName(backend));
    button.type = "button";
    button.value = backend[0];
    button.addEventListener("click", () => {
      Object.assign(state, { backend: backend[0], key: "score", descending: true });
      renderBoard(data, search);
    });
    return button;
  }));
}

function renderBoard(data, search) {
  for (const button of $("board-filters").children) {
    button.setAttribute("aria-pressed", String(button.value === state.backend));
  }
  const byModel = new Map();
  for (const row of data.entries) {
    if (!byModel.has(row.model)) byModel.set(row.model, {});
    byModel.get(row.model)[row.backend] = row.score;
  }
  const overall = state.backend === "overall";
  $("board-context").textContent = overall
    ? t("board_context_overall")
    : t("board_context_device")(backendName(data.backends.find(([id]) => id === state.backend)));
  const rows = data.entries.filter((row) => row.backend === state.backend).map((row) => ({
    ...row,
    ...byModel.get(row.model),
    savingsSpeedup: row.savings,
    cost: overall ? row.cost : search[state.backend].find((item) => item.model === row.model).cost,
  }));
  const columns = [
    ["rank", t("col_rank"), String], ["model", t("col_model"), String], ["score", t("col_score"), points],
    ...(overall ? data.backends.slice(1).map((backend) => [backend[0], backendName(backend), points]) : []),
    ["speed", t("col_speed"), points], ["correctness", t("col_correctness"), points],
    ["savings", t("col_savings"), (x) => `${x.toFixed(1)}%`],
    ["savingsSpeedup", t("col_speedup"), (x) => speedup(x / 100)],
    ["passed", t("col_passed"), (_, row) => `${row.passed} / ${row.tasks}`],
    ["cost", t("col_cost"), usd],
  ];
  rows.sort((a, b) => (a[state.key] - b[state.key]) * (state.descending ? -1 : 1) || a.rank - b.rank);
  const header = element("tr");
  for (const [key, title] of columns) {
    const th = element("th");
    th.scope = "col";
    if (key === "rank" || key === "model") {
      th.textContent = title;
    } else {
      const button = element("button", title, "sort");
      button.type = "button";
      if (state.key === key) {
        th.setAttribute("aria-sort", state.descending ? "descending" : "ascending");
        const arrow = element("span", state.descending ? " ↓" : " ↑");
        arrow.setAttribute("aria-hidden", "true");
        button.append(arrow);
      }
      button.addEventListener("click", () => {
        state.descending = state.key === key ? !state.descending : key !== "cost";
        state.key = key;
        renderBoard(data, search);
        $("board-head").rows[0].cells[columns.findIndex(([name]) => name === key)].querySelector("button").focus();
      });
      th.append(button);
    }
    header.append(th);
  }
  $("board-head").replaceChildren(header);
  $("board-body").replaceChildren(...rows.map((row) => {
    const tr = element("tr", null, row.rank <= 3 ? `rank-${row.rank}` : "");
    for (const [key, , format] of columns) {
      if (key === "model") tr.append(modelCell(row));
      else if (key === "score") tr.append(scoreCell(row));
      else tr.append(element("td", format(row[key], row), key === "rank" ? "rank" : "number"));
    }
    return tr;
  }));
}

function renderDevices(data) {
  const select = $("search-device");
  const chosen = select.value;
  select.replaceChildren(...data.backends
    .filter(([id]) => id !== "overall")
    .map((backend) => new Option(backendName(backend), backend[0])));
  select.value = chosen || "ascend";
}

function renderSearch(search, overall) {
  const mode = $("search-mode").value;
  const device = $("search-device").value;
  const isTokens = mode === "tokens";
  const budget = Number($(isTokens ? "token-input" : "candidate-input").value);
  $("candidate-value").textContent = $("candidate-input").value;
  $("candidate-control").hidden = isTokens;
  $("token-control").hidden = !isTokens;
  const rows = search[device].map((item) => ({
    model: item.model,
    logo: overall.get(item.model).logo,
    saving: item[mode][budget],
  })).sort((a, b) => (b.saving ?? -1) - (a.saving ?? -1));
  $("search-body").replaceChildren(...rows.map((item, i) => {
    const tr = element("tr");
    const missing = item.saving == null;
    tr.append(
      element("td", missing ? "—" : String(i + 1), "rank"),
      modelCell(item),
      element("td", missing ? t("search_uncovered") : `${(100 * item.saving).toFixed(1)}%`, "number"),
      element("td", missing ? "—" : speedup(item.saving), "number")
    );
    return tr;
  }));
  const limit = isTokens ? t("search_limit_tokens")(budget) : t("search_limit_candidates")(budget);
  $("search-status").textContent = t("search_status")(limit);
}

function renderTasks(tasks) {
  $("task-body").replaceChildren(...tasks.map((task) => {
    const tr = element("tr");
    for (const value of [`${task.id} · ${task.name}`, field(task, "family"), task.workload, task.cases]) {
      tr.append(element("td", String(value)));
    }
    return tr;
  }));
}

/* --------------------------------------------- cost / speedup scatter plot */

const cost = { device: "overall", data: null, search: null };

const measureText = (() => {
  const context = document.createElement("canvas").getContext("2d");
  return (text, font) => { context.font = font; return context.measureText(text).width; };
})();

function svgNode(tag, attributes, text) {
  const node = document.createElementNS("http://www.w3.org/2000/svg", tag);
  for (const name in attributes) node.setAttribute(name, attributes[name]);
  if (text != null) node.textContent = text;
  return node;
}

/* Cheapest first, keeping the best speedup seen: a point is on the front when
   nothing cheaper is at least as fast. */
function costSeries() {
  const rows = cost.data.entries
    .filter((row) => row.backend === cost.device)
    .map((row) => ({
      model: row.model,
      logo: row.logo,
      savings: row.savings,
      speedup: 1 / (1 - row.savings / 100),
      cost: cost.device === "overall"
        ? row.cost
        : cost.search[cost.device].find((item) => item.model === row.model).cost,
    }))
    .sort((a, b) => a.cost - b.cost);
  let best = -Infinity;
  for (const row of rows) {
    row.front = row.speedup > best;
    if (row.front) best = row.speedup;
  }
  return rows;
}

function renderCostFilters() {
  $("cost-filters").replaceChildren(...cost.data.backends.map((backend) => {
    const button = element("button", backendName(backend));
    button.type = "button";
    button.value = backend[0];
    button.setAttribute("aria-pressed", String(backend[0] === cost.device));
    button.addEventListener("click", () => {
      cost.device = backend[0];
      renderCostFilters();
      renderCost();
    });
    return button;
  }));
}

function renderCost() {
  const host = $("cost-chart");
  if (!cost.data) return;
  const rows = costSeries();
  const width = Math.max(320, Math.round(host.clientWidth || 860));
  const compact = width < 640;
  const height = Math.round(Math.min(520, Math.max(330, width * 0.6)));
  const pad = { top: 22, right: compact ? 18 : 30, bottom: 56, left: compact ? 58 : 64 };
  const radius = compact ? 11 : 18;
  const font = `13px ${getComputedStyle(host).fontFamily}`;

  const costs = rows.map((row) => row.cost);
  const speedups = rows.map((row) => row.speedup);
  const xMin = Math.log10(Math.min(...costs) * 0.72);
  const xMax = Math.log10(Math.max(...costs) * 1.4);
  const yMin = Math.floor((Math.min(...speedups) - 0.06) * 10) / 10;
  const yMax = Math.ceil((Math.max(...speedups) + 0.06) * 10) / 10;
  const x = (value) => pad.left + ((Math.log10(value) - xMin) / (xMax - xMin)) * (width - pad.left - pad.right);
  const y = (value) => height - pad.bottom - ((value - yMin) / (yMax - yMin)) * (height - pad.top - pad.bottom);

  const svg = svgNode("svg", {
    viewBox: `0 0 ${width} ${height}`, width, height, class: compact ? "compact" : "",
    role: "img", "aria-label": t("chart_aria"),
  });

  for (let value = yMin; value <= yMax + 1e-9; value += 0.2) {
    const at = Number(value.toFixed(2));
    svg.append(svgNode("line", { class: "grid", x1: pad.left, x2: width - pad.right, y1: y(at), y2: y(at) }));
    svg.append(svgNode("text", {
      class: "tick", x: pad.left - 9, y: y(at) + 4, "text-anchor": "end",
    }, `${at.toFixed(1)}×`));
  }

  for (const at of [0.5, 1, 2, 5, 10, 20, 50, 100, 200]) {
    if (Math.log10(at) < xMin || Math.log10(at) > xMax) continue;
    svg.append(svgNode("text", {
      class: "tick", x: x(at), y: height - pad.bottom + 21, "text-anchor": "middle",
    }, String(at)));
  }

  svg.append(svgNode("line", {
    class: "axis-line", x1: pad.left, x2: width - pad.right,
    y1: height - pad.bottom, y2: height - pad.bottom,
  }));
  svg.append(svgNode("text", {
    class: "axis-title", x: (pad.left + width - pad.right) / 2, y: height - 10, "text-anchor": "middle",
  }, t("chart_x")));
  const titleX = compact ? 11 : 15;
  const titleY = (pad.top + height - pad.bottom) / 2;
  const yTitle = svgNode("text", {
    class: "axis-title", x: titleX, y: titleY, "text-anchor": "middle",
    transform: `rotate(-90 ${titleX} ${titleY})`,
  }, t("chart_y"));
  svg.append(yTitle);

  const placedPoints = rows.map((row) => ({ cx: x(row.cost), cy: y(row.speedup), r: radius }));
  const front = rows.filter((row) => row.front);
  svg.append(svgNode("polyline", {
    class: "front",
    points: front.map((row) => `${x(row.cost)},${y(row.speedup)}`).join(" "),
  }));

  const placedLabels = [];
  const labelLayer = svgNode("g", { class: "labels" });

  /* Try the offsets in order and keep the first clear one; if every candidate
     collides, keep the one that collides least rather than stacking blindly. */
  function placeLabel(cx, cy, text) {
    const w = measureText(text, font);
    const candidates = [
      [cx, cy - radius - 11, "middle"], [cx, cy + radius + 20, "middle"],
      [cx + radius + 10, cy + 5, "start"], [cx - radius - 10, cy + 5, "end"],
      [cx + radius + 6, cy - radius + 1, "start"], [cx - radius - 6, cy - radius + 1, "end"],
      [cx + radius + 6, cy + radius + 12, "start"], [cx - radius - 6, cy + radius + 12, "end"],
      [cx, cy - radius - 28, "middle"], [cx, cy + radius + 37, "middle"],
    ];
    let bestBox = null;
    let bestCost = Infinity;
    for (const [tx, ty, anchor] of candidates) {
      const left = anchor === "middle" ? tx - w / 2 : anchor === "start" ? tx : tx - w;
      const box = { x0: left - 3, y0: ty - 13, x1: left + w + 3, y1: ty + 4, at: [tx, ty, anchor] };
      if (box.x0 < 2 || box.x1 > width - 2 || box.y0 < 2 || box.y1 > height - pad.bottom + 10) continue;
      let overlap = 0;
      for (const other of placedLabels) {
        overlap += Math.max(0, Math.min(box.x1, other.x1) - Math.max(box.x0, other.x0))
                 * Math.max(0, Math.min(box.y1, other.y1) - Math.max(box.y0, other.y0));
      }
      for (const point of placedPoints) {
        const near = { x0: point.cx - point.r - 3, y0: point.cy - point.r - 3,
                       x1: point.cx + point.r + 3, y1: point.cy + point.r + 3 };
        overlap += Math.max(0, Math.min(box.x1, near.x1) - Math.max(box.x0, near.x0))
                 * Math.max(0, Math.min(box.y1, near.y1) - Math.max(box.y0, near.y0));
      }
      if (overlap === 0) { placedLabels.push(box); return box.at; }
      if (overlap < bestCost) { bestCost = overlap; bestBox = box; }
    }
    const box = bestBox || { at: [cx, cy - radius - 11, "middle"], x0: cx, y0: cy, x1: cx, y1: cy };
    placedLabels.push(box);
    return box.at;
  }

  const tip = document.createElement("div");
  tip.className = "chart-tip";
  tip.hidden = true;

  rows.forEach((row, index) => {
    const { cx, cy } = placedPoints[index];
    const group = svgNode("g", {
      class: `point${row.front ? " on-front" : ""}`,
      tabindex: "0", role: "button",
      "aria-label": `${row.model}: ${usd(row.cost)}, ${row.speedup.toFixed(2)}×`,
    });
    group.append(svgNode("circle", { class: "ring", cx, cy, r: radius }));
    const size = radius * 1.3;
    group.append(svgNode("image", {
      href: `assets/${row.logo}.svg`, x: cx - size / 2, y: cy - size / 2,
      width: size, height: size, preserveAspectRatio: "xMidYMid meet",
    }));
    if (!compact) {
      const [tx, ty, anchor] = placeLabel(cx, cy, row.model);
      const label = svgNode("text", { class: "point-label", x: tx, y: ty, "text-anchor": anchor }, row.model);
      labelLayer.append(label);
      group.addEventListener("mouseenter", () => label.classList.add("active"));
      group.addEventListener("mouseleave", () => label.classList.remove("active"));
    }
    group.append(svgNode("circle", { class: "hit", cx, cy, r: radius + 10 }));

    const show = () => {
      for (const other of svg.querySelectorAll(".point.active")) other.classList.remove("active");
      group.classList.add("active");
      tip.replaceChildren(
        element("b", row.model),
        element("div", `${t("tip_cost")}${usd(row.cost)}`),
        element("div", `${t("tip_speedup")}${row.speedup.toFixed(2)}× (${row.savings.toFixed(1)}%)`),
        ...(row.front ? [element("div", t("tip_front"), "front-note")] : [])
      );
      tip.hidden = false;
      const box = tip.getBoundingClientRect();
      const left = cx + 16 + box.width > width ? cx - 16 - box.width : cx + 16;
      tip.style.left = `${Math.max(2, left)}px`;
      tip.style.top = `${Math.max(2, cy - box.height / 2)}px`;
    };
    const hide = () => { group.classList.remove("active"); tip.hidden = true; };
    group.addEventListener("mouseenter", show);
    group.addEventListener("mouseleave", hide);
    group.addEventListener("focus", show);
    group.addEventListener("blur", hide);
    svg.append(group);
  });

  svg.append(labelLayer);
  host.replaceChildren(svg, tip);
}

/* -------------------------------------------------------------------- boot */

async function load(path) {
  const response = await fetch(path);
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  return response.json();
}

applyStaticText();
loadPageviews();

Promise.all(["data/leaderboard.json", "data/search.json", "data/tasks.json"].map(load))
  .then(([data, search, tasks]) => {
    const overall = new Map(data.entries.filter((r) => r.backend === "overall").map((r) => [r.model, r]));
    renderFilters(data, search);
    renderDevices(data);
    $("search-device").value = "ascend";
    for (const id of ["search-device", "search-mode", "candidate-input", "token-input"]) {
      $(id).addEventListener("input", () => renderSearch(search, overall));
    }
    $("lang-toggle").addEventListener("click", () => {
      state.lang = state.lang === "en" ? "zh" : "en";
      try { localStorage.setItem("kernelrank-lang", state.lang); } catch (error) { /* storage blocked */ }
      applyStaticText();
      renderFilters(data, search);
      renderDevices(data);
      renderBoard(data, search);
      renderSearch(search, overall);
      renderTasks(tasks);
    });
    renderTasks(tasks);
    renderBoard(data, search);
    renderSearch(search, overall);
    cost.data = data;
    cost.search = search;
    renderCostFilters();
    renderCost();
    let pending = 0;
    new ResizeObserver(() => {
      cancelAnimationFrame(pending);
      pending = requestAnimationFrame(renderCost);
    }).observe($("cost-chart"));
  })
  .catch(() => {
    $("load-error").textContent = t("load_error");
    $("load-error").hidden = false;
  });

// Keep the last known star count when GitHub is unreachable.
async function loadStars() {
  const count = document.getElementById("star-count");
  const key = "kernelrank-github-stars";
  try {
    const cached = localStorage.getItem(key);
    if (cached) count.textContent = cached;
  } catch { /* Storage may be disabled. */ }
  try {
    const response = await fetch("https://api.github.com/repos/kernelrank/kernelrank.github.io");
    if (!response.ok) return;
    const { stargazers_count: stars } = await response.json();
    if (!Number.isInteger(stars) || stars < 0) return;
    count.textContent = stars.toLocaleString("en-US");
    localStorage.setItem(key, count.textContent);
  } catch { /* Keep the cached count or the placeholder. */ }
}
loadStars();
