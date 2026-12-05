/* New-disease batch N-36 calculators (5 Dec 2026). File: js/calcs-n36.js — sboplan, keloidplan, melasmaplan, hiccupplan, chestwall.
   sboplan: Merck intestinal obstruction (2026) + Bologna ASBO guidelines 2013/2017. keloidplan: Merck keloids + Walsh Syst Rev 2023.
   melasmaplan: Merck hyperpigmentation (2026) + Indian pigmentary expert consensus 2017. hiccupplan: Merck hiccups + Chang & Lu 2012 +
   Zhang 2014 baclofen RCT. chestwall: Bösner 2010 Marburg Heart Score (CMAJ) + Verdon 2007 chest wall syndrome + Merck chest pain. */
(function () {
  const sel = (k, t, o) => `<label>${t}<select data-k="${k}">${o.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>`;
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  const num = (k, t, ph) => `<label>${t}<input type="number" inputmode="decimal" data-k="${k}" placeholder="${ph}"></label>`;
  const ul = L => `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

  sboplan(el, U) {
    el.innerHTML = `<h4>Bowel obstruction: operate now or trial? (Merck 2026; Bologna ASBO)</h4><div class="row">${sel("site", "Level", [["sb", "Small bowel"], ["lb", "Large bowel"], ["vol", "Sigmoid volvulus (coffee bean)"]])}${num("h", "Hours of non-operative care so far", "e.g. 24")}</div><div class="checks" style="margin-top:8px">${chk("str", "Constant pain, tenderness, guarding or peritonism")}${chk("sys", "Fever, tachycardia, shock, rising lactate or acidosis")}${chk("hern", "Irreducible tender hernia")}${chk("adh", "Previous abdominal surgery (adhesions likely)")}${chk("comp", "Complete obstruction (no flatus) on CT/X-ray")}${chk("cont", "Water-soluble contrast reached colon within 24 h")}${chk("gang", "Dark or bloody rectal tube output / mucosal necrosis on scope")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, site = g("site").value, out = U.$(".out", el);
      const hv = g("h").value, h = hv === "" ? 0 : parseFloat(hv);
      if (isNaN(h) || h < 0 || h > 500) { out.innerHTML = "<p style='margin:0'>Enter hours between 0 and 500.</p>"; return; }
      const L = ["Everyone: nil by mouth, IV saline/Ringer's, NG tube on free drainage, urinary catheter, electrolytes (replace K⁺), lactate; surgeon involved now."];
      const danger = c("str") || c("sys") || c("hern");
      if (danger) {
        L.push("<b>Suspected strangulation / peritonitis / obstructed hernia → antibiotics (ceftriaxone + metronidazole) and surgery now</b> (Merck). Resuscitate first — delay of 2–3 h at most.");
      } else if (site === "vol") {
        L.push(c("gang") ? "<b>Gangrene suspected → laparotomy and resection.</b>" : "<b>Decompress</b> with sigmoidoscope or rectal tube; plan resection within days — without it recurrence is almost certain (Merck).");
      } else if (site === "lb") {
        L.push("Large-bowel obstruction: CT for cause (cancer, diverticulitis, volvulus); caecum ≥ 13 cm = high perforation risk; surgical plan (resection ± stoma); faecal impaction → digital removal and enemas.");
      } else if (!c("adh")) {
        L.push("<b>No previous surgery and no hernia</b>: adhesions unlikely — suspect tumour or other lesion; CT and early surgery.");
      } else {
        if (c("cont")) L.push("Contrast in colon within 24 h predicts resolution — <b>continue non-operative care</b>, start diet when flatus and pain settle (Bologna).");
        else if (h >= 72) L.push("<b>72 h of non-operative care without resolution → surgery</b> (Bologna).");
        else L.push(`Adhesive SBO without danger signs: <b>non-operative trial up to 72 h</b> (${Math.max(0, 72 - h)} h left). Give water-soluble contrast 50–150 mL orally/NG and X-ray at about 24 h; re-examine every few hours.`);
        if (c("comp") && !c("cont")) L.push("Complete obstruction: lower threshold for surgery; Merck favours early laparotomy for complete SBO.");
      }
      L.push("Operate at any time if pain becomes constant, tenderness or fever develops, or lactate rises.");
      out.innerHTML = ul(L);
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  },

  keloidplan(el, U) {
    el.innerHTML = `<h4>Raised scar: plan (Merck 2026; Syst Rev 2023)</h4><div class="row">${sel("t", "Scar type", [["k", "Keloid (beyond wound edge)"], ["h", "Hypertrophic (within wound)"]])}${sel("site", "Site", [["ear", "Earlobe"], ["face", "Face"], ["trunk", "Chest, shoulder, back"], ["joint", "Over a joint / burn"]])}</div><div class="checks" style="margin-top:8px">${chk("wants", "Wants surgical removal")}${chk("child", "Child")}${chk("preg", "Pregnant")}${chk("atyp", "No injury history, fast growth, ulcer or bleeding")}${chk("itch", "Itch or pain")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, t = g("t").value, site = g("site").value, out = U.$(".out", el);
      const L = [];
      if (c("atyp")) L.push("<b>Atypical — biopsy first</b> (dermatofibrosarcoma, Marjolin ulcer/SCC in a burn scar).");
      L.push("Silicone gel or sheet daily for months; pressure where possible" + (site === "ear" ? " (pressure earring)" : site === "joint" ? " (pressure garment, physiotherapy against contracture)" : "") + ".");
      if (c("preg")) L.push("Pregnancy: defer injections and surgery; silicone only.");
      else if (t === "h" && !c("itch")) L.push("Hypertrophic scar often improves over 1–2 years; steroid injection only if thick, itchy or not improving.");
      else L.push(`Intralesional triamcinolone ${site === "face" ? "10 mg/mL (dilute) on the face" : "10–40 mg/mL (40 mg/mL for thick keloids)"} into the scar every 4 weeks until flat — watch for thinning and pale skin${c("child") ? "; topical anaesthetic first in a child" : ""}.`);
      if (c("wants")) L.push(t === "k" ? "Excision <b>only with</b> steroid injections before and after (± pressure, imiquimod) by a specialist — excision alone recurs, often larger." : "Hypertrophic scar revision after 12 months if still a problem; silicone afterwards.");
      if (t === "k" && site === "trunk" && !c("wants")) L.push("Chest/shoulder keloids: avoid excision (high tension, high recurrence); treat acne; injections + silicone.");
      out.innerHTML = ul(L);
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  },

  melasmaplan(el, U) {
    el.innerHTML = `<h4>Melasma: safe plan (Merck 2026; Indian consensus 2017)</h4><div class="row">${sel("st", "Status", [["n", "Not pregnant, not breastfeeding"], ["p", "Pregnant"], ["b", "Breastfeeding"]])}${sel("ph", "Stage", [["new", "Starting treatment"], ["8w", "Finished 8 weeks of cream"], ["rel", "Relapse after treatment"]])}</div><div class="checks" style="margin-top:8px">${chk("ster", "Using a steroid or 'fairness' cream")}${chk("ocp", "On combined pill")}${chk("thy", "Thyroid symptoms or goitre")}${chk("clot", "Past clot, smoker on pill, or clotting disorder")}${chk("derm", "Dermal (blue-grey, ill-defined) pattern")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, st = g("st").value, ph = g("ph").value, out = U.$(".out", el);
      const L = ["<b>Daily broad-spectrum SPF 50 tinted sunscreen</b>, reapplied outdoors; hat; avoid midday sun — essential at every stage."];
      if (c("ster")) L.push("Stop steroid/fairness creams (taper if long use); check for thin skin, acne, telangiectasia.");
      if (c("ocp")) L.push("Discuss switching from the combined pill to a non-oestrogen method.");
      if (c("thy")) L.push("Check thyroid function.");
      if (st !== "n") {
        L.push("Pregnant/breastfeeding: <b>no hydroquinone, tretinoin or tranexamic acid</b>; azelaic acid 15–20% is safe (Merck); many fade after delivery.");
      } else if (ph === "new") {
        L.push("Triple combination cream (hydroquinone 4% + tretinoin 0.05% + fluocinolone 0.01%) thin layer at night for about <b>8 weeks</b> — pregnancy test first; or hydroquinone 2–4% alone if triple not available.");
      } else if (ph === "8w") {
        L.push("Taper to 2–3 nights a week or switch to azelaic acid/hydroquinone 2% maintenance; <b>do not use triple cream daily beyond 6 months</b> (atrophy, telangiectasia).");
      } else {
        L.push("Relapse: re-check sunscreen use (tinted, daily, year-round); restart a short course, then maintenance azelaic acid.");
        if (!c("clot")) L.push("Severe or resistant: dermatologist may add oral tranexamic acid 250 mg twice daily for 8–12 weeks (off-label).");
      }
      if (c("clot") && st === "n") L.push("<b>Avoid oral tranexamic acid</b> (clot risk).");
      if (c("derm")) L.push("Dermal pigment responds poorly to creams — set realistic expectations.");
      out.innerHTML = ul(L);
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  },

  hiccupplan(el, U) {
    el.innerHTML = `<h4>Hiccups: work-up and treatment (Merck 2026)</h4><div class="row">${num("d", "Duration (days)", "e.g. 3")}</div><div class="checks" style="margin-top:8px">${chk("neuro", "Neurological symptom or sign (vertigo, diplopia, numbness, dysphagia, ataxia)")}${chk("gerd", "Heartburn or swallowing problems")}${chk("surg", "Recent surgery")}${chk("ckd", "Kidney failure")}${chk("drug", "On dexamethasone, benzodiazepine, opioid or chemotherapy")}${chk("alc", "Heavy alcohol")}${chk("chest", "Cough, chest pain or fever")}${chk("severe", "Exhausted, cannot eat or sleep")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, out = U.$(".out", el);
      const dv = g("d").value, d = dv === "" ? 0 : parseFloat(dv);
      if (isNaN(d) || d < 0 || d > 3650) { out.innerHTML = "<p style='margin:0'>Enter days between 0 and 3650.</p>"; return; }
      const L = [];
      if (c("neuro")) L.push("<b>Red flag: urgent brain imaging (MRI posterior fossa)</b> — brainstem stroke or tumour.");
      const cls = d > 30 ? "Intractable (> 1 month)" : d >= 2 ? "Persistent (≥ 48 h)" : "Transient";
      L.push(`<b>${cls}.</b>`);
      if (d < 2 && !c("neuro")) {
        L.push("Reassure; manoeuvres: breath-holding, paper-bag rebreathing (never plastic), swallowing sugar, dry bread or iced water.");
      } else {
        L.push("Tests: electrolytes (Na, K, Ca), urea, creatinine, chest X-ray, ECG; then endoscopy ± pH study; MRI brain and CT chest if still unexplained.");
        if (c("gerd")) L.push("Reflux: omeprazole 20–40 mg daily (empiric PPI trial).");
        if (c("surg")) L.push("After surgery: gastric distension — NG tube; electrolytes.");
        if (c("ckd")) L.push("Kidney failure: uraemia may cause hiccups — dialysis adequacy; use <b>low-dose baclofen</b> (accumulates).");
        if (c("drug")) L.push("Review drugs: reduce or switch the likely culprit.");
        if (c("alc")) L.push("Alcohol: gastritis, liver disease, pancreatitis — check LFTs, lipase.");
        if (c("chest")) L.push("Chest cause: pneumonia, pleurisy, pericarditis — CXR, ECG.");
        L.push(`Symptom control: <b>baclofen ${c("ckd") ? "at a reduced dose (kidney failure — accumulates)" : "5–10 mg three times daily"}</b>; if fails, chlorpromazine 25–50 mg orally 3–4 times daily, or metoclopramide 10 mg three times daily, or gabapentin.`);
        if (c("severe")) L.push("Severe: chlorpromazine 25–50 mg IM or slow IV (watch BP); admit if not eating or drinking.");
        if (d > 30) L.push("Intractable: specialist referral (phrenic nerve block or stimulation as last resort).");
      }
      out.innerHTML = ul(L);
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  },

  chestwall(el, U) {
    el.innerHTML = `<h4>Marburg Heart Score (Bösner 2010) + red flags</h4><div class="checks" style="margin-top:4px">${chk("age", "Woman ≥ 65 or man ≥ 55 years")}${chk("vasc", "Known vascular disease (coronary, peripheral or cerebrovascular)")}${chk("ex", "Pain worse during exercise")}${chk("palp", "Pain NOT reproducible by palpation")}${chk("cardiac", "Patient thinks the pain is from the heart")}</div><p style="margin:8px 0 4px"><b>Red flags</b></p><div class="checks">${chk("rf1", "Abnormal vital signs, sweating, collapse or breathlessness")}${chk("rf2", "New ECG changes or raised troponin")}${chk("rf3", "Sudden pleuritic pain with low SpO₂ or leg swelling")}${chk("rf4", "Weight loss, night pain, fever or focal bony swelling")}${chk("rf5", "Band-like burning pain on one side")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, out = U.$(".out", el);
      const s = ["age", "vasc", "ex", "palp", "cardiac"].filter(c).length;
      const L = [`Marburg Heart Score <b>${s}/5</b> — ${s <= 2 ? "negative (≤ 2): coronary artery disease unlikely (NPV 97.3%, sensitivity 86.4%)" : "positive (≥ 3): coronary artery disease possible (PPV 34.9%) — ECG and cardiac assessment"}.`];
      if (c("rf1") || c("rf2")) L.push("<b>Emergency pathway</b>: ECG now, troponin, treat as possible acute coronary syndrome.");
      if (c("rf3")) L.push("<b>Possible pulmonary embolism or pneumothorax</b>: urgent assessment (see VTE/pneumothorax pages).");
      if (c("rf4")) L.push("Persistent focal bony pain with systemic features: X-ray, ESR/CRP, bone scan — TB, tumour, myeloma.");
      if (c("rf5")) L.push("Possible herpes zoster before the rash — warn and review.");
      if (s <= 2 && !["rf1", "rf2", "rf3", "rf4"].some(c)) {
        L.push(c("palp") ? "Pain is not reproducible — look for other non-cardiac causes (reflux, anxiety, lung)." : "<b>Chest wall pain likely</b>: explain, show tender point; paracetamol or NSAID 1–2 weeks, heat, reduce straining activity; return if pain becomes exertional or with breathlessness. Recurs in about half (Verdon).");
      }
      out.innerHTML = ul(L);
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }

  });
})();
