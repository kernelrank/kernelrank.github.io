/* KernelRank — static leaderboard renderer. No dependencies. */

(function () {
  "use strict";

  var state = {
    data: null,
    tasks: null,
    backend: null,
    sortKey: "score",
    sortDir: -1
  };

  /* ---------- theme ---------- */

  var btn = document.getElementById("themebtn");
  try {
    var saved = localStorage.getItem("kernelrank-theme");
    if (saved) document.documentElement.setAttribute("data-theme", saved);
  } catch (e) { /* private mode */ }

  btn.addEventListener("click", function () {
    var cur = document.documentElement.getAttribute("data-theme");
    if (!cur) {
      cur = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    }
    var next = cur === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    try { localStorage.setItem("kernelrank-theme", next); } catch (e) {}
  });

  /* ---------- helpers ---------- */

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined && text !== null) n.textContent = text;
    return n;
  }

  function num(v, digits, suffix) {
    if (v === null || v === undefined || v === "" || v === "—") return "—";
    var x = Number(v);
    if (!isFinite(x) || x === 0) return x === 0 ? "—" : "—";
    return x.toFixed(digits) + (suffix || "");
  }

  function pct(v) {
    if (!v) return "—";
    return (Number(v) * 100).toFixed(0) + "%";
  }

  /* ---------- render ---------- */

  function renderHeader() {
    var d = state.data;
    document.getElementById("tagline").textContent = d.tagline || "";
    document.getElementById("tagline-zh").textContent = d.tagline_zh || "";
    document.getElementById("updated").textContent = d.updated || "—";

    var real = d.entries.filter(function (e) { return e.score > 0; });
    var ops = state.tasks ? Object.keys(state.tasks.levels).reduce(function (a, k) {
      return a + state.tasks.levels[k].tasks.length;
    }, 0) : 0;
    var chips = d.backends.filter(function (b) { return b.status === "active"; }).length;

    var stats = [
      [real.length, "models ranked"],
      [ops, "operators"],
      [chips, "chips live"],
      [d.backends.length, "backends"]
    ];
    var host = document.getElementById("stats");
    host.textContent = "";
    stats.forEach(function (s) {
      var w = el("div", "stat");
      w.appendChild(el("div", "n", String(s[0])));
      w.appendChild(el("div", "k", s[1]));
      host.appendChild(w);
    });

    if (d.placeholder) {
      var n = document.getElementById("notice");
      n.textContent = "";
      n.appendChild(el("b", null, "占位中"));
      n.appendChild(el("span", null,
        " — " + (d.placeholder_note || "示例数据，非真实成绩。")));
      n.hidden = false;
    }
  }

  function renderTabs() {
    var host = document.getElementById("tabs");
    host.textContent = "";
    state.data.backends.forEach(function (b) {
      var t = el("button", "tab");
      t.type = "button";
      t.setAttribute("role", "tab");
      t.appendChild(el("span", null, b.name));
      t.appendChild(el("span", "vendor",
        b.status === "planned" ? "待接入" : (b.vendor || "")));
      if (b.status === "planned") t.disabled = true;
      t.setAttribute("aria-selected", String(b.id === state.backend));
      t.addEventListener("click", function () {
        state.backend = b.id;
        renderTabs();
        renderRows();
      });
      host.appendChild(t);
    });
  }

  function renderRows() {
    var tbody = document.getElementById("rows");
    var empty = document.getElementById("emptystate");
    tbody.textContent = "";

    var rows = state.data.entries.filter(function (e) {
      return e.backend === state.backend;
    });

    rows.sort(function (a, b) {
      var x = Number(a[state.sortKey]) || 0;
      var y = Number(b[state.sortKey]) || 0;
      return (x - y) * state.sortDir;
    });

    if (!rows.length) {
      empty.textContent = "";
      empty.appendChild(el("div", null, "该芯片还没有成绩。"));
      var c = el("div");
      c.style.marginTop = "6px";
      c.appendChild(document.createTextNode("往 "));
      c.appendChild(el("code", null, "data/leaderboard.json"));
      c.appendChild(document.createTextNode(" 的 entries 里加一条就会出现在这里。"));
      empty.appendChild(c);
      empty.hidden = false;
      document.getElementById("board").hidden = true;
      return;
    }

    empty.hidden = true;
    document.getElementById("board").hidden = false;

    var maxScore = Math.max.apply(null, rows.map(function (r) {
      return Number(r.score) || 0;
    })) || 1;

    rows.forEach(function (r, i) {
      var tr = el("tr", i === 0 && r.score > 0 ? "top1" : null);

      tr.appendChild(el("td", "rank", String(i + 1)));

      var m = el("td", "model");
      m.appendChild(document.createTextNode(r.model));
      if (r.org && r.org !== "—") m.appendChild(el("span", "org", r.org));
      tr.appendChild(m);

      var sc = el("td", "num score");
      var bar = el("span", "bar", num(r.score, 2));
      var fill = el("span", "fill");
      fill.style.transform = "scaleX(" + ((Number(r.score) || 0) / maxScore) + ")";
      bar.appendChild(fill);
      sc.appendChild(bar);
      tr.appendChild(sc);

      tr.appendChild(el("td", "num", num(r.speedup, 2, "×")));
      tr.appendChild(el("td", "num", pct(r.pass_rate)));

      var ops = el("td", "num hide-sm");
      ops.textContent = (r.ops_passed || 0) + " / " + (r.ops_total || "—");
      tr.appendChild(ops);

      var lv = r.levels || {};
      var lvtd = el("td", "num hide-sm", ["l1", "l2", "l3", "l4", "l5"].map(function (k) {
        return lv[k] ? Number(lv[k]).toFixed(0) : "·";
      }).join(" "));
      tr.appendChild(lvtd);

      var dt = el("td", "num hide-sm");
      if (r.submission) {
        var a = el("a", null, r.date || "—");
        a.href = r.submission;
        a.rel = "noopener";
        dt.appendChild(a);
      } else {
        dt.textContent = r.date || "—";
      }
      tr.appendChild(dt);

      tbody.appendChild(tr);
    });
  }

  function renderSort() {
    var ths = document.querySelectorAll("thead th.sortable");
    Array.prototype.forEach.call(ths, function (th) {
      if (th.dataset.key === state.sortKey) {
        th.setAttribute("aria-sort", state.sortDir < 0 ? "descending" : "ascending");
        th.querySelector(".arrow").textContent = state.sortDir < 0 ? "▼" : "▲";
      } else {
        th.removeAttribute("aria-sort");
        th.querySelector(".arrow").textContent = "▼";
      }
      if (!th.dataset.bound) {
        th.dataset.bound = "1";
        th.addEventListener("click", function () {
          if (state.sortKey === th.dataset.key) state.sortDir *= -1;
          else { state.sortKey = th.dataset.key; state.sortDir = -1; }
          renderSort();
          renderRows();
        });
      }
    });
  }

  function renderMetrics() {
    var host = document.getElementById("metrics");
    host.textContent = "";
    var m = state.data.metrics || {};
    Object.keys(m).forEach(function (k) {
      var row = el("div");
      row.appendChild(el("dt", null, m[k].label));
      row.appendChild(el("dd", null, m[k].desc));
      host.appendChild(row);
    });
  }

  function renderLevels() {
    if (!state.tasks) return;
    var lv = state.tasks.levels;
    var total = Object.keys(lv).reduce(function (a, k) {
      return a + lv[k].tasks.length;
    }, 0);
    document.getElementById("taskssub").textContent =
      "共 " + total + " 个算子，按实现难度分 5 级。题目来源：" +
      (state.tasks.source || "—") + "。";

    var host = document.getElementById("levels");
    host.textContent = "";
    Object.keys(lv).forEach(function (k) {
      var L = lv[k];
      var c = el("div", "levelcard");
      c.appendChild(el("div", "lv", L.label));
      c.appendChild(el("div", "cnt", L.tasks.length + " ops"));
      c.appendChild(el("div", "d", L.desc));
      c.appendChild(el("div", "ops", L.tasks.join(" · ")));
      host.appendChild(c);
    });
  }

  function fail(msg) {
    var empty = document.getElementById("emptystate");
    empty.textContent = msg;
    empty.hidden = false;
    document.getElementById("board").hidden = true;
  }

  /* ---------- boot ---------- */

  Promise.all([
    fetch("data/leaderboard.json", { cache: "no-cache" }).then(function (r) { return r.json(); }),
    fetch("data/tasks.json", { cache: "no-cache" }).then(function (r) { return r.json(); })
      .catch(function () { return null; })
  ]).then(function (res) {
    state.data = res[0];
    state.tasks = res[1];
    var active = state.data.backends.filter(function (b) { return b.status !== "planned"; });
    state.backend = (active[0] || state.data.backends[0] || {}).id;

    renderHeader();
    renderTabs();
    renderSort();
    renderRows();
    renderMetrics();
    renderLevels();
  }).catch(function (e) {
    fail("数据加载失败：" + e.message + "（本地预览需要起 HTTP 服务，不能用 file:// 打开）");
  });
})();
