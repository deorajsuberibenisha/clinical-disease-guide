/* N-293 calculators: dissocalc, dmscalc, icdcalc, byssinosiscalc, wruldcalc. Sources on each page (ISSTD/reviews, neuropsychiatry recalled, DSM-5/DOMINION recalled, StatPearls byssinosis, HSE ULD). */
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
    dissocalc(el, U) {
      build(el, U, "Dissociation screening tool", [["age", "Age (years)", "e.g. 28"], ["hrs", "Duration of current amnesia (hours; 0 if none)", "e.g. 0"]], [["amn", "Gaps in autobiographical memory"], ["lost", "Lost time / finding self somewhere unexplained"], ["ident", "Distinct identity states reported/observed"], ["trauma", "History of severe trauma/abuse"], ["headinj", "Recent head injury/seizure"], ["alcohol", "Alcohol/drug intoxication"], ["anter", "Repetitive questioning, can't form new memories (anterograde)"], ["selfharm", "Self-harm/suicidal thoughts"]], (v, g) => {
        const a = v("age"), h = v("hrs"), L = [];
        if (!n(a) || a < 5 || a > 110 || !n(h) || h < 0 || h > 100000) return null;
        if (g("anter") && h <= 24 && a >= 40) L.push("Anterograde amnesia < 24 h in middle/older age: consider transient global amnesia.");
        if (g("headinj") || g("alcohol")) L.push("Organic cause possible (" + [g("headinj") ? "head injury/seizure" : "", g("alcohol") ? "intoxication/blackout" : ""].filter(Boolean).join(", ") + "): neuro exam, CT/EEG, toxicology first.");
        const dis = [g("amn"), g("lost"), g("ident")].filter(Boolean).length;
        if (dis && !g("headinj") && !g("alcohol")) L.push(g("ident") ? "Features of dissociative identity disorder: specialist assessment." : "Features of dissociative amnesia" + (g("lost") ? " (± fugue)" : "") + ".");
        if (dis && g("trauma")) L.push("Trauma history: phase-oriented therapy — stabilisation first.");
        if (g("selfharm")) L.push("Self-harm/suicide risk: safety plan, urgent psychiatry.");
        if (!L.length) L.push("Tick features to screen.");
        return L;
      });
    },
    dmscalc(el, U) {
      build(el, U, "Misidentification cause and risk tool", [["age", "Age (years)", "e.g. 76"], ["days", "Days since onset", "e.g. 30"]], [["capgras", "Believes familiar person is an impostor"], ["fregoli", "Believes strangers are one persecutor in disguise"], ["fluct", "Fluctuating attention/consciousness"], ["vh", "Visual hallucinations"], ["park", "Parkinsonism"], ["cog", "Cognitive decline"], ["focal", "Focal neurological signs/head injury"], ["dopa", "On dopaminergic drugs"], ["threat", "Threats/aggression toward the 'impostor'"]], (v, g) => {
        const a = v("age"), d = v("days"), L = [];
        if (!n(a) || a < 5 || a > 110 || !n(d) || d < 0 || d > 20000) return null;
        L.push(g("capgras") ? "Capgras syndrome." : g("fregoli") ? "Fregoli syndrome." : "Delusional misidentification (type?).");
        if (g("fluct") || d < 7) L.push("Acute/fluctuating: DELIRIUM work-up (infection, drugs, metabolic).");
        if (g("vh") && g("park") && g("cog")) L.push("Lewy body dementia likely: rivastigmine/donepezil; AVOID typical antipsychotics.");
        else if (g("cog")) L.push("Dementia assessment (memory clinic, imaging).");
        if (g("focal")) L.push("Brain lesion: CT/MRI (right hemisphere/frontal).");
        if (g("dopa")) L.push("Review dopaminergic dose.");
        if (!g("cog") && !g("focal") && !g("fluct") && a < 60) L.push("Consider primary psychosis: antipsychotic.");
        if (g("threat")) L.push("RISK: violence toward carer — risk assessment, safeguarding, consider admission.");
        return L;
      });
    },
    icdcalc(el, U) {
      build(el, U, "Impulse control screening tool", [["age", "Age (years)", "e.g. 65"], ["months", "Duration (months)", "e.g. 6"]], [["steal", "Steals items not needed"], ["fire", "Sets fires for fascination/relief"], ["tension", "Tension before, relief after"], ["agonist", "On dopamine agonist (pramipexole/ropinirole/cabergoline)"], ["gamble", "Gambling/shopping/hypersexuality/binge eating"], ["gain", "Act for gain, revenge or under intoxication/psychosis"], ["conduct", "Wider rule-breaking/aggression"], ["newold", "New onset after age 50 with personality change"]], (v, g) => {
        const a = v("age"), m = v("months"), L = [];
        if (!n(a) || a < 5 || a > 110 || !n(m) || m < 0 || m > 1200) return null;
        if (g("agonist") && (g("gamble") || g("steal"))) L.push("Dopamine agonist ICD: reduce/stop agonist (substitute levodopa); involve partner; financial safeguards.");
        if (g("gain") || g("conduct")) L.push("Behaviour better explained by conduct/antisocial, intoxication or psychosis — not primary ICD.");
        else {
          if (g("steal") && g("tension")) L.push("Kleptomania pattern: CBT; naltrexone; screen depression/eating disorders.");
          if (g("fire") && g("tension")) L.push("Pyromania pattern (rare): risk assessment, CBT, fire safety programme.");
        }
        if (g("fire") && a < 18) L.push("Juvenile fire-setting: family/school/fire service multi-agency plan.");
        if (g("newold") || a >= 50 && m < 24 && !g("agonist")) L.push("New-onset in later life: assess for frontotemporal dementia (cognition, MRI).");
        if (!L.length) L.push("Tick features.");
        return L;
      });
    },
    byssinosiscalc(el, U) {
      build(el, U, "Byssinosis grading tool", [["pre", "Pre-shift FEV1 (L)", "e.g. 3.2"], ["post", "Post-shift FEV1 (L)", "e.g. 2.9"], ["pct", "Pre-shift FEV1 % predicted", "e.g. 85"], ["yrs", "Years of exposure", "e.g. 10"]], [["mon", "Chest tightness on first working day"], ["other", "Tightness on other working days too"], ["perm", "Permanent breathlessness/incapacity"], ["smoke", "Current smoker"], ["fever", "Flu-like fever 4–12 h after heavy mouldy organic dust"]], (v, g) => {
        const pr = v("pre"), po = v("post"), p = v("pct"), y = v("yrs"), L = [];
        if (!n(pr) || pr <= 0 || pr > 8 || !n(po) || po <= 0 || po > 8 || !n(p) || p < 10 || p > 150 || !n(y) || y < 0 || y > 60) return null;
        const drop = Math.round((pr - po) / pr * 1000) / 10;
        L.push("Cross-shift FEV1 change: " + (drop >= 0 ? "-" : "+") + Math.abs(drop) + "%" + (drop >= 10 ? " — significant fall (≥ 10%)." : drop >= 5 ? " — borderline (5–10%)." : "."));
        const sch = g("perm") ? "3" : g("other") ? "2" : g("mon") ? "1" : "0";
        L.push("Schilling grade " + sch + "; baseline FEV1 " + p + "% predicted" + (p < 80 ? " (reduced — possible chronic obstruction)." : "."));
        if (sch !== "0" || drop >= 10) L.push("Reduce exposure urgently (ventilation, wet processes, respirator, job change); bronchodilator; short steroid course if severe.");
        if (g("smoke")) L.push("Stop smoking — vital.");
        if (g("fever")) L.push("Organic dust toxic syndrome: supportive, self-limiting; exclude pneumonia/hypersensitivity pneumonitis.");
        L.push("Annual pre/post-shift spirometry surveillance.");
        return L;
      });
    },
    wruldcalc(el, U) {
      build(el, U, "Upper limb workplace risk tool", [["hrs", "Hours/day of repetitive or forceful task", "e.g. 6"], ["breaks", "Minutes between breaks", "e.g. 120"], ["weeks", "Weeks of symptoms", "e.g. 4"]], [["force", "Sustained/excessive force or gripping"], ["posture", "Awkward posture (wrist bent, arms raised)"], ["tools", "Hand-held power/vibrating tools"], ["psych", "High workload/deadlines/low control"], ["night", "Night tingling/numbness in fingers"], ["lateral", "Pain at outer elbow on gripping"], ["thumb", "Pain at base of thumb (radial wrist)"], ["red", "Red flags (trauma, fever, progressive weakness, swelling of joints)"], ["off", "Currently off work"]], (v, g) => {
        const h = v("hrs"), b = v("breaks"), w = v("weeks"), L = [];
        if (!n(h) || h < 0 || h > 24 || !n(b) || b < 0 || b > 1440 || !n(w) || w < 0 || w > 1000) return null;
        if (g("red")) L.push("RED FLAGS: urgent clinical assessment before workplace measures.");
        const risk = [h >= 2, b > 60, g("force"), g("posture"), g("tools"), g("psych")].filter(Boolean).length;
        L.push("Workplace risk factors " + risk + "/6" + (risk >= 3 ? " — HIGH: full risk assessment (ART tool/HSG60)." : risk >= 1 ? " — moderate." : "."));
        if (g("night")) L.push("Carpal tunnel likely: night splint; NCS if persistent.");
        if (g("lateral")) L.push("Lateral epicondylalgia: load management, physio.");
        if (g("thumb")) L.push("De Quervain's: Finkelstein test; splint, injection if persistent.");
        if (g("tools")) L.push("Vibration: screen for hand–arm vibration syndrome.");
        if (b > 60) L.push("Introduce breaks/task rotation at least hourly.");
        if (g("psych")) L.push("Address workload/control with employer.");
        L.push(g("off") ? "Occupational health referral; graded return with modified duties." : "Stay at work with adjustments; simple analgesia, physiotherapy.");
        if (w >= 12) L.push("Symptoms ≥ 12 weeks: chronic pain approach; reassess diagnosis.");
        return L;
      });
    }
  });
})();
