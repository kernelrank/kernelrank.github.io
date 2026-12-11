"use strict";

const $ = (id) => document.getElementById(id);
const points = (value) => value.toFixed(2);
const speedup = (saving) => `${(1 / (1 - saving)).toFixed(2)}×`;
const usd = (value) => `$${value.toFixed(2)}`;
const state = { backend: "overall", key: "score", descending: true };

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
    ? "跨平台总分是三台设备得分的等权平均。点击列标题可按指标排序。"
    : `${data.backends.find(([id]) => id === state.backend)[1]} · 每个模型在 20 道任务上接受独立复测。`;
  const rows = data.entries.filter((row) => row.backend === state.backend).map((row) => ({
    ...row,
    ...byModel.get(row.model),
    savingsSpeedup: row.savings,
    cost: overall ? row.cost : search[state.backend].find((item) => item.model === row.model).cost,
  }));
  const columns = [
    ["rank", "排名", String], ["model", "模型", String], ["score", "总分 / 100", points],
    ...(overall ? data.backends.slice(1).map(([key, name]) => [key, name, points]) : []),
    ["speed", "速度分 / 80", points], ["correctness", "正确性 / 20", points],
    ["savings", "平均省时", (x) => `${x.toFixed(1)}%`],
    ["savingsSpeedup", "复测等效加速比", (x) => speedup(x / 100)],
    ["passed", "通过复测", (_, row) => `${row.passed} / ${row.tasks}`],
    ["cost", "API 费用 / 题", usd],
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
      element("td", missing ? "未覆盖该预算" : `${(100 * item.saving).toFixed(1)}%`, "number"),
      element("td", missing ? "—" : speedup(item.saving), "number")
    );
    return tr;
  }));
  const limit = isTokens ? `每题 ${budget ? "700" : "100"} 万已报告 token` : `每题 ${budget} 次计数候选评测`;
  $("search-status").textContent = `${limit}。搜索阶段以同卡 eager 为起点；token 轨迹未覆盖该预算时留空。`;
}

async function load(path) {
  const response = await fetch(path);
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  return response.json();
}

Promise.all(["data/leaderboard.json", "data/search.json", "data/tasks.json"].map(load))
  .then(([data, search, tasks]) => {
    const overall = new Map(data.entries.filter((r) => r.backend === "overall").map((r) => [r.model, r]));
    for (const [id, name] of data.backends) {
      const button = element("button", name);
      button.type = "button";
      button.value = id;
      button.addEventListener("click", () => {
        Object.assign(state, { backend: id, key: "score", descending: true });
        renderBoard(data, search);
      });
      $("board-filters").append(button);
      if (id !== "overall") $("search-device").add(new Option(name, id));
    }
    $("search-device").value = "ascend";
    for (const id of ["search-device", "search-mode", "candidate-input", "token-input"]) {
      $(id).addEventListener("input", () => renderSearch(search, overall));
    }
    $("task-body").replaceChildren(...tasks.map((task) => {
      const tr = element("tr");
      for (const value of [`${task.id} · ${task.name}`, task.family, task.workload, task.cases]) {
        tr.append(element("td", String(value)));
      }
      return tr;
    }));
    renderBoard(data, search);
    renderSearch(search, overall);
  })
  .catch(() => {
    $("load-error").textContent = "评测数据加载失败。请刷新页面后重试。";
    $("load-error").hidden = false;
  });
