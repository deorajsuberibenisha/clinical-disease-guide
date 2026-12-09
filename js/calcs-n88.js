/* Calculators for batch N-88 (9 Dec 2026): wpwacute, iasrisk, abpacrit, zikapreg, priapcheck.
   Sources as named on each page: Merck WPW; Merck long QT/torsades + congenital LQTS/Brugada; Merck ABPA + Liu 2026 (ISHAM 2024);
   CDC Zika clinical overview + WHO; Merck priapism + Brahima 2026. */
(function () {
  const sel = (k, t, o) => `<label>${t}<select data-k="${k}">${o.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>`;
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  const num = (k, t, ph) => `<label>${t}<input type="number" inputmode="decimal" data-k="${k}" placeholder="${ph}"></label>`;
  const ul = L => `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
  const wire = (el, go) => { el.addEventListener("input", go); el.addEventListener("change", go); go(); };
  const numv = (el, U, k) => { const s = U.$(`[data-k=${k}]`, el).value.trim(); if (s === "") return null; const n = Number(s); return isFinite(n) ? n : NaN; };

  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

    wpwacute(el, U) {
      el.innerHTML = `<h4>Tachycardia with known or suspected WPW</h4>
<div class="row">${sel("rh", "Rhythm", [["rn", "Regular, narrow QRS"], ["rw", "Regular, wide QRS"], ["iw", "Irregular, wide QRS (pre-excited AF)"]])}</div>
<div class="checks">${chk("unst", "Unstable (low BP, shock, chest pain, reduced consciousness)")}${chk("fail", "First-line treatment failed")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked, rh = U.$("[data-k=rh]", el).value, L = [];
        if (g("unst")) L.push("<b>Unstable → synchronised DC cardioversion</b> (Merck).");
        else if (rh === "rn") { L.push("Vagal manoeuvres, then IV adenosine (Merck)."); if (g("fail")) L.push("If adenosine fails: IV beta-blocker, diltiazem or verapamil (Merck)."); }
        else if (rh === "rw") L.push("IV procainamide, IV amiodarone or synchronised cardioversion (Merck).");
        else { L.push("<b>Pre-excited AF: IV procainamide or synchronised cardioversion</b> (Merck). Ultrafast pathway conduction can cause VF."); if (g("fail")) L.push("Drugs ineffective → synchronised cardioversion (Merck)."); }
        L.push("After recovery: refer for catheter ablation; avoid long-term digoxin (Merck).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    iasrisk(el, U) {
      el.innerHTML = `<h4>QTc (Bazett) and inherited arrhythmia flags</h4>
<div class="row">${num("qt", "QT interval (ms)", "e.g. 440")}${num("hr", "Heart rate (/min)", "e.g. 70")}${sel("sex", "Sex", [["m", "Male"], ["f", "Female"]])}</div>
<div class="checks">${chk("syn", "Syncope with exercise, swimming, noise or in sleep")}${chk("fam", "Family sudden death under 40")}${chk("coved", "Coved ST elevation V1–V2")}${chk("fever", "Current fever")}${chk("tdp", "Torsades de pointes now")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked, qt = numv(el, U, "qt"), hr = numv(el, U, "hr"), f = U.$("[data-k=sex]", el).value === "f", L = [];
        if (g("tdp")) L.push("<b>Torsades: magnesium sulfate 2 g IV over 1–2 min</b>; repeat in 5–10 min if needed; correct potassium; shock if VF (Merck).");
        if (qt !== null || hr !== null) {
          if (qt === null || hr === null) { L.push("Enter both QT and heart rate for QTc."); }
          else if (isNaN(qt) || qt < 200 || qt > 800 || isNaN(hr) || hr < 30 || hr > 250) { out.innerHTML = "Enter QT 200–800 ms and heart rate 30–250/min."; return; }
          else {
            const qtc = qt / 1000 / Math.sqrt(60 / hr), up = f ? 0.47 : 0.45;
            L.push(`QTc (Bazett) = <b>${qtc.toFixed(3)} s</b>.` + (qtc > 0.5 ? " <b>&gt; 0.50 s — high torsades risk</b> (Merck)." : qtc > up ? " Prolonged (upper normal " + up.toFixed(2) + " s) (Merck)." : " Within normal range (Merck)."));
            if (qtc > up) L.push("Check potassium, magnesium, calcium and QT-prolonging drugs; consider congenital LQTS (Merck).");
          }
        } else L.push("Enter QT and heart rate to calculate QTc.");
        if (g("coved")) L.push("Coved ST V1–V2 = Brugada type 1 pattern — cardiology" + (g("fever") ? "; <b>treat fever promptly</b> (Merck)." : " (Merck)."));
        if (g("syn") || g("fam")) L.push("Arrhythmic syncope / family history — cardiology referral; ICD if high risk (Merck).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    abpacrit(el, U) {
      el.innerHTML = `<h4>ABPA criteria (Merck)</h4>
<div class="checks">${chk("bg", "Asthma or cystic fibrosis")}${chk("spec", "Aspergillus-specific IgE raised or skin test positive")}${chk("ige", "Total IgE > 1000 ng/mL (> 417 IU/mL)")}${chk("prec", "Aspergillus precipitins / IgG raised")}${chk("xr", "Compatible chest opacities")}${chk("eos", "Eosinophils > 500/µL")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        const ess = ["bg", "spec", "ige"].filter(g).length, oth = ["prec", "xr", "eos"].filter(g).length;
        L.push(`Essential criteria: <b>${ess}/3</b>; supporting: <b>${oth}/3</b> (Merck).`);
        if (ess === 3) L.push(oth >= 2 ? "<b>Criteria support ABPA</b> — start prednisolone (2–4 weeks, taper over 4–6 months) or itraconazole twice daily for 16 weeks (Merck; ISHAM 2024)." : "Essential criteria met — supporting findings limited; specialist confirmation (Merck).");
        else L.push("Essential criteria not all met — ABPA not established; review asthma control and other causes.");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    zikapreg(el, U) {
      el.innerHTML = `<h4>Zika: testing, pregnancy and conception</h4>
<div class="checks">${chk("sym", "Rash / conjunctivitis / arthralgia / fever")}${chk("preg", "Pregnant")}${chk("plan", "Planning pregnancy after travel")}${chk("man", "Male partner travelled")}${chk("weak", "New limb weakness")}</div>
<div class="row">${num("days", "Days since symptom onset", "e.g. 5")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked, d = numv(el, U, "days"), L = [];
        if (d !== null && (isNaN(d) || d < 0 || d > 365)) { out.innerHTML = "Enter days from 0 to 365."; return; }
        if (g("sym")) {
          L.push("Test for dengue too; paracetamol and fluids; <b>no NSAIDs/aspirin until dengue excluded</b> (CDC).");
          if (d !== null) L.push(d <= 7 ? "Zika NAAT on serum and urine (CDC)." : d <= 14 ? "Zika NAAT on urine (up to 14 days) (CDC)." : "Beyond NAAT window — discuss serology with laboratory.");
        }
        if (g("preg")) L.push("<b>Pregnant</b>: test, obstetric ultrasound follow-up; congenital Zika syndrome in 5–15% of infants of infected mothers (CDC).");
        if (g("plan")) L.push("Before conception: wait " + (g("man") ? "<b>3 months</b> (male partner travelled)" : "<b>2 months</b> (woman travelled; 3 months if male partner travelled)") + "; use condoms (CDC).");
        if (g("weak")) L.push("<b>Limb weakness: think Guillain-Barré — urgent admission</b> (WHO).");
        if (!L.length) L.push("Tick the situation to see advice.");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    priapcheck(el, U) {
      el.innerHTML = `<h4>Priapism: type and urgency</h4>
<div class="row">${num("h", "Duration of erection (hours)", "e.g. 6")}</div>
<div class="checks">${chk("pain", "Painful")}${chk("rigid", "Rigid corpora, soft glans")}${chk("trauma", "Recent perineal/penile trauma, painless")}${chk("sickle", "Sickle cell disease")}${chk("drug", "Erectile or psychiatric drug use")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked, h = numv(el, U, "h"), L = [];
        if (h === null) { out.innerHTML = "Enter the duration in hours."; return; }
        if (isNaN(h) || h < 0 || h > 720) { out.innerHTML = "Enter hours from 0 to 720."; return; }
        if (h <= 4) L.push("Under 4 hours — not yet priapism by definition (Brahima 2026); reassess, seek help if persists.");
        else if (g("trauma") && !g("pain")) L.push("Painless after trauma: likely <b>non-ischaemic (high-flow)</b> — urology, Doppler (Merck).");
        else {
          L.push("<b>Ischaemic priapism likely — emergency</b>: corporal aspiration and irrigation with intracavernous phenylephrine (Merck).");
          if (h > 48) L.push("<b>&gt; 48 h</b>: highest risk of permanent erectile dysfunction (OR 13.7, Brahima 2026); surgical shunt likely needed (Merck).");
          else if (h > 24) L.push("24–48 h: urgent; refer for shunt if aspiration fails (Merck).");
        }
        if (g("sickle")) L.push("Sickle cell: also manage the sickle crisis (Merck).");
        if (g("drug")) L.push("Stop the causative drug (Merck).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    }
  });
})();
