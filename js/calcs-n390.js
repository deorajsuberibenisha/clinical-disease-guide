/* N-390 calculators: erysipcalc, otoxcalc, ipapcalc, scdcalc, bbattcalc */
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
    erysipcalc(el, U) {
      build(el, U, "Erysipelas plan", [["temp", "Temperature (°C)", "e.g. 38.6"], ["sbp", "Systolic BP (mmHg)", "e.g. 120"], ["eps", "Episodes in the past 12 months (including this)", "e.g. 1"]], [["face", "Face affected"], ["eye", "Eyelid swelling or painful eye movement"], ["nec", "Pain out of proportion, dusky skin, crepitus or rapid spread"], ["pus", "Pus, wound or abscess"], ["allergy", "Penicillin allergy"], ["tinea", "Toe-web tinea or cracked feet"], ["lymph", "Lymphoedema"]], (v, g) => {
        const t = v("temp"), s = v("sbp"), e = v("eps"), L = [];
        if (!n(t) || t < 30 || t > 44 || !n(s) || s < 40 || s > 260 || !n(e) || e < 1 || e > 50) return null;
        if (g("nec")) { L.push("Possible necrotising fasciitis: resuscitate, urgent surgical exploration, broad IV antibiotics."); return L; }
        const iv = s < 90 || t >= 39 || g("eye");
        if (s < 90) L.push("Hypotension: sepsis pathway, IV fluids, blood cultures.");
        if (g("eye")) L.push("Periorbital involvement: admit, IV antibiotics, ophthalmology/ENT (exclude orbital cellulitis).");
        L.push(g("allergy") ? (iv ? "IV clindamycin (penicillin allergy)." : "Erythromycin/clarithromycin or clindamycin orally for 5 days.") : (iv ? "Admit: IV benzylpenicillin" + (g("pus") ? " plus cloxacillin" : "") + ", switch to oral when improving." : "Oral penicillin V 500 mg–1 g four times daily (or amoxicillin)" + (g("pus") ? " plus cloxacillin" : "") + " for 5 days; extend if slow."));
        L.push("Elevate, analgesia, mark the edge; review in 48 hours.");
        if (g("tinea")) L.push("Treat toe-web tinea (topical antifungal) and dry skin.");
        if (g("lymph")) L.push("Lymphoedema: compression once settled, skin care.");
        if (e >= 2) L.push(e + " episodes this year: discuss prophylaxis — penicillin V 250 mg twice daily or benzathine penicillin IM every 2–4 weeks (NICE: shared decision).");
        return L;
      });
    },
    otoxcalc(el, U) {
      build(el, U, "Ocular toxoplasmosis plan", [["wt", "Weight (kg)", "e.g. 60"], ["dd", "Lesion size (disc diameters)", "e.g. 1"]], [["zone1", "Near macula or optic disc (zone 1)"], ["vit", "Dense vitritis"], ["va", "Reduced vision"], ["immuno", "Immunocompromised (e.g. HIV)"], ["preg", "Pregnant"], ["sulfa", "Sulfonamide allergy"], ["recur", "Frequent recurrences near macula"]], (v, g) => {
        const w = v("wt"), d = v("dd"), L = [];
        if (!n(w) || w < 2 || w > 250 || !n(d) || d <= 0 || d > 20) return null;
        const treat = g("zone1") || g("vit") || g("va") || g("immuno") || d > 1;
        if (!treat) { L.push("Small peripheral lesion, healthy adult: observe or treat by shared decision; review in 2 weeks."); return L; }
        if (g("preg")) L.push("Pregnant: avoid pyrimethamine in first trimester; azithromycin or spiramycin — obstetric and eye specialist.");
        else if (g("sulfa")) L.push("Sulfa allergy: clindamycin + azithromycin; intravitreal clindamycin for sight-threatening lesions.");
        else L.push(w >= 40 ? "Co-trimoxazole 960 mg twice daily for 4–6 weeks (or pyrimethamine + sulfadiazine + folinic acid)." : "Co-trimoxazole: trimethoprim " + Math.round(w * 5) + " mg twice daily (about 5 mg/kg/dose — check paediatric reference) for 4–6 weeks.");
        if (!g("immuno")) L.push("Add prednisolone " + Math.round(Math.min(w * 0.5, 40)) + "–" + Math.round(Math.min(w, 60)) + " mg/day after 24–48 h of antimicrobials; taper with them. Never steroid alone.");
        else L.push("Immunocompromised: steroid only with caution; check for brain toxoplasmosis; maintenance until immune recovery.");
        if (g("recur")) L.push("Recurrences: long-term co-trimoxazole 960 mg every 2–3 days.");
        return L;
      });
    },
    ipapcalc(el, U) {
      build(el, U, "Inverted papilloma — Krouse stage", [["age", "Age (years)", "e.g. 55"]], [["cav", "Nasal cavity only"], ["om", "Ostiomeatal complex, ethmoid or medial maxillary wall"], ["other", "Other maxillary walls, frontal or sphenoid sinus"], ["ext", "Outside sinuses (orbit, skull base, intracranial)"], ["ca", "Malignancy on histology"], ["red", "Pain, cheek numbness, diplopia or bone destruction"], ["smoke", "Smoker"]], (v, g) => {
        const a = v("age"), L = [];
        if (!n(a) || a < 5 || a > 110) return null;
        let st = g("ext") || g("ca") ? 4 : g("other") ? 3 : g("om") ? 2 : g("cav") ? 1 : 0;
        if (!st) { L.push("Select the extent seen on CT/MRI and endoscopy."); return L; }
        L.push("Krouse T" + st + ".");
        if (st <= 2) L.push("Complete endoscopic resection with mucosal stripping and drilling of attachment.");
        else if (st === 3) L.push("Extended endoscopic (e.g. medial maxillectomy) or combined approach; highest recurrence risk.");
        else L.push("Extrasinus or malignant: multidisciplinary head and neck team — oncological resection ± radiotherapy.");
        if (g("red")) L.push("Red flags: urgent biopsy/staging for squamous cell carcinoma.");
        if (g("smoke") || a >= 60) L.push("Smoking/older age: higher recurrence and malignancy risk — stop smoking, close follow-up.");
        L.push("Endoscopy every 3–6 months for 2 years, then yearly for at least 5 years.");
        return L;
      });
    },
    scdcalc(el, U) {
      build(el, U, "Superior canal dehiscence criteria", [["gap", "Low-frequency air-bone gap (dB)", "e.g. 20"], ["bc", "Best low-frequency bone threshold (dB HL)", "e.g. -5"]], [["auto", "Autophony / hearing internal body sounds"], ["tullio", "Sound- or pressure-induced vertigo"], ["vemp", "Enhanced VEMP (low cVEMP threshold or high oVEMP)"], ["ct", "Dehiscence on canal-plane CT"], ["reflex", "Acoustic reflexes absent"], ["disab", "Symptoms disabling"]], (v, g) => {
        const gp = v("gap"), b = v("bc"), L = [];
        if (!n(gp) || gp < 0 || gp > 80 || !n(b) || b < -30 || b > 120) return null;
        const sym = g("auto") || g("tullio"), phys = g("vemp") || b < 0;
        if (g("reflex")) L.push("Absent acoustic reflexes favour otosclerosis over SCD.");
        if (gp >= 10 && !g("reflex")) L.push("Air-bone gap " + gp + " dB with reflexes present: consider third-window lesion; avoid stapes surgery.");
        if (sym && phys && g("ct")) L.push("Meets consensus criteria for SCD syndrome." + (g("disab") ? " Disabling: refer for surgical plugging/resurfacing." : " Not disabling: reassurance, avoid triggers, ear plugs."));
        else if (g("ct") && !sym) L.push("CT dehiscence without symptoms: no treatment.");
        else L.push("Criteria not met: " + [!sym ? "no third-window symptom" : "", !phys ? "no physiological evidence (VEMP or negative bone thresholds)" : "", !g("ct") ? "no CT confirmation" : ""].filter(x => x).join(", ") + ".");
        return L;
      });
    },
    bbattcalc(el, U) {
      build(el, U, "Button battery ingestion", [["age", "Age (months)", "e.g. 30"], ["hrs", "Hours since ingestion (best estimate)", "e.g. 1"], ["size", "Battery diameter (mm, if known)", "e.g. 20"]], [["oes", "X-ray: battery in oesophagus"], ["stom", "X-ray: in stomach or beyond"], ["nose", "In nose or ear"], ["symp", "Symptoms (drooling, vomiting, pain, stridor, bleeding)"], ["perf", "Suspected perforation or haematemesis"]], (v, g) => {
        const a = v("age"), h = v("hrs"), s = v("size"), L = [];
        if (!n(a) || a < 0 || a > 1400 || !n(h) || h < 0 || h > 2000 || !n(s) || s <= 0 || s > 50) return null;
        if (!g("oes") && !g("stom") && !g("nose")) L.push("Urgent X-ray neck, chest and abdomen (AP + lateral): look for halo/double-ring sign.");
        if (g("nose")) L.push("Nose/ear battery: remove within the hour; do not irrigate the ear.");
        if (g("perf")) { L.push("Possible perforation/fistula bleed: nil by mouth, no honey, resuscitate, CT (angiography), surgical teams."); return L; }
        if (g("oes") || (!g("stom") && !g("nose"))) {
          if (h <= 12) L.push(a >= 12 ? "Give honey 10 mL every 10 minutes (or sucralfate 10 mL) while arranging removal — do not delay endoscopy." : "Under 12 months: no honey — sucralfate 10 mL (1 g) every 10 minutes while arranging removal.");
          else L.push("Over 12 hours: no honey/sucralfate; assume deep injury.");
          if (g("oes")) L.push("Oesophageal battery: emergency endoscopic removal now (target within 2 hours of ingestion); then assess for injury and admit.");
        }
        if (g("stom")) L.push((a < 60 && s >= 20) || g("symp") ? "Stomach, under 5 years with ≥ 20 mm cell or symptoms: discuss endoscopic removal/repeat X-ray within 48 h." : "Beyond oesophagus, no symptoms: usually passes; return if symptoms; X-ray if not passed in 10–14 days.");
        return L;
      });
    }
  });
})();
