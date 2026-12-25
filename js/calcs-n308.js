/* N-308 calculators: flukecalc, cbmcalc, rhinocalc, davfcalc, wolframcalc. Sources on each page (WHO/IARC flukes, CDC chromoblastomycosis, rhinosporidiosis series, Borden/Cognard, WFS1 reviews). */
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
    flukecalc(el, U) {
      build(el, U, "Liver fluke tool", [["years", "Years living in/visiting endemic area", "e.g. 5"], ["eos", "Eosinophils (×10⁹/L)", "e.g. 0.8"]], [["fish", "Eats raw/fermented freshwater fish"], ["ruq", "RUQ pain/dyspepsia"], ["chol", "Cholangitis (fever, jaundice, pain)"], ["eggs", "Eggs in stool"], ["painless", "Painless jaundice/weight loss"], ["usdil", "Bile duct dilatation/periductal echogenicity on US"]], (v, g) => {
        const y = v("years"), e = v("eos"), L = [];
        if (!n(y) || y < 0 || y > 100 || !n(e) || e < 0 || e > 50) return null;
        if (g("eggs")) L.push("Liver fluke infection confirmed: praziquantel 25 mg/kg three times a day with meals for 2 days (WHO 2–3 days); counsel on cooking fish.");
        else if (g("fish") && (g("ruq") || g("chol") || e >= 0.5 || g("usdil"))) L.push("Suspected liver fluke: repeat stool microscopy (Kato-Katz) ± serology/PCR; ultrasound.");
        else if (!g("fish")) L.push("No raw fish exposure — liver fluke unlikely.");
        else L.push("Exposure only: stool microscopy if symptoms.");
        if (g("chol")) L.push("Cholangitis: blood cultures, antibiotics, biliary drainage; praziquantel after.");
        if (g("painless") || (y >= 10 && g("usdil"))) L.push("Cholangiocarcinoma risk: CT/MRCP, CA19-9, specialist review.");
        L.push("Treatment does not prevent reinfection — dietary change essential.");
        return L;
      });
    },
    cbmcalc(el, U) {
      build(el, U, "Chromoblastomycosis tool", [["size", "Largest lesion diameter (cm)", "e.g. 4"], ["years", "Duration (years)", "e.g. 3"]], [["muriform", "Muriform bodies on KOH/biopsy"], ["multi", "Multiple/extensive lesions"], ["lymph", "Lymphoedema"], ["ulcer", "New ulceration/rapid change"], ["refract", "Failed ≥ 6 months itraconazole"]], (v, g) => {
        const s = v("size"), y = v("years"), L = [];
        if (!n(s) || s <= 0 || s > 100 || !n(y) || y < 0 || y > 80) return null;
        if (!g("muriform")) { L.push("Confirm diagnosis: KOH scraping of black dots + biopsy (muriform bodies); exclude TB, leishmaniasis, SCC."); return L; }
        if (g("ulcer") || y >= 10) L.push("Biopsy changing/longstanding lesion for squamous cell carcinoma.");
        if (s <= 3 && !g("multi")) L.push("Small lesion (" + s + " cm): surgical excision + itraconazole course.");
        else L.push("Larger/extensive (" + s + " cm): itraconazole (± pulsed) for months + cryotherapy monthly.");
        if (g("refract")) L.push("Refractory: itraconazole + terbinafine or flucytosine (specialist); amphotericin B is ineffective.");
        if (g("lymph")) L.push("Lymphoedema care; treat secondary bacterial infection.");
        L.push("Footwear/gloves; follow to mycological cure.");
        return L;
      });
    },
    rhinocalc(el, U) {
      build(el, U, "Rhinosporidiosis tool", [["age", "Age (years)", "e.g. 20"]], [["mass", "Friable strawberry-like nasal mass"], ["bleed", "Epistaxis"], ["pond", "Bathing in ponds/stagnant water"], ["male", "Male"], ["histo", "Histology: sporangia with endospores"], ["recur", "Recurrence after excision"], ["eye", "Conjunctival/lacrimal mass"]], (v, g) => {
        const a = v("age"), L = [];
        if (!n(a) || a < 1 || a > 100) return null;
        if (g("male") && a >= 10 && a <= 25 && g("bleed") && !g("histo")) L.push("Adolescent/young male with bleeding nasal mass: image (CT/MRI) before biopsy to exclude juvenile angiofibroma.");
        if (g("histo")) L.push("Rhinosporidiosis confirmed: wide excision with cauterisation of base (electrocautery/coblation).");
        else if (g("mass") && g("pond")) L.push("Rhinosporidiosis likely: endoscopic excision with histology.");
        else L.push("Consider nasal polyps, angiofibroma, tumour — endoscopy.");
        if (g("histo") || g("recur")) L.push("Postoperative dapsone ~100 mg/day for ~6 months (check G6PD); endoscopic follow-up 3–6 monthly.");
        if (g("recur")) L.push("Recurrence: re-excise widely; consider immune status.");
        if (g("eye")) L.push("Ocular site: ophthalmic excision.");
        return L;
      });
    },
    davfcalc(el, U) {
      build(el, U, "dAVF tool", [["age", "Age (years)", "e.g. 55"]], [["cvd", "Cortical venous drainage/reflux on angiography"], ["sinus", "Drains into dural sinus"], ["sinusreflux", "Retrograde flow within sinus"], ["ectasia", "Venous ectasia"], ["spinal", "Spinal perimedullary drainage"], ["bleed", "Presented with haemorrhage"], ["nhnd", "Non-haemorrhagic deficit/dementia/seizure"], ["tinn", "Intolerable pulsatile tinnitus/eye symptoms"]], (v, g) => {
        const a = v("age"), L = [];
        if (!n(a) || a < 1 || a > 110) return null;
        let cog = "I", bor = "I";
        if (g("spinal")) { cog = "V"; bor = "III"; }
        else if (g("cvd") && !g("sinus")) { cog = g("ectasia") ? "IV" : "III"; bor = "III"; }
        else if (g("cvd") && g("sinus")) { cog = g("sinusreflux") ? "IIa+b" : "IIb"; bor = "II"; }
        else if (g("sinusreflux")) { cog = "IIa"; bor = "I"; }
        L.push("Borden " + bor + " / Cognard " + cog + ".");
        const aggressive = bor !== "I";
        if (aggressive) L.push("AGGRESSIVE (cortical venous drainage): annual haemorrhage ~8%, NHND 6–15% — treat (embolisation/surgery/radiosurgery)" + (g("bleed") ? "; urgent after haemorrhage." : "."));
        else L.push("Benign drainage: observe with imaging follow-up" + (g("tinn") ? "; treat if symptoms intolerable." : "."));
        if (g("nhnd")) L.push("Venous hypertension symptoms: treatment can reverse deficits/cognitive decline.");
        return L;
      });
    },
    wolframcalc(el, U) {
      build(el, U, "Wolfram tool", [["dmage", "Age at diabetes diagnosis (years)", "e.g. 6"]], [["abneg", "Islet antibodies negative"], ["oa", "Optic atrophy"], ["di", "Diabetes insipidus (polyuria with good glucose)"], ["deaf", "Sensorineural hearing loss"], ["bladder", "Urinary symptoms/hydronephrosis"], ["neuro", "Ataxia/dysphagia/apnoea"], ["gene", "Biallelic WFS1 variants"]], (v, g) => {
        const d = v("dmage"), L = [];
        if (!n(d) || d < 0 || d > 80) return null;
        if (g("gene")) L.push("Wolfram syndrome confirmed (WFS1).");
        else if (g("oa") && d < 16) L.push("Diabetes before 16 + optic atrophy: Wolfram syndrome likely — WFS1 testing.");
        else if (g("oa")) L.push("Optic atrophy with diabetes: consider Wolfram, mitochondrial, LHON — genetics.");
        else L.push("No optic atrophy: fundoscopy/OCT annually in antibody-negative early diabetes.");
        if (g("gene") || (g("oa") && d < 16)) {
          if (!g("di")) L.push("Screen DI (urine osmolality, water deprivation).");
          if (!g("deaf")) L.push("Audiometry.");
          if (!g("bladder")) L.push("Renal US/urodynamics.");
          L.push("MRI brain; swallow/sleep assessment; psychiatric support; genetic counselling (AR).");
        }
        if (g("bladder")) L.push("Neurogenic bladder: CIC, renal protection.");
        if (g("neuro")) L.push("Brainstem involvement: sleep study, swallow assessment.");
        return L;
      });
    }
  });
})();
