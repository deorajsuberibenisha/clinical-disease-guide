/* Calculators for batch N-173 (23 Dec 2026): cadasilcheck, faodcheck, opcheck, fdcheck2, hoardcheck.
   Sources as named on each page: GeneReviews CADASIL; BIMDG MCADD emergency guideline and fasting limits (Patient.info);
   GeneReviews/OJRD osteopetrosis; MSD factitious disorder; Merck hoarding / HOMES. Educational rule summaries. */
(function () {
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  const num = (k, t, ph) => `<label>${t}<input type="number" inputmode="decimal" data-k="${k}" placeholder="${ph}"></label>`;
  const ul = L => `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
  const build = (el, U, title, nums, checks, fn) => {
    el.innerHTML = `<h4>${title}</h4>${nums.length ? `<div class="row">${nums.map(a => num(...a)).join("")}</div>` : ""}<div class="checks">${checks.map(a => chk(...a)).join("")}</div><div class="out" aria-live="polite"></div>`;
    const out = U.$(".out", el), v = k => parseFloat(U.$(`[data-k=${k}]`, el).value), g = k => U.$(`[data-k=${k}]`, el).checked;
    const go = () => { const r = fn(v, g); out.innerHTML = ul(r === null ? ["Check values."] : r); };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  };

  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

    cadasilcheck(el, U) {
      build(el, U, "CADASIL suspicion", [["age", "Age at first stroke/TIA (years)", "e.g. 45"]],
        [["mig", "Migraine with aura"], ["lac", "Lacunar stroke/TIA"], ["fam", "First-degree relative with early stroke/dementia/migraine with aura"], ["temp", "MRI white matter lesions in anterior temporal poles"], ["ext", "MRI external capsule involvement"], ["mood", "Mood disorder / apathy"], ["cog", "Executive cognitive decline"], ["vrf", "Major vascular risk factors (long-standing hypertension, diabetes, smoking)"], ["notch", "NOTCH3 pathogenic variant confirmed"]],
        (v, g) => {
          const a = v("age"), L = [];
          if (!isNaN(a) && (a < 5 || a > 100)) return null;
          if (g("notch")) return ["<b>CADASIL confirmed</b>: vascular risk control, stop smoking, antiplatelet after ischaemic events, avoid anticoagulants unless strongly indicated; mood/cognitive support; genetic counselling for relatives."];
          let s = 0; ["mig", "lac", "fam", "mood", "cog"].forEach(k => g(k) && s++); if (g("temp")) s += 2; if (g("ext")) s += 1; if (!isNaN(a) && a < 55 && g("lac")) s++;
          if (!s) return ["Tick features."];
          const hi = g("temp") || (g("fam") && g("lac") && (!g("vrf") || (!isNaN(a) && a < 55)));
          L.push(hi ? "<b>High suspicion of CADASIL</b> — NOTCH3 testing after genetic counselling (skin biopsy if inconclusive)." : s >= 3 ? "Moderate suspicion — MRI review for temporal pole/external capsule lesions; consider NOTCH3." : "Low suspicion — consider sporadic small-vessel disease and other causes of young stroke.");
          if (g("vrf") && !g("temp")) L.push("Vascular risk factors present: sporadic hypertensive small-vessel disease is more likely unless family history/MRI pattern strong.");
          L.push("Regardless: control BP, lipids, glucose; stop smoking.");
          return L;
        });
    },

    faodcheck(el, U) {
      build(el, U, "FAOD emergency checker", [["age", "Age (months)", "e.g. 14"], ["glu", "Blood glucose (mmol/L)", "e.g. 2.5"], ["ket", "Blood ketones (mmol/L)", "e.g. 0.3"], ["fast", "Hours since last feed", "e.g. 9"]],
        [["known", "Known FAOD (MCAD/VLCAD/LCHAD)"], ["vomit", "Vomiting / unable to take emergency feeds"], ["drowsy", "Drowsy, floppy or seizures"], ["ill", "Intercurrent illness / fever"], ["muscle", "Muscle pain / dark urine"]],
        (v, g) => {
          const a = v("age"), gl = v("glu"), k = v("ket"), f = v("fast"), L = [];
          if ((!isNaN(a) && (a < 0 || a > 1200)) || (!isNaN(gl) && (gl < 0 || gl > 40)) || (!isNaN(k) && (k < 0 || k > 10)) || (!isNaN(f) && (f < 0 || f > 72))) return null;
          if (!isNaN(gl) && gl < 2.6) {
            L.push(`<b>Hypoglycaemia (${gl} mmol/L)</b>: take critical sample if possible, then IV 10% dextrose (2 mL/kg bolus) and maintenance 10% dextrose with electrolytes.`);
            if (!isNaN(k) && k < 1.0) L.push("Low ketones during hypoglycaemia: <b>hypoketotic — suspect FAOD or hyperinsulinism</b>; send acylcarnitines, free fatty acids, insulin.");
            else if (!isNaN(k)) L.push("Ketones raised: ketotic hypoglycaemia more likely, but check acylcarnitines if severe/recurrent.");
          }
          if (g("known")) {
            if (g("vomit") || g("drowsy")) L.push("<b>Known FAOD + vomiting/drowsy: hospital now — IV 10% dextrose</b>; do not wait for hypoglycaemia.");
            else if (g("ill")) L.push("Known FAOD + illness: start <b>oral emergency regimen</b> (glucose polymer, every 2–3 h, day and night); go to hospital if not tolerated.");
            if (!isNaN(a) && !isNaN(f)) { const lim = a < 6 ? 4 : a < 12 ? 8 : a < 24 ? 10 : 12; if (f >= lim) L.push(`Fasted ${f} h — exceeds safe limit (~${lim} h for age): give carbohydrate now.`); }
          }
          if (g("muscle")) L.push("Muscle pain/dark urine: check CK (rhabdomyolysis — long-chain FAOD/CPT2); IV fluids with dextrose.");
          if (g("drowsy") && !g("known")) L.push("Encephalopathy: also check ammonia, lactate, gas.");
          if (!L.length) L.push("Enter glucose/ketones or tick context.");
          return L;
        });
    },

    opcheck(el, U) {
      build(el, U, "Osteopetrosis checker", [["age", "Age (years)", "e.g. 0.5"], ["ca", "Calcium (mmol/L)", "e.g. 2.0"]],
        [["dense", "Diffusely dense bones on X-ray"], ["cyto", "Anaemia / thrombocytopenia / pancytopenia"], ["hsm", "Hepatosplenomegaly"], ["vis", "Nystagmus / visual loss"], ["hear", "Hearing loss / facial palsy"], ["frac", "Fractures"], ["jaw", "Jaw swelling/discharge (osteomyelitis)"], ["rta", "Renal tubular acidosis / cerebral calcification"], ["fam", "Parents consanguineous / affected sibling"]],
        (v, g) => {
          const a = v("age"), c = v("ca"), L = [];
          if ((!isNaN(a) && (a < 0 || a > 100)) || (!isNaN(c) && (c < 0.5 || c > 4))) return null;
          if (!g("dense")) return ["Osteopetrosis needs generalised increased bone density on X-ray — tick if present."];
          const infant = !isNaN(a) && a < 3;
          if (g("rta")) L.push("<b>Carbonic anhydrase II deficiency</b> (osteopetrosis + RTA + cerebral calcification).");
          if ((infant && (g("cyto") || g("hsm") || g("vis"))) || (g("cyto") && g("vis"))) L.push("<b>Autosomal recessive (infantile) osteopetrosis likely — urgent HSCT referral</b> before irreversible cranial nerve damage; genetic testing (TCIRG1, CLCN7…).");
          else if (!isNaN(a) && a >= 10 && !g("cyto")) L.push("<b>Autosomal dominant osteopetrosis (Albers-Schönberg) likely</b> — supportive care, normal life expectancy.");
          else L.push("Intermediate form possible — haematology and genetics review.");
          if (!isNaN(c) && c < 2.1) L.push("<b>Hypocalcaemia</b>: calcium supplementation (IV calcium gluconate if seizures).");
          if (g("cyto")) L.push("Cytopenias: transfusion support, infection prophylaxis/antibiotics.");
          if (g("vis") || g("hear")) L.push("Cranial nerve involvement: urgent ophthalmology (VEP) and audiology; consider decompression.");
          if (g("jaw")) L.push("Jaw osteomyelitis: antibiotics, maxillofacial surgery, meticulous dental care.");
          if (g("frac")) L.push("Fractures: orthopaedic planning (brittle, hard bone; slow healing).");
          if (g("fam")) L.push("Genetic counselling (recessive recurrence 25%).");
          return L;
        });
    },

    fdcheck2(el, U) {
      build(el, U, "Fabricated illness concern tool", [],
        [["child", "Victim is a child or dependent adult"], ["unobs", "Symptoms/signs only when patient or carer unobserved"], ["incons", "Findings inconsistent with any known disease"], ["labs", "Impossible lab results (e.g. high insulin, low C-peptide; mixed-organism cultures)"], ["many", "Multiple hospitals / missing records"], ["proc", "Eager for invasive procedures"], ["gain", "Clear external gain (money, leave, avoiding court)"], ["hcw", "Healthcare knowledge/work"], ["harm", "Immediate risk of serious harm"]],
        (v, g) => {
          const L = [], n = ["unobs", "incons", "labs", "many", "proc", "hcw"].filter(g).length;
          if (!n && !g("child") && !g("gain") && !g("harm")) return ["Tick features."];
          if (g("child")) {
            L.push("<b>Possible fabricated or induced illness (FDIA) — safeguarding</b>: inform child protection lead/paediatric safeguarding team now; do not confront carer if this could increase risk.");
            if (g("harm")) L.push("<b>Immediate danger: keep the child in a safe place (admit) and involve authorities/police as per local procedure</b>.");
            L.push("Document observations objectively; secure samples; coordinate a single responsible consultant.");
            return L;
          }
          if (g("gain")) L.push("Clear external gain suggests <b>malingering</b> rather than factitious disorder (still exclude genuine disease).");
          if (n >= 2) L.push("<b>Factitious disorder imposed on self possible</b>: exclude genuine disease, gather all records, MDT meeting.");
          else if (n === 1) L.push("Single feature — keep an open mind; exclude genuine disease.");
          if (g("labs")) L.push("Lab evidence of induced illness: secure samples, confirm with laboratory.");
          if (n >= 1) L.push("Present concerns supportively with facts, without accusation; offer psychiatric assessment; avoid unnecessary procedures; screen for depression/suicide risk.");
          if (g("harm")) L.push("Immediate risk to self: ensure safety, consider mental health assessment.");
          return L;
        });
    },

    hoardcheck(el, U) {
      build(el, U, "Hoarding risk (HOMES-style) tool", [["cir", "Clutter Image Rating (1–9), worst room", "e.g. 5"]],
        [["exits", "Exits or hallways blocked"], ["fire", "Items near heaters, stove or open fire / no smoke alarm"], ["falls", "Falls or trip hazards"], ["kitchen", "Cannot use kitchen/bathroom/bed"], ["squalor", "Rotting food, pests, faeces"], ["struct", "Structural damage, no water/electricity"], ["dep", "Children, dependent adults or many animals at home"], ["cog", "Cognitive impairment suspected"], ["mood", "Depression or suicidal thoughts"], ["insight", "Poor insight / refuses help"]],
        (v, g) => {
          const c = v("cir"), L = [];
          if (!isNaN(c) && (c < 1 || c > 9)) return null;
          let r = 0; ["exits", "fire", "struct", "squalor", "dep"].forEach(k => g(k) && (r += 2)); ["falls", "kitchen", "cog", "mood"].forEach(k => g(k) && r++); if (!isNaN(c)) r += c >= 7 ? 3 : c >= 4 ? 1 : 0;
          if (!r && !g("insight")) return ["Tick findings or enter clutter rating."];
          L.push(`Risk: <b>${r >= 8 ? "high" : r >= 4 ? "moderate" : "low"}</b>${!isNaN(c) ? ` (clutter rating ${c}${c >= 4 ? " — clinically significant" : ""})` : ""}.`);
          if (g("exits") || g("fire")) L.push("<b>Fire safety now</b>: clear exits, move items from heat sources, smoke alarm, fire service home check.");
          if (g("dep")) L.push("<b>Children/dependants/animals at risk</b>: safeguarding or animal welfare referral.");
          if (g("squalor") || g("struct")) L.push("Squalor/structural risk: environmental health and social services (multi-agency).");
          if (g("cog")) L.push("Screen cognition (dementia, especially frontotemporal); assess capacity for home decisions.");
          if (g("mood")) L.push("Assess depression and suicide risk; treat.");
          L.push(g("insight") ? "Poor insight: motivational interviewing, harm reduction first; avoid forced clean-out unless immediate danger." : "Offer CBT for hoarding (CREST in older adults); regular home follow-up.");
          return L;
        });
    }
  });
})();
