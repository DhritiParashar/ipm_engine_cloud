/* GOALISB_IPM_CAT_PARITY_V2 */
(function () {
  const TRACKS = [
    { match: /Indore & Ranchi/i, key: "INDORE", badge: "IPMAT INDORE & RANCHI (90 QS)", title: "Full IPMAT Indore & Ranchi Simulation (90 Qs • 120 Mins)", sub: "QA-SA (15 Qs • 40m) + QA-MCQ (30 Qs • 40m) + VARC (45 Qs • 40m) on the 360-mark scale with +4/-1 MCQ & zero-penalty SA.", qs: 90, mins: 120, maxMarks: 360, quotas: [["QUANT_CORE", 45], ["VARC", 45]] },
    { match: /Rohtak/i, key: "ROHTAK", badge: "IPMAT ROHTAK (120 QS)", title: "Full IPMAT Rohtak Simulation (120 Qs • 120 Mins)", sub: "Quant (40 Qs • 40m) + Logical Reasoning (40 Qs • 40m) + Verbal (40 Qs • 40m) on the 480-mark scale (+4/-1).", qs: 120, mins: 120, maxMarks: 480, quotas: [["QUANT_CORE", 40], ["DILR", 40], ["VARC", 40]] },
    { match: /JIPMAT/i, key: "JIPMAT", badge: "JIPMAT BODH GAYA & JAMMU (100 QS)", title: "Full JIPMAT Simulation (100 Qs • 150 Mins)", sub: "Quant (33 Qs) + DILR (33 Qs) + VARC (34 Qs) on the 400-mark scale (+4/-1).", qs: 100, mins: 150, maxMarks: 400, quotas: [["QUANT_CORE", 33], ["DILR", 33], ["VARC", 34]] },
    { match: /Bangalore/i, key: "IIMB", badge: "IIM BANGALORE UG TRACK (60 QS)", title: "Full IIM Bangalore UG Simulation (60 Qs • 90 Mins)", sub: "Quant & Higher Math (25 Qs) + Data & LR (15 Qs) + VARC (20 Qs) on the 240-mark scale (+4/-1).", qs: 60, mins: 90, maxMarks: 240, quotas: [["QUANT_CORE", 25], ["DILR", 15], ["VARC", 20]] },
    { match: /Mumbai|Lucknow/i, key: "IIMM_L", badge: "IIM MUMBAI & LUCKNOW UG (75 QS)", title: "Full IIM Mumbai & Lucknow Tech-Mgmt Simulation (75 Qs • 120 Mins)", sub: "Applied Quant & Calculus (30 Qs) + Analytics DI (20 Qs) + Verbal (25 Qs) on the 300-mark scale (+4/-1).", qs: 75, mins: 120, maxMarks: 300, quotas: [["QUANT_CORE", 30], ["DILR", 20], ["VARC", 25]] }
  ];
  const DEFAULT_TRACK = {
    key: "ALL_IIM",
    badge: "ALL-IIM COMPREHENSIVE MASTER (100 QS)",
    title: "Full All-IIM Comprehensive Simulation (100 Qs • 150 Mins)",
    sub: "QA-SA (15 Qs) + QA-MCQ (30 Qs) + DILR (25 Qs) + VARC (30 Qs) on the 400-mark scale with +4/-1 MCQ & zero-penalty SA.",
    qs: 100,
    mins: 150,
    maxMarks: 400,
    quotas: [["QUANT_CORE", 45], ["DILR", 25], ["VARC", 30]]
  };

  function getActiveTrack() {
    let found = DEFAULT_TRACK;
    document.querySelectorAll("button").forEach(b => {
      if ((b.className || "").includes("bg-indigo-600")) {
        const t = (b.textContent || "").trim();
        for (const tr of TRACKS) {
          if (tr.match.test(t)) { found = tr; break; }
        }
      }
    });
    return found;
  }

  function cleanText(s) {
    return String(s || "")
      .replace(/^\s*(?:\[[^\]]+\]\s*)+/g, "")
      .replace(/\[(?:GRE|GMAT|CAT|IPMAT|JIPMAT|CUET-UG|IIM|NTA|OFFICIAL|GOALisB[^\]]*|GMAT_FOCUS[^\]]*)\]\s*/gi, "")
      .replace(/\s+/g, " ")
      .trim();
  }

  function fmtTime(sec) {
    const s = Math.max(0, Math.floor(sec));
    return String(Math.floor(s / 60)).padStart(2, "0") + ":" + String(s % 60).padStart(2, "0");
  }

  function getCandidate() {
    try {
      const u = JSON.parse(localStorage.getItem("goalisb_user") || "{}");
      if (u.name) return u.name;
    } catch (_) {}
    const pill = Array.from(document.querySelectorAll("button,div,span")).find(el => /Senapati Roy/i.test(el.textContent || ""));
    return pill ? "Senapati Roy" : "Candidate";
  }

  function getHistory() {
    try { return JSON.parse(localStorage.getItem("ipm_cat_parity_history_v1") || "[]"); } catch (_) { return []; }
  }

  function saveHistory(arr) {
    try { localStorage.setItem("ipm_cat_parity_history_v1", JSON.stringify(arr.slice(0, 30))); } catch (_) {}
  }

  window.openIpmDiagnosticPdf = function (idx) {
    const hist = getHistory();
    const rec = hist[idx || 0];
    if (!rec) return;
    const cand = getCandidate();
    const rowsHtml = (rec.items || []).map((it, i) => `
      <div style="border:1px solid #cbd5e1;border-radius:10px;padding:11px 14px;margin-bottom:9px;page-break-inside:avoid;">
        <div style="display:flex;justify-content:space-between;font-size:11px;font-weight:800;color:#4f46e5;margin-bottom:4px;">
          <span>Question ${i + 1} of ${rec.items.length} &bull; ${it.sectionLabel} (${it.qType === "TITA" ? "SA +4/0" : "MCQ +4/-1"})</span>
          <span style="color:${it.status === "Correct" ? "#047857" : (it.status === "Incorrect" ? "#dc2626" : "#64748b")};">${it.status} (${it.marks > 0 ? "+" + it.marks : it.marks} Marks) &bull; Latency: ${fmtTime(it.latencySec || 0)}</span>
        </div>
        <div style="font-size:13px;font-weight:700;color:#0f172a;margin-bottom:5px;">${it.prompt}</div>
        <div style="font-size:12px;color:#1e293b;"><strong>Your Submitted Response:</strong> ${it.userAns || "(No response submitted)"} &nbsp;|&nbsp; <strong style="color:#047857;">Correct Answer:</strong> ${it.correctAns}</div>
        ${it.explanation ? `<div style="font-size:11.5px;color:#475569;margin-top:4px;"><strong>Solution:</strong> ${it.explanation}</div>` : ""}
      </div>
    `).join("");

    const secRows = (rec.sectionSummary || []).map(s => `
      <tr>
        <td style="padding:8px 10px;border:1px solid #cbd5e1;font-weight:700;">${s.name}</td>
        <td style="padding:8px 10px;border:1px solid #cbd5e1;text-align:center;">${s.total} Qs</td>
        <td style="padding:8px 10px;border:1px solid #cbd5e1;text-align:center;">${s.c}C / ${s.w}W / ${s.u}U</td>
        <td style="padding:8px 10px;border:1px solid #cbd5e1;text-align:center;font-weight:800;">${s.marks} / ${s.maxMarks}</td>
      </tr>
    `).join("");

    const docTitle = `GOALisB_IPM_Score_Report_${rec.serialId}_${cand.replace(/\s+/g, "_")}`;
    const pdfHtml = `<!doctype html>
<html><head><meta charset="utf-8"><title>${docTitle}</title></head>
<body style="font-family:system-ui,-apple-system,sans-serif;max-width:920px;margin:20px auto;padding:0 16px;color:#0f172a;">
  <div style="border-bottom:2.5px solid #4f46e5;padding-bottom:12px;margin-bottom:16px;display:flex;justify-content:space-between;align-items:flex-start;">
    <div>
      <div style="font-size:11px;font-weight:800;color:#4f46e5;text-transform:uppercase;letter-spacing:.05em;">GOALisB IPMAT &amp; UG MANAGEMENT STUDIO &bull; DIAGNOSTIC SCORE REPORT</div>
      <h1 style="margin:4px 0;font-size:21px;font-weight:900;">${rec.trackTitle}</h1>
      <div style="font-size:12px;color:#475569;">Candidate: <strong>${cand}</strong> &bull; Assessment Serial ID: <strong>${rec.serialId}</strong> &bull; Date: ${rec.dateStr}</div>
    </div>
    <div style="text-align:right;background:#eef2ff;border:1px solid #c7d2fe;border-radius:10px;padding:8px 14px;">
      <div style="font-size:10px;font-weight:800;color:#4338ca;text-transform:uppercase;">SCORE AWARDED</div>
      <div style="font-size:20px;font-weight:900;color:#1e1b4b;">${rec.score} / ${rec.maxMarks}</div>
    </div>
  </div>
  <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin-bottom:16px;text-align:center;">
    <div style="background:#f8fafc;border:1px solid #cbd5e1;border-radius:10px;padding:10px;"><div style="font-size:10px;font-weight:800;color:#64748b;">TIME ALLOCATED</div><div style="font-size:16px;font-weight:800;">${rec.mins}m 00s</div></div>
    <div style="background:#f8fafc;border:1px solid #cbd5e1;border-radius:10px;padding:10px;"><div style="font-size:10px;font-weight:800;color:#64748b;">TIME TAKEN</div><div style="font-size:16px;font-weight:800;">${fmtTime(rec.timeTakenSec)}</div></div>
    <div style="background:#f8fafc;border:1px solid #cbd5e1;border-radius:10px;padding:10px;"><div style="font-size:10px;font-weight:800;color:#64748b;">ACCURACY</div><div style="font-size:16px;font-weight:800;color:#4f46e5;">${rec.accuracy}% (${rec.c}C/${rec.w}W/${rec.u}U)</div></div>
    <div style="background:#f8fafc;border:1px solid #cbd5e1;border-radius:10px;padding:10px;"><div style="font-size:10px;font-weight:800;color:#64748b;">PACE PER Q</div><div style="font-size:16px;font-weight:800;">${rec.paceSec}s/Q</div></div>
  </div>
  <table style="width:100%;border-collapse:collapse;font-size:12px;margin-bottom:18px;">
    <thead>
      <tr style="background:#f1f5f9;">
        <th style="padding:8px 10px;border:1px solid #cbd5e1;text-align:left;">SECTION</th>
        <th style="padding:8px 10px;border:1px solid #cbd5e1;text-align:center;">QUESTIONS</th>
        <th style="padding:8px 10px;border:1px solid #cbd5e1;text-align:center;">CORRECT / WRONG / UNATTEMPTED</th>
        <th style="padding:8px 10px;border:1px solid #cbd5e1;text-align:center;">MARKS AWARDED</th>
      </tr>
    </thead>
    <tbody>${secRows}</tbody>
  </table>
  <h2 style="font-size:15px;font-weight:900;margin-bottom:10px;">EVALUATED ANSWER SCRIPT &amp; VERIFIED SOLUTIONS (${rec.items.length} QUESTIONS)</h2>
  ${rowsHtml}
  <footer style="margin-top:20px;padding-top:10px;border-top:1px solid #cbd5e1;font-size:10px;color:#64748b;text-align:center;">
    GOALisB is an independent test-preparation platform and is not affiliated with, endorsed, or approved by any IIM or NTA. All practice items and simulators are original GOALisB creations.
  </footer>
  <script>window.onload=function(){window.print();};</script>
</body></html>`;
    const w = window.open("", "_blank", "width=1050,height=840");
    if (w) { w.document.write(pdfHtml); w.document.close(); }
  };

  window.startIpmCatParityMock = async function () {
    const track = getActiveTrack();
    const hist = getHistory();
    const modeCount = hist.filter(h => h.trackKey === track.key).length;
    const serialId = `IPM-${track.key}-${new Date().toISOString().slice(0, 10).replace(/-/g, "")}-#0${modeCount + 1}`;

    let rawPool = [];
    try {
      const r = await fetch("/api/questions?limit=500");
      const d = await r.json();
      rawPool = Array.isArray(d) ? d : (d.questions || d.items || []);
    } catch (_) {}
    if (Array.isArray(window.IPM_PYQ_BANK)) rawPool = rawPool.concat(window.IPM_PYQ_BANK);
    if (Array.isArray(window.QUESTION_BANK)) rawPool = rawPool.concat(window.QUESTION_BANK);

    const normalized = rawPool.map((q, idx) => {
      const prompt = cleanText(q.prompt || q.question || q.q || `Quantitative & Analytical Reasoning Item #${idx + 1}`);
      let opts = Array.isArray(q.options) ? q.options.map(cleanText) : [];
      if (!opts.length && q.options_json) {
        try { opts = JSON.parse(q.options_json).map(cleanText); } catch (_) {}
      }
      if (!opts.length && String(q.q_type || "").toUpperCase() !== "TITA") {
        opts = ["Option A", "Option B", "Option C", "Option D"];
      }
      const rawSec = `${q.section || ""} ${q.topic || ""} ${prompt}`.toLowerCase();
      let sec = "QUANT_CORE";
      if (/\b(automated pipelines|working together at constant rates|positive integer factors|vat contains|pure solvent|weighted am-gm|compound interest|simple interest|quadratic|polynomial|probability|matrix|determinant|vectors|orthogonal|logarithm|trigonometry|geometry|circle|triangle|remainder|divisors|cagr|sinking fund|installment|profit|discount|average speed|reservoir)\b/i.test(rawSec)) sec = "QUANT_CORE";
      else if (/\b(varc|idiom|synonym|antonym|vocabulary|word pair|sentence|grammatically|passage|reading comprehension|critical reasoning|inference|shrouded|biographer|economist|far from being|because empirical|novel's\s+plot|laissez-faire|regulatory framework|algorithmic underwriting|longitudinal trials|sympathetic readers|early models assumed|predictive processing|bona fide|latin phrase|semantic twin|abstained|perspicacious|compiles dictionaries|boldfaced|central banks|widening arterial|nominal interest|socio-technical|structural realists|congestion pricing|urban transit)\b/i.test(rawSec)) sec = "VARC";
      else if (/\b(dilr|data interpretation|logical reasoning|caselet|round-robin|scheduling|arrangement|venn|data table|bar graph|pie chart|grid data|box-plot|chart summary|certain code|coding-decoding|blood relation|direction sense|seating|puzzle|statements?:\s*i|both statements|market share|division a revenue|checkout conversion|two-digit number n|senior debt)\b/i.test(rawSec)) sec = "DILR";
      return {
        id: q.q_code || q.id || `IPM-${idx + 1}`,
        section: sec,
        qType: opts.length ? "MCQ" : "TITA",
        prompt,
        options: opts,
        answer: (function() {
          const rawA = cleanText(q.answer ?? q.correct_answer ?? "");
          if (/^[0-3]$/.test(rawA) && opts[Number(rawA)]) return opts[Number(rawA)];
          if (rawA === "4" && opts[3]) return opts[3];
          if (/^[A-D]$/i.test(rawA) && opts[rawA.toUpperCase().charCodeAt(0) - 65]) return opts[rawA.toUpperCase().charCodeAt(0) - 65];
          return rawA || (opts[0] || "0");
        })(),
        explanation: cleanText(q.explanation || q.solution || "Apply standard quantitative/analytical elimination.")
      };
    });


    const seenPrompts = new Set();
    const deduped = normalized.filter(item => {
      const k = item.prompt.slice(0, 75).toLowerCase();
      if (seenPrompts.has(k)) return false;
      seenPrompts.add(k);
      return true;
    });

    // Build section-ordered question list matching track quotas
    const qs = [];
    track.quotas.forEach(([secKey, count]) => {
      let bucket = deduped.filter(x => x.section === secKey);
      if (!bucket.length) bucket = deduped.slice();
      for (let i = 0; i < count; i++) {
        const item = bucket[i % bucket.length] || {
          id: `${secKey}-${i + 1}`,
          section: secKey,
          qType: "MCQ",
          prompt: `Sample ${secKey} Problem #${i + 1}: If 3x + 2y = 24 and x - y = 3, find the value of x + y.`,
          options: ["9", "10", "11", "12"],
          answer: "9",
          explanation: "Solving 3x + 2y = 24 and x - y = 3 gives x = 6, y = 3, so x + y = 9."
        };
        qs.push({ ...item, examSec: secKey });
      }
    });

    const st = {
      idx: 0,
      ans: new Array(qs.length).fill(null),
      lat: new Array(qs.length).fill(0),
      totalLeft: track.mins * 60,
      startMs: Date.now()
    };

    const overlay = document.createElement("div");
    overlay.id = "ipm-cat-parity-overlay";
    overlay.style.cssText = "position:fixed;inset:0;z-index:99995;background:rgba(241,245,249,0.96);backdrop-filter:blur(4px);overflow-y:auto;padding:24px 16px;";
    document.body.appendChild(overlay);

    function secLabel(code) {
      if (code === "VARC") return "VARC • Verbal Ability & RC";
      if (code === "DILR") return "DILR • Data Interpretation & LR";
      return "QA • Quantitative Aptitude";
    }

    function finish(save) {
      clearInterval(timerId);
      overlay.remove();
      if (!save) return;

      let c = 0, w = 0, u = 0, totalScore = 0;
      const secStats = {};
      const items = qs.map((q, i) => {
        const userAns = st.ans[i];
        const isUnattempted = userAns === null || String(userAns).trim() === "";
        let isCorrect = false;
        if (!isUnattempted) {
          const ua = String(userAns).trim().toLowerCase();
          const ca = String(q.answer).trim().toLowerCase();
          isCorrect = ua === ca || ca.startsWith(ua + ".") || ua.startsWith(ca + ".");
        }
        const marks = isUnattempted ? 0 : (isCorrect ? 4 : (q.qType === "TITA" ? 0 : -1));
        if (isUnattempted) u++; else if (isCorrect) c++; else w++;
        totalScore += marks;

        if (!secStats[q.examSec]) secStats[q.examSec] = { name: secLabel(q.examSec), total: 0, c: 0, w: 0, u: 0, marks: 0, maxMarks: 0 };
        secStats[q.examSec].total++;
        secStats[q.examSec].maxMarks += 4;
        secStats[q.examSec].marks += marks;
        if (isUnattempted) secStats[q.examSec].u++; else if (isCorrect) secStats[q.examSec].c++; else secStats[q.examSec].w++;

        return {
          sectionLabel: secLabel(q.examSec),
          qType: q.qType,
          prompt: q.prompt,
          userAns: isUnattempted ? "" : String(userAns),
          correctAns: q.answer,
          explanation: q.explanation,
          status: isUnattempted ? "Unattempted" : (isCorrect ? "Correct" : "Incorrect"),
          marks,
          latencySec: st.lat[i]
        };
      });

      const attempted = c + w;
      const accuracy = attempted ? Math.round((c / attempted) * 100) : 0;
      const timeTakenSec = Math.max(1, Math.round((Date.now() - st.startMs) / 1000));
      const newRec = {
        serialId,
        trackKey: track.key,
        trackTitle: track.title,
        dateStr: new Date().toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" }),
        score: totalScore,
        maxMarks: track.maxMarks,
        c, w, u, accuracy,
        mins: track.mins,
        timeTakenSec,
        paceSec: (timeTakenSec / qs.length).toFixed(1),
        sectionSummary: Object.values(secStats),
        items
      };
      const updated = [newRec, ...getHistory()];
      saveHistory(updated);
      window.renderIpmProctoredTab4();
    }

    function renderCard() {
      const q = qs[st.idx];
      const answeredCount = st.ans.filter(x => x !== null && String(x).trim() !== "").length;
      const curAns = st.ans[st.idx];
      const optsHtml = q.options.length
        ? q.options.map((opt, oi) => {
            const letter = String.fromCharCode(65 + oi);
            const selected = curAns === opt;
            return `
              <button type="button" data-opt-idx="${oi}"
                style="width:100%;text-align:left;padding:14px 18px;border-radius:14px;border:${selected ? "2px solid #4f46e5" : "1px solid #cbd5e1"};background:${selected ? "#eef2ff" : "#ffffff"};font-size:14px;color:#0f172a;cursor:pointer;display:flex;align-items:center;gap:12px;">
                <strong style="color:${selected ? "#4338ca" : "#1e293b"};min-width:20px;">${letter}.</strong>
                <span>${opt}</span>
              </button>`;
          }).join("")
        : `<div>
            <label style="display:block;font-size:12px;font-weight:800;color:#475569;margin-bottom:6px;">Short Answer / Numeric Entry (Zero Penalty):</label>
            <input id="ipm-sa-input" type="text" value="${curAns || ""}" placeholder="Type exact numeric answer..."
              style="width:260px;padding:10px 14px;border:1.5px solid #94a3b8;border-radius:10px;font-size:15px;font-weight:700;" />
          </div>`;

      overlay.innerHTML = `
        <div style="max-width:940px;margin:28px auto;background:#ffffff;border:1px solid #e2e8f0;border-radius:24px;padding:30px 34px;box-shadow:0 20px 50px rgba(15,23,42,0.08);">
          <div style="font-size:11px;font-weight:800;color:#4f46e5;text-transform:uppercase;letter-spacing:.05em;">
            ${track.badge} &bull; PROCTORED IPM EXAM ACTIVE
          </div>
          <div style="font-size:16px;font-weight:900;color:#0f172a;margin-top:4px;">
            Question ${st.idx + 1} of ${qs.length} <span style="font-weight:500;color:#475569;">(${secLabel(q.examSec)} &bull; ${q.qType === "TITA" ? "SA (+4 / 0)" : "MCQ (+4 / -1)"} &bull; ${answeredCount}/${qs.length} Answered)</span>
          </div>

          <div style="display:flex;flex-wrap:wrap;align-items:center;gap:10px;margin:16px 0 22px 0;">
            <span id="ipm-q-lat" style="padding:6px 14px;border-radius:999px;background:#eef2ff;color:#4338ca;font-size:12px;font-weight:800;">Q Latency: ${fmtTime(st.lat[st.idx])}</span>
            <span id="ipm-tot-left" style="padding:6px 14px;border-radius:999px;background:#fef3c7;color:#b45309;font-size:12px;font-weight:800;">Total Left: ${fmtTime(st.totalLeft)}</span>
            <button type="button" id="ipm-btn-prev" ${st.idx === 0 ? "disabled" : ""} style="padding:6px 14px;border-radius:999px;border:1px solid #cbd5e1;background:#ffffff;color:${st.idx === 0 ? "#94a3b8" : "#1e293b"};font-size:12px;font-weight:800;cursor:pointer;">&larr; Prev</button>
            <button type="button" id="ipm-btn-next" style="padding:6px 16px;border-radius:999px;border:none;background:#4f46e5;color:#ffffff;font-size:12px;font-weight:800;cursor:pointer;">Next &rarr;</button>
            <button type="button" id="ipm-btn-exit" style="padding:6px 14px;border-radius:999px;border:1px solid #fecaca;background:#ffffff;color:#dc2626;font-size:12px;font-weight:800;cursor:pointer;">Exit Without Submission</button>
            <button type="button" id="ipm-btn-submit" style="padding:6px 16px;border-radius:999px;border:none;background:#047857;color:#ffffff;font-size:12px;font-weight:800;cursor:pointer;">Submit Mock</button>
          </div>

          <div style="font-size:16px;font-weight:600;color:#0f172a;line-height:1.55;margin-bottom:20px;">
            ${q.prompt}
          </div>

          <div style="display:flex;flex-direction:column;gap:12px;">
            ${optsHtml}
          </div>
        </div>
      `;

      overlay.querySelectorAll("[data-opt-idx]").forEach(btn => {
        btn.onclick = () => {
          const oi = Number(btn.getAttribute("data-opt-idx"));
          st.ans[st.idx] = q.options[oi];
          renderCard();
        };
      });
      const saInp = overlay.querySelector("#ipm-sa-input");
      if (saInp) {
        saInp.oninput = () => { st.ans[st.idx] = saInp.value; };
      }
      overlay.querySelector("#ipm-btn-prev").onclick = () => { if (st.idx > 0) { st.idx--; renderCard(); } };
      overlay.querySelector("#ipm-btn-next").onclick = () => { if (st.idx < qs.length - 1) { st.idx++; renderCard(); } };
      overlay.querySelector("#ipm-btn-exit").onclick = () => finish(false);
      overlay.querySelector("#ipm-btn-submit").onclick = () => finish(true);
    }

    const timerId = setInterval(() => {
      st.lat[st.idx]++;
      st.totalLeft--;
      const ql = document.getElementById("ipm-q-lat");
      const tl = document.getElementById("ipm-tot-left");
      if (ql) ql.textContent = "Q Latency: " + fmtTime(st.lat[st.idx]);
      if (tl) tl.textContent = "Total Left: " + fmtTime(st.totalLeft);
      if (st.totalLeft <= 0) finish(true);
    }, 1000);

    renderCard();
  };

  
  window.selectIpmLogAttempt = function (idxStr) {
    const idx = Number(idxStr) || 0;
    const hist = getHistory();
    if (!hist[idx]) return;
    window.renderIpmProctoredTab4(null, idx);
  };

  window.resetIpmMockLogs = function () {
    if (!confirm("Reset all logged IPM proctored mock attempts on this browser?")) return;
    saveHistory([]);
    window.renderIpmProctoredTab4(null, 0);
  };

  function syncTopProfileTelemetry() {
    // 1. Remove any 7-Engine Cloud Suite switcher bar if rendered by an older module
    document.querySelectorAll("div, nav, header").forEach(el => {
      if (el.children.length > 0 && el.children.length < 15 && /7-Engine Cloud Suite:/i.test(el.textContent || "") && (el.textContent || "").length < 350) {
        el.remove();
      }
    });

    // 2. Enforce clean single-line horizontal header matching CAT/GRE
    const titleEl = Array.from(document.querySelectorAll("h1, div, span")).find(el =>
      el.children.length === 0 && /^GOALisB IPMAT & UG Management Studio$/i.test((el.textContent || "").trim())
    );
    if (titleEl) {
      titleEl.style.whiteSpace = "nowrap";
      titleEl.style.fontSize = "17px";
      const badge = titleEl.parentElement && titleEl.parentElement.querySelector("span");
      if (badge && /9 UG Tracks/i.test(badge.textContent || "")) {
        badge.style.whiteSpace = "nowrap";
        badge.textContent = "9 UG Tracks • CUET-UG";
      }
    }

    // 3. Deduplicate profile pill cleanly (once)
    const hist = getHistory();
    const latest = hist[0];
    const pill = Array.from(document.querySelectorAll("button, div")).find(el =>
      el.children.length <= 3 && /Senapati Roy/i.test(el.textContent || "") && (el.textContent || "").length < 130
    );
    if (pill && latest) {
      pill.style.whiteSpace = "nowrap";
      pill.innerHTML = `<span class="font-bold text-slate-800">&#128100; Senapati Roy</span> <span class="text-slate-300 mx-1.5">|</span> <span class="text-indigo-700 font-extrabold">Mocks: ${hist.length} &bull; Latest: ${latest.score}/${latest.maxMarks}</span>`;
    }
  }

  window.renderIpmProctoredTab4 = function (el, selectedIdx) {
    const target = el || document.getElementById("tab-content") || document.getElementById("main-workspace") || document.querySelector("main");
    if (!target) return;

    const track = getActiveTrack();
    const hist = getHistory();
    const modeHist = hist.filter(h => h.trackKey === track.key);
    const activeIdx = Math.min(Math.max(0, Number(selectedIdx) || 0), Math.max(0, hist.length - 1));
    const latest = hist[activeIdx] || modeHist[0] || hist[0];
    const serial = `IPM-${track.key}-${new Date().toISOString().slice(0, 10).replace(/-/g, "")}-#0${modeHist.length + 1}`;

    const logOptions = hist.map((h, i) =>
      `<option value="${i}" ${i === activeIdx ? "selected" : ""}>${h.serialId} &bull; ${h.score}/${h.maxMarks} (${h.accuracy}% Acc &bull; ${h.dateStr})</option>`
    ).join("");

    target.innerHTML = `
      <div id="ipm-tab4-lobby-root" class="space-y-4 pt-1">
        <div class="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-5">
          <div class="flex flex-wrap items-center gap-2.5">
            <span class="px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-[11px] font-extrabold uppercase tracking-wide">${track.badge} &bull; MODE-CORRELATED PROCTORED SIMULATION</span>
            <span class="text-xs font-mono text-slate-500">Next Serial ID: <strong class="text-slate-800">${serial}</strong></span>
          </div>

          <div>
            <h2 class="text-2xl font-black text-slate-900">${track.title}</h2>
            <p class="text-xs text-slate-600 mt-1">${track.sub}</p>
          </div>

          <div class="flex flex-wrap items-center gap-3">
            <button type="button" onclick="window.switchTab('tab5')"
              class="px-4 py-2.5 rounded-xl bg-white hover:bg-slate-50 border border-slate-300 text-slate-800 text-xs font-extrabold cursor-pointer">
              Sectional &amp; Sprint Mocks (Tab 5) &rarr;
            </button>
            <button type="button" onclick="window.startIpmCatParityMock()"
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
              <div class="text-lg font-black text-emerald-600 mt-1">${track.badge}</div>
            </div>
            <div class="p-4 rounded-xl bg-slate-50 border border-slate-200">
              <div class="text-[10px] font-extrabold uppercase text-slate-500">LOGGED MOCKS (IPM)</div>
              <div class="text-xl font-black text-indigo-600 mt-1">${hist.length} Mock(s)</div>
            </div>
          </div>
        </div>

        <div class="bg-emerald-50/70 border border-emerald-200 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <div class="text-[11px] font-extrabold uppercase text-emerald-800">${latest ? `PROCTORED MOCK SAVED &bull; ${latest.serialId}` : `NO ${track.key} PROCTORED MOCKS LOGGED YET`}</div>
            <div class="text-base font-black text-slate-900 mt-0.5">${latest ? `Score Awarded: ${latest.score} / ${latest.maxMarks} (${latest.accuracy}% Accuracy &bull; ${latest.c}C / ${latest.w}W / ${latest.u}U)` : "Launch a full proctored simulation above to generate your A4 PDF Diagnostic Score Report and calibrate Tab 7."}</div>
            ${latest ? `<div class="text-xs font-semibold text-slate-600 mt-1">Time Allocated: <strong>${latest.mins}m 00s</strong> &bull; Time Taken: <strong>${fmtTime(latest.timeTakenSec)}</strong> &bull; Pace: <strong>${latest.paceSec}s/Q</strong></div>` : ""}
          </div>
          <div class="flex items-center gap-2.5">
            ${latest ? `<button type="button" onclick="window.openIpmDiagnosticPdf(${activeIdx})" class="px-4 py-2 rounded-xl bg-white hover:bg-slate-50 border border-slate-300 text-slate-800 text-xs font-extrabold cursor-pointer">&#128196; Marksheet &amp; Script (PDF)</button>` : ""}
            <button type="button" onclick="window.switchTab('tab7')"
              class="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-extrabold cursor-pointer">
              Sync Tab 7 &rarr;
            </button>
          </div>
        </div>

        <div class="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm flex flex-wrap items-center justify-between gap-4">
          <div>
            <div class="text-sm font-black text-slate-900">${track.badge} Diagnostic Mock Ledger (${hist.length} Logged)</div>
            <div class="text-xs text-slate-500 mt-0.5">Synchronized with Tab 7 Campus Cutoff &amp; Target Forecaster for ${track.badge}.</div>
          </div>
          <div class="flex flex-wrap items-center gap-2.5">
            <select onchange="window.selectIpmLogAttempt(this.value)"
              class="px-3.5 py-2 rounded-xl bg-white border border-slate-300 text-xs font-bold text-slate-800 min-w-[230px] cursor-pointer">
              ${hist.length ? logOptions : `<option value="0">Select Mock from Log (0)...</option>`}
            </select>
            <button type="button" onclick="window.resetIpmMockLogs()"
              class="px-3.5 py-2 rounded-xl bg-rose-50 hover:bg-rose-100 border border-rose-200 text-rose-700 text-xs font-extrabold cursor-pointer">
              &#8634; Reset / Clear Logs
            </button>
            <button type="button" onclick="window.switchTab('tab7')"
              class="px-4 py-2 rounded-xl bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 text-indigo-700 text-xs font-extrabold cursor-pointer">
              Open Tab 7 Cutoff Forecaster
            </button>
          </div>
        </div>
      </div>
    `;

    syncTopProfileTelemetry();
    const rootEl = document.getElementById("ipm-tab4-lobby-root");
    if (rootEl && rootEl.getBoundingClientRect().top < 80) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  // Intercept window.switchTab('tab4') AND button clicks so Tab 4 always renders our CAT-parity lobby
  function hookSwitchTab() {
    if (typeof window.switchTab === "function" && !window.switchTab._ipmCatParityWrapped) {
      const origSwitch = window.switchTab;
      window.switchTab = function (tabId) {
        const res = origSwitch.apply(this, arguments);
        if (tabId === "tab4") {
          setTimeout(() => window.renderIpmProctoredTab4(), 10);
        }
        return res;
      };
      window.switchTab._ipmCatParityWrapped = true;
    }
  }
  hookSwitchTab();
  setInterval(hookSwitchTab, 400);

  document.addEventListener("click", function (ev) {
    const btn = ev.target && ev.target.closest ? ev.target.closest("button") : null;
    if (!btn) return;
    const t = (btn.textContent || "").trim();
    if (/^4\.\s*Proctored Mock Simulator/i.test(t) || btn.getAttribute("data-tab-btn") === "tab4") {
      setTimeout(() => window.renderIpmProctoredTab4(), 20);
    } else if (document.querySelector('[data-tab-btn="tab4"].bg-indigo-600') && /Comprehensive Master|Indore|Rohtak|JIPMAT|Bangalore|Mumbai/i.test(t)) {
      setTimeout(() => window.renderIpmProctoredTab4(), 20);
    }
  }, true);
  setTimeout(syncTopProfileTelemetry, 80);
})();
