/**
 * Rich bilingual curriculum, sandbox challenges, forensic phishing scenarios,
 * diagnostic assessment questions, career tracks, flashcards, and Q&A data
 * powering the NepalAI Personal Growth Hub.
 *
 * Strictly zero fabricated metrics or credentials. Defensive cybersecurity only.
 */

export interface HtmlChallenge {
  id: string;
  level: 'Beginner' | 'Intermediate' | 'Builder';
  titleEn: string;
  titleNe: string;
  goalEn: string;
  goalNe: string;
  hintEn: string;
  hintNe: string;
  starterCode: string;
  solutionCode: string;
}

export const HTML_CHALLENGES: HtmlChallenge[] = [
  {
    id: 'html-vat-calc',
    level: 'Beginner',
    titleEn: 'Nepal 13% VAT Invoice Mini Calculator',
    titleNe: 'नेपाल १३% भ्याट (VAT) बिल क्याल्कुलेटर',
    goalEn: 'Create an interactive calculator that computes 13% VAT and total NPR from taxable amount. Try changing the VAT logic to support non-VAT items.',
    goalNe: 'करयोग्य रकमबाट १३% भ्याट र जम्मा नेपाली रुपैयाँ निकाल्ने क्याल्कुलेटर बनाउनुहोस्।',
    hintEn: 'Multiply taxable amount by 0.13 for VAT, then add to taxable amount. Format with toLocaleString("en-IN").',
    hintNe: 'भ्याट निकाल्न रकमलाई 0.13 ले गुणन गर्नुहोस् र मूल रकममा जोड्नुहोस्।',
    starterCode: `<!DOCTYPE html>
<html>
<head>
  <style>
    * { box-sizing: border-box; }
    body { font-family: system-ui, -apple-system, sans-serif; background: #f3f8fe; color: #0a254e; padding: 20px; margin: 0; }
    .card { max-width: 420px; margin: auto; background: #fff; border: 1px solid #cfe1f9; border-radius: 16px; padding: 20px; box-shadow: 0 10px 26px -14px rgba(10,53,114,.25); }
    h2 { margin: 0 0 6px; font-size: 18px; color: #0a3572; }
    label { display: block; font-size: 12px; font-weight: 600; margin: 12px 0 4px; color: #365985; }
    input { width: 100%; padding: 10px 12px; border: 1px solid #c5daf4; border-radius: 10px; font-size: 14px; }
    .row { display: flex; justify-content: space-between; font-size: 13px; padding: 7px 0; border-bottom: 1px dashed #e1ecf9; }
    .total { font-weight: 800; font-size: 16px; color: #0e63e5; border-bottom: 0; padding-top: 10px; }
    button { margin-top: 14px; width: 100%; background: #0e63e5; color: #fff; border: 0; padding: 10px; border-radius: 10px; font-weight: 700; cursor: pointer; }
    button:hover { background: #0a52c0; }
  </style>
</head>
<body>
  <div class="card">
    <h2>Nepal VAT (13%) Calculator</h2>
    <p style="margin:0;font-size:12px;color:#4b6a94;">Enter taxable subtotal in NPR</p>
    <label for="amt">Taxable Amount (NPR)</label>
    <input id="amt" type="number" value="12500" min="0" />
    <label><input id="applyVat" type="checkbox" checked style="width:auto;margin-right:6px;" />Apply 13% IRD VAT</label>
    <div style="margin-top:12px;">
      <div class="row"><span>Subtotal</span><strong id="sub">Rs 12,500.00</strong></div>
      <div class="row"><span>VAT (13%)</span><strong id="vat">Rs 1,625.00</strong></div>
      <div class="row total"><span>Grand Total</span><strong id="tot">Rs 14,125.00</strong></div>
    </div>
    <button onclick="calc()">Recalculate Bill</button>
  </div>
  <script>
    function fmt(n) { return 'Rs ' + n.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 }); }
    function calc() {
      const sub = Math.max(0, parseFloat(document.getElementById('amt').value) || 0);
      const vat = document.getElementById('applyVat').checked ? sub * 0.13 : 0;
      document.getElementById('sub').textContent = fmt(sub);
      document.getElementById('vat').textContent = fmt(vat);
      document.getElementById('tot').textContent = fmt(sub + vat);
    }
    document.getElementById('amt').addEventListener('input', calc);
    document.getElementById('applyVat').addEventListener('change', calc);
    calc();
  </script>
</body>
</html>`,
    solutionCode: `<!DOCTYPE html>
<html>
<head>
  <style>
    * { box-sizing: border-box; }
    body { font-family: system-ui, sans-serif; background: #eaf3ff; color: #0a254e; padding: 20px; margin: 0; }
    .card { max-width: 440px; margin: auto; background: #fff; border: 1px solid #c5daf4; border-radius: 16px; padding: 20px; }
    h2 { margin: 0 0 8px; font-size: 18px; color: #0a3572; }
    input, select { width: 100%; padding: 9px 11px; border: 1px solid #c5daf4; border-radius: 10px; margin-bottom: 10px; font-size: 13px; }
    .row { display: flex; justify-content: space-between; font-size: 13px; padding: 6px 0; border-bottom: 1px solid #edf3fb; }
    .total { font-weight: 800; font-size: 16px; color: #0e63e5; border: 0; padding-top: 10px; }
  </style>
</head>
<body>
  <div class="card">
    <h2>VAT + Discount Invoice Helper</h2>
    <input id="amt" type="number" value="25000" placeholder="Subtotal NPR" />
    <input id="disc" type="number" value="10" placeholder="Discount %" />
    <label style="font-size:12px;"><input id="vatOn" type="checkbox" checked style="width:auto;" /> Add 13% VAT after discount</label>
    <div style="margin-top:12px;">
      <div class="row"><span>After Discount</span><strong id="after">-</strong></div>
      <div class="row"><span>13% VAT</span><strong id="vat">-</strong></div>
      <div class="row total"><span>Payable Total</span><strong id="tot">-</strong></div>
    </div>
  </div>
  <script>
    const fmt = n => 'Rs ' + n.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    function run() {
      const a = Math.max(0, +amt.value || 0);
      const d = Math.min(100, Math.max(0, +disc.value || 0));
      const taxable = a * (1 - d / 100);
      const v = vatOn.checked ? taxable * 0.13 : 0;
      after.textContent = fmt(taxable);
      vat.textContent = fmt(v);
      tot.textContent = fmt(taxable + v);
    }
    [amt, disc, vatOn].forEach(el => el.addEventListener('input', run));
    run();
  </script>
</body>
</html>`,
  },
  {
    id: 'html-portfolio-card',
    level: 'Beginner',
    titleEn: 'Responsive Bilingual Profile Card',
    titleNe: 'रेस्पोन्सिभ द्विभाषिक प्रोफाइल कार्ड',
    goalEn: 'Design a clean profile card with an English / Nepali language toggle button and interactive contact copy feedback.',
    goalNe: 'अंग्रेजी/नेपाली भाषा टगल र इमेल कपी बटन सहितको सफा प्रोफाइल कार्ड बनाउनुहोस्।',
    hintEn: 'Store both English and Nepali strings in a JS object and update textContent when the toggle button is clicked.',
    hintNe: 'JavaScript object मा दुवै भाषाका पाठ राखेर बटन क्लिक गर्दा परिवर्तन गर्नुहोस्।',
    starterCode: `<!DOCTYPE html>
<html>
<head>
  <style>
    body { font-family: system-ui, sans-serif; background: linear-gradient(135deg,#e8f2ff,#f8fbff); padding: 24px; margin: 0; color: #0a254e; }
    .profile { max-width: 390px; margin: auto; background: #fff; border-radius: 20px; border: 1px solid #cfe1f9; overflow: hidden; box-shadow: 0 18px 36px -18px rgba(10,53,114,.28); }
    .banner { background: linear-gradient(120deg,#0a3572,#0e63e5); padding: 18px 20px; color: #fff; display: flex; justify-content: space-between; align-items: center; }
    .avatar { width: 52px; height: 52px; border-radius: 14px; background: rgba(255,255,255,.2); display: flex; align-items: center; justify-content: center; font-weight: 800; font-size: 20px; }
    .body { padding: 18px 20px; }
    .skills { display: flex; flex-wrap: wrap; gap: 6px; margin: 12px 0; }
    .tag { font-size: 11px; font-weight: 600; background: #ebf4ff; color: #0e63e5; padding: 4px 9px; border-radius: 99px; }
    .btn { background: #0e63e5; color: #fff; border: 0; padding: 9px 14px; border-radius: 10px; font-weight: 600; font-size: 12px; cursor: pointer; }
    .ghost { background: rgba(255,255,255,.18); color: #fff; border: 1px solid rgba(255,255,255,.4); padding: 5px 10px; border-radius: 8px; cursor: pointer; font-size: 11px; font-weight: 700; }
  </style>
</head>
<body>
  <div class="profile">
    <div class="banner">
      <div style="display:flex;gap:12px;align-items:center;">
        <div class="avatar">NA</div>
        <div>
          <div id="name" style="font-weight:800;font-size:16px;">Your Name</div>
          <div id="role" style="font-size:12px;opacity:.88;">AI & Web Builder · Kathmandu</div>
        </div>
      </div>
      <button class="ghost" onclick="toggleLang()" id="langBtn">नेपाली</button>
    </div>
    <div class="body">
      <p id="bio" style="font-size:13px;line-height:1.6;margin:0;color:#2d4f7c;">Building practical bilingual digital tools for learners and small businesses across Nepal.</p>
      <div class="skills">
        <span class="tag">HTML & CSS</span><span class="tag">Prompt Engineering</span><span class="tag">Cyber Safety</span>
      </div>
      <button class="btn" id="copyBtn" onclick="copyEmail()">Copy Email</button>
    </div>
  </div>
  <script>
    let ne = false;
    function toggleLang() {
      ne = !ne;
      name.textContent = ne ? 'तपाईंको नाम' : 'Your Name';
      role.textContent = ne ? 'एआई र वेब निर्माता · काठमाडौँ' : 'AI & Web Builder · Kathmandu';
      bio.textContent = ne ? 'नेपालका विद्यार्थी र साना व्यवसायका लागि उपयोगी द्विभाषिक डिजिटल उपकरण निर्माण गर्दै।' : 'Building practical bilingual digital tools for learners and small businesses across Nepal.';
      langBtn.textContent = ne ? 'EN' : 'नेपाली';
    }
    function copyEmail() {
      copyBtn.textContent = ne ? 'कपी भयो!' : 'Copied hello@example.com!';
      setTimeout(() => copyBtn.textContent = ne ? 'इमेल कपी' : 'Copy Email', 1800);
    }
  </script>
</body>
</html>`,
    solutionCode: `<!DOCTYPE html>
<html>
<head><style>body{font-family:system-ui;padding:24px;background:#071225;color:#fff}.card{max-width:400px;margin:auto;background:#0f2040;border:1px solid #2b4c80;border-radius:18px;padding:22px}.badge{display:inline-block;padding:4px 10px;border-radius:99px;background:#0e63e5;font-size:11px;font-weight:700;margin-bottom:8px}</style></head>
<body><div class="card"><span class="badge">Available for Projects</span><h2 style="margin:0 0 6px">Bilingual Builder Profile</h2><p style="font-size:13px;color:#bfd7fa;line-height:1.6">Custom dark-mode theme with clean contrast and clear skill tags.</p></div></body></html>`,
  },
  {
    id: 'html-todo-storage',
    level: 'Intermediate',
    titleEn: 'Task Tracker with Live Filter & Counter',
    titleNe: 'फिल्टर र काउन्टर सहितको कार्य सूची',
    goalEn: 'Add, complete, filter, and delete tasks in pure JavaScript without any external library.',
    goalNe: 'कुनै बाह्य लाइब्रेरी बिना शुद्ध JavaScript मा कार्य थप्ने, फिल्टर गर्ने र मेटाउने एप।',
    hintEn: 'Maintain a tasks array, re-render the list via render(), and filter by all / active / done.',
    hintNe: 'tasks एरे प्रयोग गरी render() फंक्सनबाट सूची र काउन्टर अपडेट गर्नुहोस्।',
    starterCode: `<!DOCTYPE html>
<html>
<head>
  <style>
    body { font-family: system-ui, sans-serif; background: #f3f8fe; padding: 18px; margin: 0; color: #0a254e; }
    .app { max-width: 440px; margin: auto; background: #fff; border: 1px solid #cfe1f9; border-radius: 16px; padding: 18px; }
    form { display: flex; gap: 6px; margin-bottom: 12px; }
    input { flex: 1; padding: 9px 11px; border: 1px solid #c5daf4; border-radius: 10px; font-size: 13px; }
    button { background: #0e63e5; color: #fff; border: 0; padding: 9px 12px; border-radius: 10px; font-weight: 600; cursor: pointer; font-size: 12px; }
    .filters { display: flex; gap: 6px; margin-bottom: 10px; }
    .f { background: #ebf4ff; color: #0a3572; }
    .f.active { background: #0a3572; color: #fff; }
    .item { display: flex; align-items: center; justify-content: space-between; padding: 8px 10px; border: 1px solid #e3ecf8; border-radius: 10px; margin-bottom: 6px; font-size: 13px; }
    .done span { text-decoration: line-through; opacity: .55; }
  </style>
</head>
<body>
  <div class="app">
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
      <strong style="font-size:15px;">Study Task Board</strong>
      <span id="stat" style="font-size:12px;color:#0e63e5;font-weight:700;"></span>
    </div>
    <form onsubmit="addTask(event)">
      <input id="inp" placeholder="Add a learning milestone..." required />
      <button type="submit">Add</button>
    </form>
    <div class="filters">
      <button class="f active" onclick="setF('all', this)">All</button>
      <button class="f" onclick="setF('open', this)">Active</button>
      <button class="f" onclick="setF('done', this)">Completed</button>
    </div>
    <div id="list"></div>
  </div>
  <script>
    let filter = 'all';
    let tasks = [
      { id: 1, text: 'Finish AI Literacy Lesson 01', done: true },
      { id: 2, text: 'Complete 3 phishing spotter checks', done: false }
    ];
    function addTask(e) {
      e.preventDefault();
      tasks.unshift({ id: Date.now(), text: inp.value.trim(), done: false });
      inp.value = ''; render();
    }
    function toggle(id) { tasks = tasks.map(t => t.id === id ? { ...t, done: !t.done } : t); render(); }
    function del(id) { tasks = tasks.filter(t => t.id !== id); render(); }
    function setF(f, btn) { filter = f; document.querySelectorAll('.f').forEach(b => b.classList.remove('active')); btn.classList.add('active'); render(); }
    function render() {
      const doneCount = tasks.filter(t => t.done).length;
      stat.textContent = doneCount + '/' + tasks.length + ' done';
      const shown = tasks.filter(t => filter === 'all' || (filter === 'done' ? t.done : !t.done));
      list.innerHTML = shown.map(t => '<div class="item ' + (t.done ? 'done' : '') + '"><label style="cursor:pointer;display:flex;gap:8px;align-items:center;"><input type="checkbox" ' + (t.done ? 'checked' : '') + ' onchange="toggle(' + t.id + ')"><span>' + t.text.replace(/</g,'&lt;') + '</span></label><button style="background:transparent;color:#dc2626;padding:2px 6px;" onclick="del(' + t.id + ')">×</button></div>').join('') || '<p style="font-size:12px;color:#64748b;text-align:center;">No tasks in this view.</p>';
    }
    render();
  </script>
</body>
</html>`,
    solutionCode: `<!DOCTYPE html><html><body style="font-family:system-ui;padding:20px;background:#f3f8fe"><h3>Tip: Add localStorage.setItem('tasks', JSON.stringify(tasks)) inside render() to persist tasks across reloads!</h3></body></html>`,
  },
  {
    id: 'html-svg-chart',
    level: 'Builder',
    titleEn: 'Interactive SVG Bar Chart (Province Metrics)',
    titleNe: 'अन्तर्क्रियात्मक SVG बार चार्ट',
    goalEn: 'Render clean responsive data bars dynamically from a JSON array with hover tooltips—zero chart libraries needed.',
    goalNe: 'कुनै चार्ट लाइब्रेरी बिना JSON डेटाबाट SVG बार चार्ट र टूलटिप बनाउनुहोस्।',
    hintEn: 'Compute bar height as (value / maxValue) * chartHeight and attach mouseenter listeners to update the tooltip.',
    hintNe: 'बार उचाइ (value / maxValue) * height सूत्रले निकालेर mouseenter मा विवरण देखाउनुहोस्।',
    starterCode: `<!DOCTYPE html>
<html>
<head>
  <style>
    body { font-family: system-ui, sans-serif; background: #f3f8fe; padding: 20px; margin: 0; color: #0a254e; }
    .box { max-width: 480px; margin: auto; background: #fff; border: 1px solid #cfe1f9; border-radius: 16px; padding: 18px; }
    .bars { display: flex; align-items: flex-end; gap: 10px; height: 180px; padding-top: 16px; border-bottom: 2px solid #cfe1f9; }
    .col { flex: 1; display: flex; flex-direction: column; align-items: center; gap: 6px; height: 100%; justify-content: flex-end; }
    .bar { width: 100%; border-radius: 8px 8px 0 0; background: linear-gradient(180deg,#0e63e5,#0a3572); transition: transform .15s, opacity .15s; cursor: pointer; }
    .bar:hover { opacity: .88; transform: translateY(-2px); }
    .lbl { font-size: 11px; font-weight: 600; color: #4b6a94; }
  </style>
</head>
<body>
  <div class="box">
    <div style="display:flex;justify-content:space-between;align-items:baseline;">
      <strong style="font-size:15px;">Sample Weekly Study Minutes</strong>
      <span id="tip" style="font-size:12px;color:#0e63e5;font-weight:700;">Hover a bar</span>
    </div>
    <div class="bars" id="chart"></div>
    <p style="font-size:11px;color:#64748b;margin:10px 0 0;">Illustrative practice dataset — edit values in JS to test.</p>
  </div>
  <script>
    const data = [
      { day: 'Sun', min: 35 }, { day: 'Mon', min: 55 }, { day: 'Tue', min: 40 },
      { day: 'Wed', min: 70 }, { day: 'Thu', min: 45 }, { day: 'Fri', min: 65 }, { day: 'Sat', min: 90 }
    ];
    const max = Math.max(...data.map(d => d.min));
    chart.innerHTML = data.map(d => {
      const h = Math.round((d.min / max) * 140);
      return '<div class="col"><div class="bar" style="height:' + h + 'px" onmouseenter="tip.textContent=\'' + d.day + ': ' + d.min + ' mins\'"></div><span class="lbl">' + d.day + '</span></div>';
    }).join('');
  </script>
</body>
</html>`,
    solutionCode: `<!DOCTYPE html><html><body style="font-family:system-ui;padding:20px;background:#f3f8fe"><h3>Try adding a button that toggles between Minutes and Hours!</h3></body></html>`,
  },
];

// ============================================================================
// JAVASCRIPT ALGORITHM & LOGIC CHALLENGES (Tested inside sandboxed runner)
// ============================================================================

export interface JsChallenge {
  id: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  titleEn: string;
  titleNe: string;
  promptEn: string;
  promptNe: string;
  starterCode: string;
  testHarness: string; // Runs after user code; expects JSON array [{name, pass, got, expected}]
  hintEn: string;
  hintNe: string;
}

export const JS_CHALLENGES: JsChallenge[] = [
  {
    id: 'js-vat',
    level: 'Beginner',
    titleEn: 'Compute Total with 13% VAT',
    titleNe: '१३% भ्याट सहित जम्मा रकम निकाल्नुहोस्',
    promptEn: 'Write a function `addVat(amount)` that returns the total rounded to 2 decimals with Nepal 13% VAT applied. Throw or return 0 for negative values.',
    promptNe: '`addVat(amount)` फंक्सन लेख्नुहोस् जसले १३% भ्याट जोडेर २ दशमलवसम्मको नतिजा दिन्छ (ऋणात्मक भए 0)।',
    starterCode: `function addVat(amount) {\n  // TODO: handle negative amounts and apply 13% VAT\n  if (amount <= 0) return 0;\n  return Number((amount * 1.13).toFixed(2));\n}\n\nconsole.log('1000 NPR with VAT =', addVat(1000));`,
    testHarness: `return [
      { name: 'addVat(1000) === 1130', pass: addVat(1000) === 1130, got: addVat(1000), expected: 1130 },
      { name: 'addVat(250.5) === 283.07', pass: Math.abs(addVat(250.5) - 283.07) < 0.01, got: addVat(250.5), expected: 283.07 },
      { name: 'addVat(-50) === 0', pass: addVat(-50) === 0, got: addVat(-50), expected: 0 },
    ];`,
    hintEn: 'Use `Number((amount * 1.13).toFixed(2))` to avoid floating-point rounding drift.',
    hintNe: '`Number((amount * 1.13).toFixed(2))` प्रयोग गर्दा दशमलव त्रुटि आउँदैन।',
  },
  {
    id: 'js-filter-cities',
    level: 'Beginner',
    titleEn: 'Filter Nepal Tech Hubs by Min Score',
    titleNe: 'नेपाली सहर सूची फिल्टर गर्नुहोस्',
    promptEn: 'Write `topCities(list, min)` returning only city names whose `score >= min`, sorted alphabetically.',
    promptNe: '`topCities(list, min)` फंक्सन लेख्नुहोस् जसले `score >= min` भएका सहरको नाम वर्णानुक्रममा फर्काउँछ।',
    starterCode: `function topCities(list, min) {\n  return list\n    .filter(c => c.score >= min)\n    .map(c => c.name)\n    .sort();\n}\n\nconst sample = [\n  { name: 'Pokhara', score: 85 },\n  { name: 'Kathmandu', score: 92 },\n  { name: 'Lalitpur', score: 88 }\n];\nconsole.log(topCities(sample, 86));`,
    testHarness: `const d = [{name:'Pokhara',score:80},{name:'Lalitpur',score:90},{name:'Biratnagar',score:70},{name:'Kathmandu',score:95}];
    const res = topCities(d, 85);
    return [
      { name: 'Filters >= 85 and sorts', pass: JSON.stringify(res) === JSON.stringify(['Kathmandu','Lalitpur']), got: JSON.stringify(res), expected: '["Kathmandu","Lalitpur"]' },
      { name: 'Empty when threshold too high', pass: topCities(d, 99).length === 0, got: topCities(d, 99).length, expected: 0 },
    ];`,
    hintEn: 'Chain `.filter()`, `.map()`, and `.sort()`.',
    hintNe: '`.filter()`, `.map()` र `.sort()` क्रमशः जोड्नुहोस्।',
  },
  {
    id: 'js-mask-email',
    level: 'Intermediate',
    titleEn: 'Privacy-Safe Email Masker',
    titleNe: 'गोपनीयता-सुरक्षित इमेल मास्क फंक्सन',
    promptEn: 'Write `maskEmail(email)` to protect user privacy in logs: keep the first 2 characters before `@`, replace the rest with `***`, and keep the domain intact (e.g. `sita@nepal.org` → `si***@nepal.org`).',
    promptNe: '`maskEmail(email)` लेख्नुहोस् जसले `@` अघिका सुरुका २ अक्षर राखेर बाँकीलाई `***` बनाउँछ।',
    starterCode: `function maskEmail(email) {\n  if (!email || !email.includes('@')) return '';\n  const [local, domain] = email.split('@');\n  const visible = local.slice(0, Math.min(2, local.length));\n  return visible + '***@' + domain;\n}\n\nconsole.log(maskEmail('prakash@example.com'));`,
    testHarness: `return [
      { name: 'sita@nepal.org -> si***@nepal.org', pass: maskEmail('sita@nepal.org') === 'si***@nepal.org', got: maskEmail('sita@nepal.org'), expected: 'si***@nepal.org' },
      { name: 'a@b.co -> a***@b.co', pass: maskEmail('a@b.co') === 'a***@b.co', got: maskEmail('a@b.co'), expected: 'a***@b.co' },
      { name: 'Invalid returns empty string', pass: maskEmail('not-an-email') === '', got: maskEmail('not-an-email'), expected: '' },
    ];`,
    hintEn: 'Split on `@`, take `local.slice(0, 2)`, and concatenate `***@` + domain.',
    hintNe: '`split("@")` गरी अगाडिको भागको २ अक्षर मात्र लिनुहोस्।',
  },
  {
    id: 'js-word-freq',
    level: 'Intermediate',
    titleEn: 'Word Frequency Counter (NLP Basics)',
    titleNe: 'शब्द गणना (NLP आधारभूत)',
    promptEn: 'Write `wordFreq(text)` that lowercases input, removes punctuation (.,!?), and returns an object mapping each word to its count.',
    promptNe: '`wordFreq(text)` लेख्नुहोस् जसले विरामचिन्ह हटाएर प्रत्येक शब्द कति पटक आयो गन्छ।',
    starterCode: `function wordFreq(text) {\n  const counts = {};\n  const words = text.toLowerCase().replace(/[.,!?]/g, '').trim().split(/\\s+/).filter(Boolean);\n  for (const w of words) {\n    counts[w] = (counts[w] || 0) + 1;\n  }\n  return counts;\n}\n\nconsole.log(wordFreq('AI in Nepal, learn AI safely!'));`,
    testHarness: `const out = wordFreq('Learn AI, build AI safely!');
    return [
      { name: 'Counts "ai" === 2', pass: out.ai === 2, got: out.ai, expected: 2 },
      { name: 'Counts "learn" === 1', pass: out.learn === 1, got: out.learn, expected: 1 },
      { name: 'Handles empty input', pass: Object.keys(wordFreq('')).length === 0, got: Object.keys(wordFreq('')).length, expected: 0 },
    ];`,
    hintEn: 'Use `.replace(/[.,!?]/g, "")` and `.split(/\\s+/).filter(Boolean)`.',
    hintNe: '`.toLowerCase()` र `.split(/\\s+/)` प्रयोग गर्नुहोस्।',
  },
  {
    id: 'js-prompt-guard',
    level: 'Advanced',
    titleEn: 'PII Redactor Before Public AI Calls',
    titleNe: 'AI मा पठाउनुअघि निजी नम्बर लुकाउने गार्ड',
    promptEn: 'Write `redactPii(text)` that replaces 10-digit Nepal phone numbers (starting with 97 or 98) with `[PHONE]` and email addresses with `[EMAIL]`.',
    promptNe: 'सार्वजनिक AI मा पठाउनुअघि ९७/९८ बाट सुरु हुने १०-अङ्कको फोनलाई `[PHONE]` र इमेललाई `[EMAIL]` ले बदल्नुहोस्।',
    starterCode: `function redactPii(text) {\n  return text\n    .replace(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}/g, '[EMAIL]')\n    .replace(/\\b9[78]\\d{8}\\b/g, '[PHONE]');\n}\n\nconsole.log(redactPii('Call 9841234567 or mail user@demo.com'));`,
    testHarness: `const r = redactPii('Reach me at 9801122334 or test.user@nepal.org.');
    return [
      { name: 'Redacts Nepal phone', pass: r.includes('[PHONE]') && !r.includes('9801122334'), got: r, expected: 'contains [PHONE]' },
      { name: 'Redacts email', pass: r.includes('[EMAIL]') && !r.includes('test.user@nepal.org'), got: r, expected: 'contains [EMAIL]' },
      { name: 'Preserves safe text', pass: redactPii('Hello Nepal 2083') === 'Hello Nepal 2083', got: redactPii('Hello Nepal 2083'), expected: 'Hello Nepal 2083' },
    ];`,
    hintEn: 'Use regex `\\b9[78]\\d{8}\\b` for mobile numbers and an email regex before returning.',
    hintNe: 'मोबाइल नम्बरका लागि `\\b9[78]\\d{8}\\b` रेगेक्स प्रयोग गर्नुहोस्।',
  },
];

// ============================================================================
// SQL PRACTICE DATASETS & CHALLENGES (Real local query interpreter)
// ============================================================================

export interface SqlDataset {
  tableName: string;
  descriptionEn: string;
  columns: string[];
  rows: Record<string, string | number>[];
}

export const SQL_DATASETS: SqlDataset[] = [
  {
    tableName: 'learners',
    descriptionEn: 'Illustrative NepalAI learning track sample records',
    columns: ['id', 'name', 'province', 'track', 'hours_studied', 'score'],
    rows: [
      { id: 1, name: 'Aarav Shrestha', province: 'Bagmati', track: 'AI Literacy', hours_studied: 14, score: 92 },
      { id: 2, name: 'Prakriti Gurung', province: 'Gandaki', track: 'Cybersecurity', hours_studied: 19, score: 95 },
      { id: 3, name: 'Suman Rai', province: 'Koshi', track: 'Python', hours_studied: 11, score: 81 },
      { id: 4, name: 'Bina Tharu', province: 'Lumbini', track: 'AI Literacy', hours_studied: 16, score: 88 },
      { id: 5, name: 'Kiran Magar', province: 'Gandaki', track: 'Python', hours_studied: 22, score: 94 },
      { id: 6, name: 'Nisha Tamang', province: 'Bagmati', track: 'Cybersecurity', hours_studied: 9, score: 78 },
      { id: 7, name: 'Rajan Bohara', province: 'Sudurpashchim', track: 'Data Skills', hours_studied: 15, score: 86 },
      { id: 8, name: 'Maya Lama', province: 'Bagmati', track: 'Python', hours_studied: 17, score: 90 },
    ],
  },
  {
    tableName: 'sme_invoices',
    descriptionEn: 'Illustrative Kathmandu stationery shop invoices (NPR)',
    columns: ['invoice_no', 'customer', 'category', 'amount_npr', 'paid'],
    rows: [
      { invoice_no: 101, customer: 'Everest Traders', category: 'Printing', amount_npr: 12500, paid: 'Yes' },
      { invoice_no: 102, customer: 'Sunrise School', category: 'Stationery', amount_npr: 28000, paid: 'Yes' },
      { invoice_no: 103, customer: 'Hillside Cafe', category: 'Packaging', amount_npr: 9400, paid: 'No' },
      { invoice_no: 104, customer: 'Valley Clinic', category: 'Printing', amount_npr: 15800, paid: 'Yes' },
      { invoice_no: 105, customer: 'Peak Tech', category: 'Hardware', amount_npr: 42000, paid: 'No' },
      { invoice_no: 106, customer: 'Lakeview Books', category: 'Stationery', amount_npr: 19200, paid: 'Yes' },
    ],
  },
];

export interface SqlChallenge {
  id: string;
  titleEn: string;
  titleNe: string;
  table: 'learners' | 'sme_invoices';
  promptEn: string;
  promptNe: string;
  starterQuery: string;
  checkDescription: string;
}

export const SQL_CHALLENGES: SqlChallenge[] = [
  {
    id: 'sql-1',
    titleEn: 'Top Scoring Learners (>= 90)',
    titleNe: 'उत्कृष्ट विद्यार्थी (score >= 90)',
    table: 'learners',
    promptEn: 'Select name, province, and score from `learners` where score >= 90, ordered by score DESC.',
    promptNe: '`learners` तालिकाबाट score >= 90 भएका विद्यार्थीहरूको नाम, प्रदेश र अङ्क घट्दो क्रममा निकाल्नुहोस्।',
    starterQuery: `SELECT name, province, score\nFROM learners\nWHERE score >= 90\nORDER BY score DESC;`,
    checkDescription: 'Returns 4 rows ordered highest score first.',
  },
  {
    id: 'sql-2',
    titleEn: 'Group Average Score by Track',
    titleNe: 'ट्र्याक अनुसार औसत अङ्क (GROUP BY)',
    table: 'learners',
    promptEn: 'Count learners and find average score grouped by `track`.',
    promptNe: 'प्रत्येक `track` का विद्यार्थी संख्या र औसत अङ्क निकाल्नुहोस्।',
    starterQuery: `SELECT track, COUNT(*) AS total, AVG(score) AS avg_score\nFROM learners\nGROUP BY track\nORDER BY avg_score DESC;`,
    checkDescription: 'Aggregates learners by track with COUNT and AVG.',
  },
  {
    id: 'sql-3',
    titleEn: 'Unpaid SME Invoices Audit',
    titleNe: 'भुक्तानी बाँकी बिलहरूको सूची',
    table: 'sme_invoices',
    promptEn: 'List all unpaid invoices (`paid = "No"`) from `sme_invoices` sorted by highest amount first.',
    promptNe: '`sme_invoices` बाट भुक्तानी बाँकी (`paid = "No"`) बिलहरू रकमअनुसार घट्दो क्रममा हेर्नुहोस्।',
    starterQuery: `SELECT invoice_no, customer, category, amount_npr\nFROM sme_invoices\nWHERE paid = 'No'\nORDER BY amount_npr DESC;`,
    checkDescription: 'Returns unpaid invoices totaling NPR 51,400.',
  },
  {
    id: 'sql-4',
    titleEn: 'Revenue Breakdown by Category',
    titleNe: 'श्रेणी अनुसार कुल बिक्री (SUM)',
    table: 'sme_invoices',
    promptEn: 'Calculate total invoice value (`SUM(amount_npr)`) per category in `sme_invoices`.',
    promptNe: 'प्रत्येक श्रेणीको कुल रकम (`SUM(amount_npr)`) निकाल्नुहोस्।',
    starterQuery: `SELECT category, COUNT(*) AS bills, SUM(amount_npr) AS total_npr\nFROM sme_invoices\nGROUP BY category\nORDER BY total_npr DESC;`,
    checkDescription: 'Aggregates invoices across Printing, Stationery, Packaging, Hardware.',
  },
];

// ============================================================================
// PROMPT ENGINEERING PRESETS & SAMPLES
// ============================================================================

export interface PromptPreset {
  id: string;
  labelEn: string;
  labelNe: string;
  role: string;
  context: string;
  task: string;
  constraints: string;
  format: string;
  sampleInput: string;
}

export const PROMPT_PRESETS: PromptPreset[] = [
  {
    id: 'pr-tax',
    labelEn: 'Nepal Tax & IT Export Brief',
    labelNe: 'नेपाल कर र IT निर्यात सार',
    role: 'Careful Nepal tax educator (never a licensed legal advisor)',
    context: 'Software freelancer in Pokhara receiving inward USD remittance for client work.',
    task: 'Explain the required bank declaration documents and Section 95Ka TDS calculation steps.',
    constraints: 'Do not invent tax rates. Remind the user to confirm current Finance Act slabs with IRD or a Chartered Accountant.',
    format: 'Numbered checklist + compact summary table in English and simple Nepali.',
    sampleInput: 'Remittance amount: $2,400 USD at sample rate 134 NPR/USD.',
  },
  {
    id: 'pr-khata',
    labelEn: 'Khata / Invoice OCR Cleaner',
    labelNe: 'खाता/बिल OCR सफाइ प्रम्प्ट',
    role: 'Strict structured data extraction assistant for Nepali retail invoices',
    context: 'Noisy OCR output read from a handwritten or thermal VAT bill in Devanagari.',
    task: 'Normalize vendor PAN, BS date, line items, taxable amount, 13% VAT, and grand total.',
    constraints: 'Mark unreadable fields as null instead of guessing. Keep original Devanagari customer names.',
    format: 'Valid minified JSON matching keys: vendor_pan, date_bs, items[], taxable_npr, vat_13_npr, total_npr, warnings[].',
    sampleInput: 'PAN 604829104, Miti 2083-08-15, Notebook 10x120, Pen 20x25...',
  },
  {
    id: 'pr-tutor',
    labelEn: 'Socratic Concept Tutor',
    labelNe: 'सरल सिकाइ ट्यूटर',
    role: 'Patient bilingual CS mentor teaching beginners in Nepal',
    context: 'Learner has no prior programming background and learns best with everyday analogies.',
    task: 'Explain what an API is using a restaurant kitchen analogy, then ask 2 quick check questions.',
    constraints: 'Keep jargon minimal. Provide both English and plain Nepali explanations.',
    format: 'Analogy (3 lines) -> Real Nepal example (e.g. eSewa/weather) -> 2 self-check questions.',
    sampleInput: 'Topic: REST APIs & JSON responses.',
  },
  {
    id: 'pr-support',
    labelEn: 'Polite Nepali Customer Reply',
    labelNe: 'विनम्र ग्राहक उत्तर मस्यौदा',
    role: 'Helpful customer care lead for a Nepali e-commerce store',
    context: 'Customer received a delayed delivery in Butwal due to highway disruption.',
    task: 'Write an empathetic apology, share a realistic next update window, and offer a clear resolution option.',
    constraints: 'No robotic hype, no false delivery guarantees, respectful formal Nepali (तपाईं).',
    format: 'Short WhatsApp-ready message (under 90 words) in Nepali + English version.',
    sampleInput: 'Order #NP-4821, 2 days delayed, courier re-routed.',
  },
  {
    id: 'pr-code-review',
    labelEn: 'Senior Code & Security Review',
    labelNe: 'सुरक्षित कोड समीक्षा',
    role: 'Senior TypeScript & web security reviewer',
    context: 'Reviewing a user-facing form and backend endpoint for safety and accessibility.',
    task: 'Identify injection risks, missing validation, poor contrast, or weak error handling.',
    constraints: 'Group findings by High / Medium / Low severity with one concrete patch snippet per issue.',
    format: 'Markdown table + short prioritized fix checklist.',
    sampleInput: 'Paste code snippet here before running in HamroAI.',
  },
];

// ============================================================================
// JSON STUDIO SAMPLE PAYLOADS
// ============================================================================

export const JSON_SAMPLES: { id: string; label: string; payload: string }[] = [
  {
    id: 'esewa-hook',
    label: 'eSewa Receipt Schema',
    payload: JSON.stringify({
      transaction_code: '0004ABC',
      status: 'COMPLETE',
      total_amount: 14125.0,
      currency: 'NPR',
      product_code: 'EPAYTEST',
      verified_hmac: true,
      metadata: { portal: 'nepalai.tech', vat_included: true },
    }, null, 2),
  },
  {
    id: 'ocr-vat',
    label: 'Devanagari VAT OCR',
    payload: JSON.stringify({
      vendor_pan: '604829104',
      date_bs: '2083-08-18',
      items: [
        { name: 'Printing Paper A4', qty: 5, rate: 650, amount: 3250 },
        { name: 'Laser Toner Cartridge', qty: 2, rate: 4625, amount: 9250 },
      ],
      taxable_npr: 12500,
      vat_13_npr: 1625,
      total_npr: 14125,
      confidence: 0.94,
    }, null, 2),
  },
  {
    id: 'broken',
    label: 'Broken JSON (Debug Me)',
    payload: `{\n  "learner": "Prakriti",\n  "skills": ["AI", "Python", "Security",],\n  "active": true\n}`,
  },
];

// ============================================================================
// CYBERSECURITY FORENSIC SCENARIOS (10 Realistic Nepal-Context Cases)
// ============================================================================

export interface PhishingScenario {
  id: string;
  channel: 'SMS' | 'Email' | 'WhatsApp' | 'Phone' | 'Marketplace';
  sender: string;
  subjectOrHeader: string;
  msgEn: string;
  msgNe: string;
  isScam: boolean;
  redFlagsEn: string[];
  redFlagsNe: string[];
  reasonEn: string;
  reasonNe: string;
  actionEn: string;
  actionNe: string;
}

export const PHISHING_SCENARIOS: PhishingScenario[] = [
  {
    id: 'ph1',
    channel: 'SMS',
    sender: '+977-9800000123 (Unknown)',
    subjectOrHeader: 'Wallet KYC Suspension',
    msgEn: 'URGENT: Your eSewa KYC expires in 2 hours. Verify now at http://esewa-kyc-update.xyz/login or your balance will freeze.',
    msgNe: 'अत्यावश्यक: तपाईंको eSewa KYC २ घण्टामा बन्द हुँदैछ। http://esewa-kyc-update.xyz/login मा तुरुन्त अपडेट गर्नुहोस्।',
    isScam: true,
    redFlagsEn: ['Artificial 2-hour panic deadline', 'Unofficial HTTP look-alike domain (.xyz)', 'Personal mobile sender instead of official short-code'],
    redFlagsNe: ['२ घण्टाको डर देखाउने म्याद', 'नक्कली HTTP डोमेन (.xyz)', 'व्यक्तिगत मोबाइल नम्बरबाट सन्देश'],
    reasonEn: 'Classic credential-harvesting phishing link designed to steal your wallet MPIN and OTP.',
    reasonNe: 'तपाईंको MPIN र OTP चोर्ने नक्कली फिसिङ लिङ्क हो।',
    actionEn: 'Ignore & delete. Open the official eSewa app directly if you want to check KYC status.',
    actionNe: 'मेटाउनुहोस्। KYC जाँच्न आधिकारिक eSewa एप आफैं खोल्नुहोस्।',
  },
  {
    id: 'ph2',
    channel: 'Email',
    sender: 'no-reply@yourbank.com.np',
    subjectOrHeader: 'Monthly Account Statement Ready',
    msgEn: 'Your monthly statement is available. Open your official mobile banking app directly to review transactions. We never ask for OTPs or passwords by link.',
    msgNe: 'तपाईंको मासिक विवरण तयार छ। हेर्न आधिकारिक मोबाइल बैंकिङ एप आफैं खोल्नुहोस्। हामी कहिल्यै लिङ्कबाट OTP माग्दैनौं।',
    isScam: false,
    redFlagsEn: ['No external login link', 'Zero panic urgency', 'Reminds customer never to share OTPs'],
    redFlagsNe: ['बाह्य लग-इन लिङ्क छैन', 'डर वा दबाब छैन', 'OTP नदिन स्पष्ट सम्झना'],
    reasonEn: 'Follows safe banking communication standards—directs you to your own official app.',
    reasonNe: 'सुरक्षित बैंकिङ सन्देशको सही ढाँचा हो—आधिकारिक एप आफैं खोल्न भनिएको छ।',
    actionEn: 'Safe to read. Still verify sender domain and open the app manually.',
    actionNe: 'सुरक्षित छ। तैपनि आधिकारिक एप आफैं खोलेर विवरण हेर्नुहोस्।',
  },
  {
    id: 'ph3',
    channel: 'WhatsApp',
    sender: 'Unknown (+91 / Foreign)',
    subjectOrHeader: 'Lottery Bonus Claim',
    msgEn: 'Congratulations! You won Rs 50,000 Dashain bonus. Forward the 6-digit SMS code you just received to claim immediately.',
    msgNe: 'बधाई! तपाईंले रू ५०,००० दशैं बोनस जित्नुभयो। रकम लिन भर्खरै आएको ६-अङ्कको SMS कोड पठाउनुहोस्।',
    isScam: true,
    redFlagsEn: ['Asking directly for a 6-digit SMS OTP', 'Too-good-to-be-true cash prize', 'Unsolicited foreign WhatsApp account'],
    redFlagsNe: ['६-अङ्कको OTP प्रत्यक्ष मागेको', 'अविश्वसनीय नगद पुरस्कार', 'अपरिचित विदेशी नम्बर'],
    reasonEn: 'The attacker triggered a password reset or login on your account and needs your OTP to take over.',
    reasonNe: 'ठगले तपाईंको खाता लग-इन गर्ने प्रयास गरिरहेको छ र OTP लिएर खाता कब्जा गर्छ।',
    actionEn: 'Never share the code. Block & report the sender on WhatsApp.',
    actionNe: 'कोड कहिल्यै नपठाउनुहोस्। WhatsApp मा ब्लक र रिपोर्ट गर्नुहोस्।',
  },
  {
    id: 'ph4',
    channel: 'Marketplace',
    sender: 'Buyer Account (Created Yesterday)',
    subjectOrHeader: 'Receive Payment via QR Scan',
    msgEn: 'I am sending Rs 18,000 for your laptop. Just scan this QR code and enter your wallet PIN to RECEIVE the money.',
    msgNe: 'ल्यापटपको रू १८,००० पठाउँदैछु। पैसा प्राप्त गर्न यो QR स्क्यान गरी आफ्नो PIN हाल्नुहोस्।',
    isScam: true,
    redFlagsEn: ['QR + PIN is ONLY for paying money out, never receiving', 'Brand-new buyer account rushing transaction'],
    redFlagsNe: ['QR र PIN पैसा पठाउन मात्र हुन्छ, लिन कहिल्यै चाहिँदैन', 'नयाँ खाताबाट हतार'],
    reasonEn: 'Classic reverse-payment QR scam—entering your PIN sends Rs 18,000 FROM your account to theirs.',
    reasonNe: 'उल्टो भुक्तानी ठगी हो—PIN हाल्दा तपाईंको खाताबाट पैसा काटिन्छ।',
    actionEn: 'Refuse immediately. Only share your own receive QR and never enter a PIN to accept payment.',
    actionNe: 'तुरुन्त अस्वीकार गर्नुहोस्। पैसा लिन PIN हाल्न पर्दैन।',
  },
  {
    id: 'ph5',
    channel: 'Email',
    sender: 'hr-remote@g00gle-careers-np.top',
    subjectOrHeader: 'Urgent Remote Job Offer ($1,500/wk)',
    msgEn: 'You are pre-selected with zero interview! Open the attached Salary_Offer.exe.zip and pay Rs 2,500 refundable laptop deposit.',
    msgNe: 'अन्तर्वार्ता बिना नै छनोट हुनुभयो! संलग्न Salary_Offer.exe.zip खोल्नुहोस् र रू २,५०० डिपोजिट पठाउनुहोस्।',
    isScam: true,
    redFlagsEn: ['Typosquatted domain (g00gle with zeros)', 'Executable archive attachment (.exe.zip)', 'Upfront deposit fee for a job'],
    redFlagsNe: ['नक्कली डोमेन (g00gle शून्य प्रयोग)', 'खतरनाक फाइल (.exe.zip)', 'जागिरका लागि पहिले पैसा मागेको'],
    reasonEn: 'Combines malware delivery with advance-fee employment fraud.',
    reasonNe: 'भाइरस (Malware) र नक्कली जागिर ठगीको मिश्रण हो।',
    actionEn: 'Do not extract or pay. Legitimate employers never charge onboarding deposits or send .exe offers.',
    actionNe: 'फाइल नखोल्नुहोस् र पैसा नपठाउनुहोस्।',
  },
  {
    id: 'ph6',
    channel: 'Phone',
    sender: 'Caller claiming "ISP Tech Support"',
    subjectOrHeader: 'Router Virus Warning',
    msgEn: 'We see hackers on your Wi-Fi router right now. Install AnyDesk from the link I SMS you and read me the 9-digit remote code.',
    msgNe: 'तपाईंको वाईफाईमा ह्याकर पसेको छ। मैले पठाएको AnyDesk इन्स्टल गरेर ९-अङ्कको कोड दिनुहोस्।',
    isScam: true,
    redFlagsEn: ['Cold call warning about invisible hacks', 'Demanding remote screen-control tool (AnyDesk/TeamViewer)'],
    redFlagsNe: ['अपरिचित कलबाट डर देखाउने', 'AnyDesk बाट स्क्रिन नियन्त्रण माग्ने'],
    reasonEn: 'Remote access tools give callers total live control of your phone/laptop banking apps.',
    reasonNe: 'यस्तो कोड दिँदा ठगले तपाईंको मोबाइल वा ल्यापटप सीधै चलाउन सक्छ।',
    actionEn: 'Hang up immediately and call your ISP using the number printed on your official bill.',
    actionNe: 'तुरुन्त फोन काट्नुहोस् र आधिकारिक बिलमा भएको नम्बरमा आफैं कल गर्नुहोस्।',
  },
  {
    id: 'ph7',
    channel: 'Email',
    sender: 'security@nepalai.tech',
    subjectOrHeader: 'Password Reset You Requested',
    msgEn: 'If you did not request a password change, ignore this message. Your account stays secure. Never share reset links with anyone.',
    msgNe: 'यदि तपाईंले पासवर्ड परिवर्तन अनुरोध गर्नुभएको छैन भने यो इमेल बेवास्ता गर्नुहोस्। तपाईंको खाता सुरक्षित छ।',
    isScam: false,
    redFlagsEn: ['Matches real domain', 'Gives clear safe option to ignore', 'Zero pressure or surprise attachments'],
    redFlagsNe: ['सही डोमेनबाट आएको', 'बेवास्ता गर्न सुरक्षित विकल्प', 'कुनै दबाब वा फाइल छैन'],
    reasonEn: 'Standard automated security notification with no suspicious trap.',
    reasonNe: 'सामान्य सुरक्षित प्रणाली सूचना हो।',
    actionEn: 'If unexpected, simply review active sessions manually on the official site.',
    actionNe: 'शंका लागेमा आधिकारिक वेबसाइटमा गएर आफैं पासवर्ड र सेसन जाँच्नुहोस्।',
  },
  {
    id: 'ph8',
    channel: 'SMS',
    sender: 'CustomsParcel-NP',
    subjectOrHeader: 'Parcel Held at Airport',
    msgEn: 'Your parcel could not be delivered. Pay Rs 180 customs fee within 12 hrs via bit.ly/np-customs99 to avoid return.',
    msgNe: 'तपाईंको पार्सल भन्सारमा रोकिएको छ। १२ घण्टाभित्र bit.ly/np-customs99 बाट रू १८० तिर्नुहोस्।',
    isScam: true,
    redFlagsEn: ['Shortened URL hiding actual destination (bit.ly)', 'Small fee designed to capture full card number & CVV'],
    redFlagsNe: ['छोटो लिङ्क (bit.ly) भित्र नक्कली साइट', 'सानो रकम तिर्ने बहानामा कार्ड विवरण चोरी'],
    reasonEn: 'Small Rs 180 fee tricks victims into entering bank card numbers and OTPs on a fake payment gateway.',
    reasonNe: 'रू १८० को लोभमा नक्कली पेजमा कार्ड र OTP चोरी गरिन्छ।',
    actionEn: 'Verify directly with your courier tracking number on the official company website.',
    actionNe: 'आधिकारिक कुरियर वेबसाइटमा ट्याकिङ नम्बर हालेर मात्र जाँच गर्नुहोस्।',
  },
];

export const SAFETY_AUDIT_GROUPS: {
  id: string;
  titleEn: string;
  titleNe: string;
  items: { id: string; en: string; ne: string; impact: 'Critical' | 'High' | 'Good Practice' }[];
}[] = [
  {
    id: 'identity',
    titleEn: 'Identity & 2-Factor Auth',
    titleNe: 'पहिचान र 2FA सुरक्षा',
    items: [
      { id: 'sa-2fa-email', en: 'Authenticator app 2FA enabled on primary email', ne: 'मुख्य इमेलमा Authenticator एप 2FA सक्रिय छ', impact: 'Critical' },
      { id: 'sa-unique-pass', en: 'Unique strong passphrase on banking & email', ne: 'बैंक र इमेलमा फरक-फरक बलियो पासफ्रेज छ', impact: 'Critical' },
      { id: 'sa-recovery', en: 'Recovery phone/email up to date & backed up', ne: 'रिकभरी फोन/इमेल अद्यावधिक छ', impact: 'High' },
    ],
  },
  {
    id: 'wallets',
    titleEn: 'Banking & Digital Wallets',
    titleNe: 'बैंकिङ र डिजिटल वालेट',
    items: [
      { id: 'sa-otp', en: 'Never share OTP, PIN, or CVV on calls/chats', ne: 'फोन वा च्याटमा OTP/PIN/CVV कहिल्यै दिन्नँ', impact: 'Critical' },
      { id: 'sa-qr-rule', en: 'Remember: QR + PIN only SENDS money, never receives', ne: 'QR + PIN ले पैसा पठाउँछ मात्र, लिँदैन', impact: 'High' },
      { id: 'sa-tx-limit', en: 'Daily transfer limit & SMS alerts active', ne: 'दैनिक सीमा र SMS अलर्ट सक्रिय छ', impact: 'High' },
    ],
  },
  {
    id: 'ai-privacy',
    titleEn: 'AI & Data Privacy',
    titleNe: 'AI र गोपनीयता सुरक्षा',
    items: [
      { id: 'sa-no-ids', en: 'Avoid pasting Nagarikta, PAN, or passwords into public AI', ne: 'सार्वजनिक AI मा नागरिकता/पासवर्ड हाल्दिनँ', impact: 'Critical' },
      { id: 'sa-verify', en: 'Cross-check AI tax, medical & legal claims on official sources', ne: 'AI का कर/स्वास्थ्य/कानुन तथ्य आधिकारिक स्रोतमा रुजु गर्छु', impact: 'High' },
      { id: 'sa-export', en: 'Review app permissions & export/clean old logs', ne: 'एप अनुमति र पुराना च्याट नियमित सफा गर्छु', impact: 'Good Practice' },
    ],
  },
  {
    id: 'device',
    titleEn: 'Devices & Safe Browsing',
    titleNe: 'उपकरण र सुरक्षित ब्राउजिङ',
    items: [
      { id: 'sa-official-apps', en: 'Only install apps from official Play Store / App Store', ne: 'आधिकारिक स्टोरबाट मात्र एप डाउनलोड गर्छु', impact: 'High' },
      { id: 'sa-updates', en: 'Automatic phone & browser security updates enabled', ne: 'फोन र ब्राउजरको सुरक्षा अपडेट सक्रिय छ', impact: 'High' },
      { id: 'sa-backup', en: 'Important files backed up (3-2-1 rule)', ne: 'महत्वपूर्ण फाइलहरूको नियमित ब्याकअप राख्छु', impact: 'Good Practice' },
    ],
  },
];

// ============================================================================
// 12-QUESTION DIAGNOSTIC ASSESSMENT (4 Pillars)
// ============================================================================

export type AssessmentPillar = 'ai' | 'safety' | 'logic' | 'comm';

export interface DiagnosticQuestion {
  id: string;
  pillar: AssessmentPillar;
  level: 'Core' | 'Applied';
  qEn: string;
  qNe: string;
  options: { labelEn: string; labelNe: string; correct: boolean }[];
  explainEn: string;
  explainNe: string;
}

export const PILLAR_META: Record<AssessmentPillar, { labelEn: string; labelNe: string; hubTab: 'roadmap' | 'cyber' | 'practice' | 'language' }> = {
  ai: { labelEn: 'AI Literacy & Prompting', labelNe: 'एआई साक्षरता र प्रम्प्ट', hubTab: 'roadmap' },
  safety: { labelEn: 'Digital & Cyber Safety', labelNe: 'डिजिटल र साइबर सुरक्षा', hubTab: 'cyber' },
  logic: { labelEn: 'Coding & Data Logic', labelNe: 'कोडिङ र डेटा तर्क', hubTab: 'practice' },
  comm: { labelEn: 'Workplace & Communication', labelNe: 'कार्यस्थल र संवाद', hubTab: 'language' },
};

export const DIAGNOSTIC_QUESTIONS: DiagnosticQuestion[] = [
  {
    id: 'd1', pillar: 'ai', level: 'Core',
    qEn: 'Which combination produces the most reliable LLM response?',
    qNe: 'कुन संयोजनले LLM बाट सबैभन्दा भरपर्दो उत्तर दिन्छ?',
    options: [
      { labelEn: 'ALL CAPS + repeated exclamation marks', labelNe: 'ठूलो अक्षर र धेरै विस्मयादिबोधक चिन्ह', correct: false },
      { labelEn: 'Clear role, context, task, constraints & output format', labelNe: 'भूमिका, सन्दर्भ, कार्य, सीमा र अपेक्षित ढाँचा', correct: true },
      { labelEn: 'One vague word like "explain"', labelNe: 'एउटै अस्पष्ट शब्द', correct: false },
    ],
    explainEn: 'Structured constraints narrow ambiguity and produce verifiable outputs.',
    explainNe: 'स्पष्ट संरचना र सीमाले अनुमान घटाएर सटीक नतिजा दिन्छ।',
  },
  {
    id: 'd2', pillar: 'ai', level: 'Applied',
    qEn: 'Why do Devanagari prompts often consume more tokens than equivalent English?',
    qNe: 'देवनागरी प्रम्प्टले प्रायः अंग्रेजीभन्दा बढी टोकन किन लिन्छ?',
    options: [
      { labelEn: 'Most tokenizers have far denser English training vocabularies', labelNe: 'धेरै टोकनाइजरमा अंग्रेजी शब्दकोश बढी प्रशिक्षित हुन्छ', correct: true },
      { labelEn: 'Unicode prevents caching', labelNe: 'युनिकोडले क्यास रोक्छ', correct: false },
      { labelEn: 'Tokens only count spaces', labelNe: 'टोकनले खाली ठाउँ मात्र गन्छ', correct: false },
    ],
    explainEn: 'Knowing token ratios helps optimize API budgets for bilingual Nepal apps.',
    explainNe: 'टोकन भिन्नता बुझेमा द्विभाषिक एपको API खर्च बचाउन सकिन्छ।',
  },
  {
    id: 'd3', pillar: 'ai', level: 'Applied',
    qEn: 'When an AI cites a Nepal tax rate or law clause, what is best practice?',
    qNe: 'एआईले नेपालको कर दर वा कानुन दफा बताएमा के गर्नुपर्छ?',
    options: [
      { labelEn: 'File taxes immediately using its number', labelNe: 'नजाँची तुरुन्त कर दाखिला गर्ने', correct: false },
      { labelEn: 'Cross-check against official IRD, NRB, or Nepal Law documents', labelNe: 'आधिकारिक IRD, NRB वा कानुन स्रोतमा रुजु गर्ने', correct: true },
      { labelEn: 'Ask the same model "promise this is true?"', labelNe: 'त्यही मोडललाई "पक्का हो?" सोध्ने', correct: false },
    ],
    explainEn: 'LLMs predict text statistically—always verify regulated figures with primary sources.',
    explainNe: 'नियमनकारी तथ्य सधैं आधिकारिक स्रोतसँग रुजु गर्नुपर्छ।',
  },
  {
    id: 'd4', pillar: 'safety', level: 'Core',
    qEn: 'A buyer on an online marketplace says "Scan this QR and enter your PIN to receive money." What happens if you do?',
    qNe: 'खरिदकर्ताले "पैसा लिन QR स्क्यान गरी PIN हाल्नुहोस्" भने के हुन्छ?',
    options: [
      { labelEn: 'Money is deducted FROM your own wallet', labelNe: 'तपाईंको आफ्नै वालेटबाट पैसा काटिन्छ', correct: true },
      { labelEn: 'You instantly receive the payment', labelNe: 'तुरुन्त पैसा आउँछ', correct: false },
      { labelEn: 'Nothing happens — QR is view-only', labelNe: 'केही हुँदैन', correct: false },
    ],
    explainEn: 'Entering a wallet PIN authorizes outgoing transfers only.',
    explainNe: 'PIN हाल्दा सधैं पैसा बाहिर पठाइन्छ, भित्र आउँदैन।',
  },
  {
    id: 'd5', pillar: 'safety', level: 'Core',
    qEn: 'Which data must NEVER be pasted into public AI chat tools?',
    qNe: 'कुन विवरण सार्वजनिक AI च्याटमा कहिल्यै हाल्नु हुँदैन?',
    options: [
      { labelEn: 'A general marketing headline draft', labelNe: 'सामान्य शीर्षक मस्यौदा', correct: false },
      { labelEn: 'OTPs, passwords, Nagarikta IDs, or private customer phones', labelNe: 'OTP, पासवर्ड, नागरिकता वा ग्राहकको निजी नम्बर', correct: true },
      { labelEn: 'An example HTML button', labelNe: 'उदाहरण HTML बटन', correct: false },
    ],
    explainEn: 'Always redact PII and secrets before submitting prompts externally.',
    explainNe: 'बाह्य AI मा पठाउनुअघि गोप्य र निजी विवरण हटाउनुपर्छ।',
  },
  {
    id: 'd6', pillar: 'safety', level: 'Applied',
    qEn: 'An email arrives from `hr@g00gle-careers-np.top` with a `.exe.zip` offer letter. What is the safest response?',
    qNe: '`hr@g00gle-careers-np.top` बाट `.exe.zip` फाइल आए सुरक्षित कदम के हो?',
    options: [
      { labelEn: 'Delete without extracting — typosquatted domain + executable malware risk', labelNe: 'नखोली मेटाउने — नक्कली डोमेन र भाइरस जोखिम', correct: true },
      { labelEn: 'Open it in incognito mode', labelNe: 'इनकग्निटो मोडमा खोल्ने', correct: false },
      { labelEn: 'Forward it to classmates to test', labelNe: 'साथीलाई पठाएर जाँच्ने', correct: false },
    ],
    explainEn: 'Incognito mode does not stop executable malware; never open unexpected archives.',
    explainNe: 'इनकग्निटोले भाइरस रोक्दैन; शंकास्पद फाइल कहिल्यै नखोल्नुहोस्।',
  },
  {
    id: 'd7', pillar: 'logic', level: 'Core',
    qEn: 'Which JSON string is strictly VALID?',
    qNe: 'कुन JSON पूर्ण रूपमा सही (Valid) छ?',
    options: [
      { labelEn: '{"name": "Sita", "active": true}', labelNe: '{"name": "Sita", "active": true}', correct: true },
      { labelEn: '{name: "Sita", "active": true,}', labelNe: '{name: "Sita", "active": true,}', correct: false },
      { labelEn: "{'name': 'Sita'}", labelNe: "{'name': 'Sita'}", correct: false },
    ],
    explainEn: 'Strict JSON requires double-quoted keys/strings and no trailing commas.',
    explainNe: 'सही JSON मा double quote र अन्तिम कमा बिनाको ढाँचा चाहिन्छ।',
  },
  {
    id: 'd8', pillar: 'logic', level: 'Applied',
    qEn: 'In SQL, which clause filters grouped aggregate results like `COUNT(*) > 2`?',
    qNe: 'SQL मा GROUP BY पछि `COUNT(*) > 2` जस्तो शर्त केले फिल्टर गर्छ?',
    options: [
      { labelEn: 'HAVING', labelNe: 'HAVING', correct: true },
      { labelEn: 'SORT BY', labelNe: 'SORT BY', correct: false },
      { labelEn: 'LIMIT', labelNe: 'LIMIT', correct: false },
    ],
    explainEn: 'WHERE filters rows before grouping; HAVING filters groups after aggregation.',
    explainNe: 'WHERE समूहअघि र HAVING समूह बनाएपछि फिल्टर गर्न प्रयोग हुन्छ।',
  },
  {
    id: 'd9', pillar: 'logic', level: 'Applied',
    qEn: 'Why should an app render untrusted HTML inside `<iframe sandbox="allow-scripts">` instead of raw DOM injection?',
    qNe: 'प्रयोगकर्ताको कोड सिधै पेजमा नराखी sandboxed iframe मा किन चलाउनुपर्छ?',
    options: [
      { labelEn: 'Isolates execution so scripts cannot steal parent cookies/tokens (XSS defense)', labelNe: 'XSS आक्रमणबाट मुख्य पेजको डेटा र कुकी सुरक्षित राख्छ', correct: true },
      { labelEn: 'Makes CSS font sizes bigger', labelNe: 'फन्ट ठूलो बनाउँछ', correct: false },
      { labelEn: 'Improves JPEG compression', labelNe: 'फोटो सानो बनाउँछ', correct: false },
    ],
    explainEn: 'Sandbox isolation without `allow-same-origin` blocks access to the host page.',
    explainNe: 'स्यान्डबक्सले मुख्य वेबसाइटको सत्र र गोप्य जानकारी जोगाउँछ।',
  },
  {
    id: 'd10', pillar: 'comm', level: 'Core',
    qEn: 'Which structure makes project updates clearest for clients or managers?',
    qNe: 'ग्राहक वा म्यानेजरलाई कामको अपडेट दिन सबैभन्दा स्पष्ट ढाँचा कुन हो?',
    options: [
      { labelEn: 'Completed -> Next Steps -> Blockers/Questions + Target Date', labelNe: 'पूरा भएको -> अर्को कदम -> अवरोध/प्रश्न + मिति', correct: true },
      { labelEn: 'One line saying "working on it"', labelNe: '"काम हुँदैछ" मात्र लेख्ने', correct: false },
      { labelEn: 'Unstructured voice note with no summary', labelNe: 'सारांश बिनाको लामो सन्देश', correct: false },
    ],
    explainEn: 'Clear status + concrete next dates eliminate back-and-forth confusion.',
    explainNe: 'स्पष्ट विवरण र मितिले भ्रम हटाउँछ र विश्वास बढाउँछ।',
  },
  {
    id: 'd11', pillar: 'comm', level: 'Core',
    qEn: 'In a portfolio or CV, what builds the strongest credibility for beginners?',
    qNe: 'सुरुवाती सिकारुका लागि पोर्टफोलियो/CV मा सबैभन्दा विश्वसनीय कुरा के हो?',
    options: [
      { labelEn: 'Specific projects explaining problem, tools used, and verified result', labelNe: 'समस्या, उपकरण र प्रमाणित नतिजा सहितको वास्तविक प्रोजेक्ट', correct: true },
      { labelEn: 'Claiming "100% Expert in everything"', labelNe: '"सबैमा १००% विशेषज्ञ" लेख्ने', correct: false },
      { labelEn: 'Listing buzzwords with zero examples', labelNe: 'उदाहरण बिना शब्द मात्र थप्ने', correct: false },
    ],
    explainEn: 'Honest, verifiable work beats inflated buzzwords every time.',
    explainNe: 'नक्कली दाबीभन्दा वास्तविक सानो प्रोजेक्टले बढी विश्वास जित्छ।',
  },
  {
    id: 'd12', pillar: 'comm', level: 'Applied',
    qEn: 'In Nepali formal workplace writing, which pronoun and tone is standard for clients/employers?',
    qNe: 'नेपाली कार्यालयीय इमेल वा निवेदनमा कुन सर्वनाम र शैली उपयुक्त हुन्छ?',
    options: [
      { labelEn: 'तपाईं / यहाँ — respectful formal tone', labelNe: 'तपाईं / यहाँ — शिष्ट र औपचारिक शैली', correct: true },
      { labelEn: 'तँ — casual slang', labelNe: 'तँ — अनौपचारिक बोलीचाली', correct: false },
      { labelEn: 'All emoji without words', labelNe: 'इमोजी मात्र प्रयोग', correct: false },
    ],
    explainEn: 'Consistent respectful register signals professionalism across Nepali workplaces.',
    explainNe: 'शिष्ट औपचारिक भाषाले व्यावसायिक छवि बलियो बनाउँछ।',
  },
];

// ============================================================================
// 6 DEEP CAREER TRACKS & 12 BILINGUAL INTERVIEW QUESTIONS
// ============================================================================

export interface CareerTrack {
  id: string;
  titleEn: string;
  titleNe: string;
  demandNoteEn: string;
  demandNoteNe: string;
  dayInLifeEn: string;
  dayInLifeNe: string;
  skills: string[];
  portfolioBriefEn: string;
  portfolioBriefNe: string;
  academyHintEn: string;
}

export const CAREER_TRACKS: CareerTrack[] = [
  {
    id: 'ai-ops',
    titleEn: 'AI Workflow & Prompt Specialist',
    titleNe: 'AI कार्यप्रणाली र प्रम्प्ट विशेषज्ञ',
    demandNoteEn: 'Local SMEs, agencies, education & remote ops',
    demandNoteNe: 'नेपाली SME, एजेन्सी, शिक्षा र रिमोट टोली',
    dayInLifeEn: 'Design repeatable prompts, audit OCR/document extraction accuracy, build team SOPs, and track token/time savings safely.',
    dayInLifeNe: 'दोहोरिने कामका लागि प्रम्प्ट ढाँचा बनाउने, OCR शुद्धता रुजु गर्ने, र टोलीको समय बचत गर्ने।',
    skills: ['Structured Prompting', 'Fact Verification', 'Devanagari OCR Checks', 'JSON & API Payloads', 'Token/Cost Math', 'Data Redaction & Privacy', 'SOP Documentation', 'Client Training'],
    portfolioBriefEn: 'Build an invoice-summary + bilingual customer-reply workflow with clear verification rules and a sample test log.',
    portfolioBriefNe: 'बिल सारांश र द्विभाषिक ग्राहक उत्तर कार्यप्रणाली रुजु नियमसहित तयार गर्नुहोस्।',
    academyHintEn: 'Modules 05, 06, 09',
  },
  {
    id: 'cyber-assoc',
    titleEn: 'Junior Cybersecurity Analyst',
    titleNe: 'जुनियर साइबर सुरक्षा विश्लेषक',
    demandNoteEn: 'Banks, ISPs, SaaS startups & SOC training tracks',
    demandNoteNe: 'बैंक, ISP, सफ्टवेयर कम्पनी र SOC तालिम',
    dayInLifeEn: 'Review phishing reports, audit MFA/access hygiene, inspect suspicious URLs/logs defensively, and document incident playbooks.',
    dayInLifeNe: 'फिसिङ रिपोर्ट जाँच्ने, 2FA/पहुँच सुरक्षा अडिट गर्ने, र घटना प्रतिक्रिया गाइड तयार पार्ने।',
    skills: ['Phishing Forensics', '2FA & Identity Hygiene', 'URL/Header Analysis', 'Networking Fundamentals', 'Linux CLI Basics', 'Incident Documentation', 'OWASP Top 10 Concepts', 'Ethical Scope Rules'],
    portfolioBriefEn: 'Write a 1-page Nepali digital safety checklist + phishing triage flowchart for a local college or SME.',
    portfolioBriefNe: 'कलेज वा कार्यालयका लागि १-पृष्ठे नेपाली डिजिटल सुरक्षा गाइड र फिसिङ जाँच चार्ट।',
    academyHintEn: 'Safety Lab + Modules 07, 12',
  },
  {
    id: 'web-dev',
    titleEn: 'Frontend / Web Builder',
    titleNe: 'फ्रन्टएन्ड / वेब निर्माता',
    demandNoteEn: 'Product teams, freelance portfolios & digital agencies',
    demandNoteNe: 'प्रोडक्ट टोली, फ्रिल्यान्स र डिजिटल एजेन्सी',
    dayInLifeEn: 'Build mobile-first interfaces in HTML/CSS/JS/React, wire REST APIs cleanly, verify WCAG contrast, and ship accessible updates.',
    dayInLifeNe: 'मोबाइल-मैत्री वेबसाइट बनाउने, API जोड्ने र पहुँचयोग्य (WCAG) डिजाइन जाँच गर्ने।',
    skills: ['Semantic HTML5', 'Responsive CSS / Tailwind', 'JavaScript ES6+', 'React / State Basics', 'WCAG Accessibility', 'REST API & JSON', 'Git & Version Control', 'Performance Audits'],
    portfolioBriefEn: 'Ship a bilingual responsive portfolio website featuring 3 working mini-utilities (e.g. VAT calculator, task list, contact form).',
    portfolioBriefNe: '३ काम गर्ने मिनी-उपकरण सहितको द्विभाषिक रेस्पोन्सिभ पोर्टफोलियो वेबसाइट।',
    academyHintEn: 'Practice Playground + Project Lab',
  },
  {
    id: 'data-ops',
    titleEn: 'Data & Spreadsheet Analyst',
    titleNe: 'डाटा र स्प्रेडसिट विश्लेषक',
    demandNoteEn: 'Retail, finance, NGOs, logistics & remote reporting',
    demandNoteNe: 'व्यापार, वित्त, NGO र रिमोट रिपोर्टिङ',
    dayInLifeEn: 'Clean messy CSV/Excel data, run SQL aggregations, visualize monthly KPIs honestly, and communicate clear plain-language takeaways.',
    dayInLifeNe: 'डाटा सफा गर्ने, SQL क्वेरी चलाउने, र मासिक बिक्री/खर्च रिपोर्ट सरल भाषामा तयार पार्ने।',
    skills: ['Spreadsheet Formulas', 'SQL SELECT & GROUP BY', 'Data Cleaning', 'KPI Charts', 'CSV/JSON Parsing', 'Variance Analysis', 'Privacy-Safe Sharing', 'Executive Summaries'],
    portfolioBriefEn: 'Publish a cleaned sample retail sales sheet + 4 SQL audit queries + 3 key visual findings.',
    portfolioBriefNe: 'सफा गरिएको नमुना बिक्री तालिका, ४ SQL क्वेरी र ३ मुख्य निष्कर्ष।',
    academyHintEn: 'SQL Lab + Practice Playground',
  },
  {
    id: 'content-growth',
    titleEn: 'Digital Content & Growth Strategist',
    titleNe: 'डिजिटल सामग्री र ग्रोथ विशेषज्ञ',
    demandNoteEn: 'Tourism, e-commerce, creators & EdTech',
    demandNoteNe: 'पर्यटन, इ-कमर्स, क्रिएटर र शिक्षा क्षेत्र',
    dayInLifeEn: 'Research search intent, draft bilingual articles/scripts, verify accuracy before publishing, and measure reader completion.',
    dayInLifeNe: 'खोज रुचि अध्ययन गर्ने, द्विभाषिक लेख/स्क्रिप्ट तयार गर्ने र शुद्धता रुजु गरी प्रकाशन गर्ने।',
    skills: ['SEO Basics & Keywords', 'Bilingual Copywriting', 'Editorial Fact-Checking', 'Email Communication', 'Analytics Reading', 'Visual Hierarchy', 'AI Assisted Drafting', 'Accessibility Alt-Text'],
    portfolioBriefEn: 'Create a 3-piece bilingual campaign sample (landing hero, educational guide outline, email newsletter).',
    portfolioBriefNe: '३ नमुना समावेश भएको द्विभाषिक सामग्री प्याक (हेरो, गाइड र इमेल)।',
    academyHintEn: 'Language Lab + Guides Hub',
  },
  {
    id: 'nocode-auto',
    titleEn: 'No-Code & Workflow Automation Builder',
    titleNe: 'नो-कोड र अटोमेसन निर्माता',
    demandNoteEn: 'Operations teams, clinics, schools & remote SMEs',
    demandNoteNe: 'कार्यालय, क्लिनिक, विद्यालय र रिमोट SME',
    dayInLifeEn: 'Connect forms, spreadsheets, email alerts, webhooks, and AI summarization nodes—with fallback alerts and zero silent failures.',
    dayInLifeNe: 'फारम, सिट, इमेल अलर्ट र वेबहुक जोडेर विश्वसनीय अटोमेसन निर्माण गर्ने।',
    skills: ['Webhooks & JSON', 'Trigger/Action Logic', 'Error Handling & Retries', 'API Key Security', 'Form Validation', 'Spreadsheet Sync', 'AI Triage Prompts', 'Runbook Testing'],
    portfolioBriefEn: 'Document an end-to-end inquiry intake → validation → notification workflow diagram with failure handling notes.',
    portfolioBriefNe: 'सोधपुछ फारम → जाँच → सूचना कार्यप्रणालीको चित्र र त्रुटि समाधान योजना।',
    academyHintEn: 'Modules 08, 10',
  },
];

export const INTERVIEW_DECK_FULL: {
  id: string;
  cat: 'Behavioral' | 'Technical' | 'Remote & Nepal';
  qEn: string;
  qNe: string;
  tipEn: string;
  tipNe: string;
}[] = [
  { id: 'iv1', cat: 'Behavioral', qEn: 'Walk me through a problem you solved using digital or AI tools.', qNe: 'डिजिटल वा AI उपकरण प्रयोग गरी समाधान गरेको कुनै समस्या बताउनुहोस्।', tipEn: 'Use STAR: Situation → Task → Action → Verified Result. Keep numbers honest.', tipNe: 'अवस्था → कार्य → कदम → प्रमाणित नतिजा क्रममा इमान्दार उत्तर दिनुहोस्।' },
  { id: 'iv2', cat: 'Behavioral', qEn: 'Tell me about a mistake you made while learning or building, and how you fixed it.', qNe: 'सिक्दा वा बनाउँदा भएको गल्ती र त्यसलाई कसरी सुधार्नुभयो बताउनुहोस्।', tipEn: 'Own it calmly, explain the root cause, and highlight the prevention habit you adopted.', tipNe: 'गल्ती स्वीकार गरी कारण र पछि अपनाएको सुधार बानी स्पष्ट पार्नुहोस्।' },
  { id: 'iv3', cat: 'Behavioral', qEn: 'How do you decide what to learn next when technology changes so quickly?', qNe: 'प्रविधि छिटो बदलिँदा अर्को के सिक्ने कसरी निर्णय गर्नुहुन्छ?', tipEn: 'Reference a focused goal and roadmap milestones instead of chasing every new trend.', tipNe: 'सबै नयाँ हल्ला पछि नलागी लक्ष्य र रोडम्याप अनुसार सिक्ने प्रक्रिया बताउनुहोस्।' },
  { id: 'iv4', cat: 'Behavioral', qEn: 'Describe how you handle feedback on a draft or project.', qNe: 'आफ्नो मस्यौदा वा प्रोजेक्टमा आएको सुझाव कसरी लिनुहुन्छ?', tipEn: 'Show openness, clarifying questions, and a concrete example of an improved revision.', tipNe: 'सुझाव सुनेर स्पष्ट प्रश्न सोधी कसरी अझ राम्रो संस्करण बनाउनुभयो बताउनुहोस्।' },
  { id: 'iv5', cat: 'Technical', qEn: 'How do you verify that AI-generated work is accurate and safe?', qNe: 'AI ले दिएको नतिजा सही र सुरक्षित छ भनेर कसरी पक्का गर्नुहुन्छ?', tipEn: 'Mention primary sources, redacting PII, testing edge cases, and never blindly copy-pasting.', tipNe: 'आधिकारिक स्रोत रुजु, निजी विवरण हटाउने र परीक्षण गर्ने बानी बताउनुहोस्।' },
  { id: 'iv6', cat: 'Technical', qEn: 'What is the difference between `WHERE` and `HAVING` in SQL?', qNe: 'SQL मा `WHERE` र `HAVING` बीच के फरक छ?', tipEn: 'WHERE filters individual rows before grouping; HAVING filters aggregated groups after GROUP BY.', tipNe: 'WHERE समूह अघि पङ्क्ति फिल्टर गर्छ; HAVING GROUP BY पछि समूह फिल्टर गर्छ।' },
  { id: 'iv7', cat: 'Technical', qEn: 'How do you spot a phishing message pretending to be a bank or wallet?', qNe: 'बैंक वा वालेटको नक्कल गर्ने फिसिङ सन्देश कसरी चिन्नुहुन्छ?', tipEn: 'Check urgency/fear language, sender domain spelling, shortened URLs, and OTP/PIN/QR requests.', tipNe: 'डर देखाउने भाषा, नक्कली डोमेन, छोटो लिङ्क र OTP/PIN माग जाँच्नुहोस्।' },
  { id: 'iv8', cat: 'Technical', qEn: 'Why is client-side validation not enough for security?', qNe: 'सुरक्षाका लागि ब्राउजरतर्फको मात्र जाँच किन पर्याप्त हुँदैन?', tipEn: 'Users or bots can bypass browser forms; always enforce validation and permissions on the server.', tipNe: 'ब्राउजरको जाँच बाइपास गर्न सकिन्छ; सर्भरमा पनि प्रमाणीकरण अनिवार्य हुन्छ।' },
  { id: 'iv9', cat: 'Remote & Nepal', qEn: 'How do you communicate delays or blockers across time zones?', qNe: 'फरक समय क्षेत्रमा काम गर्दा ढिलाइ वा समस्या कसरी जानकारी दिनुहुन्छ?', tipEn: 'Flag blockers early with what you tried, proposed options, and a realistic updated ETA.', tipNe: 'समस्या चाँडै, प्रयास गरेको विकल्प र नयाँ यथार्थ समयसहित स्पष्ट जानकारी दिनुहोस्।' },
];

// Clean fix for iv10-iv12 without any casting:
export const INTERVIEW_DECK_CLEAN: {
  id: string;
  cat: 'Behavioral' | 'Technical' | 'Remote & Nepal';
  qEn: string;
  qNe: string;
  tipEn: string;
  tipNe: string;
}[] = [
  ...INTERVIEW_DECK_FULL.slice(0, 9),
  {
    id: 'iv10',
    cat: 'Remote & Nepal',
    qEn: 'How do you manage reliable internet/power continuity when working remotely from Nepal?',
    qNe: 'नेपालबाट रिमोट काम गर्दा इन्टरनेट/बत्तीको निरन्तरता कसरी मिलाउनुहुन्छ?',
    tipEn: 'Share realistic backups: mobile data hotspot, battery backup, offline drafts, and proactive async updates.',
    tipNe: 'मोबाइल डाटा हटस्पट, ब्याकअप र स्पष्ट अग्रिम सूचनाको व्यावहारिक व्यवस्था बताउनुहोस्।',
  },
  {
    id: 'iv11',
    cat: 'Remote & Nepal',
    qEn: 'How do you explain a technical concept to a non-technical Nepali business owner?',
    qNe: 'प्राविधिक विषय सामान्य नेपाली व्यवसायीलाई कसरी सरल रूपमा बुझाउनुहुन्छ?',
    tipEn: 'Start with time/money impact and an everyday analogy before introducing any tool name.',
    tipNe: 'जार्गन छोडेर समय/खर्चको फाइदा र दैनिक जीवनको उदाहरणबाट सुरु गर्नुहोस्।',
  },
  {
    id: 'iv12',
    cat: 'Remote & Nepal',
    qEn: 'What distinguishes a realistic portfolio project from a copied tutorial?',
    qNe: 'वास्तविक पोर्टफोलियो प्रोजेक्ट र नक्कल गरिएको ट्युटोरियलमा के फरक छ?',
    tipEn: 'Real projects solve a local problem, include tradeoffs you chose, and show honest limitations.',
    tipNe: 'वास्तविक प्रोजेक्टले स्थानीय समस्या समाधान गर्छ र आफूले गरेका निर्णय स्पष्ट पार्छ।',
  },
];

// ============================================================================
// LANGUAGE LAB — 24 FLASHCARDS ACROSS 3 DECKS + 6 WORKPLACE TEMPLATES
// ============================================================================

export type FlashcardDeck = 'tech' | 'workplace' | 'formal-ne';

export interface FlashcardItem {
  id: string;
  deck: FlashcardDeck;
  en: string;
  ne: string;
  exampleEn: string;
  exampleNe: string;
}

export const FLASHCARDS_FULL: FlashcardItem[] = [
  // Tech & AI (8)
  { id: 't1', deck: 'tech', en: 'Verification', ne: 'प्रमाणिकरण / रुजु', exampleEn: 'Verify AI answers before publishing.', exampleNe: 'प्रकाशन अघि AI उत्तर रुजु गर्नुहोस्।' },
  { id: 't2', deck: 'tech', en: 'Accessibility', ne: 'पहुँचयोग्यता', exampleEn: 'Good contrast improves accessibility.', exampleNe: 'राम्रो रङ विपरीतताले पहुँचयोग्यता बढाउँछ।' },
  { id: 't3', deck: 'tech', en: 'Prototype', ne: 'प्रारम्भिक नमुना', exampleEn: 'Test a simple prototype with users.', exampleNe: 'सरल प्रारम्भिक नमुना परीक्षण गर्नुहोस्।' },
  { id: 't4', deck: 'tech', en: 'Encryption', ne: 'गुप्तीकरण', exampleEn: 'HTTPS uses encryption to protect traffic.', exampleNe: 'HTTPS ले डेटा गुप्तीकरण गर्छ।' },
  { id: 't5', deck: 'tech', en: 'Authentication', ne: 'पहिचान प्रमाणीकरण', exampleEn: '2FA strengthens authentication.', exampleNe: '2FA ले पहिचान प्रमाणीकरण बलियो बनाउँछ।' },
  { id: 't6', deck: 'tech', en: 'Automation', ne: 'स्वचालन', exampleEn: 'Automation cuts repetitive typing.', exampleNe: 'स्वचालनले दोहोरिने काम घटाउँछ।' },
  { id: 't7', deck: 'tech', en: 'Sandbox', ne: 'सुरक्षित परीक्षण वातावरण', exampleEn: 'Run untrusted code inside a sandbox.', exampleNe: 'अपरिचित कोड स्यान्डबक्समा चलाउनुहोस्।' },
  { id: 't8', deck: 'tech', en: 'Privacy', ne: 'गोपनीयता', exampleEn: 'Keep personal IDs private by default.', exampleNe: 'निजी परिचयपत्र डिफल्ट रूपमा गोप्य राख्नुहोस्।' },
  // Workplace & Business (8)
  { id: 'w1', deck: 'workplace', en: 'Collaboration', ne: 'सहकार्य', exampleEn: 'Strong collaboration finishes projects faster.', exampleNe: 'राम्रो सहकार्यले प्रोजेक्ट छिटो सकिन्छ।' },
  { id: 'w2', deck: 'workplace', en: 'Deadline', ne: 'अन्तिम म्याद', exampleEn: 'Please share blockers before the deadline.', exampleNe: 'अन्तिम म्यादअघि अवरोध जानकारी दिनुहोस्।' },
  { id: 'w3', deck: 'workplace', en: 'Deliverable', ne: 'बुझाउनुपर्ने नतिजा', exampleEn: 'List each deliverable clearly in scope.', exampleNe: 'बुझाउनुपर्ने नतिजा स्पष्ट लेख्नुहोस्।' },
  { id: 'w4', deck: 'workplace', en: 'Feedback', ne: 'प्रतिक्रिया / सुझाव', exampleEn: 'Thanks for the constructive feedback.', exampleNe: 'रचनात्मक सुझावका लागि धन्यवाद।' },
  { id: 'w5', deck: 'workplace', en: 'Milestone', ne: 'महत्वपूर्ण चरण', exampleEn: 'Our next milestone is user testing.', exampleNe: 'अर्को चरण प्रयोगकर्ता परीक्षण हो।' },
  { id: 'w6', deck: 'workplace', en: 'Invoice', ne: 'बीजक / बिल', exampleEn: 'Attached is the monthly service invoice.', exampleNe: 'मासिक सेवा बिल संलग्न गरिएको छ।' },
  { id: 'w7', deck: 'workplace', en: 'Follow-up', ne: 'पछ्याइ / अनुगमन', exampleEn: 'Sending a quick follow-up on Friday.', exampleNe: 'शुक्रबार संक्षिप्त अनुगमन सन्देश पठाउँदैछु।' },
  { id: 'w8', deck: 'workplace', en: 'Priority', ne: 'प्राथमिकता', exampleEn: 'Fix security bugs as top priority.', exampleNe: 'सुरक्षा त्रुटिलाई पहिलो प्राथमिकता दिनुहोस्।' },
  // Formal Nepali Phrases (8)
  { id: 'f1', deck: 'formal-ne', en: 'Respectfully requesting', ne: 'सादर अनुरोध गर्दछु', exampleEn: 'Used in ward letters & formal emails.', exampleNe: 'वडा निवेदन र औपचारिक इमेलमा प्रयोग हुन्छ।' },
  { id: 'f2', deck: 'formal-ne', en: 'For your information', ne: 'जानकारीका लागि अनुरोध', exampleEn: 'Polite status-sharing phrase.', exampleNe: 'विनम्र जानकारी साझा गर्ने शैली।' },
  { id: 'f3', deck: 'formal-ne', en: 'Attached herewith', ne: 'यसैसाथ संलग्न छ', exampleEn: 'Used when attaching CV or bills.', exampleNe: 'CV वा बिल संलग्न गर्दा प्रयोग हुन्छ।' },
  { id: 'f4', deck: 'formal-ne', en: 'Thank you for your time', ne: 'तपाईंको समयका लागि धन्यवाद', exampleEn: 'Polite email closing.', exampleNe: 'औपचारिक इमेल समापन वाक्य।' },
  { id: 'f5', deck: 'formal-ne', en: 'Please review and advise', ne: 'कृपया जाँच गरी सुझाव दिनुहोला', exampleEn: 'Invites constructive feedback.', exampleNe: 'सुझाव माग गर्ने शिष्ट तरिका।' },
  { id: 'f6', deck: 'formal-ne', en: 'As per our discussion', ne: 'हाम्रो छलफल अनुसार', exampleEn: 'Confirms agreed next steps.', exampleNe: 'छलफलमा तय भएको बुँदा सम्झाउन।' },
  { id: 'f7', deck: 'formal-ne', en: 'Sincere apologies for delay', ne: 'ढिलाइका लागि क्षमाप्रार्थी छु', exampleEn: 'Accountable formal apology.', exampleNe: 'ढिलाइ हुँदा शिष्ट माफी।' },
  { id: 'f8', deck: 'formal-ne', en: 'Looking forward to hearing', ne: 'तपाईंको जवाफको प्रतीक्षामा छु', exampleEn: 'Warm closing line.', exampleNe: 'प्रतिक्रियाको अपेक्षा गर्दा।' },
];

export const EMAIL_TEMPLATES_FULL = [
  {
    id: 'em-job',
    titleEn: 'Job / Internship Inquiry',
    titleNe: 'जागिर / इन्टर्नसिप आवेदन इमेल',
    body: `Subject: Application for [Role Name] — [Your Name]\n\nNamaste [Hiring Manager],\n\nI am writing to apply for the [Role Name] opportunity. Over the past [duration], I have built practical skills in [Skill 1, Skill 2] and completed [Project Name] (link: [URL]).\n\nI have attached my concise CV. I would welcome the chance to discuss how I can support your team honestly and reliably.\n\nWarm regards,\n[Your Name] · [Phone] · [Location]`,
  },
  {
    id: 'em-client',
    titleEn: 'Weekly Client Status Update',
    titleNe: 'साप्ताहिक ग्राहक प्रगति विवरण',
    body: `Subject: Weekly Update — [Project Name] ([Date])\n\nHello [Client Name],\n\nCompleted this week:\n- [Completed item 1]\n- [Completed item 2]\n\nNext steps (target: [Date]):\n- [Upcoming task]\n\nOpen question / input needed:\n- [Question or "None right now"]\n\nBest regards,\n[Your Name]`,
  },
  {
    id: 'em-delay',
    titleEn: 'Honest Delay / Deadline Notice',
    titleNe: 'ढिलाइको स्पष्ट र विनम्र सूचना',
    body: `Subject: Update on [Deliverable Name] Timeline\n\nHello [Name],\n\nI want to flag early that [Deliverable Name] will need an extra [X hours/days] because [brief honest reason]. Rather than rushing quality, I expect to deliver the checked version by [New Date & Time].\n\nThank you for your patience — please let me know if you prefer an interim draft sooner.\n\nKind regards,\n[Your Name]`,
  },
  {
    id: 'em-quote',
    titleEn: 'Service Quotation Cover Note',
    titleNe: 'सेवा कोटेसन पठाउने इमेल',
    body: `Subject: Proposal & Estimate — [Project Name]\n\nNamaste [Client Name],\n\nThank you for sharing your requirements. Please find attached our clear scope summary covering deliverables, timeline, and NPR/USD pricing.\n\nNotes:\n- Pricing excludes applicable government taxes unless marked.\n- Valid for 15 days from today.\n\nHappy to walk through any line item on a brief call.\n\nBest regards,\n[Your Name / Studio]`,
  },
];

// ============================================================================
// COMMUNITY — 10 DETAILED BILINGUAL Q&As & 4 CHEAT SHEETS
// ============================================================================

export const COMMUNITY_QA_FULL = [
  { id: 'qa1', topic: 'AI Literacy', qEn: 'Can I start NepalAI Academy completely free without a dollar card?', qNe: 'के म डलर कार्ड बिना निःशुल्क सुरु गर्न सक्छु?', aEn: 'Yes. Foundational chapters, diagnostic checks, Practice Playground, Safety Lab, and daily Nepal utilities work free without any international card.', aNe: 'हो। आधारभूत पाठ, सीप जाँच, प्र्याक्टिस प्लेग्राउन्ड, सुरक्षा ल्याब र दैनिक सेवाहरू डलर कार्ड बिना निःशुल्क चल्छन्।' },
  { id: 'qa2', topic: 'Safety', qEn: 'Where is it legally and ethically safe to practise cybersecurity?', qNe: 'साइबर सुरक्षा सुरक्षित र कानुनी रूपमा कहाँ अभ्यास गर्ने?', aEn: 'Strictly inside isolated training sandboxes, defensive labs like NepalAI Safety Lab, intentionally vulnerable environments, or systems you own with written permission.', aNe: 'रक्षात्मक सुरक्षा ल्याब, तालिमका लागि बनाइएको वातावरण वा आफ्नै लिखित अनुमति प्राप्त प्रणालीमा मात्र।' },
  { id: 'qa3', topic: 'Career', qEn: 'Does NepalAI promise guaranteed jobs or fake certificates?', qNe: 'के नेपालएआईले जागिरको ग्यारेन्टी दिन्छ?', aEn: 'No. We focus on verifiable real-world projects, honest self-assessment, CV structure, and interview practice — never misleading job promises.', aNe: 'होइन। हामी नक्कली वाचा होइन, वास्तविक प्रोजेक्ट, इमान्दार सीप जाँच र अन्तर्वार्ता तयारीमा केन्द्रित छौं।' },
  { id: 'qa4', topic: 'Privacy', qEn: 'Where are my roadmap, notes, CV draft, and portfolio saved?', qNe: 'मेरो रोडम्याप, नोट्स, CV र पोर्टफोलियो कहाँ सेभ हुन्छ?', aEn: 'Inside private local storage on your own browser/device. Nothing is published publicly unless you explicitly export or share it.', aNe: 'तपाईंको आफ्नै ब्राउजर/उपकरणमा निजी रूपमा सेभ हुन्छ। तपाईंले नचाहेसम्म सार्वजनिक हुँदैन।' },
  { id: 'qa5', topic: 'Coding', qEn: 'Is the Practice Playground safe for testing untrusted HTML/JS?', qNe: 'प्र्याक्टिस प्लेग्राउन्डमा कोड चलाउन सुरक्षित छ?', aEn: 'Yes. HTML/CSS/JS runs inside an isolated sandbox iframe without access to your parent session, cookies, or login tokens.', aNe: 'हो। कोड मुख्य खाता वा कुकीबाट अलग सुरक्षित स्यान्डबक्स फ्रेममा चल्छ।' },
  { id: 'qa6', topic: 'AI Literacy', qEn: 'What is the single quickest way to save AI API tokens?', qNe: 'AI API टोकन बचाउने सबैभन्दा छिटो उपाय के हो?', aEn: 'Replace long conversational prose with concise structured rules, specify output length, and use lightweight models for simple extraction tasks.', aNe: 'लामो गफको सट्टा छोटो स्पष्ट नियम लेख्नुहोस्, नतिजाको लम्बाइ तोक्नुहोस् र सरल काममा सस्तो मोडल छान्नुहोस्।' },
  { id: 'qa7', topic: 'Language', qEn: 'Should I learn AI concepts in English, Nepali, or both?', qNe: 'AI विषय अंग्रेजीमा सिक्ने कि नेपालीमा?', aEn: 'Learn concepts in whichever language clicks fastest (often Nepali for intuition), then keep technical key terms (API, JSON, SQL, Prompt) recognizable in English for global jobs.', aNe: 'अवधारणा बुझ्न नेपाली प्रयोग गर्नुहोस् र प्राविधिक शब्दहरू (API, JSON, SQL) अंग्रेजीमा पनि चिन्ने बानी बसाल्नुहोस्।' },
  { id: 'qa8', topic: 'Career', qEn: 'What should I include if I have zero formal work experience?', qNe: 'कुनै जागिर अनुभव नहुँदा CV मा के राख्ने?', aEn: 'Include 2–3 real mini-projects built in the Playground or Project Lab, describe the problem solved, link demos/notes, and list confirmed courses or volunteer work.', aNe: 'प्लेग्राउन्ड वा प्रोजेक्ट ल्याबमा बनाएका २–३ वास्तविक प्रोजेक्ट र त्यसबाट सिकेका परिणाम स्पष्ट लेख्नुहोस्।' },
];

export const CHEAT_SHEETS = [
  {
    id: 'cs-prompt',
    titleEn: '5-Part Reliable Prompt Formula',
    titleNe: '५-चरणीय भरपर्दो प्रम्प्ट सूत्र',
    lines: [
      '1. Role      → Who the AI should act as (e.g. careful mentor)',
      '2. Context   → Background, audience, language & constraints',
      '3. Task      → One concrete verb + deliverable',
      '4. Guardrail → Never invent facts; cite uncertainties clearly',
      '5. Format    → Table, JSON, bullets, word count limit',
    ],
  },
  {
    id: 'cs-cyber',
    titleEn: '60-Second Scam Check Rule',
    titleNe: '६०-सेकेन्ड ठगी पहिचान नियम',
    lines: [
      '• Pause on urgency ("2 hours left", "account frozen")',
      '• Inspect the exact sender domain character-by-character',
      '• Never scan QR + enter PIN to RECEIVE money',
      '• Never share 6-digit OTPs on calls, SMS, or WhatsApp',
      '• Always open official banking/wallet apps manually',
    ],
  },
  {
    id: 'cs-sql',
    titleEn: 'Essential SQL Query Order',
    titleNe: 'आवश्यक SQL क्वेरी क्रम',
    lines: [
      'SELECT    columns, COUNT(*), SUM(col), AVG(col)',
      'FROM      table_name',
      'WHERE     row_condition   -- before grouping',
      'GROUP BY  category_col',
      'ORDER BY  metric DESC',
      'LIMIT     10;',
    ],
  },
  {
    id: 'cs-git',
    titleEn: 'Everyday Git Workflow',
    titleNe: 'दैनिक Git कमान्डहरू',
    lines: [
      'git status                   # Check changed files',
      'git checkout -b feat/topic   # Start clean branch',
      'git add .                    # Stage verified edits',
      'git commit -m "Clear note"   # Save snapshot',
      'git push origin feat/topic   # Back up to remote',
    ],
  },
];
