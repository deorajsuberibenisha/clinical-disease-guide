/* N-399 calculators: gvolcalc, cvolcalc, sterccalc, radpcalc, freycalc */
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
    gvolcalc(el, U) {
      build(el, U, "Gastric volvulus", [["age", "Age (years)", "e.g. 65"], ["lac", "Lactate (mmol/L)", "e.g. 2"]], [["pain", "Sudden epigastric/chest pain"], ["retch", "Unproductive retching"], ["ng", "Cannot pass nasogastric tube"], ["hernia", "Known hiatus/paraoesophageal hernia"], ["haem", "Haematemesis"], ["shock", "Shock / peritonism"], ["ct", "CT confirms volvulus"]], (v, g) => {
        const a = v("age"), l = v("lac"), L = [];
        if (!n(a) || a < 0 || a > 110 || !n(l) || l < 0 || l > 30) return null;
        const t = ["pain", "retch", "ng"].filter(k => g(k)).length;
        L.push("Borchardt triad: " + t + "/3" + (t === 3 ? " — acute gastric volvulus likely." : t ? " — keep volvulus in mind" + (g("hernia") ? " (hernia present)." : ".") : "."));
        if (g("ct") || t >= 2) L.push("IV fluids, analgesia, gentle NG decompression (do not force), ECG/troponin, urgent surgical review.");
        if (g("haem") || g("shock") || l >= 4) L.push("Ischaemia/perforation likely (" + (l >= 4 ? "lactate " + l : "clinical signs") + "): EMERGENCY theatre, broad-spectrum antibiotics.");
        else if (g("ct")) L.push("Confirmed: early surgery — reduction, hernia repair, gastropexy; endoscopic/PEG fixation if unfit.");
        else if (t >= 2) L.push("Arrange contrast CT now.");
        if (a < 16 && (t || g("ct"))) L.push("Child: look for diaphragmatic defect or wandering spleen.");
        return L;
      });
    },
    cvolcalc(el, U) {
      build(el, U, "Caecal volvulus", [["diam", "Caecal diameter on imaging (cm)", "e.g. 10"], ["lac", "Lactate (mmol/L)", "e.g. 1.8"]], [["whirl", "CT whirl sign / caecum in left upper quadrant"], ["perit", "Peritonism"], ["shock", "Shock / sepsis"], ["isch", "CT pneumatosis, portal gas or free air"], ["frail", "Very high operative risk"], ["preg", "Pregnant"]], (v, g) => {
        const d = v("diam"), l = v("lac"), L = [];
        if (!n(d) || d < 2 || d > 30 || !n(l) || l < 0 || l > 30) return null;
        if (!g("whirl")) L.push(d > 9 ? "Caecum " + d + " cm dilated: obtain contrast CT to find cause (volvulus, distal obstruction, pseudo-obstruction)." : "Caecum " + d + " cm: confirm diagnosis with contrast CT.");
        else {
          const emerg = d > 12 || g("perit") || g("shock") || g("isch") || l >= 4;
          L.push("Caecal volvulus" + (emerg ? ": EMERGENCY surgery — right hemicolectomy (ileostomy if unstable/contaminated)." : ": resuscitate, NG tube, urgent right hemicolectomy this admission."));
          if (d > 12) L.push("Caecum " + d + " cm (> 12): high perforation risk.");
          L.push("Colonoscopic detorsion rarely succeeds (~30%) — not recommended.");
          if (g("frail") && !emerg) L.push("Very high risk: detorsion ± caecopexy possible but recurrence 20–75%; senior decision.");
        }
        if (g("preg")) L.push("Pregnancy: obstetric team; MRI if CT avoided.");
        return L;
      });
    },
    sterccalc(el, U) {
      build(el, U, "Stercoral colitis", [["age", "Age (years)", "e.g. 80"], ["temp", "Temperature (°C)", "e.g. 37.8"], ["wcc", "White cell count (×10⁹/L)", "e.g. 13"]], [["imp", "CT faecal impaction"], ["wall", "CT wall thickening / fat stranding"], ["gas", "Free/extraluminal gas or abscess"], ["perit", "Peritonism or shock"], ["ckd", "Kidney disease"], ["opioid", "On opioids/anticholinergics"]], (v, g) => {
        const a = v("age"), t = v("temp"), w = v("wcc"), L = [];
        if (!n(a) || a < 1 || a > 110 || !n(t) || t < 30 || t > 43 || !n(w) || w < 0 || w > 100) return null;
        if (g("gas") || g("perit")) L.push("Stercoral PERFORATION likely: resuscitate, broad-spectrum antibiotics, emergency surgery (resect ulcerated segment, often Hartmann's).");
        else if (g("imp") && g("wall")) {
          L.push("Stercoral colitis: gentle disimpaction (manual if low), cautious enemas, then osmotic laxatives.");
          if (t >= 38 || w > 12) L.push("Systemic inflammation (T " + t + ", WCC " + w + "): IV antibiotics, surgical review, repeat assessment.");
        } else if (g("imp")) L.push("Faecal impaction without colitis: disimpaction and laxative regimen; watch for pain/fever.");
        else L.push("Select CT findings; CT if impaction suspected with pain or fever.");
        if (g("ckd")) L.push("Avoid phosphate enemas (kidney disease).");
        if (g("opioid")) L.push("Review constipating drugs; co-prescribe laxatives.");
        if (a >= 75) L.push("Age " + a + ": signs may be subtle — low threshold for CT and senior review.");
        return L;
      });
    },
    radpcalc(el, U) {
      build(el, U, "Radiation proctitis", [["hb", "Haemoglobin (g/L)", "e.g. 105"], ["mon", "Months since radiotherapy", "e.g. 12"]], [["bleed", "Rectal bleeding"], ["trans", "Needed transfusion"], ["scope", "Endoscopy excluded cancer"], ["apc", "Already had APC/formalin"], ["fist", "Fistula, stricture or deep ulcer"], ["brachy", "Prostate brachytherapy"]], (v, g) => {
        const h = v("hb"), m = v("mon"), L = [];
        if (!n(h) || h < 30 || h > 200 || !n(m) || m < 0 || m > 600) return null;
        if (m < 3) L.push("Within 3 months: acute radiation proctitis — usually settles; supportive care.");
        if (!g("scope")) L.push("First: sigmoidoscopy to exclude recurrent/new cancer.");
        if (h < 80) L.push("Hb " + h + ": consider transfusion; IV/oral iron.");
        else if (h < 120) L.push("Hb " + h + ": iron replacement.");
        if (g("fist")) L.push("Fistula/stricture/deep ulcer: MRI, colorectal surgery (diversion/resection), hyperbaric oxygen.");
        else if (g("bleed") && g("scope")) {
          if (g("apc")) L.push("Refractory after APC/formalin: repeat sessions, formalin, or hyperbaric oxygen.");
          else if (g("trans") || h < 100) L.push("Significant bleeding: argon plasma coagulation (or formalin).");
          else L.push("Mild bleeding: sucralfate enemas, stool softeners, iron; APC if persistent.");
        }
        if (g("brachy")) L.push("After brachytherapy: avoid deep anterior wall biopsies/aggressive APC (fistula risk).");
        return L;
      });
    },
    freycalc(el, U) {
      build(el, U, "Frey syndrome", [["age", "Age (years)", "e.g. 45"], ["mon", "Months since surgery/injury (0 if none)", "e.g. 12"]], [["sweat", "Cheek sweating/flushing with eating"], ["parot", "Previous parotidectomy"], ["minor", "Positive starch–iodine test"], ["both", "Bothersome symptoms"], ["lump", "New lump or facial weakness"], ["allergy", "Hives, vomiting or swelling with food"]], (v, g) => {
        const a = v("age"), m = v("mon"), L = [];
        if (!n(a) || a < 0 || a > 110 || !n(m) || m < 0 || m > 600) return null;
        if (g("lump")) L.push("New lump/facial weakness: image — exclude tumour recurrence.");
        if (g("allergy")) L.push("Systemic food reaction features: assess for food allergy (not Frey).");
        if (!g("sweat")) { if (!L.length) L.push("Select findings."); return L; }
        if (a < 3 && !g("allergy")) L.push("Infant cheek flushing with foods: benign infantile Frey — reassure, no food restriction.");
        else L.push("Gustatory sweating" + (g("parot") ? " after parotid surgery" : "") + (m ? " (" + m + " months)" : "") + (g("minor") ? " — confirmed by Minor test." : ": confirm/map with Minor starch–iodine test."));
        if (g("both") && a >= 3) L.push("Treat: aluminium chloride antiperspirant or topical glycopyrrolate; botulinum toxin A (≈98% effective, repeat every 6–12 months).");
        else if (a >= 3) L.push("Mild: reassurance.");
        return L;
      });
    }
  });
})();
