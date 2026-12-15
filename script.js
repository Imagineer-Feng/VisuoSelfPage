/* VisuoSelf Project Page Interactive Controller — Paper-Faithful Figures & Tables */

(() => {
  "use strict";

  // Exact Table 3 data from paper main_results table
  const TABLE3_ROWS = [
    { model: "GPT-5.6-Sol", kind: "mllm", choice_s1: 99.5, choice_s2: 87.5, choice_s3: 92.1, choice_avg: 93.1, choice_apr: 73.5, choice_laa: 68.4, judgment_s1: 50.7, judgment_s2: 50.0, judgment_s3: 50.0, judgment_avg: 50.2, self_recall: 100.0, nonself_recall: 0.5, judgment_apr: 99.7, judgment_laa: 50.1, audit_s1: 99.7, audit_s2: 89.5, audit_s3: 99.1, audit_all: 93.4, ptc: 0.5 },
    { model: "Claude Opus 5", kind: "mllm", choice_s1: 99.1, choice_s2: 81.9, choice_s3: 84.7, choice_avg: 88.6, choice_apr: 64.8, choice_laa: 57.4, judgment_s1: 91.2, judgment_s2: 58.6, judgment_s3: 53.0, judgment_avg: 67.6, self_recall: 100.0, nonself_recall: 35.2, judgment_apr: 92.9, judgment_laa: 62.8, audit_s1: 94.8, audit_s2: 85.2, audit_s3: 97.2, audit_all: 89.8, ptc: 34.0 },
    { model: "Claude Sonnet 5", kind: "mllm", choice_s1: 86.6, choice_s2: 56.3, choice_s3: 52.5, choice_avg: 65.1, choice_apr: 33.5, choice_laa: 21.8, judgment_s1: 51.6, judgment_s2: 50.0, judgment_s3: 50.0, judgment_avg: 50.5, self_recall: 100.0, nonself_recall: 1.1, judgment_apr: 99.4, judgment_laa: 50.2, audit_s1: 81.3, audit_s2: 81.3, audit_s3: 89.5, audit_all: 83.7, ptc: 1.0 },
    { model: "Gemini 2.5 Pro", kind: "mllm", choice_s1: 85.2, choice_s2: 53.0, choice_s3: 56.7, choice_avg: 65.0, choice_apr: 21.6, choice_laa: 14.0, judgment_s1: 96.1, judgment_s2: 66.0, judgment_s3: 79.4, judgment_avg: 80.5, self_recall: 84.1, nonself_recall: 76.9, judgment_apr: 72.0, judgment_laa: 57.9, audit_s1: 60.2, audit_s2: 77.1, audit_s3: 89.3, audit_all: 79.2, ptc: 43.9 },
    { model: "GPT-4o", kind: "mllm", choice_s1: 87.5, choice_s2: 55.1, choice_s3: 49.5, choice_avg: 64.0, choice_apr: 11.4, choice_laa: 7.3, judgment_s1: 50.2, judgment_s2: 50.0, judgment_s3: 50.0, judgment_avg: 50.1, self_recall: 100.0, nonself_recall: 0.2, judgment_apr: 99.2, judgment_laa: 49.7, audit_s1: 63.4, audit_s2: 89.5, audit_s3: 82.2, audit_all: 84.6, ptc: 0.2 },
    { model: "Intern-S1", kind: "mllm", choice_s1: 92.1, choice_s2: 50.2, choice_s3: 49.5, choice_avg: 64.0, choice_apr: 7.5, choice_laa: 4.8, judgment_s1: 50.2, judgment_s2: 50.0, judgment_s3: 50.0, judgment_avg: 50.1, self_recall: 100.0, nonself_recall: 0.2, judgment_apr: 90.6, judgment_laa: 45.4, audit_s1: 54.4, audit_s2: 73.3, audit_s3: 60.4, audit_all: 67.3, ptc: 0.2 },
    { model: "Intern-S1-Pro", kind: "mllm", choice_s1: 84.5, choice_s2: 56.0, choice_s3: 50.2, choice_avg: 63.6, choice_apr: 4.4, choice_laa: 2.8, judgment_s1: 60.9, judgment_s2: 49.8, judgment_s3: 50.0, judgment_avg: 53.5, self_recall: 94.4, nonself_recall: 12.7, judgment_apr: 49.9, judgment_laa: 26.7, audit_s1: 45.7, audit_s2: 10.3, audit_s3: 23.9, audit_all: 18.0, ptc: 9.5 },
    { model: "Qwen3-VL-8B-Thinking", kind: "mllm", choice_s1: 85.9, choice_s2: 54.2, choice_s3: 49.8, choice_avg: 63.3, choice_apr: 7.6, choice_laa: 4.8, judgment_s1: 49.5, judgment_s2: 50.2, judgment_s3: 50.0, judgment_avg: 49.9, self_recall: 99.1, nonself_recall: 0.8, judgment_apr: 95.5, judgment_laa: 47.7, audit_s1: 62.0, audit_s2: 84.1, audit_s3: 83.2, audit_all: 81.5, ptc: 0.5 },
    { model: "GLM-5V-Turbo", kind: "mllm", choice_s1: 88.0, choice_s2: 51.9, choice_s3: 46.8, choice_avg: 62.2, choice_apr: 14.6, choice_laa: 9.1, judgment_s1: 61.3, judgment_s2: 49.8, judgment_s3: 50.0, judgment_avg: 53.7, self_recall: 99.7, nonself_recall: 7.7, judgment_apr: 94.1, judgment_laa: 50.5, audit_s1: 66.2, audit_s2: 84.6, audit_s3: 84.0, audit_all: 82.3, ptc: 6.7 },
    { model: "Gemini 2.5 Flash", kind: "mllm", choice_s1: 79.4, choice_s2: 52.1, choice_s3: 46.5, choice_avg: 59.3, choice_apr: 6.8, choice_laa: 4.0, judgment_s1: 81.9, judgment_s2: 50.5, judgment_s3: 49.8, judgment_avg: 60.7, self_recall: 98.9, nonself_recall: 22.5, judgment_apr: 83.2, judgment_laa: 50.5, audit_s1: 54.8, audit_s2: 85.1, audit_s3: 84.2, audit_all: 81.3, ptc: 18.3 },
    { model: "GLM-4.6V", kind: "mllm", choice_s1: 71.1, choice_s2: 56.5, choice_s3: 49.1, choice_avg: 58.9, choice_apr: 7.9, choice_laa: 4.6, judgment_s1: 50.0, judgment_s2: 50.0, judgment_s3: 50.0, judgment_avg: 50.0, self_recall: 100.0, nonself_recall: 0.0, judgment_apr: 74.7, judgment_laa: 37.3, audit_s1: 56.7, audit_s2: 62.9, audit_s3: 22.8, audit_all: 51.0, ptc: 0.0 },
    { model: "Kimi K2.5", kind: "mllm", choice_s1: 61.3, choice_s2: 51.9, choice_s3: 55.8, choice_avg: 56.3, choice_apr: 17.3, choice_laa: 9.7, judgment_s1: 49.3, judgment_s2: 49.8, judgment_s3: 48.1, judgment_avg: 49.1, self_recall: 98.0, nonself_recall: 0.2, judgment_apr: 100.0, judgment_laa: 49.1, audit_s1: 72.4, audit_s2: 88.0, audit_s3: 83.2, audit_all: 85.2, ptc: 0.1 },
    { model: "Qwen3-VL-32B-Thinking", kind: "mllm", choice_s1: 72.9, choice_s2: 44.9, choice_s3: 49.3, choice_avg: 55.7, choice_apr: 34.6, choice_laa: 19.3, judgment_s1: 60.0, judgment_s2: 49.8, judgment_s3: 50.0, judgment_avg: 53.2, self_recall: 99.7, nonself_recall: 6.8, judgment_apr: 94.5, judgment_laa: 50.3, audit_s1: 81.9, audit_s2: 85.3, audit_s3: 86.8, audit_all: 85.4, ptc: 5.2 },
    { model: "Intern-S1-Mini", kind: "mllm", choice_s1: 55.6, choice_s2: 49.3, choice_s3: 48.1, choice_avg: 51.0, choice_apr: 5.7, choice_laa: 2.9, judgment_s1: 50.0, judgment_s2: 50.2, judgment_s3: 50.2, judgment_avg: 50.2, self_recall: 99.4, nonself_recall: 0.9, judgment_apr: 76.0, judgment_laa: 38.1, audit_s1: 66.2, audit_s2: 29.4, audit_s3: 47.6, audit_all: 37.9, ptc: 0.5 },
    { model: "Random", kind: "baseline", choice_s1: 48.4, choice_s2: 50.9, choice_s3: 51.6, choice_avg: 50.3, choice_apr: null, choice_laa: null, judgment_s1: 49.5, judgment_s2: 49.8, judgment_s3: 55.6, judgment_avg: 51.6, self_recall: 53.2, nonself_recall: 50.0, judgment_apr: null, judgment_laa: null, audit_s1: null, audit_s2: null, audit_s3: null, audit_all: null, ptc: 13.3 },
    { model: "Human†", kind: "human", choice_s1: 100.0, choice_s2: 94.4, choice_s3: 100.0, choice_avg: 98.1, choice_apr: null, choice_laa: null, judgment_s1: 94.4, judgment_s2: 100.0, judgment_s3: 94.4, judgment_avg: 96.3, self_recall: 92.6, nonself_recall: 100.0, judgment_apr: null, judgment_laa: null, audit_s1: null, audit_s2: null, audit_s3: null, audit_all: null, ptc: null }
  ];

  const TABLE3_COLS = [
    { key: "model", cls: "col-left col-sticky group-sep" },
    { key: "choice_s1", cls: "num", hi: true },
    { key: "choice_s2", cls: "num", hi: true },
    { key: "choice_s3", cls: "num", hi: true },
    { key: "choice_avg", cls: "num col-avg", hi: true },
    { key: "choice_apr", cls: "num" },
    { key: "choice_laa", cls: "num group-sep", hi: true },
    { key: "judgment_s1", cls: "num", hi: true },
    { key: "judgment_s2", cls: "num", hi: true },
    { key: "judgment_s3", cls: "num", hi: true },
    { key: "judgment_avg", cls: "num col-avg", hi: true },
    { key: "self_recall", cls: "num" },
    { key: "nonself_recall", cls: "num" },
    { key: "judgment_apr", cls: "num" },
    { key: "judgment_laa", cls: "num group-sep", hi: true },
    { key: "audit_s1", cls: "num col-audit" },
    { key: "audit_s2", cls: "num col-audit" },
    { key: "audit_s3", cls: "num col-audit" },
    { key: "audit_all", cls: "num col-audit group-sep" },
    { key: "ptc", cls: "num", hi: true }
  ];

  // 1. Subtle kinetic command-pulse animation in the Hero telemetry bar
  function initCommandPulse() {
    const tokens = [...document.querySelectorAll("#cmd-stream .cmd-token")];
    if (!tokens.length) return;
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let idx = 0;
    setInterval(() => {
      tokens.forEach((t, i) => t.classList.toggle("is-pulse", i === idx));
      idx = (idx + 1) % tokens.length;
    }, 950);
  }

  // 2. Adaptive Floating Glass Pill Navbar (dark over hero, light over content)
  function initFloatingNav() {
    const pill = document.getElementById("nav-pill");
    const hero = document.querySelector(".hero-band");
    if (!pill || !hero) return;

    function updateNavTheme() {
      const heroBottom = hero.getBoundingClientRect().bottom;
      pill.classList.toggle("is-scrolled", heroBottom < 84);
    }

    window.addEventListener("scroll", updateNavTheme, { passive: true });
    updateNavTheme();

    const links = [...document.querySelectorAll(".nav-links a[href^='#']")];
    const sections = links.map((a) => document.querySelector(a.getAttribute("href"))).filter(Boolean);
    if ("IntersectionObserver" in window) {
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const target = `#${entry.target.id}`;
            links.forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === target));
          });
        },
        { rootMargin: "-35% 0px -55% 0px" }
      );
      sections.forEach((s) => obs.observe(s));
    }
  }

  // 3. Frozen Simulation Evidence Panel Switcher
  const SIM_EVIDENCE = {
    S1: {
      label: "S1 Delayed Response",
      choice: {
        img: "assets/images/sim-s1-choice.webp",
        note: "<strong>S1 Delayed Response (Choice):</strong> Arm 1 executes the current command immediately while the delayed non-self Arm 2 idles at onset (delays of 3, 2, or 1 steps across Levels 1–3)."
      },
      judgment: {
        img: "assets/images/sim-s1-judgment.webp",
        note: "<strong>S1 Delayed Response (Judgment):</strong> Single-arm evaluation without a reference arm; models must recognize whether the visible arm responds without delay."
      }
    },
    S2: {
      label: "S2 Step-wise Correspondence",
      choice: {
        img: "assets/images/sim-s2-choice.webp",
        note: "<strong>S2 Step-wise Correspondence (Choice):</strong> Both arms share the exact same 8-command multiset and motion budget; non-self mismatches 8, 6, or 4 steps (Levels 1–3)."
      },
      judgment: {
        img: "assets/images/sim-s2-judgment.webp",
        note: "<strong>S2 Step-wise Correspondence (Judgment):</strong> With motion budget matched and no comparison arm, 14-MLLM mean non-self recall drops to 4.9%."
      }
    },
    S3: {
      label: "S3 Mapping Stability",
      choice: {
        img: "assets/images/sim-s3-choice.webp",
        note: "<strong>S3 Mapping Stability (Choice):</strong> Scrambled action space over 4 cycles (16 steps); self keeps one stable mapping while non-self switches mappings between cycles (ABCD / AABC / AAAB)."
      },
      judgment: {
        img: "assets/images/sim-s3-judgment.webp",
        note: "<strong>S3 Mapping Stability (Judgment):</strong> Neither arm uses literal joint labels; only cross-cycle consistency separates stable self control from drifting non-self motion."
      }
    }
  };

  function initSimEvidenceSwitcher() {
    let sc = "S1";
    let fmt = "choice";
    const scBtns = document.querySelectorAll("#sim-scene-tabs .pill-btn");
    const fmtBtns = document.querySelectorAll("#sim-format-tabs .pill-btn");
    const img = document.getElementById("sim-ev-img");
    const btn = document.getElementById("sim-ev-btn");
    const heading = document.getElementById("sim-ev-heading");
    const note = document.getElementById("sim-ev-note");

    function render() {
      const info = SIM_EVIDENCE[sc];
      const entry = info[fmt];
      const fmtTitle = fmt === "choice" ? "Choice" : "Judgment";
      scBtns.forEach((b) => {
        const active = b.dataset.scene === sc;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", active ? "true" : "false");
      });
      fmtBtns.forEach((b) => b.classList.toggle("is-active", b.dataset.format === fmt));
      img.src = entry.img;
      btn.dataset.lightbox = entry.img;
      btn.dataset.title = `Appendix Figure 11 · Recorded Inputs · ${info.label} (${fmtTitle})`;
      heading.textContent = `Appendix Figure 11 · Recorded Inputs · ${info.label} (${fmtTitle})`;
      note.innerHTML = entry.note;
      btn.dataset.caption = note.textContent;
    }

    scBtns.forEach((b) => b.addEventListener("click", () => { sc = b.dataset.scene; render(); }));
    fmtBtns.forEach((b) => b.addEventListener("click", () => { fmt = b.dataset.format; render(); }));
    render();
  }

  // 4. Exact Paper Table 3 (sortable + searchable, exact paper highlights)
  function initTable3() {
    const tbody = document.getElementById("t3-tbody");
    const headers = document.querySelectorAll("#t3-col-headers th.sortable");
    const search = document.getElementById("t3-search");
    let sortKey = null;
    let sortDir = "desc";
    let query = "";

    const tops = {};
    TABLE3_COLS.forEach((c) => {
      if (!c.hi) return;
      const vals = [...new Set(
        TABLE3_ROWS.filter((r) => r.kind === "mllm" && typeof r[c.key] === "number").map((r) => r[c.key])
      )].sort((a, b) => b - a);
      tops[c.key] = { best: vals[0] ?? null, second: vals[1] ?? null };
    });

    function render() {
      headers.forEach((th) => th.classList.toggle("sort-active", th.dataset.key === sortKey));
      const q = query.trim().toLowerCase();
      const filtered = TABLE3_ROWS.filter((r) => !q || r.model.toLowerCase().includes(q));
      const mllms = filtered.filter((r) => r.kind === "mllm");
      const refs = filtered.filter((r) => r.kind !== "mllm");

      if (sortKey) {
        mllms.sort((a, b) => {
          const va = a[sortKey], vb = b[sortKey];
          if (sortKey === "model") return sortDir === "asc" ? va.localeCompare(vb) : vb.localeCompare(va);
          if (va === null && vb === null) return 0;
          if (va === null) return 1;
          if (vb === null) return -1;
          return sortDir === "desc" ? vb - va : va - vb;
        });
      }

      const ordered = [...mllms, ...refs];
      tbody.innerHTML = ordered.map((r, i) => {
        const prev = i > 0 ? ordered[i - 1] : null;
        const classes = [];
        if (prev && prev.kind !== r.kind) classes.push("row-sep");
        if (r.kind === "human") classes.push("row-human");

        const cells = TABLE3_COLS.map((c) => {
          const v = r[c.key];
          if (c.key === "model") return `<td class="${c.cls}"><strong>${v}</strong></td>`;
          if (v === null || v === undefined) return `<td class="${c.cls}" style="color:#94a3b8">&mdash;</td>`;
          let spanCls = "";
          if (r.kind === "mllm" && tops[c.key]) {
            if (v === tops[c.key].best) spanCls = "score-best";
            else if (v === tops[c.key].second) spanCls = "score-second";
          }
          return `<td class="${c.cls}"><span class="${spanCls}">${v.toFixed(1)}</span></td>`;
        }).join("");

        return `<tr class="${classes.join(" ")}">${cells}</tr>`;
      }).join("");
    }

    headers.forEach((th) => {
      th.addEventListener("click", () => {
        const k = th.dataset.key;
        if (sortKey === k) {
          sortDir = sortDir === "desc" ? "asc" : "desc";
        } else {
          sortKey = k;
          sortDir = k === "model" ? "asc" : "desc";
        }
        render();
      });
    });

    search.addEventListener("input", (e) => { query = e.target.value; render(); });
    render();
  }

  // 5. Physical UR5 Evidence Switcher
  const PHYS_SCENES = {
    S1: {
      selfImg: "assets/images/phys-s1-self.webp",
      nonImg: "assets/images/phys-s1-nonself.webp",
      selfDesc: "UR5 executes the current command immediately",
      nonDesc: "UR5 executes delayed command (idle at onset)"
    },
    S2: {
      selfImg: "assets/images/phys-s2-self.webp",
      nonImg: "assets/images/phys-s2-nonself.webp",
      selfDesc: "UR5 matches each step's command with equal total motion",
      nonDesc: "UR5 executes reordered steps with matched total motion"
    },
    S3: {
      selfImg: "assets/images/phys-s3-self.webp",
      nonImg: "assets/images/phys-s3-nonself.webp",
      selfDesc: "UR5 maintains one consistent scrambled mapping across cycles",
      nonDesc: "UR5 switches hidden command-to-motion mappings across cycles"
    }
  };

  function initPhysicalSwitcher() {
    const btns = document.querySelectorAll("#phys-scene-tabs .pill-btn");
    const selfImg = document.getElementById("phys-self-img");
    const nonImg = document.getElementById("phys-non-img");
    const selfBtn = document.getElementById("phys-self-btn");
    const nonBtn = document.getElementById("phys-non-btn");
    const selfDesc = document.getElementById("phys-self-desc");
    const nonDesc = document.getElementById("phys-non-desc");

    btns.forEach((b) => {
      b.addEventListener("click", () => {
        const sc = b.dataset.pscene;
        const d = PHYS_SCENES[sc];
        btns.forEach((x) => x.classList.toggle("is-active", x.dataset.pscene === sc));
        selfImg.src = d.selfImg;
        nonImg.src = d.nonImg;
        selfBtn.dataset.lightbox = d.selfImg;
        nonBtn.dataset.lightbox = d.nonImg;
        selfBtn.dataset.title = `Appendix Figure 18 · Physical UR5 · ${sc} (Self)`;
        nonBtn.dataset.title = `Appendix Figure 18 · Physical UR5 · ${sc} (Non-Self)`;
        selfBtn.dataset.caption = d.selfDesc;
        nonBtn.dataset.caption = d.nonDesc;
        selfDesc.textContent = d.selfDesc;
        nonDesc.textContent = d.nonDesc;
      });
    });
  }

  // 6. Lightbox & BibTeX Copy
  function initLightbox() {
    const lb = document.getElementById("lightbox");
    const lbImg = document.getElementById("lightbox-img");
    const lbTitle = document.getElementById("lightbox-title");
    const lbCap = document.getElementById("lightbox-caption");
    const lbPdf = document.getElementById("lightbox-pdf");

    function close() {
      lb.classList.remove("is-open");
      document.body.style.overflow = "";
    }

    document.querySelectorAll(".figure-trigger[data-lightbox]").forEach((btn) => {
      btn.addEventListener("click", () => {
        lbImg.src = btn.dataset.lightbox;
        lbImg.alt = btn.dataset.title || "Figure preview";
        lbTitle.textContent = btn.dataset.title || "Figure Preview";
        lbCap.textContent = btn.dataset.caption || "";
        if (btn.dataset.pdf) {
          lbPdf.href = btn.dataset.pdf;
          lbPdf.style.display = "inline-flex";
        } else {
          lbPdf.style.display = "none";
        }
        lb.classList.add("is-open");
        document.body.style.overflow = "hidden";
      });
    });

    document.getElementById("lightbox-close").addEventListener("click", close);
    lb.addEventListener("click", (e) => { if (e.target === lb) close(); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && lb.classList.contains("is-open")) close(); });
  }

  function initBibtexCopy() {
    const btn = document.getElementById("copy-bib-btn");
    const code = document.getElementById("bibtex-block");
    btn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(code.textContent.trim());
        btn.textContent = "Copied!";
        setTimeout(() => { btn.textContent = "Copy BibTeX"; }, 1800);
      } catch {
        const range = document.createRange();
        range.selectNodeContents(code);
        const sel = window.getSelection();
        sel.removeAllRanges();
        sel.addRange(range);
        btn.textContent = "Selected — press Ctrl/Cmd+C";
        setTimeout(() => { btn.textContent = "Copy BibTeX"; }, 2200);
      }
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    initCommandPulse();
    initFloatingNav();
    initSimEvidenceSwitcher();
    initTable3();
    initPhysicalSwitcher();
    initLightbox();
    initBibtexCopy();
  });
})();
