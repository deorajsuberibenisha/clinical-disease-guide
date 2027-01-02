/* New-disease batch N-39 calculators (5 Dec 2026). File: js/calcs-n39.js — pmscheck, bartplan, raynaudcheck, bhscheck, nightplan.
   pmscheck: DSM-5-TR PMDD criteria as summarised in Merck PMS 2026 + Carlini 2022 + Tiranini & Nappi 2022.
   bartplan: Merck Bartholin gland cyst and abscess 2026 + Karabük 2022. raynaudcheck: Merck Raynaud 2025 + Klein-Weigel 2021.
   bhscheck: Merck breath-holding spells 2025 + Leung 2019 (iron 3 mg/kg/day for 12 weeks). nightplan: Merck sleep problems in
   children 2025 + Merck parasomnias 2026 + Mainieri 2023. */
(function () {
  const sel = (k, t, o) => `<label>${t}<select data-k="${k}">${o.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>`;
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  const num = (k, t, ph) => `<label>${t}<input type="number" inputmode="decimal" data-k="${k}" placeholder="${ph}"></label>`;
  const ul = L => `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
  const wire = (el, go) => { el.addEventListener("input", go); el.addEventListener("change", go); go(); };
  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

  pmscheck(el, U) {
    const core = [["c1", "Marked mood swings, sudden sadness or sensitivity to rejection"], ["c2", "Marked irritability, anger or more conflicts"], ["c3", "Marked low mood, hopelessness or self-criticism"], ["c4", "Marked anxiety, tension or feeling on edge"]];
    const other = [["o1", "Less interest in usual activities"], ["o2", "Difficulty concentrating"], ["o3", "Low energy or tiredness"], ["o4", "Marked appetite change, overeating or cravings"], ["o5", "Sleeping too much or too little"], ["o6", "Feeling overwhelmed or out of control"], ["o7", "Physical symptoms: breast tenderness, bloating, swelling, weight gain, joint or muscle pain"]];
    el.innerHTML = `<h4>PMDD criteria check (DSM-5-TR via Merck)</h4><p style="margin:0 0 6px"><b>Core mood symptoms</b></p><div class="checks">${core.map(([k, t]) => chk(k, t)).join("")}</div><p style="margin:8px 0 6px"><b>Other symptoms</b></p><div class="checks">${other.map(([k, t]) => chk(k, t)).join("")}</div><p style="margin:8px 0 6px"><b>Pattern</b></p><div class="checks">${chk("free", "Symptoms improve within a few days of bleeding and are minimal or absent in the week after")}${chk("most", "Present in most cycles over the past year")}${chk("func", "Interfere with work, school, social life or relationships")}${chk("diary", "Confirmed by a daily diary over at least 2 cycles")}${chk("sui", "Thoughts of self-harm or suicide")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const c = k => U.$(`[data-k=${k}]`, el).checked, out = U.$(".out", el);
      const nc = core.filter(([k]) => c(k)).length, no = other.filter(([k]) => c(k)).length, tot = nc + no;
      const L = [];
      if (c("sui")) L.push("<b>Suicidal thoughts: assess risk today</b> and make a safety plan; refer to mental health.");
      L.push(`Symptoms ticked: ${tot} (core mood ${nc}, other ${no}).`);
      if (tot === 0) { L.push("Tick the symptoms that occur before menses."); out.innerHTML = ul(L); return; }
      if (!c("free")) {
        L.push("No symptom-free week after menses: this is <b>not PMS/PMDD</b> as defined — look for depression, anxiety or another illness (premenstrual worsening possible).");
        out.innerHTML = ul(L); return;
      }
      const pmdd = tot >= 5 && nc >= 1 && no >= 1 && c("most") && c("func");
      if (pmdd && c("diary")) L.push("<b>PMDD criteria met</b> (≥ 5 symptoms, ≥ 1 core mood symptom, ≥ 1 other, most cycles, functional impairment, confirmed by diary).");
      else if (pmdd) L.push("<b>PMDD likely</b> — confirm with a daily diary for at least 2 cycles before final diagnosis (Merck).");
      else L.push("<b>PMS</b> (luteal-phase symptoms without full PMDD criteria" + (tot >= 5 && nc === 0 ? "; PMDD needs at least one core mood symptom" : "") + ").");
      L.push("Everyone: sleep, regular exercise, smaller meals with less sugar and caffeine, calcium 500–600 mg twice daily, CBT or stress reduction; NSAID for pain.");
      if (pmdd || nc >= 1) L.push("Mood symptoms: <b>SSRI</b> (fluoxetine, NEML), daily or only from ~14 days before the expected period until bleeding; or a drospirenone COC if contraception is wanted. Review at the next cycle.");
      out.innerHTML = ul(L);
    };
    wire(el, go);
  },

  bartplan(el, U) {
    el.innerHTML = `<h4>Bartholin cyst or abscess plan (Merck)</h4><div class="row">${sel("type", "Swelling", [["cyst", "Painless or mildly uncomfortable cyst"], ["sym", "Cyst causing persistent pain or trouble sitting, walking or with sex"], ["abs", "Hot, red, very tender (abscess)"]])}</div><div class="checks" style="margin-top:8px">${chk("solid", "Solid, hard or fixed mass, or no response to treatment")}${chk("age", "Age 40 or more, or postmenopausal")}${chk("cell", "Spreading redness (cellulitis) around the gland")}${chk("fever", "Fever or unwell")}${chk("rec", "Recurrent cyst or abscess")}${chk("mrsa", "MRSA risk (previous MRSA, recent hospital stay)")}${chk("dm", "Poorly controlled diabetes or immunocompromise")}${chk("word", "Word catheter available")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, out = U.$(".out", el), t = g("type").value;
      const L = [];
      if (c("solid")) L.push("<b>Biopsy</b> — rule out Bartholin gland carcinoma before treating as a cyst (Merck).");
      else if (c("age")) L.push("Age ≥ 40 or postmenopausal: some experts advise <b>biopsy</b> (Merck).");
      if (t === "cyst") L.push("No or mild symptoms: <b>no treatment</b> needed; warm sitz baths for discomfort. Return if it grows or becomes painful.");
      else {
        const proc = c("word") ? "<b>Word catheter</b> left 4–6 weeks, or marsupialization" : "<b>Marsupialization</b> (Word catheter not available) — avoid simple stab incision alone";
        L.push((t === "abs" ? "Abscess: analgesia, <b>incision and drainage</b> with " : "Persistent symptoms: a procedure that leaves a lasting opening — ") + proc + " (Merck; Karabük).");
        if (t === "abs") L.push("Culture the pus; test for gonorrhoea and chlamydia if discharge.");
      }
      if (c("rec")) L.push("Recurrent: marsupialization or <b>gland excision</b> (Merck); check blood glucose.");
      const abx = t === "abs" && (c("cell") || c("fever") || c("rec") || c("mrsa") || c("dm"));
      if (abx) {
        if (c("dm")) L.push("<b>Admit for IV antibiotics</b> (poorly controlled diabetes or immunocompromise — Merck).");
        else L.push("<b>Oral antibiotics</b> covering MRSA: cotrimoxazole ± amoxicillin–clavulanate, or cotrimoxazole + metronidazole (Merck; all NEML). Doses on drug cards.");
      } else if (t === "abs") L.push("No cellulitis, fever, recurrence or MRSA risk: <b>no antibiotics</b> needed after drainage (Merck).");
      out.innerHTML = ul(L);
    };
    wire(el, go);
  },

  raynaudcheck(el, U) {
    const sec = [["old", "Onset after age 40"], ["kid", "Onset in childhood"], ["asym", "Severe, painful or one-sided attacks"], ["ulc", "Fingertip ulcers, pits or gangrene"], ["puffy", "Puffy fingers or skin thickening"], ["ctd", "Joint pain, rash, dry eyes/mouth, swallowing trouble or breathlessness"], ["ana", "Positive ANA or specific antibodies"], ["vib", "Uses vibrating tools"], ["bsym", "Weight loss, fevers or night sweats"]];
    el.innerHTML = `<h4>Raynaud: primary or secondary? (Merck; Klein-Weigel)</h4><div class="row">${sel("freq", "Attacks", [["rare", "Occasional, mild"], ["often", "Frequent or disabling"]])}</div><div class="checks" style="margin-top:8px">${sec.map(([k, t]) => chk(k, t)).join("")}${chk("drug", "Takes a beta-blocker, ergot, migraine drug or decongestant")}${chk("smoke", "Smokes or uses nicotine")}${chk("crit", "Finger stays white, black or very painful after warming")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const c = k => U.$(`[data-k=${k}]`, el).checked, out = U.$(".out", el), f = U.$(`[data-k=freq]`, el).value;
      const L = [];
      if (c("crit")) L.push("<b>Critical digital ischaemia — urgent hospital/specialist care today</b> (Merck).");
      const flags = sec.filter(([k]) => c(k)).map(([, t]) => t.toLowerCase());
      if (flags.length) {
        L.push(`<b>Features of secondary Raynaud</b>: ${flags.join("; ")}.`);
        L.push("Check FBC, ESR/CRP, ANA with specific antibodies (anti-centromere, anti-Scl-70, anti-dsDNA), RF/anti-CCP, thyroid; refer to rheumatology for capillaroscopy (Merck; Klein-Weigel).");
        if (c("bsym") || c("old")) L.push("New onset in older age or B symptoms: consider cancer screening (Klein-Weigel).");
        if (c("vib")) L.push("Vibration exposure: occupational review (hand-arm vibration).");
      } else L.push("<b>Primary Raynaud likely</b> (no secondary features). Check ANA once; if negative and examination normal, no specialist follow-up needed (Klein-Weigel).");
      L.push("Keep the whole body warm, gloves and socks, warm hands at the first sign; keep a Raynaud diary.");
      if (c("smoke")) L.push("<b>Stop smoking</b> — nicotine triggers vasospasm (Merck).");
      if (c("drug")) L.push("<b>Stop or switch</b> the vasoconstricting drug (beta-blockers, ergots contraindicated — Merck).");
      L.push(f === "often" ? "Frequent attacks: long-acting <b>nifedipine SR</b> (NEML) or amlodipine; expect fewer, not zero, attacks. Alternatives: losartan, fluoxetine (Merck)." : "Occasional mild attacks: no medicine needed (Klein-Weigel).");
      out.innerHTML = ul(L);
    };
    wire(el, go);
  },

  bhscheck(el, U) {
    el.innerHTML = `<h4>Breath-holding spell check and iron dose (Merck; Leung)</h4><div class="row">${sel("type", "Colour during spell", [["cy", "Blue (after crying, anger)"], ["pa", "Pale (after pain or fright)"]])}${num("wt", "Weight (kg)", "e.g. 11")}${num("hb", "Haemoglobin (g/dL, optional)", "e.g. 10.2")}</div><div class="checks" style="margin-top:8px">${chk("trig", "Always a clear trigger (upset, fright, minor injury)")}${chk("cry", "Crying or pain comes first, then colour change, then limp or stiff")}${chk("short", "Recovers within about a minute")}${chk("sleep", "Episodes during sleep or with no trigger")}${chk("jerk", "Stiffening or jerks before any colour change, or long drowsiness after")}${chk("ex", "Triggered by exercise or loud noise, or family history of sudden death/fainting/deafness")}${chk("age", "Started before 6 months or after 5 years, or developmental delay")}${chk("snore", "Loud snoring with pauses")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, out = U.$(".out", el), t = g("type").value;
      const wv = g("wt").value.trim(), hv = g("hb").value.trim();
      const w = parseFloat(wv), h = parseFloat(hv);
      if (wv !== "" && (isNaN(w) || w < 3 || w > 40)) { out.innerHTML = "<p style='margin:0'>Enter weight between 3 and 40 kg.</p>"; return; }
      if (hv !== "" && (isNaN(h) || h < 3 || h > 20)) { out.innerHTML = "<p style='margin:0'>Enter haemoglobin between 3 and 20 g/dL.</p>"; return; }
      const L = [];
      const atyp = c("sleep") || c("jerk") || c("ex") || c("age") || !c("trig");
      if (atyp) L.push("<b>Atypical features</b> — not a simple breath-holding spell until proven: <b>ECG (QTc)</b> and EEG; refer to paediatrics/neurology (Leung; Merck).");
      else if (c("cry") && c("short")) L.push(`<b>Typical ${t === "cy" ? "cyanotic" : "pallid"} breath-holding spell</b>. Reassure: harmless, not epilepsy, outgrown by school age (Merck).`);
      else L.push("Trigger present — tick the sequence and recovery boxes to confirm a typical spell; if unsure, ask parents to film an episode.");
      if (t === "pa" && !atyp) L.push("Pallid spells: <b>ECG</b> to exclude long QT (Leung).");
      if (c("snore")) L.push("Snoring with pauses: assess for obstructive sleep apnoea (Merck).");
      if (!isNaN(w)) {
        const d = Math.round(Math.min(3 * w, 60) * 10) / 10;
        L.push(`<b>Iron</b>: elemental iron 3 mg/kg/day = <b>${d} mg once daily for 12 weeks</b> (Leung)${3 * w > 60 ? "; 60 mg is the most" : ""}. One Bhutan tablet has 60 mg of elemental iron${!isNaN(h) && h < 11 ? " — Hb below 11 g/dL: treat iron deficiency anaemia fully (Anaemia in children page)" : ""}.`);
      } else L.push("Enter weight for the iron dose (3 mg/kg/day elemental iron, maximum 60 mg, for 12 weeks).");
      L.push("Parents: lay the child on the side, nothing in the mouth, do not shake; carry on normally afterwards. No anti-epileptic drugs (Leung).");
      out.innerHTML = ul(L);
    };
    wire(el, go);
  },

  nightplan(el, U) {
    el.innerHTML = `<h4>Night-time episode: type and plan (Merck; Mainieri)</h4><div class="row">${sel("when", "When in the night", [["early", "First few hours after falling asleep"], ["late", "Second half of the night / early morning"], ["any", "Any time, including soon after dozing"]])}${sel("rec", "Child's state", [["no", "Cannot be comforted, confused, no memory next day"], ["yes", "Wakes fully, seeks comfort, remembers a dream"]])}${sel("beh", "Main behaviour", [["scream", "Screams, terrified, thrashes"], ["walk", "Gets up and walks or does things"], ["conf", "Sits up confused, moans"]])}</div><div class="checks" style="margin-top:8px">${chk("stereo", "Episodes look the same each time (stereotyped), several per night, or with stiff postures")}${chk("injury", "Injury, leaving the house, or dangerous acts")}${chk("pred", "Happens at about the same time each night")}${chk("snore", "Loud snoring or pauses in breathing")}${chk("legs", "Restless legs or kicking in sleep")}${chk("short", "Short or irregular sleep, late bedtimes")}${chk("adult", "Started in adulthood, or acts out dreams in an older adult")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, out = U.$(".out", el), wh = g("when").value, rc = g("rec").value, b = g("beh").value;
      const L = [];
      if (c("stereo") || wh === "any") L.push("<b>Red flag</b>: stereotyped, frequent or any-time episodes may be <b>sleep-related epilepsy</b> — refer for EEG / video-polysomnography (Mainieri).");
      if (c("adult")) L.push("Adult onset or dream enactment in older adult: refer (video-polysomnography; REM sleep behaviour disorder — Merck).");
      if (rc === "yes") L.push(`<b>Nightmares</b> likely (REM${wh === "late" ? ", later in the night" : ""}). Comfort, calm routine, avoid frightening media before bed; diary if frequent; look for stress or trauma (Merck).`);
      else {
        const nm = b === "walk" ? "Sleepwalking" : b === "conf" ? "Confusional arousal" : "Night terror";
        L.push(`<b>${nm}</b> — a disorder of arousal from deep NREM sleep${wh === "late" ? " (usually early in the night; late timing is less typical)" : ""}. Reassure; do not wake or restrain; guide back to bed (Merck).`);
        L.push("Regular sufficient sleep; avoid caffeine; safe room: lock doors and windows, gate stairs, door alarm, low bed (Merck).");
        if (c("pred")) L.push("<b>Scheduled awakenings</b>: gently wake 15–20 min before the usual time each night for 1–4 weeks (Mainieri).");
      }
      if (c("injury")) L.push("Injury risk: strengthen safety measures and refer; medicine (e.g. clonazepam) only by a specialist (Merck).");
      if (c("snore")) L.push("Snoring/pauses: assess for obstructive sleep apnoea — treating it can stop arousals (Merck; Mainieri).");
      if (c("legs")) L.push("Restless legs/kicking: check ferritin; iron if low (Merck).");
      if (c("short")) L.push("Sleep loss primes episodes — fix bedtime and total sleep first (Mainieri).");
      out.innerHTML = ul(L);
    };
    wire(el, go);
  }

  });
})();
