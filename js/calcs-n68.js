/* New-disease batch N-68 calculators (6 Dec 2026, session f75a768b). File: js/calcs-n68.js
   Calcs: added per page (see each method header). */
(function () {
  const sel = (k, t, o) => `<label>${t}<select data-k="${k}">${o.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>`;
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

  stomdx(el, U) {
    const F = [["fev", "Fever or looks unwell"], ["bul", "Skin blisters or target lesions"], ["nik", "Nikolsky sign positive"], ["eye", "Red/sore eyes"], ["gen", "Genital ulcers"], ["imm", "Immunocompromised, diabetes, chemo/radiotherapy or recent antibiotics/steroids"], ["drug", "New drug in past weeks (sulfa, antibiotic, antiseizure)"], ["gum", "Gums inflamed with vesicles/ulcers (child)"], ["pap", "Punched-out ulcers of gum papillae, grey slough, foul breath"], ["whi", "White plaques that wipe off / red patches under denture"], ["derm", "Vesicles in one dermatome on one side"], ["trau", "Ulcer beside sharp tooth, denture edge or bite line"], ["rec", "Recurrent episodes"], ["gi", "Diarrhoea, abdominal pain or weight loss"], ["dry", "Not drinking / dehydrated"]];
    el.innerHTML = `<h4>Sore mouth pattern and treatment helper (Merck 2026, Bhutan STG 2024)</h4><div class="row"><label>Duration (days)<input type="number" data-k="d" min="0" max="365" step="1"></label></div><div class="checks">${F.map(([k, t]) => chk(k, t)).join("")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, out = U.$(".out", el), L = [], d = parseFloat(g("d").value);
      if (c("bul") || c("nik")) L.push("<b>Blistering disease:</b> " + (c("drug") || c("eye") ? "SJS/TEN likely — stop the drug, admit." : "pemphigus (oral first, flaccid bullae) or pemphigoid (tense bullae) — biopsy, dermatology."));
      else if (c("drug") && c("eye")) L.push("<b>Drug + eye involvement:</b> consider SJS — stop the drug, urgent review.");
      if (c("eye") && c("gen")) L.push("Oral + genital ulcers + eye: <b>Behçet</b> — urgent eye review.");
      else if (c("gen")) L.push("Genital lesions: Behçet or syphilis — serology.");
      if (c("fev") && !c("gum")) L.push("Fever: look for systemic illness (leukaemia, neutropenia, HIV, SJS); FBC.");
      const P = [];
      if (c("gum")) P.push("Primary herpes simplex — supportive, antiviral early; <b>no steroid</b>");
      if (c("pap")) P.push("ANUG — gentle debridement, rinses; metronidazole or amoxicillin if debridement delayed; check nutrition (noma risk)");
      if (c("whi") || (c("imm") && !c("gum"))) P.push("Candida — nystatin 100,000 IU/mL 6-hourly 7–14 days; fluconazole 150 mg daily 7 days if severe/immunocompromised (STG)");
      if (c("derm")) P.push("Herpes zoster — antiviral");
      if (c("trau")) P.push("Trauma — smooth tooth/adjust denture; review in 2 weeks");
      if (P.length) L.push("<b>Pattern:</b> " + P.join("; ") + ".");
      if (c("rec") || c("gi")) L.push("Recurrent/systemic: viral + bacterial cultures, FBC, iron, ferritin, B12, folate, zinc, endomysial antibody (coeliac)" + (c("gi") ? "; IBD work-up" : "") + ".");
      if (!isNaN(d) && d > 14) L.push("<b>Lesion > 2 weeks:</b> biopsy at the edge — exclude cancer (STG).");
      if (c("dry")) L.push("<b>Hydration first:</b> analgesia before drinks; admit if unable to drink.");
      L.push("Supportive: soft brush, salt-water rinses, soft non-acidic diet, <b>no alcohol mouthwash</b>; 2% viscous lidocaine 15 mL 2-min rinse every 3 h (spit); sucralfate 1 g in 15 mL water + 30 mL antacid coating.");
      const inf = c("gum") || c("pap") || c("whi") || c("derm") || c("imm");
      L.push(inf ? "Topical steroid: <b>not now</b> — infective pattern present." : "If infection excluded: dexamethasone elixir 0.5 mg/5 mL rinse-and-spit after meals, or triamcinolone 0.1% oral paste.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  nomastage(el, U) {
    const F = [["mal", "Malnourished / wasted"], ["meas", "Recent measles or other severe infection"], ["hiv", "HIV, leukaemia or immunosuppressive drugs"], ["dent", "Dentist / debridement available within 24 h"], ["pha", "Tonsils or pharynx involved"], ["slow", "No improvement after 48 h of treatment"], ["pen", "Severe penicillin allergy"], ["preg", "Pregnant"]];
    el.innerHTML = `<h4>ANUG / noma stage and treatment helper (Merck 2024, WHO)</h4><div class="row"><label>Stage<select data-k="st"><option value="">— choose —</option><option value="0">0 Simple gingivitis</option><option value="1">1 Acute necrotising gingivitis (punched-out papillae)</option><option value="2">2 Oedema — facial/lip swelling</option><option value="3">3 Gangrene — black necrosis of cheek/lip</option><option value="4">4 Scarring</option><option value="5">5 Sequelae (defect, trismus)</option></select></label><label>Age (years)<input type="number" data-k="age" min="0" max="110" step="1"></label></div><div class="checks">${F.map(([k, t]) => chk(k, t)).join("")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, out = U.$(".out", el), L = [];
      const st = g("st").value, age = parseFloat(g("age").value), child = !isNaN(age) && age < 12;
      if (st === "") { L.push("Choose the WHO stage."); }
      else if (st === "0") L.push("Stage 0: plaque gingivitis — hygiene, scaling" + (c("mal") || c("meas") || c("hiv") ? "; <b>high-risk child/adult — examine the mouth daily for necrosis</b>" : "") + ".");
      else if (st === "1") {
        L.push("<b>Stage 1 — ANUG:</b> gentle debridement over several days; warm saline rinse hourly or chlorhexidine 0.12% / hydrogen peroxide 1.5% twice daily; soft brush or washcloth; fluids, food, rest, analgesia; no smoking or spicy food.");
        const risk = c("mal") || c("meas") || c("hiv");
        if (!c("dent") || risk) {
          let ab = child ? "metronidazole or amoxicillin at weight-based paediatric doses" : "metronidazole 500 mg every 8 h or amoxicillin 500 mg every 8 h";
          if (c("pen")) ab = child ? "clindamycin or erythromycin (weight-based)" : "clindamycin 300 mg every 6 h or erythromycin 250 mg every 6 h" + (c("preg") ? "" : " (or tetracycline 250 mg every 6 h)");
          L.push("<b>Antibiotic</b> (" + (risk ? "high-risk host — noma prevention" : "debridement delayed") + "): " + ab + ", continued until 72 h after symptoms resolve.");
        } else L.push("Antibiotic not needed if debridement done promptly and host is well.");
        if (risk) L.push("<b>Noma risk:</b> treat malnutrition and underlying infection now; review daily.");
      } else if (st === "2" || st === "3") {
        L.push("<b>Noma stage " + st + " — emergency:</b> admit; antibiotics (no fixed WHO regimen — use local severe-infection protocol), salt-water or chlorhexidine mouthwash, nutritional rehabilitation" + (st === "3" ? ", wound dressing, surgical debridement" : "") + ".");
        L.push("Treat underlying measles, HIV, malnutrition; notify per local NTD/surveillance practice.");
      } else L.push("Stage " + st + ": reconstructive surgery, physiotherapy for trismus, speech and feeding support, mental health and social reintegration.");
      if (c("pha") || c("slow")) L.push("<b>FBC + throat culture:</b> exclude agranulocytosis, leukaemia, diphtheria.");
      if (c("hiv") || c("mal")) L.push("Check HIV status and oral candida.");
      if (c("preg")) L.push("Pregnancy: avoid tetracycline.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  candplan(el, U) {
    const R = [["abx", "Recent antibiotics"], ["ics", "Inhaled or oral corticosteroid"], ["den", "Wears dentures"], ["dry", "Dry mouth"], ["dm", "Diabetes"], ["hiv", "HIV / chemotherapy / immunosuppressed"], ["swal", "Pain on swallowing or behind the breastbone"], ["rec", "Recurrent (3rd episode or more)"], ["none", "No obvious cause found"], ["int", "On warfarin, QT-prolonging drug or other interacting medicine"], ["preg", "Pregnant"], ["bf", "Breastfed infant (check mother's nipples)"]];
    el.innerHTML = `<h4>Thrush treatment planner (Bhutan STG 2024, Merck)</h4><div class="row"><label>Age (years; 0 for infant)<input type="number" data-k="age" min="0" max="110" step="0.1"></label><label>Form<select data-k="form"><option value="ps">White plaques that wipe off</option><option value="er">Red sore patches / smooth tongue</option><option value="dn">Under denture</option><option value="ac">Corners of mouth (angular cheilitis)</option></select></label><label>Severity<select data-k="sev"><option value="m">Mild–moderate</option><option value="s">Severe / extensive</option></select></label></div><div class="checks">${R.map(([k, t]) => chk(k, t)).join("")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, out = U.$(".out", el), L = [];
      const age = parseFloat(g("age").value), form = g("form").value, sev = g("sev").value, child = !isNaN(age) && age < 12;
      const sys = sev === "s" || c("hiv") || c("swal");
      if (c("swal")) L.push("<b>Pain on swallowing:</b> possible oesophageal candidiasis — systemic antifungal and assess immune status (HIV).");
      if (form === "ac") L.push("Angular cheilitis: miconazole 2% cream (NEML) to corners; fix denture fit, lip licking, thumb sucking; check iron/B12 if no response.");
      if (sys && !(c("preg") && !c("swal") && sev !== "s")) {
        L.push("<b>Systemic:</b> fluconazole 150 mg once daily for 7 days, or itraconazole 100–200 mg daily for 7 days (STG adult doses)" + (child ? " — child: weight-based fluconazole from a paediatric formulary" : "") + ".");
        if (c("int")) L.push("<b>Interaction check:</b> azoles inhibit CYP450 — bleeding with warfarin, arrhythmia with QT drugs; consider topical instead.");
        if (c("preg")) L.push("Pregnancy: prefer topical; systemic azole only with specialist advice.");
      } else if (form !== "ac" || sev === "s") {
        L.push("<b>Topical:</b> nystatin 100,000 IU/mL by mouth 6-hourly for 7–14 days (STG)" + (!isNaN(age) && age < 1 ? " — infant: apply to plaques and inside cheeks" : "; hold in mouth before swallowing") + (!isNaN(age) && age < 5 ? "." : ". Alternative: clotrimazole troche (lozenge) dissolved 4–5 times daily for 14 days."));
      }
      const C = [];
      if (c("abx")) C.push("review need for antibiotics");
      if (c("ics")) C.push("spacer, rinse and spit after inhaled steroid");
      if (c("den") || form === "dn") C.push("remove denture at night, clean and disinfect, check fit");
      if (c("dry")) C.push("treat dry mouth");
      if (c("dm")) C.push("improve glucose control");
      if (c("bf")) C.push("treat mother's nipples at the same time");
      if (C.length) L.push("<b>Remove cause:</b> " + C.join("; ") + ".");
      if (c("none") || c("rec")) L.push("<b>Investigate:</b> HIV test, glucose/HbA1c" + (c("rec") ? ", culture and sensitivity (resistant species)" : "") + ".");
      L.push("Education (STG): oral hygiene, no sharing utensils, limit sugary/acidic food, avoid unnecessary antibiotics, follow-up.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  gingenl(el, U) {
    const F = [["phe", "Phenytoin or valproate"], ["cic", "Ciclosporin"], ["ccb", "Nifedipine, amlodipine or other calcium channel blocker"], ["ocp", "High-dose oral contraceptive"], ["preg", "Pregnant"], ["pub", "Puberty"], ["sys", "Fever, pallor, bruising, weight loss or night sweats"], ["diet", "Very poor diet (no fruit/vegetables), petechiae"], ["gi", "Crohn disease / bowel symptoms"], ["dm", "Diabetes with gum abscesses"], ["fam", "Family members with the same"], ["lump", "Single localised lump"], ["ulc", "Ulcerated, indurated, or tobacco/betel user"], ["plq", "Plaque/calculus visible, bleeds on brushing"]];
    el.innerHTML = `<h4>Gum enlargement cause and plan (Merck 2024, Bhutan STG)</h4><div class="checks">${F.map(([k, t]) => chk(k, t)).join("")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, out = U.$(".out", el), L = [];
      if (c("sys")) L.push("<b>Full blood count today</b> — leukaemic infiltration can present as swollen, bleeding gums.");
      if (c("lump") && c("ulc")) L.push("<b>Biopsy</b> — exclude squamous cell carcinoma.");
      else if (c("lump")) L.push("Single lump: pyogenic granuloma (pregnancy tumour) or epulis — remove irritant; excise and send for histology.");
      const D = [];
      if (c("phe")) D.push("phenytoin/valproate");
      if (c("cic")) D.push("ciclosporin");
      if (c("ccb")) D.push("calcium channel blocker");
      if (c("ocp")) D.push("high-dose OCP");
      if (D.length) L.push("<b>Drug-induced likely</b> (" + D.join(", ") + "): ask the prescriber about an alternative; if the drug must continue — strict hygiene + professional cleaning at least every 3 months; gingivectomy if function/hygiene affected.");
      if (c("preg")) L.push("Pregnancy: hormonal gingivitis/hyperplasia — strict hygiene, dental check every 3 months (STG); pregnancy tumour excised if troublesome; may regress after delivery.");
      if (c("pub")) L.push("Puberty: hormonal exaggeration of plaque gingivitis — hygiene, scaling.");
      if (c("diet")) L.push("Scurvy possible — dietary vitamin C history; treat deficiency.");
      if (c("gi")) L.push("Crohn: cobblestone granulomatous gums with flares — treat the bowel disease.");
      if (c("dm")) L.push("Diabetes: improve control; drain abscesses; frequent cleaning.");
      if (c("fam")) L.push("Hereditary gingival fibromatosis — periodontal specialist.");
      if (c("plq") || !L.length) L.push("Plaque control: scaling, reshape rough fillings, brushing + flossing; recall every 6–12 months (2 weeks–3 months if systemic predisposition).");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  malocplan(el, U) {
    const F = [["tra", "Bite changed after an injury"], ["step", "Step in jaw line, facial asymmetry, bleeding gum or numb lip after injury"], ["thumb", "Thumb sucking or tongue thrusting"], ["early", "Baby tooth lost early (caries/trauma)"], ["miss", "Permanent tooth missing, gap not replaced"], ["cleft", "Cleft lip/palate, Down syndrome or ectodermal dysplasia"], ["bite", "Biting cheeks/lips/tongue"], ["chew", "Difficulty chewing or speech problem"], ["tmd", "Jaw joint pain or clicking"], ["clean", "Food traps, caries or gum disease around crowded teeth"], ["prot", "Protruding upper incisors"], ["ret", "Finished orthodontics, retainer stopped"]];
    el.innerHTML = `<h4>Bite problem triage (Merck 2026, Bhutan STG 2024)</h4><div class="row"><label>Age (years)<input type="number" data-k="age" min="0" max="100" step="1"></label></div><div class="checks">${F.map(([k, t]) => chk(k, t)).join("")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, out = U.$(".out", el), L = [], age = parseFloat(g("age").value);
      if (c("tra") || c("step")) L.push("<b>Post-traumatic malocclusion:</b> suspect tooth displacement, alveolar or jaw fracture — radiograph; analgesia; refer to oral-maxillofacial surgeon (STG 17.9.1).");
      L.push("Examine correctly: retract each cheek and ask the patient to close on the <b>back</b> teeth.");
      const child = !isNaN(age) && age < 13;
      if (c("thumb")) L.push("Habit: counsel to stop thumb sucking/tongue thrusting; orthodontic review.");
      if (c("early")) L.push("Early baby-tooth loss: dental review for a space maintainer — molars drift forward and block successors.");
      if (c("miss")) L.push("Replace missing permanent tooth (bridge, implant, partial denture) to prevent drift and over-eruption.");
      if (c("cleft")) L.push("Syndromic/cleft: multidisciplinary orthodontic care.");
      if (c("prot")) L.push("Protruding incisors fracture easily — mouthguard for sport; orthodontic referral.");
      if (c("clean")) L.push("Hygiene: fluoride toothpaste, flossing or water flosser; treat caries/gum disease before orthodontics.");
      if (c("tmd")) L.push("Jaw joint symptoms: see TMD page; occlusal adjustment only by a dentist.");
      if (c("ret")) L.push("Relapse risk: removable retainer nightly for 2–3 years (or as orthodontist advises).");
      const need = c("bite") || c("chew") || c("prot") || c("clean") || c("thumb") || c("early") || c("cleft");
      if (need && !c("tra")) L.push(child ? "<b>Child:</b> refer for orthodontic assessment — interceptive appliances may reduce later need for jaw surgery." : "<b>Adult:</b> orthodontic options — braces or clear aligners (≈ 0.3 mm per aligner, ~2 weeks each), possible premolar extraction; orthognathic surgery if skeletal.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }

  });
})();
