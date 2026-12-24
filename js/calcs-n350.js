/* N-350 calculators: milkcalc, lldcalc, hhxcalc, nrhcalc, buyingcalc. Sources on each page (ABM Protocol 9, LLD reviews, AASLD hepatic hydrothorax, NRH reviews, compulsive buying meta-analyses). */
(function () {
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  const num = (k, t, ph) => `<label>${t}<input type="number" inputmode="decimal" data-k="${k}" placeholder="${ph}"></label>`;
  const ul = L => `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
  const build = (el, U, title, nums, checks, fn) => {
    el.innerHTML = `<h4>${title}</h4>${nums.length ? `<div class="row">${nums.map(a => num(...a)).join("")}</div>` : ""}<div class="checks">${checks.map(a => chk(...a)).join("")}</div><div class="out" aria-live="polite"></div>`;
    const out = U.$(".out", el), v = k => { const i = U.$(`[data-k=${k}]`, el); return i ? parseFloat(i.value) : NaN; }, g = k => U.$(`[data-k=${k}]`, el).checked;
    const go = () => { const r = fn(v, g); out.innerHTML = ul(r === null ? ["Check values."] : r); };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  };
  const n = x => !isNaN(x);
  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {
    milkcalc(el, U) {
      build(el, U, "Milk supply tool", [["bw", "Birth weight (g)", "e.g. 3200"], ["cw", "Current weight (g)", "e.g. 3000"], ["day", "Baby's age (days)", "e.g. 7"], ["wet", "Wet nappies in 24 h", "e.g. 6"]], [["latch", "Painful feeds / poor latch"], ["jaund", "Jaundice or lethargy"], ["cause", "Maternal risk: breast surgery, PCOS, thyroid, heavy bleeding"], ["freq", "Fewer than 8 feeds/24 h"]], (v, g) => {
        const b = v("bw"), w = v("cw"), d = v("day"), wt = v("wet"), L = [];
        if (!n(b) || b < 500 || b > 6000 || !n(w) || w < 400 || w > 15000 || !n(d) || d < 0 || d > 365 || !n(wt) || wt < 0 || wt > 30) return null;
        const pct = (w - b) / b * 100;
        L.push("Weight change " + pct.toFixed(1) + "% from birth.");
        const low = pct <= -10 || (d >= 14 && w < b) || (d >= 5 && wt < 6) || g("jaund");
        if (pct <= -10 || g("jaund")) L.push("Loss ≥ 10% or jaundice/lethargy: medical review today; supplement (expressed/donor milk or formula) while protecting supply.");
        if (low) L.push("Intake likely low: observe a feed, fix latch/positioning, feed or express 8–12×/24 h, weigh again in 2–3 days.");
        else L.push("Growth and output reassuring: likely perceived low supply — reassure and support.");
        if (g("latch")) L.push("Poor latch/pain: lactation support; check for tongue-tie.");
        if (g("freq")) L.push("Increase feeding frequency to at least 8×/24 h.");
        if (g("cause") && low) L.push("Look for maternal cause (TSH, retained placenta); domperidone only after assessment.");
        return L;
      });
    },
    lldcalc(el, U) {
      build(el, U, "Leg length tool", [["diff", "Current leg length difference (cm)", "e.g. 2.5"], ["age", "Age (years)", "e.g. 10"]], [["grow", "Skeletally immature (open growth plates)"], ["prog", "Difference increasing over time"], ["hemi", "Hemihypertrophy"], ["sym", "Back/hip pain or limp"], ["app", "Pelvic tilt from contracture/scoliosis (apparent)"]], (v, g) => {
        const dd = v("diff"), a = v("age"), L = [];
        if (!n(dd) || dd < 0 || dd > 30 || !n(a) || a < 0 || a > 100) return null;
        if (g("app")) L.push("Apparent LLD possible: treat contracture/scoliosis; confirm true length on X-ray.");
        if (g("hemi")) L.push("Hemihypertrophy: abdominal ultrasound surveillance (Wilms) per protocol.");
        if (g("grow") || g("prog")) L.push("Growing child: long-leg X-ray, bone age; predict final difference (multiplier method).");
        if (dd < 2) L.push(dd + " cm: " + (g("sym") ? "shoe lift/heel raise." : "observe; no treatment needed if no symptoms."));
        else if (dd <= 5) L.push(dd + " cm: " + (g("grow") ? "orthopaedic referral — timed epiphysiodesis of longer leg." : "shoe lift; orthopaedic opinion if symptomatic."));
        else L.push(dd + " cm: specialist limb reconstruction — lengthening ± epiphysiodesis.");
        return L;
      });
    },
    hhxcalc(el, U) {
      build(el, U, "Hydrothorax tool", [["pmn", "Pleural neutrophils (cells/µL)", "e.g. 100"], ["prot", "Pleural total protein (g/dL)", "e.g. 1.5"]], [["cult", "Positive pleural culture"], ["pus", "Frank pus or pneumonia on imaging"], ["taps", "Therapeutic tap needed more than every 2–3 weeks"], ["diur", "Diuretic-resistant or intolerant"], ["tips", "Age > 70, encephalopathy or MELD high"]], (v, g) => {
        const p = v("pmn"), pr = v("prot"), L = [];
        if (!n(p) || p < 0 || p > 200000 || !n(pr) || pr < 0 || pr > 10) return null;
        if (g("pus")) L.push("Pus/pneumonia: parapneumonic empyema — chest drain per standard care.");
        else if ((p > 250 && g("cult")) || p > 500) L.push("Spontaneous bacterial empyema: IV antibiotics (e.g. ceftriaxone); avoid chest tube.");
        else L.push("PMN " + p + ": no infection criteria.");
        if (pr > 3 && !g("pus")) L.push("Protein > 3 g/dL: exudate-like — look for TB, malignancy, other cause.");
        if (g("taps") || g("diur")) L.push("Refractory hydrothorax: " + (g("tips") ? "TIPS relatively contraindicated — transplant evaluation." : "assess for TIPS and refer for transplant evaluation."));
        else L.push("Salt restriction + diuretics; therapeutic tap for symptoms; no routine chest tube.");
        return L;
      });
    },
    nrhcalc(el, U) {
      build(el, U, "NRH tool", [["plt", "Platelets (×10⁹/L)", "e.g. 110"], ["lsm", "Liver stiffness (kPa)", "e.g. 7"]], [["ph", "Varices or splenomegaly"], ["drug", "Thiopurine, oxaliplatin or didanosine exposure"], ["auto", "Autoimmune, haematological disease or HIV"], ["lft", "Liver synthetic function normal"], ["pvt", "Portal vein thrombosis on Doppler"]], (v, g) => {
        const p = v("plt"), s = v("lsm"), L = [];
        if (!n(p) || p < 1 || p > 1500 || !n(s) || s < 1 || s > 75) return null;
        if (g("pvt")) L.push("PVT present: manage as portal vein thrombosis (may coexist).");
        if (s >= 15) { L.push("Stiffness " + s + " kPa: cirrhosis likely — cirrhosis pathway."); return L; }
        const ph = g("ph") || p < 150;
        const risk = [g("drug"), g("auto"), g("lft")].filter(Boolean).length;
        if (ph && s < 10) L.push("Portal hypertension features with stiffness " + s + " kPa: non-cirrhotic portal hypertension — " + (risk ? "NRH plausible; liver biopsy with reticulin." : "consider biopsy."));
        else if (ph) L.push("Indeterminate stiffness: specialist hepatology review.");
        else L.push("No portal hypertension features: NRH unlikely to be clinically significant.");
        if (g("drug")) L.push("Review/stop implicated drug.");
        if (ph) L.push("Endoscopic variceal screening.");
        return L;
      });
    },
    buyingcalc(el, U) {
      build(el, U, "Compulsive buying tool", [["hrs", "Hours per week shopping/browsing to buy", "e.g. 10"]], [["urge", "Irresistible urges, loss of control"], ["dist", "Distress, debt or family conflict"], ["unused", "Unused or hidden purchases"], ["mania", "Reduced sleep, grandiosity, racing thoughts"], ["da", "Taking a dopamine agonist"], ["mood", "Low mood or anxiety"], ["sui", "Suicidal thoughts"]], (v, g) => {
        const h = v("hrs"), L = [];
        if (!n(h) || h < 0 || h > 168) return null;
        if (g("sui")) L.push("Suicidal thoughts: urgent risk assessment today.");
        if (g("mania")) { L.push("Possible mania: assess for bipolar disorder before diagnosing compulsive buying."); return L; }
        if (g("da")) L.push("Dopamine agonist: discuss dose reduction with prescriber.");
        const c = [g("urge"), g("dist"), g("unused")].filter(Boolean).length;
        if (c >= 2) L.push("Pattern consistent with compulsive buying-shopping disorder: CBT, cash budget, remove cards/apps, debt counselling.");
        else if (c === 1 || h > 10) L.push("Some features: screen formally (Compulsive Buying Scale); brief advice; review.");
        else L.push("No disorder features: no action needed.");
        if (g("mood")) L.push("Treat comorbid depression/anxiety (psychological therapy ± SSRI).");
        return L;
      });
    }
  });
})();
