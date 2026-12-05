/* GOALISB_IPM_TAB4_GRE_PARITY_V1 */
(function () {
  function getActiveIpmTrack() {
    let track = {
      key: "ALL_IIM",
      name: "All-IIM Comprehensive Master (8 IIMs Unified)",
      qs: 100,
      mins: 150,
      breakdown: "QA-SA (15 Qs) + QA-MCQ (30 Qs) + DILR (25 Qs) + VARC (30 Qs)",
      marking: "MCQ +4/-1 | SA +4/0 (Zero Penalty)"
    };
    document.querySelectorAll("button").forEach(b => {
      if ((b.className || "").includes("bg-indigo-600")) {
        const t = (b.textContent || "").trim();
        if (/Indore & Ranchi/i.test(t)) {
          track = { key: "INDORE", name: "IPMAT Indore & Ranchi (5-Yr IPM)", qs: 90, mins: 120, breakdown: "QA-SA (15 Qs • 40m) + QA-MCQ (30 Qs • 40m) + VARC (45 Qs • 40m)", marking: "MCQ +4/-1 | SA +4/0 (Sectional Time-Locked)" };
        } else if (/Rohtak/i.test(t)) {
          track = { key: "ROHTAK", name: "IPMAT Rohtak (5-Yr IPM)", qs: 120, mins: 120, breakdown: "Quant (40 Qs • 40m) + Logical Reasoning (40 Qs • 40m) + Verbal (40 Qs • 40m)", marking: "All MCQ +4/-1 (480 Max Marks)" };
        } else if (/JIPMAT/i.test(t)) {
          track = { key: "JIPMAT", name: "JIPMAT (Bodh Gaya & Jammu)", qs: 100, mins: 150, breakdown: "Quant (33 Qs) + DILR (33 Qs) + VARC (34 Qs) • 150 Mins Combined", marking: "All MCQ +4/-1 (400 Max Marks)" };
        } else if (/Bangalore/i.test(t)) {
          track = { key: "IIMB", name: "IIM Bangalore (B.Sc. Econ/DS & BBA DBE)", qs: 60, mins: 90, breakdown: "Quant & Higher Math (25 Qs) + Data & LR (15 Qs) + VARC (20 Qs)", marking: "MCQ +4/-1 (240 Max Marks)" };
        } else if (/Mumbai|Lucknow/i.test(t)) {
          track = { key: "IIMM_L", name: "IIM Mumbai & IIM Lucknow (Tech-Mgmt UG)", qs: 75, mins: 120, breakdown: "Applied Quant & Calculus (30 Qs) + Analytics DI (20 Qs) + Verbal (25 Qs)", marking: "MCQ +4/-1 (300 Max Marks)" };
        }
      }
    });
    return track;
  }

  window.renderIpmProctoredTab4 = function (el) {
    const target = el || document.getElementById("tab-content") || document.getElementById("main-workspace") || document.querySelector("main");
    if (!target) return;

    const track = getActiveIpmTrack();
    let hist = [];
    try { hist = JSON.parse(localStorage.getItem("ipm_mock_history_v1") || "[]"); } catch (_) {}
    const modeHist = hist.filter(h => !h.trackKey || h.trackKey === track.key);
    const serial = `IPM-${track.key}-${new Date().toISOString().slice(0, 10).replace(/-/g, "")}-#0${modeHist.length + 1}`;
    const latest = modeHist[0];

    target.innerHTML = `
      <div class="space-y-4">
        <div class="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-5">
          <div class="flex flex-wrap items-center gap-2.5">
            <span class="px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-[11px] font-extrabold uppercase tracking-wide">${track.name} &bull; MODE-CORRELATED PROCTORED SIMULATION</span>
            <span class="text-xs font-mono text-slate-500">Next Serial ID: <strong class="text-slate-800">${serial}</strong></span>
          </div>

          <div>
            <h2 class="text-2xl font-black text-slate-900">Full ${track.name} Simulation (${track.qs} Qs &bull; ${track.mins} Mins)</h2>
            <p class="text-xs text-slate-600 mt-1">${track.breakdown} &bull; ${track.marking}.</p>
          </div>

          <div class="flex flex-wrap items-center gap-3">
            <button type="button" onclick="window.switchTab('tab5')"
              class="px-4 py-2.5 rounded-xl bg-white hover:bg-slate-50 border border-slate-300 text-slate-800 text-xs font-extrabold cursor-pointer">
              Sectional &amp; Sprint Mocks (Tab 5) &rarr;
            </button>
            <button type="button" onclick="if(typeof window.preparePgMock==='function'){window.IPM_STATE=window.IPM_STATE||{};window.IPM_STATE.activeTab='tab8';window.preparePgMock('ALL', ${track.qs}, '${track.name} (${track.qs} Qs)');}"
              class="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-extrabold shadow-md cursor-pointer">
              &#9654; Start Proctored Mock (${track.qs} Qs &bull; ${track.mins} Mins)
            </button>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 pt-1">
            <div class="p-4 rounded-xl bg-slate-50 border border-slate-200">
              <div class="text-[10px] font-extrabold uppercase text-slate-500">QUESTION COUNT</div>
              <div class="text-xl font-black text-slate-900 mt-1">${track.qs} Questions</div>
            </div>
            <div class="p-4 rounded-xl bg-slate-50 border border-slate-200">
              <div class="text-[10px] font-extrabold uppercase text-slate-500">PROCTORED CLOCK</div>
              <div class="text-xl font-black text-amber-600 mt-1">${track.mins}:00 Minutes (Paused)</div>
            </div>
            <div class="p-4 rounded-xl bg-slate-50 border border-slate-200">
              <div class="text-[10px] font-extrabold uppercase text-slate-500">ACTIVE MODE TRACK</div>
              <div class="text-base font-black text-emerald-600 mt-1">${track.name}</div>
            </div>
            <div class="p-4 rounded-xl bg-slate-50 border border-slate-200">
              <div class="text-[10px] font-extrabold uppercase text-slate-500">LOGGED MOCKS (${track.key})</div>
              <div class="text-xl font-black text-indigo-600 mt-1">${modeHist.length} Mock(s)</div>
            </div>
          </div>
        </div>

        <div class="bg-emerald-50/70 border border-emerald-200 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <div class="text-[11px] font-extrabold uppercase text-emerald-800">${latest ? `PROCTORED IPM MOCK SAVED &bull; ${latest.serialId || serial}` : `NO ${track.key} PROCTORED MOCKS LOGGED YET`}</div>
            <div class="text-xs text-slate-700 mt-0.5">${latest ? `Latest Score: <strong>${latest.score} / ${latest.maxScore}</strong> (${latest.accuracy || 0}% Accuracy)` : "Launch a full proctored simulation above to generate your Diagnostic Score Report PDF and calibrate Tab 7's Campus Cutoff Forecaster."}</div>
          </div>
          <button type="button" onclick="window.switchTab('tab7')"
            class="px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-extrabold cursor-pointer">
            Open Cutoff Forecaster in Tab 7 &rarr;
          </button>
        </div>
      </div>
    `;
  };

  window.renderTab4 = window.renderIpmProctoredTab4;

  document.addEventListener("click", function (ev) {
    const btn = ev.target && ev.target.closest ? ev.target.closest("button") : null;
    if (!btn) return;
    const t = (btn.textContent || "").trim();
    if (/^4\.\s*Proctored Mock Simulator/i.test(t) || btn.getAttribute("data-tab-btn") === "tab4") {
      setTimeout(() => window.renderIpmProctoredTab4(), 30);
    } else if (window.IPM_STATE && window.IPM_STATE.activeTab === "tab4" && /Comprehensive Master|Indore|Rohtak|JIPMAT|Bangalore|Mumbai/i.test(t)) {
      setTimeout(() => window.renderIpmProctoredTab4(), 30);
    }
  }, true);
})();
