/* Calculators for batch N-96 (9 Dec 2026): mskplan, spinetumour, gsdplan, achonplan, ancheck.
   Sources as named on each page: Merck medullary sponge kidney + Tournebize 2025; Merck spinal tumours + NICE NG234 (MSCC);
   Merck glycogen storage diseases + MedlinePlus GSD I; MedlinePlus achondroplasia + Middle East consensus 2026;
   DermNet acanthosis nigricans (Mar 2025) + AAD. */
(function () {
  const sel = (k, t, o) => `<label>${t}<select data-k="${k}">${o.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>`;
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  const num = (k, t, ph) => `<label>${t}<input type="number" inputmode="decimal" data-k="${k}" placeholder="${ph}"></label>`;
  const ul = L => `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
  const wire = (el, go) => { el.addEventListener("input", go); el.addEventListener("change", go); go(); };

  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

    mskplan(el, U) {
      el.innerHTML = `<h4>Medullary sponge kidney — when to suspect and how to prevent stones (Merck)</h4>
<div class="checks">${chk("stone", "Recurrent kidney stones")}${chk("uti", "Recurrent urinary infections")}${chk("haem", "Haematuria")}${chk("img", "Imaging: medullary nephrocalcinosis or brush-like dilated collecting ducts")}${chk("dx", "MSK already confirmed (CT or IVU)")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        if (g("dx")) L.push("Confirmed MSK — treatment is only for infections and recurrent stones (Merck).");
        else if (g("img") || ((g("stone") || g("uti")) && (g("haem") || g("stone") && g("uti")))) L.push("<b>Suspect medullary sponge kidney</b> — confirm with CT (or IVU); ultrasound is not helpful because the cysts are small and deep (Merck).");
        else if (g("stone") || g("uti") || g("haem")) L.push("Consider MSK among causes of recurrent stones/UTI; CT if recurrent (Merck).");
        else { out.innerHTML = ul(["Tick findings."]); return; }
        if (g("stone") || g("dx")) L.push("Stone prevention: high fluid intake; thiazide (eg hydrochlorothiazide 25 mg once daily) and potassium citrate (30 mEq once daily) may reduce stones; low-sodium, normal-calcium, normal-protein diet (Merck).");
        if (g("uti")) L.push("Treat each urinary infection with culture-guided antibiotics (Merck: treat UTIs).");
        L.push("Urine tests: incomplete distal RTA and poor concentrating ability are typical; hypercalciuria and hypocitraturia favour stones (Merck; Tournebize 2025).");
        L.push("Prognosis is excellent (Merck); chronic kidney disease is unusual (Tournebize 2025).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    spinetumour(el, U) {
      el.innerHTML = `<h4>Back pain: could it be a spinal tumour or cord compression? (Merck; NICE NG234)</h4>
<div class="checks">${chk("ca", "Past or current cancer")}${chk("night", "Night or early-morning back pain, or progressive/unexplained pain")}${chk("rad", "Radicular (nerve-root) pain")}${chk("weak", "Limb weakness or difficulty walking")}${chk("bb", "Bladder or bowel dysfunction")}${chk("sens", "Numbness, sensory level or paraesthesia")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        const neuro = g("weak") || g("bb") || g("sens"), pain = g("night") || g("rad");
        if (!neuro && !pain) { out.innerHTML = ul(["Tick findings."]); return; }
        if (neuro) {
          L.push("<b>Neurological deficit — possible spinal cord compression: EMERGENCY</b>; deficits can quickly become irreversible (Merck).");
          L.push("Start dexamethasone immediately (Merck); NICE NG234 for metastatic compression: 16 mg orally (or parenteral equivalent) as soon as possible, then 16 mg daily until surgery or radiotherapy, then taper.");
          L.push("MRI of the whole spine as soon as possible and within 24 hours (NICE NG234). If spinal pain suggests instability, keep the patient lying flat until assessed (NICE).");
          L.push("Contact the oncology/spinal team immediately (NICE NG234); definitive care is excision, radiotherapy or both (Merck).");
        } else {
          L.push(g("ca") ? "Cancer history with suspicious spinal pain — MRI within 1 week; seek specialist advice within 24 hours (NICE NG234)." : "Progressive, unexplained or night pain, or radicular pain, can be a spinal tumour — MRI is the test (Merck).");
          L.push("Re-check daily for weakness, gait change, numbness or bladder/bowel symptoms — these turn it into an emergency (NICE NG234).");
        }
        if (g("ca")) L.push("Most extradural tumours are metastases from lung, breast, prostate, kidney or thyroid cancer, or myeloma/lymphoma (Merck).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    gsdplan(el, U) {
      el.innerHTML = `<h4>Glycogen storage disease — type features and care (Merck table)</h4>
<div class="row">${sel("t", "Type", [["1", "GSD I (von Gierke)"], ["2", "GSD II (Pompe)"], ["3", "GSD III (Cori/Forbes)"], ["5", "GSD V (McArdle)"], ["6", "GSD VI (Hers)"], ["0", "GSD 0 (glycogen synthase)"]])}${num("wt", "Weight (kg, for type I)", "e.g. 10")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const t = U.$("[data-k=t]", el).value, w = parseFloat(U.$("[data-k=wt]", el).value), L = [];
        const T = {
          "1": ["Onset before 1 year: severe hypoglycaemia, lactic acidosis, big liver; later short stature, high triglycerides and uric acid, kidney disease, liver adenomas; type Ib adds neutropenia and infections (Merck).", "Uncooked cornstarch every 4–6 hours or lactose-free formula with maltodextrin; night feeds are important; restrict fructose and galactose; allopurinol for high uric acid; G-CSF for Ib neutropenia (Merck)."],
          "2": ["Infantile: cardiomyopathy with heart failure, severe floppiness, big tongue; later forms: progressive muscle and breathing weakness (Merck).", "Enzyme replacement (alglucosidase alfa) for symptomatic patients — specialist centre (Merck)."],
          "3": ["Infancy/childhood: big liver, hypoglycaemia; muscle involvement in IIIa (Merck).", "Uncooked cornstarch and frequent feeds; high-protein diet (Merck)."],
          "5": ["Adolescence/early adulthood: exercise intolerance, muscle cramps, rhabdomyolysis (Merck).", "Carbohydrate before exercise; high-protein diet; severe cramps can mean rhabdomyolysis (Merck)."],
          "6": ["Milder: growth delay, big liver, hypoglycaemia, ketosis; improves with age (Merck).", "Uncooked cornstarch to keep glucose normal (Merck)."],
          "0": ["Fasting hypoglycaemia with ketosis, often after stopping night feeds or with illness (Merck).", "Frequent protein-rich meals; uncooked cornstarch at bedtime (Merck)."]
        }[t];
        L.push("<b>Features:</b> " + T[0]); L.push("<b>Care:</b> " + T[1]);
        if (t === "1") {
          if (w > 0 && w < 150) L.push(`Uncooked cornstarch 1.5–2.5 g/kg every 4–6 hours = <b>${(1.5 * w).toFixed(0)}–${(2.5 * w).toFixed(0)} g per dose</b> for ${w} kg (Merck; 1 source — follow the metabolic team's plan).`);
          else if (U.$("[data-k=wt]", el).value !== "") L.push("Check the weight (0–150 kg).");
          else L.push("Enter weight to see the cornstarch range (Merck: 1.5–2.5 g/kg every 4–6 hours).");
        }
        L.push("Hepatic types: if a child cannot eat or is vomiting, check glucose urgently — hypoglycaemia can cause seizures (MedlinePlus); treat as in hypo-child.");
        L.push("Confirm type by DNA testing (Merck).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    achonplan(el, U) {
      el.innerHTML = `<h4>Achondroplasia — age-based care checklist (Middle East consensus 2026; MedlinePlus)</h4>
<div class="row">${sel("age", "Age", [["inf", "Infant (0–2 years)"], ["ch", "Child (3–12 years)"], ["ad", "Adolescent / adult"]])}</div>
<div class="checks">${chk("apn", "Pauses in breathing / snoring in sleep")}${chk("weak", "Floppiness, weakness, or loss of motor skills")}${chk("head", "Head growing fast across centiles")}${chk("ear", "Recurrent ear infections or poor hearing")}${chk("legs", "Leg pain, numbness or weakness on walking")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const a = U.$("[data-k=age]", el).value, g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        if (g("apn") || g("weak")) L.push("<b>Possible foramen magnum compression — urgent MRI of the craniocervical junction and sleep study; refer to neurosurgery</b> (MedlinePlus; consensus 2026).");
        if (g("head")) L.push("<b>Fast head growth — assess for hydrocephalus</b> (MedlinePlus).");
        if (a === "inf") {
          L.push("Routine MRI of the craniocervical junction in early infancy and a sleep study (polysomnography) where available (consensus 2026).");
          L.push("Growth (height, weight, head circumference) every 3–6 months on achondroplasia-specific charts (consensus 2026).");
        } else if (a === "ch") {
          L.push("Growth every 3–6 months on achondroplasia charts; watch weight — obesity is common (consensus 2026; MedlinePlus).");
          L.push("Bowed legs and lumbar lordosis develop in childhood (MedlinePlus); orthopaedic correction of leg deformity when indicated (consensus 2026).");
        } else L.push("Spinal stenosis is a potentially serious complication with age — ask about back pain and leg symptoms (MedlinePlus).");
        if (g("ear") || a !== "ad") L.push("Ear infections are common — hearing checks and ENT review (MedlinePlus; consensus 2026).");
        if (g("legs")) L.push("<b>Possible spinal stenosis — refer for spinal assessment</b> (MedlinePlus).");
        if (a !== "ad") L.push("Vosoritide (injection) can be considered in eligible children from birth or 4 months where approved (consensus 2026) — not on the NEML 2025; specialist decision.");
        L.push("Intelligence is usually normal — support normal schooling (MedlinePlus).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    ancheck(el, U) {
      el.innerHTML = `<h4>Dark velvety skin folds: what to look for (DermNet; AAD)</h4>
<div class="checks">${chk("ob", "Overweight / obesity")}${chk("drug", "On systemic glucocorticoids or oral contraceptives")}${chk("pcos", "Irregular periods, excess hair (PCOS?)")}${chk("rapid", "Sudden onset, rapid spread, or itching")}${chk("muc", "Mouth/lips involved, or thick velvety palms (tripe palms)")}${chk("wl", "Weight loss, or older and not obese")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        const mal = g("rapid") || g("muc") || g("wl");
        if (mal) L.push("<b>Red flags for malignant acanthosis nigricans — look for internal cancer, especially stomach (gastric adenocarcinoma ~60%); tripe palms carry a 90% cancer association</b> (DermNet). Upper GI endoscopy and full examination.");
        if (g("ob") || !mal) {
          L.push("Usual cause is insulin resistance: check fasting glucose or HbA1c, lipids and blood pressure (DermNet; AAD — AN can be a warning sign of pre-diabetes). In a US study people with AN had type 2 diabetes about twice as often (35.4% vs 17.6%) (DermNet).");
          L.push("Treatment is weight loss, healthy diet and exercise; metformin can lower insulin and modestly improve the skin (DermNet).");
        }
        if (!mal) L.push("If pre-diabetes is not the cause, think of thyroid or adrenal disease (AAD) — see cushing-syndrome.");
        if (g("drug")) L.push("Drug-associated — review the medicine with the prescriber (DermNet).");
        if (g("pcos")) L.push("Assess for polycystic ovary syndrome (DermNet) — see pcos-adult.");
        L.push("Treating the underlying cause can improve the skin (DermNet).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    }
  });
})();
