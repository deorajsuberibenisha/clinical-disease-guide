/* Calculators for batch N-94 (9 Dec 2026): alportplan, noonancheck, craniocheck, ebcare, merkelplan.
   Sources as named on each page: Merck Alport syndrome + MedlinePlus Genetics; MedlinePlus Genetics + NHS Noonan; Cancer Research UK +
   Müller 2026 craniopharyngioma; Merck + DermNet epidermolysis bullosa; Merck + DermNet Merkel cell carcinoma. */
(function () {
  const sel = (k, t, o) => `<label>${t}<select data-k="${k}">${o.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>`;
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  const ul = L => `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
  const wire = (el, go) => { el.addEventListener("input", go); el.addEventListener("change", go); go(); };

  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

    alportplan(el, U) {
      el.innerHTML = `<h4>Blood in the urine: could this be Alport syndrome? (Merck)</h4>
<div class="checks">${chk("haem", "Persistent microscopic or recurrent visible haematuria")}${chk("hear", "Sensorineural hearing loss (high frequencies)")}${chk("eye", "Eye changes: cataract, anterior lenticonus")}${chk("fam", "Family history of kidney failure or deafness")}${chk("prot", "Proteinuria")}${chk("bp", "High blood pressure or rising creatinine")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        const extra = ["hear", "eye", "fam"].filter(g).length;
        if (g("haem") && extra) L.push("<b>Suspect Alport syndrome</b> — haematuria plus hearing/eye abnormality or family history (Merck).");
        else if (g("haem")) L.push("Haematuria alone — investigate the usual causes; ask about hearing and family history (Merck).");
        else L.push("Alport syndrome usually presents with haematuria (Merck).");
        if (g("haem")) L.push("Confirm: kidney (or skin) biopsy with type IV collagen staining, or genetic testing (COL4A3/4/5) (Merck; MedlinePlus).");
        if (g("prot") || g("bp")) L.push("<b>Start ACE inhibitor or ARB early</b> — slows progression (Merck); manage as chronic kidney disease.");
        if (g("hear")) L.push("Audiology; hearing aids (Merck).");
        if (g("haem") && extra) L.push("Genetic counselling for the family (Merck).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    noonancheck(el, U) {
      el.innerHTML = `<h4>Noonan syndrome: baseline checks (MedlinePlus; NHS)</h4>
<div class="checks">${chk("face", "Typical face, webbed or short neck, low posterior hairline")}${chk("short", "Short stature")}${chk("heart", "Heart murmur / known pulmonary stenosis or cardiomyopathy")}${chk("bleed", "Easy bruising or nosebleeds")}${chk("testes", "Undescended testes (boy)")}${chk("feed", "Feeding difficulty in infancy")}${chk("surg", "Surgery or dental extraction planned")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        const n = ["face", "short", "heart", "bleed", "testes", "feed"].filter(g).length;
        if (n >= 2) L.push("<b>Features suggest Noonan syndrome</b> — genetic test (PTPN11 in about half; others SOS1, RAF1, RIT1) (MedlinePlus).");
        else if (n === 1) L.push("One feature only — look for others; consider genetic referral if suspicion remains.");
        else L.push("Tick features.");
        if (n) L.push("Baseline: ECG and echocardiogram, clotting tests, eye and hearing tests (NHS).");
        if (g("bleed") || g("surg")) L.push("<b>Check clotting before surgery or extractions</b> — bleeding disorders occur (MedlinePlus; NHS).");
        if (g("short")) L.push("Growth monitoring; growth hormone therapy may be used for short stature (NHS).");
        if (g("testes")) L.push("Undescended testes — surgical referral (MedlinePlus: may affect fertility).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    craniocheck(el, U) {
      el.innerHTML = `<h4>Headache or poor growth: craniopharyngioma red flags (Cancer Research UK)</h4>
<div class="checks">${chk("vis", "Vision change or field loss")}${chk("head", "Headache with vomiting or drowsiness")}${chk("growth", "Child growing poorly")}${chk("di", "Very thirsty, passing lots of urine")}${chk("puberty", "Delayed puberty / irregular periods / erectile problems")}${chk("bal", "Balance or coordination problems")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        const n = ["vis", "head", "growth", "di", "puberty", "bal"].filter(g).length;
        if (g("head") && (g("vis") || g("bal"))) L.push("<b>Raised pressure signs — urgent brain imaging</b> (Cancer Research UK; Müller 2026: hydrocephalus often present).");
        if (n >= 2) L.push("<b>Suspect a sellar/suprasellar tumour such as craniopharyngioma — MRI, hormone blood tests, eye examination</b> (Cancer Research UK).");
        else if (n === 1) L.push("Single feature — assess further; craniopharyngioma is the commonest tumour causing growth hormone deficiency in children (Merck).");
        else L.push("Tick features.");
        if (g("di")) L.push("Thirst and polyuria — check for diabetes insipidus (Cancer Research UK).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    ebcare(el, U) {
      el.innerHTML = `<h4>Epidermolysis bullosa: care checklist (Merck; DermNet)</h4>
<div class="row">${sel("type", "Type (if known)", [["u", "Unknown"], ["s", "Simplex"], ["j", "Junctional"], ["d", "Dystrophic"], ["k", "Kindler"]])}</div>
<div class="checks">${chk("neo", "Newborn / infant")}${chk("inf", "Wound looks infected or child febrile")}${chk("stridor", "Hoarse or weak cry, stridor")}${chk("feed", "Feeding difficulty, poor weight gain")}${chk("ulcer", "Non-healing ulcer or wound in an adult with recessive EB")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => U.$(`[data-k=${k}]`, el).value, g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        L.push("Avoid friction: handle gently, soft clothing, padding, keep cool; non-adherent dressings, no adhesive tape (Merck; DermNet).");
        L.push("Blisters: incise (lance) and dress as taught by a trained wound-care professional (Merck; DermNet).");
        if (v("type") === "u") L.push("Type not known — skin biopsy of a fresh blister (not palms/soles) for immunofluorescence or EM, plus gene panel (Merck).");
        if (g("neo")) L.push("Infant: handle with exquisite gentleness; varied forms can be fatal by age 2 (junctional) (Merck).");
        if (g("stridor")) L.push("<b>Hoarse cry/stridor — laryngotracheal involvement; poor prognosis — urgent specialist</b> (Merck).");
        if (g("inf")) L.push("<b>Skin infection can become systemic — assess for sepsis</b> (Merck).");
        if (g("feed")) L.push("Soft diet, stool softeners; nutrition support; gastrostomy for some (Merck).");
        if (g("ulcer") || v("type") === "d") L.push("Recessive dystrophic EB — risk of squamous cell carcinoma; biopsy non-healing wounds (DermNet).");
        if (v("type") === "d" || v("type") === "j") L.push("Wound therapies where available (≥ 6 months): birch triterpene gel (dystrophic/junctional); beremagene geperpavec (dystrophic) (Merck).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    merkelplan(el, U) {
      el.innerHTML = `<h4>AEIOU: is this nodule Merkel cell carcinoma? (DermNet)</h4>
<div class="checks">${chk("a", "Asymptomatic (non-tender)")}${chk("e", "Expanding rapidly")}${chk("i", "Immunosuppressed")}${chk("o", "Older than 50")}${chk("u", "UV-exposed site, fair skin")}${chk("node", "Palpable regional lymph node")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        const n = ["a", "e", "i", "o", "u"].filter(g).length;
        L.push(`AEIOU features: <b>${n}/5</b> (DermNet: AEIOU features are present in about 90% of patients).`);
        if (n >= 3) L.push("<b>Several features — biopsy promptly</b> — Merkel cell carcinoma is aggressive (Merck); CK20 positive, TTF-1 negative (DermNet).");
        else if (n) L.push("Fewer features — still biopsy any rapidly growing firm nodule (Merck: rapid growth, painless).");
        else L.push("Tick features.");
        if (g("node")) L.push("<b>Node involvement — staging (ultrasound, CT/PET) and oncology</b> (DermNet; Merck).");
        if (n >= 3) L.push("Usual plan: wide local excision ± radiotherapy and node surgery; immunotherapy (avelumab, pembrolizumab) for metastatic disease (Merck).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    }
  });
})();
