const t = document.getElementById('themeToggle');
if (t) {
  t.addEventListener('click', () => {
    const c = document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', c);
    try { localStorage.setItem('theme', c); } catch (e) {}
  });
}

// --- 0A. Three Pillars of MLOps SVG ---
document.getElementById('pillarSvg').innerHTML = `
<svg viewBox="0 0 760 120">
  <rect x="26" y="18" width="186" height="70" rx="10" fill="rgba(56,189,248,0.16)" stroke="#38bdf8" stroke-width="2"/><text x="119" y="48" text-anchor="middle" fill="#38bdf8" font-size="12" font-weight="700">1. CODE</text><text x="119" y="68" text-anchor="middle" fill="var(--text)" font-size="9.8">Scripts · Features · Architecture</text>
  <text x="242" y="58" text-anchor="middle" fill="var(--muted)" font-size="18" font-weight="700">+</text>
  <rect x="272" y="18" width="216" height="70" rx="10" fill="rgba(52,211,153,0.16)" stroke="#34d399" stroke-width="2"/><text x="380" y="48" text-anchor="middle" fill="#34d399" font-size="12" font-weight="700">2. DATA</text><text x="380" y="68" text-anchor="middle" fill="var(--text)" font-size="9.8">Snapshots · Schemas · Feature Store</text>
  <text x="518" y="58" text-anchor="middle" fill="var(--muted)" font-size="18" font-weight="700">+</text>
  <rect x="548" y="18" width="186" height="70" rx="10" fill="rgba(251,146,60,0.18)" stroke="#fb923c" stroke-width="2"/><text x="641" y="48" text-anchor="middle" fill="#fb923c" font-size="12" font-weight="700">3. MODEL ARTIFACTS</text><text x="641" y="68" text-anchor="middle" fill="var(--text)" font-size="9.8">Weights · Params · Docker/ONNX</text>
  <text x="380" y="108" text-anchor="middle" fill="var(--muted)" font-size="10">All 3 versioned together = Reproducible, Auditable Production ML (MLflow + DVC + Git)</text>
</svg>`;

// --- 0. Plain-English Glossary ---
let glossCat = 'All';
const GLOSSARY = [
  { cat: 'Core MLOps', term: 'MLOps', what: 'DevOps for ML — automating testing, deploying, monitoring & retraining models.', ex: 'Turning a notebook recipe into a reliable restaurant kitchen!' },
  { cat: 'Core MLOps', term: 'CI / CD / CT', what: 'CI tests code/data. CD deploys APIs. CT retrains automatically when drift fires.', ex: 'Auto-retraining a fraud model every week on new scams.' },
  { cat: 'Registry & CI/CD', term: 'MLflow Tracking', what: 'Logs every experiment run’s params, metrics, git SHA & model binary.', ex: 'No more model_final_v3_REAL.pkl filenames!' },
  { cat: 'Registry & CI/CD', term: 'Model Registry', what: 'Central vault tracking Staging → Production → Archived versions.', ex: '1-click rollback from v3 back to v2 if errors spike.' },
  { cat: 'Registry & CI/CD', term: 'Promotion Gate', what: 'Automated CI check verifying quality & latency before going live.', ex: 'Ship only if AUC >= Prod + 0.005 AND latency <= 80 ms.' },
  { cat: 'Serving', term: 'Batch vs Online Serving', what: 'Batch pre-scores nightly. Online FastAPI scores live requests in ms.', ex: 'Nightly emails (batch) vs instant card fraud check (online).' },
  { cat: 'Serving', term: 'Canary vs Shadow Mode', what: 'Canary routes 10% real users. Shadow runs silently with 0 risk.', ex: 'Soft-opening for 10% of guests before grand opening.' },
  { cat: 'Monitoring & Features', term: 'Data Drift (PSI)', what: 'Live input distributions shift away from training data.', ex: 'PSI < 0.1 OK · 0.1–0.2 Monitor · > 0.2 Retrain!' },
  { cat: 'Monitoring & Features', term: 'Concept Drift', what: 'Rules connecting inputs to outcomes change over time.', ex: 'Scammers invent new phrases even when email size is unchanged.' },
  { cat: 'Monitoring & Features', term: 'Feature Store', what: 'Shared hub serving Offline (training) & Online (<10ms API) features.', ex: 'Stops duplicate SQL/Python feature code across teams.' },
  { cat: 'Monitoring & Features', term: 'Training–Serving Skew', what: 'Bug where features differ between training & live production.', ex: 'Training used 30-day average; prod used 7-day average!' },
];
const GLOSS_CATS = ['All', 'Core MLOps', 'Registry & CI/CD', 'Serving', 'Monitoring & Features'];
function renderGlossary() {
  const q = (document.getElementById('glossSearch').value || '').trim().toLowerCase();
  document.getElementById('glossTabs').innerHTML = GLOSS_CATS.map((c) => `<button type="button" class="seg-btn ${c === glossCat ? 'active' : ''}" data-c="${c}">${c}</button>`).join('');
  document.getElementById('glossTabs').querySelectorAll('.seg-btn').forEach((b) => b.addEventListener('click', () => { glossCat = b.dataset.c; renderGlossary(); }));
  const items = GLOSSARY.filter((g) => (glossCat === 'All' || g.cat === glossCat) && (!q || g.term.toLowerCase().includes(q) || g.what.toLowerCase().includes(q) || g.ex.toLowerCase().includes(q)));
  document.getElementById('glossGrid').innerHTML = items.length
    ? items.map((g) => `<div class="card why-card"><strong>${g.term}</strong><div>${g.what}</div><div style="margin-top:4px;color:var(--muted);font-size:11.8px;"><em>Example:</em> ${g.ex}</div></div>`).join('')
    : '<div class="card">No matching terms — try clearing search!</div>';
}
document.getElementById('glossSearch').addEventListener('input', renderGlossary);

// --- 1. End-to-End MLOps Lifecycle SVG ---
document.getElementById('loopSvg').innerHTML = `
<svg viewBox="0 0 760 135">
  <rect x="14" y="22" width="112" height="58" rx="8" fill="rgba(56,189,248,0.16)" stroke="#38bdf8"/><text x="70" y="47" text-anchor="middle" fill="#38bdf8" font-size="10.5" font-weight="700">1. Code &amp; Data</text><text x="70" y="64" text-anchor="middle" fill="var(--muted)" font-size="9">Git + Validation</text>
  <line x1="126" y1="51" x2="152" y2="51" stroke="#38bdf8" stroke-width="2.2"/>
  <rect x="152" y="22" width="118" height="58" rx="8" fill="rgba(167,139,250,0.16)" stroke="#a78bfa"/><text x="211" y="47" text-anchor="middle" fill="#a78bfa" font-size="10.5" font-weight="700">2. Track (MLflow)</text><text x="211" y="64" text-anchor="middle" fill="var(--muted)" font-size="9">Params &amp; Metrics</text>
  <line x1="270" y1="51" x2="296" y2="51" stroke="#a78bfa" stroke-width="2.2"/>
  <rect x="296" y="22" width="114" height="58" rx="8" fill="rgba(251,146,60,0.16)" stroke="#fb923c"/><text x="353" y="47" text-anchor="middle" fill="#fb923c" font-size="10.5" font-weight="700">3. Registry</text><text x="353" y="64" text-anchor="middle" fill="var(--muted)" font-size="9">CI Eval Gate</text>
  <line x1="410" y1="51" x2="436" y2="51" stroke="#fb923c" stroke-width="2.2"/>
  <rect x="436" y="22" width="140" height="58" rx="8" fill="rgba(52,211,153,0.18)" stroke="#34d399"/><text x="506" y="47" text-anchor="middle" fill="#34d399" font-size="10.5" font-weight="700">4. Serve (FastAPI)</text><text x="506" y="64" text-anchor="middle" fill="var(--muted)" font-size="9">Docker · Canary/Shadow</text>
  <line x1="576" y1="51" x2="602" y2="51" stroke="#34d399" stroke-width="2.2"/>
  <rect x="602" y="22" width="144" height="58" rx="8" fill="rgba(244,63,94,0.14)" stroke="#f43f5e"/><text x="674" y="47" text-anchor="middle" fill="#f43f5e" font-size="10.5" font-weight="700">5. Drift Monitor</text><text x="674" y="64" text-anchor="middle" fill="var(--muted)" font-size="9">PSI &amp; Latency SLA</text>
  <path d="M674,80 L674,110 L70,110 L70,80" fill="none" stroke="#fb923c" stroke-width="2.2" stroke-dasharray="6,4"/>
  <text x="372" y="126" text-anchor="middle" fill="#fb923c" font-size="10" font-weight="700">← Continuous Training (CT): PSI &gt; 0.20 triggers automated retraining &amp; promotion!</text>
</svg>`;

// --- 2. Promotion Gate Simulator ---
function renderGate() {
  const auc = Number(document.getElementById('gtAuc').value);
  const lat = Number(document.getElementById('gtLat').value);
  document.getElementById('gtAucVal').textContent = auc.toFixed(3);
  document.getElementById('gtLatVal').textContent = `${lat} ms`;
  const prodAuc = 0.850;
  let status = 'PROMOTE TO PROD', cls = 'badge-ship', msg = `Beats Champion v2 (+${(auc - prodAuc).toFixed(3)} AUC) and meets ≤80ms SLA!`;
  if (lat > 80) { status = 'REJECT_LATENCY'; cls = 'badge-hold'; msg = `Too slow (${lat} ms > 80 ms SLA). Quantize, distill, or optimize model first.`; }
  else if (auc < prodAuc + 0.005) { status = 'REJECT_QUALITY'; cls = 'badge-warn'; msg = `Gain too small vs v2 (need ≥ ${(prodAuc + 0.005).toFixed(3)} AUC). Keep Champion v2.`; }
  document.getElementById('gtOut').innerHTML = `
    <div class="card"><strong>Champion v2 (Prod)</strong><span>AUC = 0.850 · p95 = 48 ms</span></div>
    <div class="card"><strong>Challenger v3 (Staging)</strong><span>AUC = ${auc.toFixed(3)} · p95 = ${lat} ms</span></div>
    <div class="card"><strong>CI Gate Decision</strong><span class="badge-verdict ${cls}">${status}</span><div style="margin-top:6px;color:var(--muted);">${msg}</div></div>`;
}
document.getElementById('gtAuc').addEventListener('input', renderGate);
document.getElementById('gtLat').addEventListener('input', renderGate);

// --- 3. Serving & Rollout Strategies ---
let srvId = 'canary';
const SRVS = {
  batch: { lbl: 'Batch', svg: '<rect x="20" y="34" width="110" height="44" rx="7" fill="rgba(56,189,248,0.2)" stroke="#38bdf8"/><text x="75" y="60" text-anchor="middle" fill="var(--text)" font-size="9.5" font-weight="700">Nightly Job</text><line x1="130" y1="56" x2="260" y2="56" stroke="#34d399" stroke-width="2.5"/><rect x="260" y="34" width="124" height="44" rx="7" fill="rgba(52,211,153,0.2)" stroke="#34d399"/><text x="322" y="60" text-anchor="middle" fill="var(--text)" font-size="9.5" font-weight="700">BQ Scores Table</text>', note: 'Cheapest option — pre-compute scores on a schedule when real-time latency isn’t needed.' },
  shadow: { lbl: 'Shadow Mode', svg: '<rect x="16" y="36" width="84" height="40" rx="7" fill="rgba(148,163,184,0.2)" stroke="var(--muted)"/><text x="58" y="60" text-anchor="middle" fill="var(--text)" font-size="9.5" font-weight="700">100% Users</text><line x1="100" y1="48" x2="180" y2="30" stroke="#34d399" stroke-width="2.5"/><line x1="100" y1="64" x2="180" y2="82" stroke="#a78bfa" stroke-width="2" stroke-dasharray="4,3"/><rect x="180" y="14" width="196" height="32" rx="6" fill="rgba(52,211,153,0.2)" stroke="#34d399"/><text x="278" y="34" text-anchor="middle" fill="var(--text)" font-size="9.2" font-weight="700">v2 Prod → Served to Users</text><rect x="180" y="66" width="196" height="32" rx="6" fill="rgba(167,139,250,0.2)" stroke="#a78bfa"/><text x="278" y="86" text-anchor="middle" fill="var(--text)" font-size="9.2" font-weight="700">v3 Shadow → Logged Only (0 risk)</text>', note: 'Safest! New model runs silently on real live traffic with zero user impact.' },
  canary: { lbl: 'Canary (10%)', svg: '<rect x="16" y="36" width="84" height="40" rx="7" fill="rgba(148,163,184,0.2)" stroke="var(--muted)"/><text x="58" y="60" text-anchor="middle" fill="var(--text)" font-size="9.5" font-weight="700">Live Traffic</text><line x1="100" y1="48" x2="180" y2="30" stroke="#38bdf8" stroke-width="3"/><line x1="100" y1="64" x2="180" y2="82" stroke="#fb923c" stroke-width="2"/><rect x="180" y="14" width="196" height="32" rx="6" fill="rgba(56,189,248,0.2)" stroke="#38bdf8"/><text x="278" y="34" text-anchor="middle" fill="var(--text)" font-size="9.2" font-weight="700">v2 Prod (90% traffic)</text><rect x="180" y="66" width="196" height="32" rx="6" fill="rgba(251,146,60,0.22)" stroke="#fb923c"/><text x="278" y="86" text-anchor="middle" fill="var(--text)" font-size="9.2" font-weight="700">v3 Canary (10% → 100%)</text>', note: 'Gradually shift traffic (10% → 25% → 100%). Instant rollback if latency or errors spike!' },
};
function renderSrv() {
  document.getElementById('srvTabs').innerHTML = Object.entries(SRVS).map(([id, o]) => `<button type="button" class="seg-btn ${id === srvId ? 'active' : ''}" data-id="${id}">${o.lbl}</button>`).join('');
  document.getElementById('srvTabs').querySelectorAll('.seg-btn').forEach((b) => b.addEventListener('click', () => { srvId = b.dataset.id; renderSrv(); }));
  document.getElementById('srvSvg').innerHTML = `<svg viewBox="0 0 400 112">${SRVS[srvId].svg}</svg>`;
  document.getElementById('srvMeta').textContent = SRVS[srvId].note;
}

// --- 4A. 4 Temporal Drift Patterns SVG ---
document.getElementById('driftPatSvg').innerHTML = `
<svg viewBox="0 0 760 128">
  <g>
    <rect x="12" y="14" width="174" height="100" rx="8" fill="rgba(15,23,42,0.32)" stroke="#f43f5e" stroke-width="1.5"/>
    <text x="99" y="32" text-anchor="middle" fill="#f43f5e" font-size="10.5" font-weight="700">1. Sudden (Abrupt)</text>
    <polyline points="26,86 92,86 92,48 172,48" fill="none" stroke="#f43f5e" stroke-width="2.6"/>
    <text x="99" y="104" text-anchor="middle" fill="var(--muted)" font-size="8.5">Instant jump (bug / shock)</text>
  </g>
  <g>
    <rect x="199" y="14" width="174" height="100" rx="8" fill="rgba(15,23,42,0.32)" stroke="#fb923c" stroke-width="1.5"/>
    <text x="286" y="32" text-anchor="middle" fill="#fb923c" font-size="10.5" font-weight="700">2. Gradual</text>
    <path d="M213,86 C265,86 290,48 359,48" fill="none" stroke="#fb923c" stroke-width="2.6"/>
    <text x="286" y="104" text-anchor="middle" fill="var(--muted)" font-size="8.5">Smooth handoff to new dist</text>
  </g>
  <g>
    <rect x="386" y="14" width="174" height="100" rx="8" fill="rgba(15,23,42,0.32)" stroke="#a78bfa" stroke-width="1.5"/>
    <text x="473" y="32" text-anchor="middle" fill="#a78bfa" font-size="10.5" font-weight="700">3. Incremental</text>
    <polyline points="400,88 430,88 430,78 462,78 462,68 494,68 494,58 526,58 526,48 546,48" fill="none" stroke="#a78bfa" stroke-width="2.6"/>
    <text x="473" y="104" text-anchor="middle" fill="var(--muted)" font-size="8.5">Tiny steps compounding</text>
  </g>
  <g>
    <rect x="573" y="14" width="174" height="100" rx="8" fill="rgba(15,23,42,0.32)" stroke="#34d399" stroke-width="1.5"/>
    <text x="660" y="32" text-anchor="middle" fill="#34d399" font-size="10.5" font-weight="700">4. Recurring (Seasonal)</text>
    <path d="M587,74 Q605,40 623,74 T659,74 T695,74 T731,74" fill="none" stroke="#34d399" stroke-width="2.6"/>
    <text x="660" y="104" text-anchor="middle" fill="var(--muted)" font-size="8.5">Predictable holiday cycles</text>
  </g>
</svg>`;

// --- 4. Data Drift (PSI) Simulator ---
function normalPdf(x, mu) { return Math.exp(-0.5 * (x - mu) ** 2) / Math.sqrt(2 * Math.PI); }
function renderDrift() {
  const shift = Number(document.getElementById('drShift').value);
  document.getElementById('drShiftVal').textContent = shift.toFixed(1);
  const bins = [-2.5, -1.5, -0.5, 0.5, 1.5, 2.5];
  const eRaw = bins.map((x) => normalPdf(x, 0));
  const aRaw = bins.map((x) => normalPdf(x, shift));
  const eSum = eRaw.reduce((a, b) => a + b, 0), aSum = aRaw.reduce((a, b) => a + b, 0);
  const E = eRaw.map((v) => v / eSum), A = aRaw.map((v) => v / aSum);
  const psi = E.reduce((acc, e, i) => acc + (A[i] - e) * Math.log(Math.max(1e-6, A[i]) / Math.max(1e-6, e)), 0);

  const mapX = (x) => 20 + ((x + 3.5) / 9) * 360;
  const mapY = (d) => 136 - d * 240;
  const trPts = [], prPts = [];
  for (let i = -35; i <= 55; i++) {
    const x = i / 10;
    trPts.push(`${mapX(x).toFixed(1)},${mapY(normalPdf(x, 0)).toFixed(1)}`);
    prPts.push(`${mapX(x).toFixed(1)},${mapY(normalPdf(x, shift)).toFixed(1)}`);
  }
  document.getElementById('drSvg').innerHTML = `<svg viewBox="0 0 400 156"><line x1="20" y1="136" x2="380" y2="136" stroke="var(--border)"/><polyline points="${trPts.join(' ')}" fill="none" stroke="#38bdf8" stroke-width="2.5"/><polyline points="${prPts.join(' ')}" fill="none" stroke="#fb923c" stroke-width="2.5" stroke-dasharray="5,3"/><text x="26" y="20" fill="#38bdf8" font-size="10" font-weight="700">— Training (Expected)</text><text x="175" y="20" fill="#fb923c" font-size="10" font-weight="700">-- Production (Actual)</text></svg>`;
  let status = 'STABLE (< 0.10)', cls = 'badge-ship', action = 'No action needed — keep serving.';
  if (psi > 0.20) { status = 'MAJOR DRIFT (> 0.20)'; cls = 'badge-hold'; action = 'Alert team &amp; trigger <strong>Continuous Training (CT)</strong>!'; }
  else if (psi >= 0.10) { status = 'MODERATE DRIFT (0.10–0.20)'; cls = 'badge-warn'; action = 'Monitor feature skew &amp; prediction accuracy closely.'; }
  document.getElementById('drCards').innerHTML = `
    <div class="card why-card"><strong>PSI Score</strong><span style="font-size:1.35rem;font-weight:800;">${psi.toFixed(3)}</span></div>
    <div class="card"><strong>Status</strong><span class="badge-verdict ${cls}">${status}</span></div>
    <div class="card ok-card"><strong>Recommended Action</strong><span>${action}</span></div>`;
}
document.getElementById('drShift').addEventListener('input', renderDrift);

// --- 5. Feature Store SVG ---
document.getElementById('fsSvg').innerHTML = `
<svg viewBox="0 0 760 135">
  <rect x="16" y="34" width="150" height="64" rx="9" fill="rgba(56,189,248,0.16)" stroke="#38bdf8" stroke-width="2"/><text x="91" y="61" text-anchor="middle" fill="#38bdf8" font-size="11" font-weight="700">1 Feature Definition</text><text x="91" y="79" text-anchor="middle" fill="var(--muted)" font-size="9.5">avg_spend_7d (SQL/Py)</text>
  <line x1="166" y1="52" x2="246" y2="34" stroke="#a78bfa" stroke-width="2.4"/>
  <line x1="166" y1="80" x2="246" y2="96" stroke="#34d399" stroke-width="2.4"/>
  <rect x="246" y="12" width="220" height="44" rx="8" fill="rgba(167,139,250,0.16)" stroke="#a78bfa" stroke-width="2"/><text x="356" y="31" text-anchor="middle" fill="#a78bfa" font-size="10.5" font-weight="700">Offline Store (BigQuery / Parquet)</text><text x="356" y="47" text-anchor="middle" fill="var(--muted)" font-size="9">Point-in-time joins (No Leakage!)</text>
  <rect x="246" y="74" width="220" height="44" rx="8" fill="rgba(52,211,153,0.18)" stroke="#34d399" stroke-width="2"/><text x="356" y="93" text-anchor="middle" fill="#34d399" font-size="10.5" font-weight="700">Online Store (Redis / Bigtable)</text><text x="356" y="109" text-anchor="middle" fill="var(--muted)" font-size="9">Key-Value lookup &lt; 10 ms!</text>
  <line x1="466" y1="34" x2="546" y2="34" stroke="#a78bfa" stroke-width="2.2"/>
  <line x1="466" y1="96" x2="546" y2="96" stroke="#34d399" stroke-width="2.2"/>
  <rect x="546" y="12" width="194" height="44" rx="8" fill="rgba(15,23,42,0.4)" stroke="#a78bfa"/><text x="643" y="38" text-anchor="middle" fill="var(--text)" font-size="10.5" font-weight="700">Batch Model Training</text>
  <rect x="546" y="74" width="194" height="44" rx="8" fill="rgba(15,23,42,0.4)" stroke="#34d399"/><text x="643" y="100" text-anchor="middle" fill="var(--text)" font-size="10.5" font-weight="700">Live FastAPI /predict</text>
</svg>`;

// --- 6. Guides & Code Grid ---
const BASE = 'https://github.com/amirthaganeshp/mlops-model-deployment-lab/tree/main';
document.getElementById('modGrid').innerHTML = [
  ['00_start_here_plain_english_glossary ↗', 'Zero-jargon MLOps glossary with everyday analogies', `${BASE}/00_start_here_plain_english_glossary`],
  ['01_mlops_lifecycle_and_cicd ↗', 'CI/CD/CT loop, promotion gates & safe rollouts', `${BASE}/01_mlops_lifecycle_and_cicd`],
  ['02_experiment_tracking_and_registry ↗', 'MLflow logging, Model Registry & 1-click rollback', `${BASE}/02_experiment_tracking_and_registry`],
  ['03_model_serving_fastapi_and_docker ↗', 'FastAPI + Pydantic prediction service & Docker', `${BASE}/03_model_serving_fastapi_and_docker`],
  ['04_feature_stores_and_drift_monitoring ↗', 'Online/Offline Feature Stores & PSI drift formula', `${BASE}/04_feature_stores_and_drift_monitoring`],
  ['src/mlops_lab/core.py ↗', 'Pure-Python PSI, gate, skew & latency helpers', `${BASE}/src/mlops_lab`],
].map(([n, d, url]) => `<a class="card" href="${url}" target="_blank" rel="noopener"><strong>${n}</strong><span>${d}</span></a>`).join('');

renderGlossary();
renderGate();
renderSrv();
renderDrift();
