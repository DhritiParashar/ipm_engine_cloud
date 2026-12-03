window.IPM_STATE = {
  activeModeId: "ALL_IIM_MASTER",
  activeTab: "tab1",
  selectedQuantId: null,
  selectedDilrId: null,
  selectedVarcId: null,
  quantSubTab: "refresher",
  dilrSubTab: "refresher",
  varcSubTab: "refresher"
};

window.getActiveMode = function () {
  return window.IPM_MANIFEST.examModes[window.IPM_STATE.activeModeId] || window.IPM_MANIFEST.examModes.ALL_IIM_MASTER;
};

window.filterByMode = function (list) {
  const modeId = window.IPM_STATE.activeModeId;
  if (modeId === "ALL_IIM_MASTER") return list;
  const filtered = list.filter(m => !m.exams || m.exams.includes(modeId));
  return filtered.length ? filtered : list;
};

window.getQuantModules = function () {
  return window.filterByMode([
    ...(window.IPM_QUANT_CORE || []),
    ...(window.IPM_HIGHER_MATH || []), ...(window.IPM_DEEP_MODULES || []).filter(m => m.pillar === "quant_core" || m.pillar === "higher_math_stats")
  ]);
};

window.getDilrModules = function () {
  return window.filterByMode([...(window.IPM_DILR || []), ...(window.IPM_DEEP_MODULES || []).filter(m => m.pillar === "dilr")]);
};

window.getVarcModules = function () {
  return window.filterByMode([...(window.IPM_VARC || [])]);
};

window.getAllModulesForMode = function () {
  return [
    ...window.getQuantModules(),
    ...window.getDilrModules(),
    ...window.getVarcModules()
  ];
};

window.REFRESHER_LEVEL_FILTER = "ALL";
window.setRefresherLevel = function (lvl) {
  window.REFRESHER_LEVEL_FILTER = lvl;
  window.renderActiveTab();
};

window.renderRefresherCard = function (modId, accentColor) {
  const ref = (window.IPM_CHAPTER_REFRESHERS || {})[modId];
  if (!ref) {
    return `<div class="p-4 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-400">Detailed chapter refresher coming soon.</div>`;
  }
  const baseEx = ref.workedExamples || (ref.workedExample ? [{ level: "Foundation", ...ref.workedExample }] : []); const extraEx = (window.IPM_TIER_EXPANSION || {})[modId] || []; const allEx = [...baseEx, ...extraEx];
  const filteredEx = window.REFRESHER_LEVEL_FILTER === "ALL"
    ? allEx
    : allEx.filter(ex => ex.level === window.REFRESHER_LEVEL_FILTER);

  return `
    <div class="space-y-4">
      <div class="p-4 rounded-xl bg-slate-950/90 border border-${accentColor}-500/30 space-y-2">
        <div class="text-xs font-bold uppercase tracking-wider text-${accentColor}-300">Comprehensive Chapter Overview & Concept Bridge</div>
        <p class="text-xs md:text-sm text-slate-200 leading-relaxed">${ref.overview}</p>
        <div class="pt-2">
          <div class="text-[11px] font-semibold text-amber-300">Prerequisites & Foundational Formulas to Refresh:</div>
          <ul class="list-disc list-inside text-xs text-slate-300 mt-1 space-y-1">
            ${ref.prerequisites.map(p => `<li>${p}</li>`).join("")}
          </ul>
        </div>
      </div>

      <div class="p-4 rounded-xl bg-slate-950/90 border border-slate-800 space-y-2.5">
        <div class="text-xs font-bold uppercase tracking-wider text-indigo-300">Core Principles, Theorems & Exam Laws</div>
        <ul class="space-y-2 text-xs text-slate-300">
          ${ref.corePrinciples.map((rule, i) => `
            <li class="p-3 rounded-lg bg-slate-900 border border-slate-800 leading-relaxed">
              <strong class="text-white">Law ${i + 1}:</strong> ${rule}
            </li>
          `).join("")}
        </ul>
      </div>

      <div class="p-4 rounded-xl bg-emerald-950/20 border border-emerald-700/40 space-y-3">
        <div class="flex flex-wrap items-center justify-between gap-2 border-b border-emerald-800/40 pb-2.5">
          <div class="text-xs font-bold uppercase tracking-wider text-emerald-300">
            Graded Worked Examples Bank (${filteredEx.length} of ${allEx.length} Solved Step-by-Step)
          </div>
          <div class="flex flex-wrap gap-1">
            ${["ALL", "Foundation", "IPMAT Moderate", "IIM Tough"].map(lvl => `
              <button onclick="window.setRefresherLevel('${lvl}')"
                class="px-2.5 py-1 rounded-lg text-[11px] font-bold transition ${
                  window.REFRESHER_LEVEL_FILTER === lvl
                    ? "bg-emerald-600 text-white"
                    : "bg-slate-900 text-slate-300 border border-slate-700 hover:border-emerald-500"
                }">${lvl}</button>
            `).join("")}
          </div>
        </div>

        <div class="space-y-3">
          ${filteredEx.map(ex => `
            <div class="p-3.5 rounded-xl bg-slate-950/90 border border-slate-800 space-y-1.5">
              <div class="flex items-center justify-between gap-2">
                <span class="text-xs font-bold text-white">${ex.problem}</span>
                <span class="shrink-0 text-[10px] px-2 py-0.5 rounded font-semibold ${
                  ex.level === "IIM Tough"
                    ? "bg-rose-500/20 text-rose-300"
                    : ex.level === "IPMAT Moderate"
                    ? "bg-amber-500/20 text-amber-300"
                    : "bg-sky-500/20 text-sky-300"
                }">${ex.level}</span>
              </div>
              <ol class="list-decimal list-inside text-xs text-emerald-100/90 space-y-1 pt-1">
                ${ex.steps.map(s => `<li>${s}</li>`).join("")}
              </ol>
            </div>
          `).join("")}
        </div>
      </div>
    </div>
  `;
};

window.renderExamSwitcher = function () {
  const container = document.getElementById("exam-mode-pills");
  if (!container) return;
  const modes = Object.values(window.IPM_MANIFEST.examModes);
  container.innerHTML = modes.map(m => {
    const active = m.id === window.IPM_STATE.activeModeId;
    return `<button onclick="window.selectExamMode('${m.id}')"
      class="px-3 py-1.5 rounded-lg text-xs font-semibold transition border ${
        active
          ? "bg-indigo-600 text-white border-indigo-400 shadow-md"
          : "bg-slate-800/80 text-slate-300 border-slate-700 hover:bg-slate-700"
      }">
      ${m.label} <span class="ml-1 opacity-75 text-[10px]">(${m.badge})</span>
    </button>`;
  }).join("");

  const mode = window.getActiveMode();
  const banner = document.getElementById("exam-meta-banner");
  if (banner) {
    banner.innerHTML = `
      <div class="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-300">
        <div><strong class="text-indigo-300">Target Campuses:</strong> ${mode.campuses.join(" &bull; ")}</div>
        <div><strong class="text-emerald-300">Pattern:</strong> ${mode.totalQuestions} Qs | ${mode.durationMinutes} Mins | ${mode.sectionalTimeLock ? "Strict Sectional Timer" : "Flexible Pool"}</div>
        <div><strong class="text-amber-300">Marking:</strong> MCQ +${mode.marking.mcqCorrect}/${mode.marking.mcqWrong}${mode.marking.saWrong === 0 ? ` | SA +${mode.marking.saCorrect}/0 (Zero Penalty)` : " | 100% MCQ"}</div>
      </div>
      <div class="mt-1 text-[11px] text-slate-400">${mode.keyFocus}</div>
    `;
  }
};

window.selectExamMode = function (modeId) {
  window.IPM_STATE.activeModeId = modeId;
  window.IPM_STATE.selectedQuantId = null;
  window.IPM_STATE.selectedDilrId = null;
  window.IPM_STATE.selectedVarcId = null;
  window.renderExamSwitcher();
  window.renderActiveTab();
};

// AUTHORITATIVE 6-PILLAR REFRESHER WRAPPER (YOUNGER-READER EXPANDED ARCHITECTURE)
(function () {
  window.renderIpmExpandedSixPillars = function (ref, accentColor) {
    if (!ref) return "";
    const rawParas = Array.isArray(ref.overviewParagraphs) && ref.overviewParagraphs.length
      ? ref.overviewParagraphs
      : String(ref.overview || "").split(/\n\n+/).filter(Boolean);

    const foundationStory = rawParas[0] || "This chapter builds core quantitative and analytical reasoning tested across IPMAT Indore, IPMAT Rohtak, JIPMAT, IIM Bangalore UG, and CUET-UG.";
    const extraBridge = rawParas.slice(1).join(" ") || "How to Think About This Chapter: Instead of memorizing disconnected formulas, break every word problem into three clear stages: (1) Identify what stays fixed vs. what changes, (2) Pick a clean base number (like 100 or the LCM of denominators), and (3) Verify boundary conditions before marking your answer.";

    const prereqs = Array.isArray(ref.prerequisites) ? ref.prerequisites : [];
    const principles = Array.isArray(ref.corePrinciples) ? ref.corePrinciples : [];
    const traps = Array.isArray(ref.conceptBridgeTraps) ? ref.conceptBridgeTraps : [];
    const metrics = ref.examMetrics || {};

    const taxonomyHtml = prereqs.length
      ? `<div class="space-y-2 mt-2">` + prereqs.map((item, idx) => `
          <div class="p-3 rounded-lg bg-white/95 dark:bg-slate-950/70 border border-sky-200 dark:border-slate-800 text-xs text-slate-800 dark:text-slate-200 leading-relaxed">
            <strong class="text-sky-700 dark:text-sky-300">[Sub-Topic ${idx + 1} &bull; How to Spot &amp; Apply]:</strong> ${item}
          </div>
        `).join("") + `</div>`
      : `<p class="text-xs text-slate-800 dark:text-slate-200 leading-relaxed mt-1.5">Master foundational definitions, direct ratio/algebraic setups, and multi-constraint word problems tested across Class 11&ndash;12 and IPMAT entrance papers.</p>`;

    const lawsHtml = principles.length
      ? `<div class="space-y-2 mt-2">` + principles.map((rule, i) => `
          <div class="p-3 rounded-lg bg-white/95 dark:bg-slate-950/70 border border-violet-200 dark:border-slate-800 text-xs text-slate-800 dark:text-slate-200 leading-relaxed">
            <strong class="text-violet-700 dark:text-violet-300">Law ${i + 1} (Rule &amp; Plain-English Meaning):</strong> ${rule}
          </div>
        `).join("") + `</div>`
      : `<p class="text-xs text-slate-800 dark:text-slate-200 leading-relaxed mt-1.5">Always verify domain restrictions (non-zero denominators, positive square roots, and integer constraints) before simplifying equations.</p>`;

    const trapsHtml = traps.length
      ? `<div class="space-y-2 mt-2">` + traps.map((t, i) => `
          <div class="p-3 rounded-lg bg-white/95 dark:bg-slate-950/70 border border-rose-200 dark:border-rose-900/50 text-xs text-slate-800 dark:text-slate-200 leading-relaxed">
            <strong class="text-rose-700 dark:text-rose-300">Mistake #${i + 1} &mdash; ${t.pitfall}:</strong>
            <span class="block mt-0.5 text-emerald-700 dark:text-emerald-300 font-semibold">Safe Guardrail: ${t.bridge}</span>
          </div>
        `).join("") + `</div>`
      : `<div class="p-3 rounded-lg bg-white/95 dark:bg-slate-950/70 border border-rose-200 dark:border-rose-900/50 text-xs text-slate-800 dark:text-slate-200 leading-relaxed mt-2">
          <strong class="text-rose-700 dark:text-rose-300">Common Exam Mistake &mdash; Guessing on -1 MCQs vs. Leaving SA Blank:</strong>
          <span class="block mt-0.5 text-emerald-700 dark:text-emerald-300 font-semibold">Safe Guardrail: In IPMAT Indore Section 1 (Short Answer), wrong answers carry ZERO penalty (+4/0)&mdash;attempt 100% of SA questions! In MCQ sections (+4/-1), eliminate at least 2 options before guessing.</span>
        </div>`;

    const triageBody = `
      <div class="space-y-1.5 mt-1.5 text-xs text-slate-800 dark:text-slate-200 leading-relaxed">
        <p><strong>1. Two-Pass Execution Rhythm:</strong> Spend the first 60% of sectional time solving direct, familiar textbook-style questions (Pass 1) to lock your sectional cutoff safely. Save multi-step word problems for Pass 2.</p>
        <p><strong>2. Target Speed &amp; Strategy:</strong> Aim for <strong>${metrics.targetPace || "1.5 &ndash; 1.8 mins per question"}</strong> using <strong>${metrics.strategy || "Smart Base Substitution & Option Elimination"}</strong>. Never spend more than 2.5 minutes stuck on a single question.</p>
      </div>
    `;

    const pillars = [
      { num: "01", title: "Intuitive Story & First-Principles Foundation (Why This Chapter Matters)", cls: "border-indigo-300 dark:border-indigo-500/30 bg-indigo-50/75 dark:bg-indigo-950/30", tag: "text-indigo-700 dark:text-indigo-300", body: `<p class="text-xs md:text-sm text-slate-800 dark:text-slate-200 leading-relaxed mt-2">${foundationStory}</p>` },
      { num: "02", title: "Deep Concept Bridge: School Textbook Method vs. Smart Exam Intuition", cls: "border-emerald-300 dark:border-emerald-500/30 bg-emerald-50/75 dark:bg-emerald-950/30", tag: "text-emerald-700 dark:text-emerald-300", body: `<p class="text-xs md:text-sm text-slate-800 dark:text-slate-200 leading-relaxed mt-2">${extraBridge}</p>` },
      { num: "03", title: "Step-by-Step Sub-Topic Breakdown & Foundational Building Blocks", cls: "border-sky-300 dark:border-sky-500/30 bg-sky-50/75 dark:bg-sky-950/30", tag: "text-sky-700 dark:text-sky-300", body: taxonomyHtml },
      { num: "04", title: "Annotated Theorems, Core Laws & Plain-English Meanings", cls: "border-violet-300 dark:border-violet-500/30 bg-violet-50/75 dark:bg-violet-950/30", tag: "text-violet-700 dark:text-violet-300", body: lawsHtml },
      { num: "05", title: "Common Student Mistakes, Sign Traps & Guardrails", cls: "border-rose-300 dark:border-rose-500/30 bg-rose-50/75 dark:bg-rose-950/30", tag: "text-rose-700 dark:text-rose-300", body: trapsHtml },
      { num: "06", title: "Exam-Day Pacing, Sectional Cutoff & Triage Playbook", cls: "border-amber-300 dark:border-amber-500/30 bg-amber-50/75 dark:bg-amber-950/30", tag: "text-amber-700 dark:text-amber-300", body: triageBody }
    ];

    return `<div class="space-y-3.5 my-2">` + pillars.map(p => `
      <div class="p-4 rounded-xl border ${p.cls}">
        <div class="flex items-center gap-2">
          <span class="px-2 py-0.5 rounded bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 font-mono text-[10px] font-extrabold ${p.tag}">PILLAR ${p.num}</span>
          <span class="text-xs font-extrabold uppercase tracking-wide ${p.tag}">${p.title}</span>
        </div>
        ${p.body}
      </div>
    `).join("") + `</div>`;
  };

  const origRenderRefresher = window.renderRefresherCard;
  window.renderRefresherCard = function (modId, accentColor) {
    const ref = (window.IPM_CHAPTER_REFRESHERS || {})[modId];
    if (!ref) {
      return typeof origRenderRefresher === "function" ? origRenderRefresher(modId, accentColor) : "";
    }
    const examples = Array.isArray(ref.workedExamples) ? ref.workedExamples : [];
    return `
      <div class="p-5 rounded-2xl bg-slate-950/90 border border-slate-800 space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <span class="text-xs font-extrabold uppercase tracking-wider text-indigo-400">Comprehensive 6-Pillar Master Study Guide &amp; Concept Bridge</span>
          <span class="px-2.5 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 text-[10px] font-bold">Expanded Younger-Reader Guide</span>
        </div>

        ${window.renderIpmExpandedSixPillars(ref, accentColor)}

        ${examples.length ? `
          <div class="p-4 rounded-2xl bg-emerald-950/20 border border-emerald-700/40 space-y-3">
            <div class="text-xs font-extrabold uppercase tracking-wider text-emerald-300">Graded Step-by-Step Worked Examples (${examples.length} Solved Walkthroughs)</div>
            ${examples.map((ex, i) => `
              <div class="p-3.5 rounded-xl bg-slate-900/90 border border-slate-800 space-y-1.5 text-xs">
                <div class="flex items-center justify-between gap-2">
                  <span class="font-bold text-white">Example ${i + 1}: ${ex.problem || ex.q || ""}</span>
                  ${ex.level ? `<span class="px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 text-[10px] font-bold shrink-0">${ex.level}</span>` : ""}
                </div>
                <ol class="list-decimal list-inside space-y-1 text-slate-300 leading-relaxed">
                  ${(ex.steps || []).map(s => `<li>${s}</li>`).join("")}
                </ol>
              </div>
            `).join("")}
          </div>
        ` : ""}
      </div>
    `;
  };
})();
