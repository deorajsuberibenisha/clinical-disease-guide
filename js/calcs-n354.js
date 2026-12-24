/* N-354 calculators: floppycalc, redurinecalc, lnchildcalc, petechcalc, regresscalc. Sources on each page (NHS GGC floppy infant, urine dipstick guides, paediatric lymphadenopathy reviews, NICE NG240/NG143, regression meta-analysis). */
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
    floppycalc(el, U) {
      build(el, U, "Floppy infant tool", [["age", "Age (days)", "e.g. 3"], ["glu", "Blood glucose (mmol/L)", "e.g. 3.5"]], [["sick", "Fever, poor perfusion or lethargy"], ["noanti", "No movement against gravity"], ["norefl", "Reflexes absent"], ["fasc", "Tongue fasciculations"], ["dys", "Dysmorphic features"], ["enc", "Encephalopathy, seizures or low Apgar"], ["mum", "Mother has myotonia/weak face"]], (v, g) => {
        const a = v("age"), gl = v("glu"), L = [];
        if (!n(a) || a < 0 || a > 730 || !n(gl) || gl < 0.2 || gl > 40) return null;
        if (gl < 2.6) L.push("Glucose " + gl + ": treat hypoglycaemia now.");
        if (g("sick")) L.push("Unwell: sepsis screen and IV antibiotics.");
        L.push("Check TFT (hypothyroidism), gas, CK.");
        const periph = g("noanti") || g("norefl") || g("fasc");
        if (g("fasc") || (g("noanti") && g("norefl"))) L.push("Peripheral pattern: urgent SMN1 testing (SMA treatable); CK, neuromuscular referral.");
        else if (periph) L.push("Possible peripheral features: CK, neuromuscular assessment.");
        else L.push("Central pattern (antigravity movement and reflexes preserved).");
        if (g("mum")) L.push("Maternal myotonia: congenital myotonic dystrophy — DMPK testing.");
        if (g("dys") && !periph) L.push("Dysmorphism: karyotype/microarray (Down), methylation (Prader-Willi).");
        if (g("enc")) L.push("Encephalopathy: HIE vs metabolic — ammonia, lactate, MRI, EEG.");
        return L;
      });
    },
    redurinecalc(el, U) {
      build(el, U, "Red urine tool", [["ck", "CK (U/L; 0 if not done)", "e.g. 0"]], [["dip", "Dipstick blood positive"], ["rbc", "Red cells on microscopy"], ["hae", "Haemolysis features (low haptoglobin, high LDH, jaundice)"], ["drug", "Beetroot, rifampicin, nitrofurantoin, senna"], ["bili", "Dark urine with jaundice / pale stools"], ["stand", "Darkens on standing, abdominal pain"], ["uti", "UTI symptoms, menses or recent hard exercise"], ["gn", "Oedema, hypertension, proteinuria"]], (v, g) => {
        const ck = v("ck"), L = [];
        if (!n(ck) || ck < 0 || ck > 1000000) return null;
        if (!g("dip")) {
          if (g("drug")) L.push("Dipstick negative + food/drug: benign pigment — reassure.");
          if (g("bili")) L.push("Bilirubinuria: conjugated jaundice — LFTs, ultrasound.");
          if (g("stand")) L.push("Consider acute porphyria: urine porphobilinogen.");
          if (!g("drug") && !g("bili") && !g("stand")) L.push("Dipstick negative: pigment from food/drugs/dyes; repeat if unsure.");
          return L;
        }
        if (g("rbc")) {
          L.push("True haematuria.");
          if (g("uti")) L.push("Exclude transient cause: treat UTI/repeat after menses or rest.");
          if (g("gn")) L.push("Nephritic features: urgent renal function, ACR, nephrology.");
          else L.push("Haematuria work-up per age (renal/urological).");
        } else {
          L.push("Blood-positive without red cells: pigment.");
          if (ck > 5000 || (ck > 1000 && !g("hae"))) L.push("CK " + ck + ": myoglobinuria — rhabdomyolysis; IV fluids, renal function, potassium.");
          else if (g("hae")) L.push("Haemoglobinuria: intravascular haemolysis — DAT, film, G6PD, PNH.");
          else L.push("Check CK and haemolysis screen.");
        }
        return L;
      });
    },
    lnchildcalc(el, U) {
      build(el, U, "Lymph node tool", [["size", "Largest node diameter (cm)", "e.g. 1.5"], ["wks", "Duration (weeks)", "e.g. 2"], ["age", "Age (years)", "e.g. 5"]], [["supra", "Supraclavicular"], ["hard", "Hard, fixed or matted"], ["gen", "Generalised or hepatosplenomegaly"], ["b", "Fever > 1 week, night sweats or weight loss"], ["acute", "Acute, tender, red, unilateral"], ["kd", "Fever ≥ 5 days with conjunctivitis/rash"]], (v, g) => {
        const s = v("size"), w = v("wks"), a = v("age"), L = [];
        if (!n(s) || s < 0 || s > 20 || !n(w) || w < 0 || w > 520 || !n(a) || a < 0 || a > 18) return null;
        if (g("kd")) L.push("Consider Kawasaki disease: urgent paediatric review, echo.");
        const flags = [g("supra"), g("hard"), g("gen"), g("b"), s > 2 && !g("acute"), w > 4].filter(Boolean).length;
        if (flags >= 1) L.push("Red flag(s) (" + flags + "): FBC + film, CRP, LDH, CXR, ultrasound; refer for biopsy" + (g("supra") ? " — supraclavicular: high malignancy risk." : "."));
        else if (g("acute")) L.push("Acute bacterial adenitis likely: co-amoxiclav; review 48–72 h; ultrasound if fluctuant.");
        else if (s <= 1) L.push("Node ≤ 1 cm: normal; no action.");
        else L.push("Likely reactive: observe 2–4 weeks; EBV/TB tests if persisting.");
        if (a >= 8 && flags >= 1) L.push("Age ≥ 8: higher lymphoma risk.");
        L.push("Avoid steroids until diagnosis established.");
        return L;
      });
    },
    petechcalc(el, U) {
      build(el, U, "Petechial rash tool", [["crt", "Capillary refill (seconds)", "e.g. 2"], ["wbc", "White cell count (×10⁹/L; 0 if pending)", "e.g. 10"], ["crp", "CRP (mg/L; 0 if pending)", "e.g. 5"]], [["ill", "Looks ill / drowsy / irritable"], ["spread", "Rash spreading or purpura > 2 mm"], ["svc", "Petechiae only above nipple line after cough/vomit"], ["plt", "Low platelets"], ["infant", "Age under 3 months"]], (v, g) => {
        const c = v("crt"), w = v("wbc"), cr = v("crp"), L = [];
        if (!n(c) || c < 0 || c > 15 || !n(w) || w < 0 || w > 300 || !n(cr) || cr < 0 || cr > 800) return null;
        const danger = g("ill") || g("spread") || c > 3 || (w > 0 && (w < 5 || w > 15)) || cr > 6;
        if (danger) L.push("Danger features: give ceftriaxone now, fluids, senior/PICU escalation; blood culture + PCR.");
        else if (g("svc")) L.push("Well, SVC-distribution only, normal results: senior observation 4–6 h; discharge with safety-netting if unchanged.");
        else L.push("No danger features yet: bloods (FBC, CRP, culture), observe 4–6 h; low threshold for antibiotics.");
        if (g("plt")) L.push("Low platelets: film — ITP vs leukaemia vs DIC.");
        if (g("infant")) L.push("Under 3 months: treat as high risk.");
        return L;
      });
    },
    regresscalc(el, U) {
      build(el, U, "Regression tool", [["age", "Age (months)", "e.g. 20"]], [["lang", "Lost words/social skills"], ["motor", "Lost motor skills (walking, hand use)"], ["seiz", "Seizures or staring spells"], ["vis", "Loss of vision or abnormal eye movements"], ["hand", "Girl with hand-wringing/stereotypies"], ["psy", "Behaviour/psychiatric change, sleep disturbance"], ["hear", "Hearing not tested"]], (v, g) => {
        const a = v("age"), L = [];
        if (!n(a) || a < 0 || a > 216) return null;
        if (g("hear")) L.push("Arrange formal hearing test.");
        const urgent = g("motor") || g("seiz") || g("vis");
        if (urgent) L.push("Urgent paediatric neurology: EEG, MRI, metabolic/genetic tests.");
        if (g("hand")) L.push("Hand stereotypies + lost hand use: Rett syndrome — MECP2.");
        if (g("lang") && !urgent && a >= 12 && a <= 36) L.push("Language/social regression 12–36 months: autism assessment; sleep EEG to exclude LKS/ESES.");
        else if (g("lang") && a > 36) L.push("Later language loss: sleep EEG (Landau-Kleffner).");
        if (g("psy") && a > 36) L.push("Subacute behaviour change: consider autoimmune encephalitis, SSPE.");
        L.push("Bloods: TFT, B12, ferritin, lead.");
        if (!g("lang") && !g("motor") && !g("seiz") && !g("vis") && !g("hand") && !g("psy")) L.push("No skill loss reported: check whether this is delay rather than regression.");
        return L;
      });
    }
  });
})();
