/* N-274 calculators: ruminationcalc, dpdrcalc, bfrbcalc, attachcalc, iedcalc. Sources on each page (Rome IV/AGA 2018, ICD-11 DPDR, TLC BFRB guidelines/NAC RCT, NICE NG26, DSM-5 IED). */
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
    ruminationcalc(el, U) {
      build(el, U, "Rumination syndrome helper", [["mo", "Symptom duration (months)", "e.g. 8"], ["wl", "Weight loss (% body weight)", "e.g. 3"]], [["regurg", "Regurgitation of food within minutes of eating"], ["effort", "Effortless, no retching beforehand"], ["chew", "Re-chews/swallows or spits out food"], ["nonacid", "Tastes of food, not sour/bitter"], ["night", "Occurs at night or when fasting"], ["alarm", "Dysphagia, haematemesis, anaemia or progressive weight loss"], ["ppi", "No response to PPI"]], (v, g) => {
        const m = v("mo"), w = v("wl"), L = [];
        if (!n(m) || m < 0 || m > 600 || !n(w) || w < 0 || w > 60) return null;
        const core = g("regurg") && g("effort");
        if (g("alarm")) L.push("Alarm features: endoscopy ± imaging/manometry first (obstruction, achalasia, malignancy).");
        if (core && m >= 6) L.push("Meets Rome IV pattern (regurgitation without retching, onset ≥ 6 months) — rumination syndrome likely" + (g("chew") || g("nonacid") ? " (supportive features present)." : "."));
        else if (core) L.push("Features fit rumination; Rome IV requires onset ≥ 6 months — reassess over time.");
        else L.push("Not typical: consider GORD (sour, nocturnal), vomiting disorders (retching, nausea), gastroparesis.");
        if (g("night")) L.push("Nocturnal/fasting regurgitation is atypical for rumination — evaluate for GORD/achalasia.");
        if (core) {
          L.push("Explain abdominal-wall mechanism; teach diaphragmatic breathing during and 10–15 min after meals (first-line for all); add CBT for rumination.");
          if (g("ppi")) L.push("PPI failure expected — stop if no oesophagitis; baclofen 10 mg tds if refractory after behavioural therapy.");
        }
        if (w >= 10) L.push("Weight loss " + w + "%: dietitian, screen eating disorder; NJ feeding if severe malnutrition.");
        return L;
      });
    },
    dpdrcalc(el, U) {
      build(el, U, "Depersonalisation–derealisation helper", [["mo", "Duration (months)", "e.g. 4"], ["dist", "Distress (0–10)", "e.g. 7"]], [["dp", "Detached from self/body/emotions"], ["dr", "World feels unreal, foggy, dreamlike"], ["insight", "Knows it is a feeling (reality testing intact)"], ["anx", "Anxiety or panic attacks"], ["cann", "Cannabis, ketamine or hallucinogen use"], ["neuro", "Brief stereotyped episodes, déjà vu, smell aura, or head injury"], ["psych", "Fixed false beliefs or hallucinations"], ["suic", "Suicidal thoughts"]], (v, g) => {
        const m = v("mo"), d = v("dist"), L = [];
        if (!n(m) || m < 0 || m > 600 || !n(d) || d < 0 || d > 10) return null;
        if (g("suic")) L.push("Suicidal thoughts: risk assessment and safety plan today.");
        if (g("psych") || !g("insight")) L.push("Reality testing impaired or psychotic features: psychosis assessment — not DPDR.");
        if (g("neuro")) L.push("Neurological features: EEG ± MRI to exclude temporal lobe epilepsy/structural cause.");
        if ((g("dp") || g("dr")) && g("insight") && !g("psych")) L.push("Pattern consistent with depersonalisation–derealisation" + (m >= 1 && d >= 5 ? " disorder (persistent and distressing)." : " (may be transient — monitor)."));
        if (g("cann")) L.push("Stop cannabis/drugs — common trigger and maintaining factor.");
        if (g("anx")) L.push("Treat anxiety/panic: CBT; SSRI if moderate–severe.");
        L.push("Psychoeducation (protective brain response, not madness), grounding techniques, sleep; CBT for depersonalisation; specialist referral if persistent.");
        return L;
      });
    },
    bfrbcalc(el, U) {
      build(el, U, "BFRB (pulling/picking) helper", [["age", "Age (years)", "e.g. 15"], ["hrs", "Time spent pulling/picking (minutes/day)", "e.g. 60"]], [["pull", "Hair pulling"], ["pick", "Skin picking"], ["auto", "Mostly automatic (unaware)"], ["focus", "Mostly focused (urge/tension relief)"], ["eat", "Eats hair (trichophagia)"], ["gi", "Abdominal pain, vomiting or epigastric mass"], ["infect", "Infected or open lesions"], ["mood", "Depression or anxiety"], ["flaw", "Picking to fix perceived appearance flaws"], ["stim", "Stimulant use / crawling sensation"]], (v, g) => {
        const a = v("age"), h = v("hrs"), L = [];
        if (!n(a) || a < 1 || a > 100 || !n(h) || h < 0 || h > 1440) return null;
        if (g("eat") && g("gi")) L.push("Possible trichobezoar: abdominal imaging/endoscopy, surgical referral.");
        if (g("stim")) L.push("Stimulant-related formication: address substance use; not primary BFRB.");
        if (g("flaw")) L.push("Picking to fix appearance: assess for body dysmorphic disorder.");
        if (a < 5) L.push("Under 5: often self-limiting — parent strategies (distraction, covering hands), review.");
        else {
          L.push("Habit reversal training: awareness (log triggers), competing response (fist clench 1 min), stimulus control" + (g("auto") ? " — key for automatic pulling/picking (gloves, plasters, fidget items, hands busy during screens/reading)" : "") + (g("focus") ? "; emotion regulation/ACT for focused urges" : "") + ".");
          if (h >= 60 || g("mood")) L.push("Moderate–severe: psychology referral (ComB/ACT-enhanced BT); consider N-acetylcysteine 600–1200 mg bd (adults/older teens).");
        }
        if (g("mood")) L.push("Comorbid depression/anxiety: CBT ± SSRI.");
        if (g("infect")) L.push("Treat skin infection (topical mupirocin/oral flucloxacillin); wound care.");
        return L;
      });
    },
    attachcalc(el, U) {
      build(el, U, "Attachment disorder screening helper", [["age", "Age (months)", "e.g. 36"], ["moves", "Number of primary caregiver changes", "e.g. 3"]], [["neglect", "Severe neglect / institutional care / abuse history"], ["nocomfort", "Rarely seeks or responds to comfort when distressed"], ["flat", "Limited positive affect, unexplained irritability/fear"], ["strangers", "Overly familiar with strangers, wanders off without checking back"], ["asd", "Restricted interests, repetitive behaviours, language/social communication deficits"], ["better", "Improving with stable sensitive care"], ["unsafe", "Current neglect/abuse concern"]], (v, g) => {
        const a = v("age"), m = v("moves"), L = [];
        if (!n(a) || a < 0 || a > 216 || !n(m) || m < 0 || m > 50) return null;
        if (g("unsafe")) L.push("SAFEGUARDING: current maltreatment concern — child protection referral today.");
        if (a < 9) L.push("Developmental age under 9 months: attachment disorder cannot be diagnosed — support caregiving.");
        const rad = g("nocomfort") && g("flat"), dsed = g("strangers");
        if (!g("neglect") && m < 2) L.push("No history of pathogenic care: attachment disorder unlikely — consider autism, ID, hearing, temperament.");
        else {
          if (rad) L.push("Pattern suggests REACTIVE ATTACHMENT DISORDER (withdrawn/inhibited).");
          if (dsed) L.push("Pattern suggests DISINHIBITED SOCIAL ENGAGEMENT DISORDER (indiscriminate sociability).");
        }
        if (g("asd") && !g("better")) L.push("Autistic features persisting despite good care: autism assessment.");
        if (m >= 3) L.push(m + " caregiver changes: prioritise placement stability.");
        L.push("Refer to child mental health MDT; caregiver interventions (video-feedback, attachment-based parenting); treat comorbidities; avoid coercive holding therapies.");
        return L;
      });
    },
    iedcalc(el, U) {
      build(el, U, "Intermittent explosive disorder criteria", [["age", "Age (years)", "e.g. 30"], ["verbal", "Verbal/non-damaging outbursts per week (average, last 3 months)", "e.g. 2"], ["damage", "Outbursts with damage or injury (last 12 months)", "e.g. 1"]], [["prop", "Grossly out of proportion and not premeditated"], ["sub", "Only with alcohol/drugs/steroids"], ["mania", "Elevated mood episodes / psychosis"], ["tbi", "Head injury, dementia or new neurological signs"], ["child", "Children or partner at risk"], ["weapon", "Access to weapons / threats to kill"], ["selfharm", "Self-harm or suicidal thoughts"]], (v, g) => {
        const a = v("age"), vb = v("verbal"), dm = v("damage"), L = [];
        if (!n(a) || a < 3 || a > 110 || !n(vb) || vb < 0 || vb > 100 || !n(dm) || dm < 0 || dm > 500) return null;
        if (g("child") || g("weapon")) L.push("RISK TO OTHERS: safety plan, safeguarding/domestic abuse referral; urgent psychiatric assessment if threats/weapons.");
        if (g("selfharm")) L.push("Self-harm/suicidal thoughts: risk assessment today.");
        const crit = (vb >= 2 || dm >= 3) && g("prop") && a >= 6;
        if (g("sub") || g("mania") || g("tbi")) L.push("Alternative cause: " + [g("sub") ? "substance-related (treat substance use)" : "", g("mania") ? "bipolar/psychosis (psychiatric treatment)" : "", g("tbi") ? "neurological (imaging, neuropsychiatry; propranolol post-TBI)" : ""].filter(Boolean).join("; ") + ".");
        else L.push(crit ? "Meets DSM-5 frequency criteria for intermittent explosive disorder (" + (vb >= 2 ? "verbal ~" + vb + "/week" : "") + (vb >= 2 && dm >= 3 ? "; " : "") + (dm >= 3 ? dm + " damaging outbursts/year" : "") + ")." : "Does not meet DSM-5 frequency/disproportion criteria — address anger problem and stressors.");
        L.push("CBT for anger (warning signs, relaxation, cognitive restructuring, time-out), reduce alcohol; fluoxetine if persistent (specialist); avoid benzodiazepines.");
        return L;
      });
    }
  });
})();
