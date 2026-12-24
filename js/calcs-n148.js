/* Calculators for batch N-148 (22 Dec 2026, session fac334e4): abdtrauma, chesttrauma, gurdfes, hipdisl, oesperf.
   Sources as named on each page: trauma guidelines via search (unstable + positive FAST or peritonitis → laparotomy; stable → CT;
   Bhutan STG §1.5.3 impaled object, tetanus, pelvic binder; TXA within 3 h); chest trauma (ATOM-FC; massive haemothorax > 1500 mL or
   > 200 mL/h for 2–4 h; STG §1.5.2 three-sided dressing, needle decompression, transfer); Gurd criteria (≥ 1 major + ≥ 4 minor);
   Merck hip dislocation (reduce within 6 h; femoral neck fracture contraindicates closed reduction); oesophageal perforation reviews
   (Mackler triad; CT with oral contrast; > 24 h worse). */
(function () {
  const sel = (k, t, o) => `<label>${t}<select data-k="${k}">${o.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>`;
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  const num = (k, t, ph) => `<label>${t}<input type="number" inputmode="decimal" data-k="${k}" placeholder="${ph}"></label>`;
  const ul = L => `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
  const wire = (el, go) => { el.addEventListener("input", go); el.addEventListener("change", go); go(); };

  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

    abdtrauma(el, U) {
      el.innerHTML = `<h4>Abdominal trauma — theatre, CT or observe?</h4>
<div class="row">${num("sbp", "Systolic BP (after 1–2 L / blood)", "e.g. 84")}${num("hr", "Heart rate", "e.g. 128")}${num("hrs", "Hours since injury", "e.g. 2")}</div>
<div class="checks">${chk("fast", "FAST positive (free fluid)")}${chk("perit", "Peritonitis (rigid, guarding)")}${chk("pen", "Penetrating wound / gunshot")}${chk("evisc", "Evisceration or impaled object")}${chk("belt", "Seat-belt / handlebar bruise")}${chk("pelvis", "Pelvic pain or unstable pelvis")}${chk("preg", "Pregnant")}${chk("ct", "CT available on site")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => parseFloat(U.$(`[data-k=${k}]`, el).value), g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        const sbp = v("sbp"), hr = v("hr"), hrs = v("hrs");
        if ((!isNaN(sbp) && (sbp < 30 || sbp > 250)) || (!isNaN(hr) && (hr < 20 || hr > 250))) { out.innerHTML = ul(["Check the vital signs."]); return; }
        const unstable = (!isNaN(sbp) && sbp < 90) || (!isNaN(hr) && hr > 120);
        if (unstable && g("fast")) L.push("<b>Unstable with blood in the abdomen → laparotomy now</b> (haemorrhage control within 1 hour); do not go to CT.");
        else if (unstable) L.push("<b>Unstable</b>: repeat FAST and look for bleeding in chest, pelvis, long bones and outside; blood and surgeon now.");
        if (g("perit") || g("evisc") || g("pen")) L.push("Peritonitis, evisceration, impaled object or penetrating/gunshot wound → <b>laparotomy</b>; leave an impaled object in place and stabilise it (STG).");
        if (!unstable && !g("perit") && !g("evisc") && !g("pen")) L.push(g("ct") ? "Stable: <b>CT abdomen with contrast</b>, then non-operative care if solid-organ injury and surgeon/blood on site." : "Stable without CT: surgeon review, serial examination and repeat FAST/Hb; transfer to a CT/surgical centre.");
        if (g("belt")) L.push("Seat-belt/handlebar sign: risk of bowel, mesentery, pancreas and lumbar spine injury — repeat examination; CT.");
        if (g("pelvis")) L.push("Pelvic binder now and leave it on, including for laparotomy (STG; trauma guideline).");
        if (g("preg")) L.push("Pregnancy: left uterine displacement, fetal monitoring, watch for abruption and preterm labour, anti-D if Rh-negative (STG).");
        if (isNaN(hrs) || hrs <= 3) L.push("Bleeding within 3 h of injury: <b>tranexamic acid 1 g IV over 10 min, then 1 g over 8 h</b>."); else L.push("More than 3 h since injury: tranexamic acid no longer recommended (CRASH-2 timing).");
        L.push("Tetanus prophylaxis for wounds; antibiotics for penetrating or bowel injury (expert).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    chesttrauma(el, U) {
      el.innerHTML = `<h4>Chest trauma — which killer?</h4>
<div class="row">${num("sbp", "Systolic BP", "e.g. 80")}${num("spo2", "SpO₂ %", "e.g. 86")}${num("drain", "Initial drain blood (mL)", "e.g. 1600")}${num("rate", "Ongoing drain mL/hour", "e.g. 250")}</div>
<div class="checks">${chk("absent", "Absent breath sounds one side")}${chk("jvp", "Distended neck veins")}${chk("suck", "Sucking chest wound")}${chk("para", "Paradoxical segment")}${chk("dull", "Dull to percussion one side")}${chk("muff", "Muffled heart sounds / pericardial fluid on eFAST")}${chk("stridor", "Stridor or large air leak / surgical emphysema")}${chk("arrest", "Peri-arrest")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => parseFloat(U.$(`[data-k=${k}]`, el).value), g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        const sbp = v("sbp"), spo2 = v("spo2"), dr = v("drain"), rt = v("rate");
        if ((!isNaN(spo2) && (spo2 < 30 || spo2 > 100)) || (!isNaN(dr) && dr < 0) || (!isNaN(rt) && rt < 0)) { out.innerHTML = ul(["Check the numbers."]); return; }
        if (g("stridor")) L.push("Possible airway/tracheobronchial injury — secure airway with the most experienced person.");
        if (g("absent") && (g("jvp") || (!isNaN(sbp) && sbp < 90) || (!isNaN(spo2) && spo2 < 90)) && !g("dull")) L.push(`<b>Tension pneumothorax</b> — decompress now (${g("arrest") ? "finger thoracostomy preferred in peri-arrest" : "needle or finger thoracostomy"}), then chest drain. Do not wait for X-ray.`);
        if (g("suck")) L.push("<b>Open pneumothorax</b> — three-sided occlusive dressing (STG), chest drain through a separate incision.");
        if ((!isNaN(dr) && dr >= 1500) || (!isNaN(rt) && rt > 200)) L.push("<b>Massive haemothorax</b> (> 1500 mL or > 200 mL/h) — blood, keep the drain open, surgeon for thoracotomy/transfer.");
        else if (g("dull")) L.push("Haemothorax — large-bore chest drain 4th–5th ICS mid-axillary line; measure output.");
        if (g("para")) L.push("<b>Flail chest</b> — oxygen, strong analgesia (block), physiotherapy; ventilation if tiring or hypoxic.");
        if (g("muff") || (g("jvp") && !g("absent"))) L.push("<b>Cardiac tamponade</b> likely (shock + raised JVP + equal air entry) — surgeon, pericardiocentesis as a bridge if arresting.");
        if (!L.length) L.push("No primary-survey killer ticked: oxygen, analgesia, chest X-ray/eFAST, CBC and cross-match (STG); look for rib fractures and contusion.");
        L.push("Transfer all significant chest injuries to a centre with advanced airway and ventilation (STG §1.5.2).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    gurdfes(el, U) {
      el.innerHTML = `<h4>Fat embolism — Gurd criteria</h4>
<p class="note">Major</p><div class="checks">${chk("m1", "Respiratory insufficiency / hypoxia")}${chk("m2", "Cerebral signs (confusion, drowsiness) not from head injury")}${chk("m3", "Petechial rash (axilla, chest, conjunctiva)")}</div>
<p class="note">Minor</p><div class="checks">${chk("n1", "Tachycardia > 110")}${chk("n2", "Fever > 38.5 °C")}${chk("n3", "Retinal changes (fat/petechiae)")}${chk("n4", "Jaundice")}${chk("n5", "Renal signs (oliguria, anuria)")}${chk("n6", "Anaemia")}${chk("n7", "Low platelets")}${chk("n8", "High ESR")}${chk("n9", "Fat globules in sputum/urine")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        const maj = ["m1", "m2", "m3"].filter(g).length, min = ["n1", "n2", "n3", "n4", "n5", "n6", "n7", "n8", "n9"].filter(g).length;
        L.push(`Major ${maj}/3, minor ${min}/9.`);
        L.push(maj >= 1 && min >= 4 ? "<b>Meets Gurd criteria (≥ 1 major + ≥ 4 minor) — fat embolism syndrome likely.</b>" : "Does not meet Gurd criteria — but hypoxia after a long-bone fracture still needs assessment.");
        if (g("m1")) L.push("Oxygen to SpO₂ 94–98%; ABG; ventilatory support if failing; ICU review.");
        if (g("m2")) L.push("CT head to exclude bleeding; MRI may show 'starfield' lesions.");
        L.push("Exclude pulmonary embolism, pneumonia, sepsis; stabilise/fix the fracture early; no proven drug (steroids not routine).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    hipdisl(el, U) {
      el.innerHTML = `<h4>Traumatic hip dislocation</h4>
<div class="row">${num("h", "Hours since injury", "e.g. 3")}${num("tr", "Hours to reach orthopaedics", "e.g. 5")}${sel("t", "Direction", [["post", "Posterior (short, flexed, adducted, IR)"], ["ant", "Anterior (abducted, ER)"]])}</div>
<div class="checks">${chk("neck", "Femoral neck fracture on X-ray")}${chk("acet", "Acetabular fracture")}${chk("sci", "Foot drop / numb foot (sciatic)")}${chk("skill", "Trained doctor and sedation available here")}${chk("knee", "Knee injury")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => parseFloat(U.$(`[data-k=${k}]`, el).value), g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        const h = v("h"), tr = v("tr");
        if ((!isNaN(h) && (h < 0 || h > 500)) || (!isNaN(tr) && (tr < 0 || tr > 100))) { out.innerHTML = ul(["Check the hours."]); return; }
        if (g("neck")) { L.push("<b>Femoral neck fracture — do NOT attempt closed reduction</b>; urgent orthopaedic surgery."); }
        else {
          const total = (isNaN(h) ? 0 : h) + (isNaN(tr) ? 0 : tr);
          if (total > 6 && g("skill")) L.push(`Reaching orthopaedics would take ~${total} h (> 6 h): <b>one closed reduction attempt here</b> under procedural sedation (Allis/traction–countertraction), then transfer.`);
          else if (total > 6) L.push(`~${total} h to reduction (> 6 h raises avascular necrosis risk): fastest route to anyone who can sedate and reduce.`);
          else L.push("Reduce as soon as possible, within 6 h, under sedation or anaesthesia.");
          if (g("acet")) L.push("Acetabular fracture: discuss with orthopaedics before reduction; CT afterwards.");
        }
        if (g("sci")) L.push("Document the sciatic deficit before reduction; re-examine after.");
        if (g("knee")) L.push("Knee injury present — avoid using the knee as a lever where possible; image.");
        L.push("After reduction: check stability, neurovascular exam, X-ray and CT; look for other injuries (most crash patients have them).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    oesperf(el, U) {
      el.innerHTML = `<h4>Could this be oesophageal perforation?</h4>
<div class="row">${num("h", "Hours since symptoms began", "e.g. 10")}</div>
<div class="checks">${chk("vom", "Forceful vomiting/retching before pain")}${chk("endo", "Recent endoscopy or dilatation")}${chk("fb", "Swallowed bone / foreign body")}${chk("pain", "Severe chest, back or epigastric pain")}${chk("emph", "Surgical emphysema in neck/chest")}${chk("cxr", "Pneumomediastinum or left effusion on X-ray")}${chk("shock", "Shock or sepsis")}${chk("ecg", "ECG and troponin normal")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => parseFloat(U.$(`[data-k=${k}]`, el).value), g = k => U.$(`[data-k=${k}]`, el).checked, L = [], h = v("h");
        if (!isNaN(h) && (h < 0 || h > 1000)) { out.innerHTML = ul(["Check the hours."]); return; }
        const trig = g("vom") || g("endo") || g("fb"), sign = g("emph") || g("cxr");
        if (g("vom") && g("pain") && g("emph")) L.push("Mackler triad present (seen in only ~14%) — <b>high suspicion</b>.");
        if (trig && (g("pain") || sign)) L.push("<b>Suspect perforation</b>: nil by mouth, IV fluids, IV antibiotics and PPI, <b>CT chest/upper abdomen with oral (water-soluble) contrast</b>, surgeon the same day.");
        else if (sign) L.push("Air in mediastinum/neck without clear trigger — still CT with oral contrast.");
        else L.push("Low suspicion from what is ticked — consider MI, dissection, ulcer, pancreatitis.");
        if (!g("ecg") && g("pain")) L.push("Do ECG and troponin — exclude myocardial infarction (and consider aortic dissection).");
        if (g("shock")) L.push("Sepsis: resuscitate, blood cultures, broad-spectrum antibiotics now.");
        if (!isNaN(h) && h > 24) L.push("<b>> 24 h</b>: leak and mortality much higher — urgent specialist surgical referral.");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    }
  });
})();
