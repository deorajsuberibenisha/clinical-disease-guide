/* N-412 calculators: rfcalc, babcalc, somcalc, orfcalc, erysicalc */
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
    rfcalc(el, U) {
      build(el, U, "Relapsing fever", [["kg", "Weight (kg)", "e.g. 60"], ["age", "Age (years)", "e.g. 30"], ["plt", "Platelets (×10⁹/L)", "e.g. 90"]], [["lice", "Body lice / crowding / camp"], ["tick", "Soft-tick exposure (huts, caves)"], ["film", "Spirochaetes on blood film"], ["relapse", "Recurrent febrile episodes"], ["preg", "Pregnant"], ["cns", "Meningism/cranial nerve palsy"]], (v, g) => {
        const w = v("kg"), a = v("age"), p = v("plt"), L = [];
        if (!n(w) || w < 2 || w > 200 || !n(a) || a < 0 || a > 110 || !n(p) || p < 0 || p > 1500) return null;
        if (!g("film")) { L.push(g("relapse") && (g("lice") || g("tick")) ? "Suspected: repeat thick/thin film during fever; exclude malaria." : "Select findings (spirochaetes on film confirm)."); return L; }
        const lb = g("lice") && !g("tick");
        L.push(lb ? "Louse-borne relapsing fever." : g("tick") ? "Tick-borne relapsing fever." : "Relapsing fever (vector unclear).");
        const young = a < 8, alt = g("preg") || young;
        if (g("cns")) L.push("CNS involvement: IV ceftriaxone 10–14 days.");
        else if (lb) L.push(alt ? "Single dose erythromycin " + (young ? Math.min(500, Math.round(12.5 * w)) + " mg" : "500 mg") + " or procaine penicillin." : "Single dose doxycycline 200 mg (or tetracycline 500 mg).");
        else L.push(alt ? "Erythromycin " + (young ? Math.min(500, Math.round(12.5 * w)) : 500) + " mg 6-hourly for 10 days." : "Doxycycline 100 mg 12-hourly for 10 days.");
        L.push("Observe ≥ 4 h for Jarisch–Herxheimer reaction (rigors, hypotension); IV fluids ready.");
        if (p < 50) L.push("Platelets " + p + ": bleeding risk — check clotting for DIC.");
        if (lb) L.push("Delouse patient and contacts; notify public health.");
        return L;
      });
    },
    babcalc(el, U) {
      build(el, U, "Babesiosis", [["par", "Parasitaemia (%)", "e.g. 4"], ["hb", "Haemoglobin (g/L)", "e.g. 95"], ["cr", "Creatinine (µmol/L)", "e.g. 90"]], [["tetrad", "Tetrads/Maltese cross or PCR positive"], ["asplenia", "Asplenic"], ["immuno", "Immunocompromised (HIV, rituximab, cancer)"], ["ards", "Respiratory distress/ARDS"], ["preg", "Pregnant"], ["travel", "Travel to malaria area"]], (v, g) => {
        const pa = v("par"), h = v("hb"), c = v("cr"), L = [];
        if (!n(pa) || pa < 0 || pa > 100 || !n(h) || h < 20 || h > 220 || !n(c) || c < 10 || c > 2000) return null;
        if (g("travel") && !g("tetrad")) L.push("Malaria-area travel: treat as malaria until excluded (RDT, expert film).");
        if (!g("tetrad") && pa === 0) { L.push("No parasites: repeat manual smear/PCR."); return L; }
        const sev = pa > 10 || h < 70 || c > 200 || g("ards");
        L.push("Parasitaemia " + pa + "%: " + (sev ? "severe babesiosis." : "mild–moderate."));
        L.push(sev || g("preg") ? "Clindamycin + quinine (or IV azithromycin + atovaquone); daily parasitaemia." : "Atovaquone + azithromycin 7–10 days.");
        if (pa > 10 || (sev && (h < 70 || c > 200 || g("ards")))) L.push("Consider red-cell exchange transfusion.");
        if (g("asplenia") || g("immuno")) L.push("High-risk host: treat ≥ 6 weeks, until smears negative for 2 weeks.");
        L.push("Test for Lyme/anaplasma co-infection.");
        return L;
      });
    },
    somcalc(el, U) {
      build(el, U, "Somatostatinoma", [["sst", "Fasting somatostatin (× upper limit of normal)", "e.g. 5"], ["size", "Tumour size (cm)", "e.g. 4"]], [["dm", "Diabetes"], ["gs", "Gallstones"], ["st", "Steatorrhoea/diarrhoea"], ["duod", "Duodenal/ampullary location"], ["nf1", "NF1 or MEN1/VHL"], ["mets", "Liver/distant metastases"]], (v, g) => {
        const s = v("sst"), z = v("size"), L = [];
        if (!n(s) || s < 0 || s > 1000 || !n(z) || z < 0 || z > 40) return null;
        const tri = ["dm", "gs", "st"].filter(k => g(k)).length;
        if (s > 1 && tri >= 1) L.push("Somatostatinoma syndrome (" + tri + "/3 triad features, somatostatin " + s + "× ULN).");
        else if (z > 0 && g("duod")) L.push("Somatostatin-producing NEN (no syndrome) — manage as NET.");
        else { L.push(tri >= 2 ? "Triad present: fasting somatostatin and imaging." : "Select findings."); return L; }
        if (g("nf1")) L.push("Hereditary syndrome: genetic counselling, screen relatives.");
        if (g("mets")) L.push("Metastatic: SSA (octreotide/lanreotide), PRRT, everolimus/sunitinib; MDT.");
        else if (z > 0) L.push((g("duod") ? "Local excision/Whipple" : z >= 2 ? "Pancreatic resection" : "Resection (consider enucleation)") + "; cholecystectomy at surgery.");
        if (z >= 5) L.push("Size " + z + " cm: high metastatic risk — stage with DOTATATE PET.");
        if (g("dm")) L.push("Manage diabetes; insulin may be needed.");
        if (g("st")) L.push("Pancreatic enzyme replacement.");
        return L;
      });
    },
    orfcalc(el, U) {
      build(el, U, "Orf", [["days", "Days since lesion appeared", "e.g. 10"], ["n", "Number of lesions", "e.g. 1"]], [["animal", "Sheep/goat contact"], ["hand", "Nodule on finger/hand"], ["eschar", "Black eschar with marked oedema"], ["pus", "Pus/spreading cellulitis"], ["targets", "New target lesions elsewhere"], ["immuno", "Immunocompromised"]], (v, g) => {
        const d = v("days"), c = v("n"), L = [];
        if (!n(d) || d < 0 || d > 365 || !n(c) || c < 0 || c > 50) return null;
        if (g("eschar")) { L.push("Black eschar + oedema: treat as cutaneous anthrax until excluded."); return L; }
        if (!(g("animal") && g("hand"))) { L.push("Select findings (animal contact and hand nodule)."); return L; }
        L.push("Orf (ecthyma contagiosum)" + (c > 3 ? " — multiple lesions." : "."));
        L.push(d > 56 ? "Not healed by 8 weeks: review diagnosis; biopsy/PCR; consider giant orf treatment." : "Self-limiting (6–8 weeks): clean dressing; avoid excision.");
        if (g("pus")) L.push("Secondary bacterial infection: flucloxacillin/cloxacillin or cefalexin.");
        if (g("targets")) L.push("Erythema multiforme: supportive care, antihistamine.");
        if (g("immuno")) L.push("Immunocompromised: risk of giant orf — dermatology.");
        return L;
      });
    },
    erysicalc(el, U) {
      build(el, U, "Erysipeloid", [["kg", "Weight (kg)", "e.g. 70"], ["temp", "Temperature (°C)", "e.g. 37.2"]], [["exp", "Fish/shellfish/meat handling"], ["lesion", "Violaceous sharply-edged hand plaque, no pus"], ["murmur", "New murmur/embolic signs"], ["gpr", "Gram-positive rods in blood culture"], ["allergy", "Penicillin allergy"], ["immuno", "Alcohol use/immunosuppression"]], (v, g) => {
        const w = v("kg"), t = v("temp"), L = [];
        if (!n(w) || w < 2 || w > 200 || !n(t) || t < 33 || t > 43) return null;
        const sys = t >= 38 || g("murmur") || g("gpr");
        if (!(g("exp") && g("lesion")) && !g("gpr")) { L.push("Select findings."); return L; }
        if (sys) {
          L.push("Systemic/bacteraemic form: blood cultures, echocardiography.");
          L.push(g("allergy") ? "Penicillin allergy: ceftriaxone (if mild allergy) or fluoroquinolone; ID advice." : "IV benzylpenicillin; 4–6 weeks if endocarditis.");
          L.push("Do NOT rely on vancomycin — intrinsically resistant.");
        } else {
          L.push("Localised erysipeloid.");
          L.push(g("allergy") ? "Ciprofloxacin 500 mg 12-hourly (or clindamycin/doxycycline) 7–10 days." : "Amoxicillin " + (w < 40 ? Math.round(25 * w) + " mg" : "500 mg") + " 8-hourly (or penicillin V) 7–10 days.");
          if (g("immuno")) L.push("Higher risk of bacteraemia: low threshold for blood cultures.");
        }
        return L;
      });
    }
  });
})();
