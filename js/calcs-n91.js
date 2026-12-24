/* Calculators for batch N-91 (9 Dec 2026): syphplan, mushplan, cstcheck, moyacheck, fndsigns.
   Sources as named on each page: Bhutan STG 2024 (syphilis, mushroom poisoning, paracetamol NAC regimen, meningitis doses);
   Merck Manual Professional (syphilis Aug 2025, congenital syphilis, mushroom poisoning Mar 2026, cavernous sinus thrombosis
   Apr 2026, functional neurological symptom disorder Jun 2026); CDC STI Treatment Guidelines 2021 (congenital syphilis);
   Chinese moyamoya consensus 2024 (Stroke Vasc Neurol 2026). */
(function () {
  const sel = (k, t, o) => `<label>${t}<select data-k="${k}">${o.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>`;
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  const num = (k, t, ph) => `<label>${t}<input type="number" inputmode="decimal" data-k="${k}" placeholder="${ph}"></label>`;
  const ul = L => `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
  const wire = (el, go) => { el.addEventListener("input", go); el.addEventListener("change", go); go(); };
  const numv = (el, U, k) => { const s = U.$(`[data-k=${k}]`, el).value.trim(); if (s === "") return null; const n = Number(s); return isFinite(n) ? n : NaN; };
  const r1 = x => Math.round(x * 10) / 10;
  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

    syphplan(el, U) {
      el.innerHTML = `<h4>Syphilis: treatment by stage</h4>
<div class="row">${sel("who", "Patient", [["a", "Adult / adolescent (not pregnant)"], ["p", "Pregnant"], ["n", "Newborn (mother with syphilis)"]])}${sel("st", "Stage", [["e", "Primary, secondary or early latent (< 1 year)"], ["l", "Late latent (> 1 year) or unknown duration"], ["t", "Tertiary (gumma, cardiovascular)"], ["ns", "Neurosyphilis, ocular or otic syphilis"]])}</div>
<div class="row">${sel("nb", "Newborn status", [["c", "Proven/highly probable (abnormal exam or tests)"], ["u", "Mother untreated, inadequately treated or treated < 30 days before birth"], ["ok", "Mother adequately treated ≥ 30 days before birth, baby normal"]])}${num("wt", "Weight (kg)", "e.g. 3")}</div>
<div class="checks">${chk("alg", "Serious penicillin allergy (anaphylaxis, bronchospasm, urticaria)")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const g = k => U.$(`[data-k=${k}]`, el).value, who = g("who"), st = g("st"), nb = g("nb"), alg = U.$("[data-k=alg]", el).checked, w = numv(el, U, "wt"), L = [];
        if (w !== null && (isNaN(w) || w < 0.4 || w > 150)) { out.innerHTML = "Enter weight from 0.4 to 150 kg."; return; }
        if (who === "n") {
          if (w === null) { out.innerHTML = "Enter the baby's weight."; return; }
          if (w > 10) { out.innerHTML = "Newborn weight should be under 10 kg — check the entry."; return; }
          const d = Math.round(w * 50000).toLocaleString("en");
          if (nb === "c") L.push(`<b>Benzylpenicillin (aqueous penicillin G) 50,000 units/kg = ${d} units IV</b> every 12 h in the first 7 days of life, then every 8 h, total <b>10 days</b> (CDC 2021). Alternative: procaine penicillin 50,000 units/kg IM once daily × 10 days (CDC 2021). If ≥ 1 day is missed, restart the course (Merck).`);
          else if (nb === "u") L.push(`Full evaluation (exam, RPR titre vs mother, CBC, CSF, long-bone X-ray). If any abnormal or follow-up uncertain → 10-day IV course (${d} units/dose). If evaluation fully normal and follow-up certain → <b>benzathine penicillin 50,000 units/kg = ${d} units IM once</b> (CDC 2021; Merck).`);
          else L.push(`No treatment usually needed; follow RPR until negative. Benzathine penicillin 50,000 units/kg = ${d} units IM once may be considered if follow-up is uncertain (CDC 2021).`);
          L.push("Follow-up RPR every 3 months until non-reactive (Merck).");
          out.innerHTML = ul(L); return;
        }
        if (st === "ns") {
          L.push("<b>Admit.</b> Aqueous benzylpenicillin 4 million units IV every 4 h (18–24 million units/day) for 10–14 days (Merck); then benzathine penicillin 2.4 million units IM weekly for 1–3 weeks may follow (Merck).");
          if (alg) L.push("Allergy: ceftriaxone 2 g IV daily × 14 days can work (cross-reaction possible), or desensitise (Merck).");
        } else if (st === "e") {
          L.push("<b>Benzathine penicillin 2.4 million units IM, single dose</b> — 1.2 million units into each buttock (Bhutan STG; Merck).");
          if (alg) L.push(who === "p" ? "<b>Pregnant + allergic: admit and desensitise, then penicillin</b> — doxycycline is contraindicated and erythromycin/azithromycin do not treat the baby (Merck)." : "Allergy: <b>doxycycline 100 mg twice daily × 14 days</b> (Bhutan STG; Merck). Erythromycin 500 mg four times daily × 14 days is the STG alternative.");
        } else {
          L.push("<b>Benzathine penicillin 2.4 million units IM once weekly × 3 weeks</b> (7.2 million units total) (Bhutan STG; Merck).");
          if (alg) L.push(who === "p" ? "<b>Pregnant + allergic: admit and desensitise</b> (Merck)." : "Allergy: <b>doxycycline 100 mg twice daily × 28–30 days</b> (Merck 28 days; Bhutan STG 30 days).");
        }
        if (who === "p") L.push("Pregnancy: treat at once; ultrasound if diagnosed in the second half; warn about Jarisch–Herxheimer reaction (fever, contractions) (Merck).");
        L.push("Test for HIV; notify and treat partners from the last 90 days presumptively (Merck). Repeat RPR at 6 and 12 months — expect a 4-fold fall (Merck; Bhutan STG).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    mushplan(el, U) {
      el.innerHTML = `<h4>Mushroom poisoning: risk and first steps</h4>
<div class="row">${num("hrs", "Hours from eating to first symptoms", "e.g. 8")}${num("since", "Hours since eating (now)", "e.g. 1")}${num("wt", "Weight (kg)", "e.g. 50")}</div>
<div class="row">${sel("age", "Patient", [["a", "Adult"], ["c", "Child"]])}</div>
<div class="checks">${chk("musc", "Sweating, salivation, small pupils, slow pulse, wheeze")}${chk("hall", "Hallucinations, agitation")}${chk("jaun", "Jaundice, bleeding, confusion")}${chk("urine", "Little urine")}${chk("many", "Others who ate the same meal are ill")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const h = numv(el, U, "hrs"), s = numv(el, U, "since"), w = numv(el, U, "wt"), child = U.$("[data-k=age]", el).value === "c", c = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        if (h !== null && (isNaN(h) || h < 0 || h > 240)) { out.innerHTML = "Enter onset time from 0 to 240 hours."; return; }
        if (s !== null && (isNaN(s) || s < 0 || s > 480)) { out.innerHTML = "Enter time since eating from 0 to 480 hours."; return; }
        if (w !== null && (isNaN(w) || w < 2 || w > 200)) { out.innerHTML = "Enter weight from 2 to 200 kg."; return; }
        if (h === null && !c("jaun")) { out.innerHTML = "Enter when symptoms started (hours after eating)."; return; }
        const late = (h !== null && h >= 6) || c("jaun");
        if (late) L.push("<b>HIGH RISK — onset ≥ 6 h (or liver signs): treat as amatoxin (Amanita) poisoning until proved otherwise</b> (Bhutan STG; Merck). Admit; refer to a hospital with ICU.");
        else if (h < 2) L.push("Onset < 2 h — usually a benign course (Bhutan STG), but observe and recheck: mixed meals can contain a late-acting species too.");
        else L.push("Onset 2–6 h — intermediate; observe at least 24 h with liver and kidney tests (STG: > 6 h is the serious group).");
        if (s !== null && s <= 1) L.push(`Within 1 hour of eating → ${dr("activated_charcoal", "activated charcoal")} if airway safe (Bhutan STG).`);
        L.push("Labs: CBC, LFT, kidney function, electrolytes, blood glucose (Bhutan STG); add INR. Watch glucose — hypoglycaemia occurs (Merck).");
        L.push("IV fluids for vomiting/diarrhoea; IV metoclopramide 10 mg (adult) for vomiting (Bhutan STG).");
        if (c("musc")) L.push(w !== null ? `Muscarinic signs → atropine ${child ? `0.02 mg/kg = <b>${Math.round(w * 0.02 * 100) / 100} mg IV</b>` : "<b>0.5–1 mg IV</b>"}, repeat until secretions dry and pulse/BP improve (Bhutan STG).` : "Muscarinic signs → atropine (adult 0.5–1 mg IV; child 0.02 mg/kg) — enter weight (Bhutan STG).");
        if (c("hall")) L.push("Hallucinogenic species: calm room; benzodiazepine if agitated (Merck).");
        if (late && w !== null) L.push(`Amatoxin: N-acetylcysteine (Bhutan STG) — paracetamol regimen: <b>${Math.round(w * 150)} mg</b> over 1 h, then <b>${Math.round(w * 50)} mg</b> over 4 h, then <b>${Math.round(w * 100)} mg</b> over 16 h (STG doses). Benefit unproven (Merck).`);
        if (c("jaun")) L.push("<b>Liver failure signs — urgent referral; transplant may be the only cure</b> (Merck).");
        if (c("urine")) L.push("Oliguria — kidney injury (Amanita smithiana / Cortinarius-type); may need dialysis (Merck).");
        if (c("many")) L.push("Cluster: find and treat everyone who ate the meal, including people still well; keep a sample for identification (Merck).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    cstcheck(el, U) {
      el.innerHTML = `<h4>Swollen eye with fever: orbital cellulitis or cavernous sinus thrombosis?</h4>
<div class="checks">${chk("bil", "Both eyes involved (or spreading to the other eye)")}${chk("cn", "Eye movement palsy (esp. lateral gaze, 6th nerve), dilated pupil or ptosis")}${chk("sens", "Numb forehead/cheek (trigeminal)")}${chk("ment", "Confusion, drowsiness, seizure or focal weakness")}${chk("head", "Severe headache behind the eye")}${chk("dent", "Dental infection source")}</div>
<div class="row">${sel("age", "Patient", [["a", "Adult"], ["c", "Child"]])}${num("wt", "Weight (kg)", "e.g. 60")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const c = k => U.$(`[data-k=${k}]`, el).checked, child = U.$("[data-k=age]", el).value === "c", w = numv(el, U, "wt"), L = [];
        if (w !== null && (isNaN(w) || w < 2 || w > 200)) { out.innerHTML = "Enter weight from 2 to 200 kg."; return; }
        const n = ["bil", "cn", "sens", "ment"].filter(c).length;
        if (n) L.push(`<b>${n} feature(s) pointing to cavernous sinus thrombosis</b> — cranial nerve signs, both eyes, or altered mental state separate it from orbital cellulitis (Merck). <b>Urgent contrast MRI/MR venogram or CT venogram</b>; blood cultures.`);
        else L.push("No distinguishing feature ticked — orbital cellulitis is far commoner; still image (CT/MRI) if proptosis, painful or reduced eye movement or reduced vision (Merck).");
        if (n || c("head")) {
          if (w === null) L.push("Enter weight for doses.");
          else if (child) L.push(`Ceftriaxone 50 mg/kg every 12 h = <b>${Math.round(Math.min(w * 50, 2000))} mg IV</b> (100 mg/kg/day, meningitis dose; max 2 g/dose) + cloxacillin 50 mg/kg every 6 h = <b>${Math.round(Math.min(w * 50, 2000))} mg IV</b> (vancomycin if MRSA likely)${c("dent") ? ` + metronidazole 7.5 mg/kg every 8 h = <b>${Math.round(Math.min(w * 7.5, 500))} mg</b>` : ""}.`);
          else L.push(`Ceftriaxone <b>2 g IV every 12 h</b> (meningitis dose, Bhutan STG) + an anti-staphylococcal drug — cloxacillin 2 g IV every 4–6 h, or vancomycin if MRSA prevalent (Merck)${c("dent") ? " + metronidazole 500 mg IV every 8 h (dental source, Merck)" : ""}.`);
          L.push("Add heparin (UFH or LMWH) if no contraindication; dexamethasone may help cranial nerve dysfunction (Merck). Urgent ENT drainage for sphenoid sinusitis not improving in 24 h (Merck).");
        }
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    moyacheck(el, U) {
      el.innerHTML = `<h4>Could this stroke/TIA be moyamoya?</h4>
<div class="checks">${chk("kid", "Child (peak 5–9 years) or young adult")}${chk("cry", "Weakness/numbness brought on by crying, blowing, exercise or hyperventilation")}${chk("rep", "Repeated TIAs, sometimes alternating sides")}${chk("ich", "Intracerebral or intraventricular bleed in a young adult")}${chk("assoc", "Sickle cell disease, Down syndrome, NF1 or cranial radiotherapy")}${chk("fam", "Family history of moyamoya / East Asian ancestry")}</div>
<div class="row">${num("wt", "Weight (kg)", "e.g. 20")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const c = k => U.$(`[data-k=${k}]`, el).checked, w = numv(el, U, "wt"), L = [];
        if (w !== null && (isNaN(w) || w < 3 || w > 200)) { out.innerHTML = "Enter weight from 3 to 200 kg."; return; }
        const n = ["kid", "cry", "rep", "ich", "assoc", "fam"].filter(c).length;
        if (!n) { out.innerHTML = "Tick the features present."; return; }
        L.push(n >= 2 ? `<b>${n} pointers — look for moyamoya</b>: MRI + MR angiography; DSA (Suzuki staging) at a neurovascular centre (Chinese consensus 2024).` : "One pointer — consider moyamoya if imaging shows bilateral distal ICA narrowing.");
        if (c("assoc")) L.push("Associated condition → this is <b>moyamoya syndrome</b> (e.g. sickle cell, NF1, Down syndrome) (JCM 2026).");
        if (c("ich")) L.push("Haemorrhagic presentation: no antiplatelet; neurosurgical review; revascularise after the clot is absorbed (1–3 months) (consensus 2024).");
        else L.push(w !== null && w < 50 ? `Ischaemic: aspirin 3–5 mg/kg/day = <b>${Math.round(w * 3)}–${Math.round(w * 5)} mg/day</b> (child stroke dosing on the stroke-child page), after bleeding is excluded; weigh bleeding risk (consensus 2024).` : "Ischaemic: antiplatelet (aspirin 75 mg/day adult) after bleeding is excluded; weigh bleeding risk (consensus 2024).");
        L.push("Avoid dehydration, hypotension and hyperventilation (crying, fever, anaesthesia) — they cause ischaemia; refer for revascularisation (indirect bypass first choice in children) (consensus 2024).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    fndsigns(el, U) {
      el.innerHTML = `<h4>Functional neurological disorder: positive signs and red flags</h4>
<p style="margin:0 0 6px">Positive signs (rule-in, Merck):</p>
<div class="checks">${chk("hoover", "Hoover sign (hip extension returns when the other leg lifts)")}${chk("tiptoe", "Weak plantar flexion on the bed but walks on tiptoes")}${chk("tremor", "Tremor changes/stops when copying a rhythm with the other hand")}${chk("eyes", "Eyes forcibly closed / resists eye opening during an attack")}${chk("tunnel", "Tubular (tunnel) visual field")}${chk("long", "Attack > 30 min with normal sensorium after (STG Table 7.2)")}</div>
<p style="margin:6px 0">Red flags (look for another cause first):</p>
<div class="checks">${chk("bite", "Lateral tongue bite, injury or incontinence in an attack")}${chk("post", "Confused/drowsy after the attack; attacks from sleep")}${chk("obj", "Objective sign: extensor plantar, wasting, absent reflexes, papilloedema, fever")}${chk("old", "First symptoms after age 50 or progressive course")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const c = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        const pos = ["hoover", "tiptoe", "tremor", "eyes", "tunnel", "long"].filter(c).length, red = ["bite", "post", "obj", "old"].filter(c).length;
        if (!pos && !red) { out.innerHTML = "Tick the findings."; return; }
        if (red) L.push(`<b>${red} red flag(s)</b> — investigate for epilepsy or structural disease first (EEG, MRI, labs); FND and organic disease can co-exist (Merck; Bhutan STG).`);
        if (pos) L.push(`${pos} positive sign(s) of FND. ${red ? "Diagnosis needs both positive signs and exclusion of the red-flag causes." : "With a normal examination otherwise, <b>FND is likely</b> — diagnosis rests on positive signs, not only normal tests (Merck)."}`);
        if (pos && !red) L.push("Explain the diagnosis clearly as real and treatable; physiotherapy and CBT/psychotherapy; treat depression/anxiety; avoid repeated tests and unneeded antiepileptics (Merck).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    }
  });
})();
