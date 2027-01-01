/* N-439 calculators: phacecalc, hoicalc, piebcalc, gvmcalc, hartcalc */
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
    phacecalc(el, U) {
      build(el, U, "PHACE syndrome", [["size", "Largest haemangioma diameter (cm)", "e.g. 7"], ["wt", "Weight (kg)", "e.g. 5"]], [["seg", "Segmental haemangioma of face or scalp"], ["art", "Cerebrovascular or cervical arterial anomaly"], ["brain", "Posterior fossa or other brain malformation"], ["card", "Cardiac anomaly or coarctation"], ["eye", "Eye abnormality"], ["imaged", "MRI/MRA and echocardiogram already done"]], (v, g) => {
        const s = v("size"), w = v("wt"), L = [];
        if (!n(s) || s < 0 || s > 60 || !n(w) || w <= 0 || w > 60) return null;
        const major = ["art", "brain", "card", "eye"].filter(k => g(k)).length;
        if ((g("seg") || s > 5) && major >= 1) L.push("Segmental or large (" + s + " cm) haemangioma with " + major + " major system involved: this meets criteria for PHACE syndrome.");
        else if (g("seg") || s > 5) L.push("Segmental haemangioma or one over 5 cm on face or scalp carries roughly a 20% risk of PHACE syndrome — screen fully before treating.");
        else L.push("Lesion " + s + " cm and not segmental on face or scalp: PHACE is less likely, but lesions on neck, chest or arm can still qualify as possible PHACE.");
        if (!g("imaged")) L.push("Arrange MRI and MRA of head and neck, an echocardiogram that includes the aortic arch, and an eye examination BEFORE starting treatment, not after.");
        const lo = (w * 1).toFixed(1), hi = (w * 2).toFixed(1);
        if (g("art")) L.push("Arterial anomaly present: introduce propranolol cautiously — start low, increase slowly, give in divided doses and monitor neurologically, discussing aspirin with neurology. Reported series used about 1.8 mg/kg/day (roughly " + lo + "–" + hi + " mg a day here) for about 12 months.");
        else L.push("No arterial anomaly identified: propranolol at usual doses (about " + lo + "–" + hi + " mg a day at this weight), in divided doses.");
        if (g("card")) L.push("Cardiac anomaly or coarctation: cardiology review before and during treatment.");
        if (g("eye")) L.push("Eye abnormality: ophthalmology follow-up for vision and glaucoma.");
        L.push("Watch for ulceration and tissue necrosis on treatment, and screen for hypothyroidism, hearing loss and developmental delay.");
        return L;
      });
    },
    hoicalc(el, U) {
      build(el, U, "Hypomelanosis of Ito", [["age", "Age (months)", "e.g. 18"]], [["blaschko", "Streaks or whorls along Blaschko lines"], ["blisters", "Preceding blisters or warty stage"], ["dev", "Developmental delay"], ["fits", "Seizures"], ["asym", "Asymmetric growth or scoliosis"], ["wood", "Wood's lamp used"]], (v, g) => {
        const a = v("age"), L = [];
        if (!n(a) || a < 0 || a > 900) return null;
        if (g("blisters")) L.push("A preceding vesicular or warty stage points to incontinentia pigmenti rather than hypomelanosis of Ito — review the history and family tree.");
        else if (g("blaschko")) L.push("Hypopigmented streaks along Blaschko lines without preceding inflammation: this is hypomelanosis of Ito, a marker of mosaicism rather than a disease of the skin.");
        if (!g("wood")) L.push("Examine with a Wood's lamp in a darkened room — in fair skin the pattern can be invisible in ordinary light.");
        if (!g("dev") && !g("fits")) L.push("No delay or seizures: do a careful developmental and neurological assessment, but do NOT order routine MRI or EEG. The often-quoted 80–90% rate of neurological problems comes from neurology clinics and overstates the risk for a well child.");
        else {
          if (g("fits")) L.push("Seizures, which usually begin in the first year: arrange EEG and MRI, looking for hemimegalencephaly or other cortical malformation; they can be difficult to control.");
          if (g("dev")) L.push("Developmental delay: arrange MRI, developmental assessment and early intervention.");
        }
        if (g("asym")) L.push("Asymmetric growth or scoliosis: orthopaedic review and growth monitoring.");
        if (a < 24) L.push("The pattern may become less obvious with age as surrounding skin pigments — photograph it now for the record.");
        L.push("Skin itself needs only sun protection.");
        L.push("Monitor growth, neurodevelopment, endocrine status, eyes and teeth; there is no consensus screening protocol.");
        return L;
      });
    },
    piebcalc(el, U) {
      build(el, U, "Piebaldism", [["age", "Age (years)", "e.g. 2"]], [["forelock", "White forelock"], ["birth", "Present from birth"], ["islands", "Islands of pigment within the white patches"], ["deaf", "Hearing loss"], ["canthus", "Widely spaced inner canthi or heterochromia"], ["spread", "Patches spreading"]], (v, g) => {
        const a = v("age"), L = [];
        if (!n(a) || a < 0 || a > 90) return null;
        if (g("deaf") || g("canthus")) L.push("Hearing loss, dystopia canthorum or heterochromia point to Waardenburg syndrome rather than simple piebaldism — full assessment with audiology and genetics.");
        else if (g("forelock")) L.push("White forelock without deafness or dystopia canthorum fits piebaldism, but arrange a hearing test anyway: it is the single most important action in any infant with a white forelock.");
        if (g("birth") && g("islands")) L.push("Present from birth with islands of normal or darker pigment inside the white patches: this is piebaldism, not vitiligo, which is acquired and does not show pigment islands.");
        if (g("spread")) L.push("Patches spreading: piebaldism is stable lifelong, so reconsider vitiligo or another acquired cause.");
        else L.push("Stability is the strongest reassurance to give the family — the patches will not progress.");
        L.push("Sun protection with high-factor sunscreen and clothing over the depigmented areas, which lack protective melanin.");
        L.push("Offer camouflage cosmetics and hair dye for the poliosis.");
        if (a >= 10) L.push("Adolescence is when distress peaks: offer psychological support, and consider referral for dermabrasion with split-skin grafting or autologous melanocyte transplantation in selected stable sites, with phototherapy afterwards. Results are not guaranteed.");
        L.push("Confirmation by KIT or SNAI2 testing is possible; biopsy shows absent melanocytes.");
        return L;
      });
    },
    gvmcalc(el, U) {
      build(el, U, "Glomuvenous malformation", [["size", "Largest lesion diameter (cm)", "e.g. 3"], ["pain", "Pain score 0–10", "e.g. 6"]], [["firm", "Firm and only partly compressible"], ["tender", "Painful on pressure"], ["dep", "Swells when dependent"], ["multi", "Multiple lesions"], ["fam", "Family member with similar lesions"], ["scler", "Sclerotherapy already tried"]], (v, g) => {
        const s = v("size"), p = v("pain"), L = [];
        if (!n(s) || s < 0 || s > 60 || !n(p) || p < 0 || p > 10) return null;
        if (g("firm") && g("tender") && !g("dep")) L.push("Firm, only partly compressible and painful on pressure without dependent swelling: this is a glomuvenous malformation rather than a venous malformation, and the distinction changes treatment.");
        else if (g("dep") && !g("tender")) L.push("Soft and swelling when dependent: this behaves like a venous malformation, which responds well to sclerotherapy.");
        if (g("scler")) L.push("Sclerotherapy already tried: it is less effective in glomuvenous malformations than in venous malformations, so repeated courses are usually not worthwhile.");
        if (g("multi")) L.push("Multiple lesions in a cobblestone pattern: excision is impractical — use pulsed dye or ablative laser to flatten lesions and relieve pain, with compression garments for limb disease.");
        else if (p >= 4 || s >= 2) L.push("Symptomatic solitary lesion " + s + " cm with pain " + p + "/10: surgical excision is the treatment of choice.");
        else L.push("Small and not very painful (" + s + " cm, pain " + p + "/10): reassurance and simple analgesia are enough.");
        if (g("fam")) L.push("Family member affected: autosomal dominant GLMN disease with penetrance about 80% by 20 and near 100% by 30 — offer examination of relatives and counselling.");
        else L.push("Examine parents and siblings: a relative may have a tiny lesion they have never mentioned.");
        L.push("Biopsy shows dilated vascular channels surrounded by layers of glomus cells, which is the definitive distinction.");
        return L;
      });
    },
    hartcalc(el, U) {
      build(el, U, "Hartnup disease", [["age", "Age (years)", "e.g. 7"], ["wt", "Weight (kg)", "e.g. 22"]], [["rash", "Photosensitive pellagra-like rash"], ["ataxia", "Intermittent ataxia"], ["urine", "Neutral aminoaciduria on urine chromatography"], ["attack", "In an attack now"], ["sulfa", "On or about to start a sulfonamide"], ["diet", "Poor protein intake"]], (v, g) => {
        const a = v("age"), w = v("wt"), L = [];
        if (!n(a) || a < 0 || a > 90 || !n(w) || w <= 0 || w > 200) return null;
        if (g("rash") && g("ataxia")) L.push("Pellagra-like rash with intermittent ataxia: send urine amino acid chromatography. Neutral aminoaciduria with normal proline, hydroxyproline and arginine separates this from the generalised aminoaciduria of Fanconi syndrome.");
        else if (g("rash")) L.push("Photosensitive pellagra-like rash: send urine amino acids before accepting dietary pellagra, especially if the diet looks adequate.");
        if (g("urine")) L.push("Neutral aminoaciduria confirmed: the lost amino acid that matters is tryptophan, the precursor of nicotinamide, so this is a conditional niacin deficiency.");
        L.push("Prevention: oral niacin or nicotinamide 50–100 mg twice a day, with good nutrition.");
        if (g("attack")) L.push("In an attack: give nicotinamide and a high-protein diet, treat any infection, and expect the rash and ataxia to settle over weeks.");
        if (g("sulfa")) L.push("STOP: avoid sulfonamide-containing antibiotics — they provoke attacks. Choose an alternative.");
        if (g("diet")) L.push("Poor protein intake is the usual reason a carrier becomes symptomatic: dietetic review and a higher-protein diet.");
        L.push("Sun protection for exposed skin; increase protein and nicotinamide during any febrile illness.");
        if (a < 16) L.push("Attacks are commonest in childhood and usually diminish with age — the prognosis is good.");
        L.push("Give a written sick-day plan and offer mental health support if there are psychiatric episodes.");
        return L;
      });
    }
  });
})();
