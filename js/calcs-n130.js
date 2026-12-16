/* Calculators for batch N-130 (16 Dec 2026): fishbone, inrplan, penfast, burnoutchk, irischk.
   Sources as named on each page: fish bone reviews via search (symptom site correlates poorly with impaction site; negative exam does not exclude;
   < 40 years within 24 h without findings — discharge without imaging may be safe; > 40 years — urgent non-contrast CT; CT standard imaging;
   lateral neck X-ray role disputed; 81.6% relieved by primary management; endoscopy for persistent symptoms or positive CT). Warfarin: ACCP
   2012 table and UK NHS algorithms via search (INR 5–9 no bleeding: hold 1–2 doses ± oral vitamin K 1–2.5 mg; INR > 8–9: hold, oral vitamin K
   1–5 mg, daily INR; major bleeding: 4-factor PCC 25–50 U/kg + IV vitamin K 5–10 mg; FFP 15 mL/kg if no PCC; SC vitamin K less effective).
   PEN-FAST (Trubiano 2020, JAMA Intern Med via search: 5 or fewer years since reaction 2, anaphylaxis/angioedema or SCAR 2, treatment required 1;
   < 3 low risk, NPV 96.3%; PALACE trial — direct oral challenge safe in low risk). NICE CG183 Drug allergy (read: document allergy status and
   reaction details; refer to specialist after anaphylaxis or severe non-immediate cutaneous reaction; refer beta-lactam allergy if beta-lactam
   needed or frequent future need; consider referral if unable to take beta-lactams and another class; tryptase after anaphylaxis). WHO ICD-11
   burn-out (read: occupational phenomenon from unmanaged chronic workplace stress; exhaustion, mental distance/cynicism, reduced efficacy; not a
   medical condition). TB-IRIS reviews and MSF guideline via search (paradoxical vs unmasking; within 3 months, mostly first month; low CD4 and
   short TB–ART interval risk factors; ART within 2 weeks if CD4 < 50; PredART prednisone 40 mg 2 weeks then 20 mg 2 weeks for CD4 < 100 within
   30 days; treatment prednisolone 1.5 mg/kg 2 weeks then 0.75 mg/kg 2 weeks; do not interrupt ART unless life-threatening). */
(function () {
  const sel = (k, t, o) => `<label>${t}<select data-k="${k}">${o.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>`;
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  const num = (k, t, ph) => `<label>${t}<input type="number" inputmode="decimal" data-k="${k}" placeholder="${ph}"></label>`;
  const ul = L => `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
  const wire = (el, go) => { el.addEventListener("input", go); el.addEventListener("change", go); go(); };

  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

    fishbone(el, U) {
      el.innerHTML = `<h4>Fish/meat bone stuck in the throat</h4>
<div class="row">${num("age", "Age", "e.g. 45")}${num("h", "Hours since swallowing", "e.g. 6")}</div>
<div class="checks">${chk("seen", "Bone seen in tonsil / tongue base and removed")}${chk("pers", "Symptoms persist after examination")}${chk("below", "Pain below cricoid / retrosternal / cannot swallow saliva")}${chk("drool", "Drooling, cannot swallow")}${chk("fever", "Fever, neck swelling, crepitus")}${chk("chest", "Chest pain, haematemesis")}${chk("dent", "Dentures")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => parseFloat(U.$(`[data-k=${k}]`, el).value), g = k => U.$(`[data-k=${k}]`, el).checked, L = [], age = v("age"), h = v("h");
        if (!isNaN(age) && !(age >= 1 && age <= 110)) { out.innerHTML = ul(["Check age."]); return; }
        if (g("fever") || g("chest")) { out.innerHTML = ul(["<b>Possible perforation / deep neck infection / migration</b> — nil by mouth, IV antibiotics, urgent CT neck/chest and ENT/surgery (reviews; see deep-neck-infection)."]); return; }
        if (g("seen") && !g("pers")) { out.innerHTML = ul(["Bone removed and symptoms resolved — no imaging needed (review); return if pain, fever or difficulty swallowing (expert)."]); return; }
        L.push("Look first: tonsils, tongue base and vallecula with good light, tongue depressor ± indirect/flexible laryngoscopy — most bones lodge here (reviews; sites expert). Symptom site does not reliably show the bone's site (review).");
        if (g("drool") || g("below")) L.push("<b>Oesophageal impaction likely</b> — nil by mouth, <b>urgent CT</b> and endoscopy (reviews).");
        else if (age >= 40 || g("dent")) L.push("Age ≥ 40 (or dentures): <b>non-contrast CT</b> recommended urgently even with mild symptoms (2018 review).");
        else if (age < 40 && h <= 24 && !g("pers")) L.push("< 40 years, within 24 h, no findings: discharge without imaging may be safe — review if symptoms persist > 24–48 h (2018 review).");
        if (g("pers")) L.push("Persistent symptoms → CT; endoscopy if CT positive or symptoms continue (Taiwanese series via summary).");
        L.push("Lateral neck X-ray has limited, disputed value; a normal exam does not exclude a bone (reviews). Do not advise swallowing dry rice/bread to push it down (expert).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    inrplan(el, U) {
      el.innerHTML = `<h4>Warfarin: high INR and bleeding</h4>
<div class="row">${num("inr", "INR", "e.g. 7.5")}${num("wt", "Weight (kg)", "e.g. 60")}${sel("ind", "Indication", [["af", "AF / VTE (target 2–3)"], ["mv", "Mechanical mitral / older valve (target 2.5–3.5)"]])}</div>
<div class="checks">${chk("major", "Major/life-threatening bleed (intracranial, GI with shock)")}${chk("minor", "Minor bleeding (nose, gums, bruising)")}${chk("surg", "Needs urgent surgery")}${chk("risk", "High bleeding risk (recent bleed, older, low platelets)")}${chk("new", "New drug started (antibiotic, fluconazole, amiodarone, metronidazole)")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => parseFloat(U.$(`[data-k=${k}]`, el).value), g = k => U.$(`[data-k=${k}]`, el).checked, L = [], inr = v("inr"), wt = v("wt"), mv = U.$("[data-k=ind]", el).value === "mv";
        if (isNaN(inr)) { out.innerHTML = ul(["Enter INR."]); return; }
        if (!(inr >= 0.8 && inr <= 20)) { out.innerHTML = ul(["Check INR (0.8–20)."]); return; }
        const hi = mv ? 3.5 : 3;
        if (g("major")) {
          const pcc = wt > 0 ? `${Math.min(5000, Math.round(wt * 25 / 500) * 500)}–${Math.min(5000, Math.round(wt * 50 / 500) * 500)} units` : "25–50 U/kg (max 5000)";
          L.push(`<b>Major bleed</b>: stop warfarin; <b>4-factor PCC ${pcc}</b> + <b>vitamin K 5–10 mg IV</b>; if no PCC, FFP 15 mL/kg${wt > 0 ? ` (≈ ${Math.round(wt * 15)} mL)` : ""} (UK algorithms/ACCP via summary). Recheck INR after 30 min (expert).`);
          if (mv) L.push("Mechanical valve: still reverse for life-threatening bleeding; restart anticoagulation with cardiology advice (expert).");
        } else if (inr > hi) {
          if (inr < 5) L.push(`INR ${inr} above target (${mv ? "2.5–3.5" : "2–3"}): reduce or omit one dose; recheck in 2–7 days (expert).`);
          else if (inr < 8) L.push(`INR ${inr} without major bleeding: <b>withhold 1–2 doses</b>${g("risk") || g("minor") ? "; add oral vitamin K 1–2.5 mg (raised bleeding risk/minor bleed)" : "; vitamin K not routinely needed"} (ACCP via summary).`);
          else L.push(`INR ${inr} (≥ 8): <b>withhold warfarin; oral vitamin K ${mv ? "1–2 mg (lower dose — valve)" : "1–5 mg"}</b>; recheck INR daily until stable (UK algorithm via summary; valve dose expert).`);
          if (g("minor")) L.push("Minor bleeding: local measures; IV vitamin K 1–3 mg if INR high and bleeding persists (expert).");
        } else L.push(`INR ${inr} — ${inr < (mv ? 2.5 : 2) ? "below target: check adherence, diet, interacting drugs; adjust dose" : "in range"} (expert).`);
        if (g("surg")) L.push("Urgent surgery: PCC + IV vitamin K for emergency; for surgery within 24 h, vitamin K 1–5 mg IV/oral (expert).");
        if (g("new")) L.push("Interaction likely — check INR within 3–5 days of any new drug; see drug-interactions (expert).");
        L.push("Oral vitamin K works as well as IV for non-urgent reversal; subcutaneous is less effective (summary). Restart warfarin once INR in range, find the cause.");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    penfast(el, U) {
      el.innerHTML = `<h4>Penicillin allergy label: PEN-FAST risk</h4>
<div class="row">${sel("yr", "Time since reaction", [["old", "> 5 years / unknown childhood"], ["rec", "≤ 5 years ago"]])}${sel("type", "What happened", [["gi", "GI upset, headache, thrush (intolerance)"], ["rash", "Non-itchy or mild itchy rash, no blisters"], ["urt", "Urticaria / hives"], ["ana", "Anaphylaxis / angioedema"], ["scar", "Blisters, skin peeling, mucosal ulcers (SJS/TEN), DRESS"], ["unk", "Unknown"]])}</div>
<div class="checks">${chk("tx", "Needed treatment (antihistamine, steroid, adrenaline, admission)")}${chk("need", "Needs a beta-lactam now (e.g. syphilis, endocarditis, meningitis)")}${chk("fam", "Only family history")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => U.$(`[data-k=${k}]`, el).value, g = k => U.$(`[data-k=${k}]`, el).checked, L = [], t = v("type");
        if (g("fam")) { out.innerHTML = ul(["Family history alone is <b>not</b> an allergy — remove the label (expert; NICE: document accurately)."]); return; }
        if (t === "gi") { out.innerHTML = ul(["GI upset/headache is <b>intolerance, not allergy</b> — document as such and use penicillin (NICE CG183 table: allergic patterns; expert)."]); return; }
        let s = 0; if (v("yr") === "rec") s += 2; if (t === "ana" || t === "scar") s += 2; if (g("tx")) s += 1;
        L.push(`PEN-FAST score <b>${s}/5</b> → ${s < 3 ? "<b>low risk</b> (< 3: ~96% will tolerate penicillin)" : s === 3 ? "moderate risk" : "high risk"} (PEN-FAST).`);
        if (t === "scar") L.push("<b>Severe cutaneous reaction (SJS/TEN/DRESS)</b>: never rechallenge; avoid all beta-lactams unless specialist advises; refer to drug allergy service (NICE).");
        else if (t === "ana") L.push("Anaphylaxis: avoid penicillins; refer to specialist (NICE); cephalosporins with dissimilar side chains may be used with specialist advice (expert).");
        else if (s < 3) L.push("Low risk: a <b>direct oral amoxicillin challenge</b> under observation can remove the label where facilities exist (PALACE trial via summary; protocol expert).");
        if (g("need") && t !== "scar") L.push("Needs a beta-lactam: refer to specialist drug allergy service / allergist for testing or graded challenge (NICE).");
        L.push("Record drug, reaction, severity, date in notes and patient card (NICE). Alternatives meanwhile: macrolide, doxycycline, cotrimoxazole per infection (expert).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    burnoutchk(el, U) {
      el.innerHTML = `<h4>Burn-out in health workers (WHO ICD-11 dimensions)</h4>
<div class="checks">${chk("exh", "Exhausted, drained most days")}${chk("cyn", "Cynical, detached from patients or job")}${chk("eff", "Feel ineffective, making more mistakes")}${chk("work", "Linked to chronic workplace stress (shifts, staffing, conflict)")}${chk("dep", "Low mood, loss of interest outside work too")}${chk("sui", "Thoughts of self-harm or suicide")}${chk("alc", "More alcohol, sedatives or doma to cope")}${chk("sleep", "Poor sleep")}${chk("phys", "Weight loss, palpitations, new physical symptoms")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        if (g("sui")) L.push("<b>Suicidal thoughts — urgent help today</b>: do not stay alone, contact a psychiatrist or crisis service (expert; see suicide-self-harm). Doctors and nurses have high suicide risk (expert).");
        const d = ["exh", "cyn", "eff"].filter(g).length;
        L.push(d === 3 && g("work") ? "All three ICD-11 dimensions linked to work: <b>burn-out</b> — an occupational phenomenon, not a medical diagnosis (WHO)." : d ? `${d} of 3 burn-out dimensions (exhaustion, cynicism/distance, reduced efficacy) (WHO).` : "No burn-out dimensions ticked.");
        if (g("dep")) L.push("Symptoms outside work too: <b>screen for depression</b> (PHQ-9) — burn-out applies only to the work context (WHO; see depression-adult).");
        if (g("alc")) L.push("Substance use to cope — confidential support (see substance-use-adult) (expert).");
        if (g("phys")) L.push("New physical symptoms: medical review (thyroid, anaemia, diabetes) — see fatigue-approach (expert).");
        if (d) L.push("Individual: rest days, sleep, exercise, peer support, talk to a trusted colleague or counsellor; Organisational: workload, rosters, team support, debriefing after critical incidents — addressed with the employer (expert; WHO: unmanaged workplace stress).");
        if (g("sleep")) L.push("Sleep: regular schedule, limit night-shift runs, avoid sedative dependence (expert; see insomnia-adult).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    irischk(el, U) {
      el.innerHTML = `<h4>HIV and TB: ART timing and IRIS</h4>
<div class="row">${sel("st", "Question", [["time", "When to start ART after TB treatment?"], ["sus", "Worse after starting ART — IRIS?"]])}${num("cd4", "CD4 count", "e.g. 80")}${num("wk", "Weeks since ART started", "e.g. 3")}${num("wt", "Weight (kg)", "e.g. 50")}</div>
<div class="checks">${chk("tbm", "TB meningitis")}${chk("crypto", "Cryptococcal meningitis")}${chk("newtb", "TB newly found after ART (not on TB treatment)")}${chk("life", "Life-threatening (airway compression, raised ICP, deteriorating)")}${chk("resist", "Adherence poor / possible drug resistance")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => parseFloat(U.$(`[data-k=${k}]`, el).value), g = k => U.$(`[data-k=${k}]`, el).checked, L = [], st = U.$("[data-k=st]", el).value, cd4 = v("cd4"), wk = v("wk"), wt = v("wt");
        if (!isNaN(cd4) && !(cd4 >= 0 && cd4 <= 3000)) { out.innerHTML = ul(["Check CD4."]); return; }
        if (st === "time") {
          if (g("crypto")) L.push("<b>Cryptococcal meningitis: defer ART 4–6 weeks</b> after starting antifungal treatment (WHO; expert — not verified in summary; see cryptococcosis).");
          else if (g("tbm")) L.push("<b>TB meningitis</b>: do not start ART in the first 2 weeks — usually start after 4–8 weeks (WHO practice; expert, not verified in summary).");
          else L.push(`Start ART <b>within 2 weeks</b> of TB treatment${cd4 < 50 ? " (CD4 < 50 — as soon as possible)" : ""} (guidelines via summary); dolutegravir twice daily with rifampicin (expert).`);
          if (cd4 < 100 && !g("tbm") && !g("crypto")) L.push(`High IRIS risk (CD4 < 100, ART within 30 days): <b>prophylactic prednisone 40 mg daily for 2 weeks then 20 mg daily for 2 weeks</b>, starting with ART — reduced paradoxical TB-IRIS by ~30% (PredART via summary).`);
        } else {
          if (!isNaN(wk) && wk > 12) L.push(`${wk} weeks after ART — IRIS is less likely (usually within 3 months, mostly the first month) (review); think treatment failure, drug resistance, new infection.`);
          L.push(g("newtb") ? "<b>Unmasking TB-IRIS</b>: start TB treatment now; continue ART (MSF/review)." : "<b>Paradoxical TB-IRIS</b>: worsening TB features (fever, nodes, effusions) despite treatment after ART — diagnosis of exclusion (INSHI).");
          L.push("Exclude: other opportunistic infection, drug-resistant TB, poor adherence, drug reaction (review; expert).");
          if (g("resist")) L.push("Possible resistance: GeneXpert/culture with DST (expert).");
          L.push(`Treatment: <b>prednisolone 1.5 mg/kg daily for 2 weeks then 0.75 mg/kg for 2 weeks</b>${wt > 0 ? ` (≈ ${Math.round(wt * 1.5)} mg then ${Math.round(wt * 0.75)} mg)` : ""} (MSF); NSAIDs for mild; aspirate large nodes/abscesses (expert).`);
          L.push(g("life") ? "<b>Life-threatening IRIS</b>: high-dose steroid, specialist; interrupting ART is considered only here (MSF)." : "<b>Do not stop ART</b> (MSF).");
        }
        out.innerHTML = ul(L);
      };
      wire(el, go);
    }
  });
})();
