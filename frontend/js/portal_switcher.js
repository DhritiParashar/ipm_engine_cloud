// ==============================================================================
// GOALisB UNIFIED 7-ENGINE ECOSYSTEM SWITCHER (CAT, GMAT, GRE, CBSE, IPM, JEE, NEET)
// ==============================================================================
(function () {
  const ENGINES = [
    { key: "CAT",  label: "CAT",  sub: "IIM MBA",    url: "https://cat-engine-cloud.onrender.com",  match: ["cat-engine", "cat_engine"] },
    { key: "GMAT", label: "GMAT", sub: "Focus Ed.",  url: "https://gmat-engine-cloud.onrender.com", match: ["gmat-engine", "gmat_engine"] },
    { key: "GRE",  label: "GRE",  sub: "340 Scale",  url: "https://gre-engine-cloud.onrender.com",  match: ["gre-engine", "gre_engine"] },
    { key: "CBSE", label: "CBSE", sub: "Class 9-12", url: "https://cbse-math-engine.onrender.com",  match: ["cbse"] },
    { key: "IPM",  label: "IPM",  sub: "Indore 5-Yr IPM", url: "https://ipm-engine-cloud.onrender.com",  match: ["ipm-engine", "ipm_engine"] },
    { key: "JEE",  label: "JEE",  sub: "Main & Adv", url: "https://jee-engine-cloud.onrender.com",  match: ["jee-engine", "jee_engine"] },
    { key: "NEET", label: "NEET", sub: "UG Medical", url: "https://neet-engine-cloud.onrender.com", match: ["neet-engine", "neet_engine"] }
  ];

  function detectActiveKey() {
    const host = (window.location.host || "").toLowerCase();
    const title = (document.title || "").toUpperCase();
    for (const eng of ENGINES) {
      if (eng.match.some(m => host.includes(m))) return eng.key;
    }
    for (const eng of ENGINES) {
      if (title.includes(eng.key)) return eng.key;
    }
    return "";
  }

  function mountPortalBar() {
    if (document.getElementById("goalisb-7engine-bar")) return;
    const header = document.querySelector("header");
    if (!header) return;

    const activeKey = detectActiveKey();
    
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mountPortalBar);
  } else {
    mountPortalBar();
  }
})();
