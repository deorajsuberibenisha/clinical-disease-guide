/* N-288 calculators: torsioncalc, toacalc, gsmcalc, nipplepaincalc, cervixcalc. Sources on each page (ACOG 783, CDC 2021 PID via secondary sources, NAMS 2020, ABM protocols, FSRH/BASHH/WHO). */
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
    torsioncalc(el, U) {
      build(el, U, "Torsion likelihood tool", [["age", "Age (years)", "e.g. 16"], ["cyst", "Ovarian mass/cyst size on ultrasound (cm; 0 if none)", "e.g. 6"], ["hrs", "Hours since pain onset", "e.g. 5"]], [["sudden", "Sudden-onset unilateral pain"], ["vomit", "Nausea/vomiting"], ["preg", "Pregnant (positive hCG)"], ["ivf", "Ovarian stimulation/OHSS"], ["flow", "Doppler shows flow"], ["whirl", "Whirlpool sign/enlarged oedematous ovary"], ["prev", "Previous torsion"], ["post", "Postmenopausal"]], (v, g) => {
        const a = v("age"), c = v("cyst"), h = v("hrs"), L = [];
        if (!n(a) || a < 0 || a > 100 || !n(c) || c < 0 || c > 40 || !n(h) || h < 0 || h > 720) return null;
        let s = 0; const why = [];
        if (g("sudden")) { s += 2; why.push("sudden pain"); } if (g("vomit")) { s += 1; why.push("vomiting"); } if (c >= 5) { s += 2; why.push("mass " + c + " cm"); } if (g("whirl")) { s += 3; why.push("ultrasound signs"); } if (g("ivf")) { s++; why.push("stimulated ovaries"); } if (g("prev")) { s++; why.push("previous torsion"); }
        L.push("Suspicion " + (s >= 5 ? "HIGH" : s >= 3 ? "MODERATE" : "LOW") + (why.length ? " (" + why.join(", ") + ")" : "") + ".");
        if (g("preg")) L.push("Positive hCG: exclude ectopic pregnancy urgently (TVUS); torsion also more common in early pregnancy.");
        if (s >= 3) L.push("Urgent gynaecology review and laparoscopy" + (g("flow") ? " — normal Doppler flow does NOT exclude torsion." : ".") + (h >= 6 ? " Delay " + h + " h — still detort: ovaries often recover." : ""));
        else L.push("Lower suspicion: analgesia, observe, repeat ultrasound; keep differential open (appendicitis, cyst rupture, PID).");
        L.push(g("post") ? "Postmenopausal: oophorectomy reasonable, especially with a complex mass." : "At surgery: detort and preserve the ovary regardless of appearance.");
        return L;
      });
    },
    toacalc(el, U) {
      build(el, U, "TOA management tool", [["size", "Abscess diameter (cm)", "e.g. 6"], ["hrs", "Hours on IV antibiotics", "e.g. 24"], ["age", "Age (years)", "e.g. 30"]], [["sepsis", "Sepsis/hypotension"], ["perit", "Generalised peritonitis (rupture?)"], ["improve", "Clinically improving (fever, pain, CRP falling)"], ["iud", "IUD in situ"], ["preg", "Pregnant"]], (v, g) => {
        const s = v("size"), h = v("hrs"), a = v("age"), L = [];
        if (!n(s) || s < 0 || s > 30 || !n(h) || h < 0 || h > 720 || !n(a) || a < 10 || a > 100) return null;
        if (g("sepsis") || g("perit")) { L.push("SUSPECTED RUPTURE/SEPSIS: resuscitate, broad IV antibiotics, emergency laparoscopy/laparotomy."); return L; }
        L.push("Admit; IV ceftriaxone 1 g daily (or cefoxitin 2 g 6-hourly) + doxycycline 100 mg 12-hourly" + (g("preg") ? " (pregnancy: avoid doxycycline — specialist regimen, e.g. clindamycin + gentamicin)" : "") + " + metronidazole 500 mg 12-hourly.");
        if (s >= 7) L.push("Size " + s + " cm: high risk of antibiotic failure (≈ 35–60% need surgery) — image-guided drainage early.");
        else if (s > 3) L.push("Size " + s + " cm: consider image-guided drainage (some guidelines first line > 3 cm).");
        if (h >= 48 && !g("improve")) L.push("No improvement at " + h + " h: drainage or surgery.");
        else if (g("improve") && h >= 24) L.push("Improving: switch to oral doxycycline + metronidazole to complete ≥ 14 days.");
        if (g("iud")) L.push("IUD: may remain if improving; remove if no response.");
        if (a >= 50) L.push("Age " + a + ": consider malignancy/diverticular source — CT, tissue diagnosis.");
        L.push("NAAT for gonorrhoea/chlamydia, HIV/syphilis tests; treat partners.");
        return L;
      });
    },
    gsmcalc(el, U) {
      build(el, U, "GSM treatment planner", [["age", "Age (years)", "e.g. 58"], ["uti", "UTIs in past 12 months", "e.g. 3"]], [["dry", "Vaginal dryness/burning"], ["dysp", "Dyspareunia"], ["sev", "Symptoms moderate–severe despite moisturisers"], ["vmt", "Troublesome hot flushes too"], ["bca", "Breast cancer history"], ["ai", "Taking aromatase inhibitor"], ["bleed", "Postmenopausal bleeding"], ["lesion", "White plaques/itch/fissures (lichen sclerosus?)"]], (v, g) => {
        const a = v("age"), u = v("uti"), L = [];
        if (!n(a) || a < 18 || a > 110 || !n(u) || u < 0 || u > 20 || u % 1) return null;
        if (g("bleed")) L.push("Postmenopausal bleeding: investigate first (TVUS endometrium, examination) — urgent cancer pathway.");
        if (g("lesion")) L.push("Possible lichen sclerosus/dermatosis: examine, biopsy if uncertain; potent topical steroid.");
        if (!(g("dry") || g("dysp") || u >= 2)) { L.push("Tick symptoms for a plan."); return L; }
        if (g("bca")) {
          L.push("Breast cancer history: lubricants + long-acting moisturisers first; pelvic floor therapy/dilators.");
          if (g("sev")) L.push("Severe persistent symptoms: discuss low-dose vaginal oestrogen or DHEA with oncologist" + (g("ai") ? " (on aromatase inhibitor — more caution)." : "."));
        } else {
          L.push(g("sev") || u >= 2 ? "Low-dose vaginal oestrogen (cream/tablet/ring) twice weekly maintenance after initial daily course; no progestogen needed." : "Start with lubricant for intercourse + regular vaginal moisturiser; vaginal oestrogen if not enough.");
          if (g("vmt")) L.push("Vasomotor symptoms: systemic HRT (add vaginal oestrogen if GSM persists).");
        }
        if (u >= 2) L.push(u + " UTIs/year: vaginal oestrogen reduces recurrence; also hydration, consider prophylaxis.");
        if (g("dysp")) L.push("Dyspareunia: lubricants, dilators, pelvic floor physiotherapy, sexual counselling.");
        L.push("Long-term treatment usually needed; review at 3 months.");
        return L;
      });
    },
    nipplepaincalc(el, U) {
      build(el, U, "Nipple pain cause finder", [["days", "Days postpartum", "e.g. 10"], ["pain", "Pain score during feeds (0–10)", "e.g. 7"]], [["wedge", "Nipple flattened/wedge-shaped after feed"], ["crack", "Cracks or bleeding"], ["pus", "Pus, spreading redness, fever"], ["blanch", "Blanching then colour change, throbbing after feed/in cold"], ["thrush", "Shiny/flaky areola + infant oral thrush"], ["tt", "Infant tight frenulum, clicking, poor weight gain"], ["rash", "Eczematous rash; persistent on one side only"], ["pump", "Exclusive pumping"]], (v, g) => {
        const d = v("days"), p = v("pain"), L = [];
        if (!n(d) || d < 0 || d > 1500 || !n(p) || p < 0 || p > 10) return null;
        if (d <= 7 && p <= 3 && !g("crack")) L.push("Mild early tenderness is common in week 1 — check attachment, reassure.");
        if (g("wedge") || g("crack") || p >= 4) L.push("Observe a full feed: correct positioning and deep attachment; break suction before removing.");
        if (g("tt")) L.push("Possible tongue-tie: refer for assessment/frenotomy if feeding impaired.");
        if (g("crack")) L.push("Cracks: expressed breast milk or lanolin, moist wound healing; continue feeding (start on less sore side).");
        if (g("pus")) L.push("Infected nipple: oral flucloxacillin (or cephalexin); swab; watch for mastitis.");
        if (g("blanch")) L.push("Vasospasm: keep warm, avoid caffeine/nicotine; nifedipine if severe.");
        if (g("thrush")) L.push("Candida: topical miconazole/clotrimazole to nipple + treat infant's mouth; oral fluconazole only if persistent deep pain.");
        if (g("rash")) L.push(d > 60 && g("rash") ? "Persistent unilateral nipple rash: biopsy to exclude Paget's disease." : "Dermatitis: emollient, mild topical steroid after feeds; biopsy if persistent unilateral.");
        if (g("pump")) L.push("Pump: check flange size and suction level.");
        L.push("Paracetamol/ibuprofen are compatible with breastfeeding; lactation support.");
        return L;
      });
    },
    cervixcalc(el, U) {
      build(el, U, "Cervical finding triage tool", [["age", "Age (years)", "e.g. 32"], ["yrs", "Years since last normal screening (0 if never/unknown → enter 99)", "e.g. 2"]], [["susp", "Irregular, ulcerated, friable or hard cervix"], ["ect", "Smooth red velvety area around os"], ["polyp", "Polyp from canal"], ["cyst", "Smooth yellow-white cysts"], ["muco", "Mucopurulent discharge/contact bleeding"], ["pcb", "Postcoital bleeding"], ["post", "Postmenopausal"], ["preg", "Pregnant"]], (v, g) => {
        const a = v("age"), y = v("yrs"), L = [];
        if (!n(a) || a < 12 || a > 110 || !n(y) || y < 0 || y > 99) return null;
        if (g("susp")) L.push("SUSPICIOUS CERVIX: urgent colposcopy/biopsy — do not wait for screening result.");
        if (g("muco")) L.push("Cervicitis: NAAT chlamydia/gonorrhoea (± M. genitalium, trichomonas); treat if at risk — doxycycline 100 mg bd 7 days" + (g("preg") ? " (pregnancy: azithromycin)" : "") + " ± ceftriaxone; partner notification.");
        if (g("polyp")) L.push("Polyp: avulse and send histology" + (g("post") ? "; postmenopausal — assess endometrium (TVUS)." : "."));
        if (g("ect") && !g("susp")) L.push("Ectropion: benign; treat only if troublesome bleeding/discharge after normal screening and STI tests (stop combined pill, cautery/cryotherapy).");
        if (g("cyst")) L.push("Nabothian cysts: normal — no treatment.");
        if (g("pcb") && !g("susp")) L.push("Postcoital bleeding: STI tests, screening if due; colposcopy if persists or cervix abnormal.");
        if (y >= 5 && a >= 25 && a <= 65) L.push("Screening overdue (" + (y >= 99 ? "never/unknown" : y + " years") + "): HPV test now.");
        if (g("preg") && g("pcb")) L.push("Pregnant with bleeding: exclude placenta praevia (ultrasound) before speculum if second/third trimester.");
        if (!L.length) L.push("Tick findings for triage.");
        return L;
      });
    }
  });
})();
