/* Calculators for batch N-117 (15 Dec 2026): daturatox, gamingchk, bicepsrupt, survivplan, ssicheck.
   Sources as named on each page: Bhutan STG 2024 toxidromes 1.4.2 (anticholinergic — atropine, chlorpheniramine, TCAs; agitation, confusion,
   seizures, tachycardia, hyperthermia, dilated pupils, dry warm skin; ABCDE, supportive, IV diazepam 10 mg for seizures); Merck Plant poisoning
   (jimsonweed — anticholinergic, hyperthermia, seizures, hallucinations; supportive; physostigmine possibly for severe); reviews via search
   (onset 30–60 min, lasts 24–48 h; benzodiazepines first line; physostigmine risks bradycardia/seizures; ~0.1 mg atropine per seed).
   WHO ICD-11 gaming disorder FAQ (impaired control, increasing priority, continuation despite harm; significant impairment; usually 12 months;
   small proportion of gamers). Merck Tendinopathy (bicipital tendinopathy — pain with shoulder flexion or resisted supination, tenderness in
   bicipital groove; NSAIDs short-term; avoid injecting tendon; fluoroquinolones) + reviews via search (distal rupture — hook test; repair within
   a few weeks; proximal rupture usually conservative, cosmetic deformity, cramping). ASCO 2014 survivorship guide/IOM 2005 + ACS/ASCO guidelines
   via search (surveillance for recurrence, second cancers, late effects, health promotion, coordination; ≥ 50% have late effects; depression,
   pain, fatigue commonest); specific late-effect screening marked expert. NICE NG125 Surgical site infections (read: antibiotic prophylaxis for
   clean with implant, clean-contaminated, contaminated; not routinely for clean non-prosthetic; single IV dose at induction, repeat if long;
   treatment for dirty; no razors; chlorhexidine in alcohol; sterile saline 48 h; shower after 48 h; suspected SSI with cellulitis — antibiotic
   covering likely organisms; no Eusol). */
(function () {
  const sel = (k, t, o) => `<label>${t}<select data-k="${k}">${o.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>`;
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  const num = (k, t, ph) => `<label>${t}<input type="number" inputmode="decimal" data-k="${k}" placeholder="${ph}"></label>`;
  const ul = L => `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
  const wire = (el, go) => { el.addEventListener("input", go); el.addEventListener("change", go); go(); };

  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

    daturatox(el, U) {
      el.innerHTML = `<h4>Datura / anticholinergic poisoning: severity and plan</h4>
<div class="row">${num("wt", "Weight (kg)", "e.g. 60")}${num("hr", "Hours since ingestion", "e.g. 3")}${num("temp", "Temperature (°C)", "e.g. 38.5")}${num("pr", "Pulse (/min)", "e.g. 130")}</div>
<div class="checks">${chk("agit", "Agitation / hallucinations / delirium")}${chk("seiz", "Seizure")}${chk("coma", "Reduced consciousness (GCS ≤ 8)")}${chk("ret", "Urinary retention / bladder palpable")}${chk("qrs", "Broad QRS or arrhythmia on ECG")}${chk("tca", "Could be tricyclic overdose (amitriptyline)")}${chk("group", "Several people ill after the same food/tea")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => parseFloat(U.$(`[data-k=${k}]`, el).value), g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        const wt = v("wt"), hr = v("hr"), t = v("temp"), pr = v("pr");
        if (!isNaN(wt) && !(wt >= 2 && wt <= 200)) { out.innerHTML = ul(["Check weight (2–200 kg)."]); return; }
        if (!isNaN(t) && !(t >= 30 && t <= 45)) { out.innerHTML = ul(["Check temperature (30–45 °C)."]); return; }
        const severe = g("seiz") || g("coma") || g("qrs") || t >= 40;
        L.push(severe ? "<b>Severe</b> anticholinergic toxicity — resuscitation area, ABCDE, continuous monitoring (STG)." : (g("agit") || t >= 38.5 || pr >= 120) ? "<b>Moderate</b> — admit and observe; symptoms last 24–48 h (review via summary)." : "Mild — observe at least 6–12 h; symptoms can be delayed (expert).");
        if (g("agit") || g("seiz")) {
          const dz = !isNaN(wt) && wt < 40 ? `${Math.round(Math.min(10, wt * 0.2) * 10) / 10} mg (0.2 mg/kg, max 10 mg)` : "10 mg";
          L.push(`Agitation/seizures: IV diazepam ${dz}, repeat as needed (STG; child dose expert). Avoid physical restraint without sedation — it worsens hyperthermia (expert).`);
        }
        if (t >= 38.5) L.push("Hyperthermia: active cooling (undress, tepid sponging, fan); treat agitation; no antipyretics benefit (Merck; expert).");
        if (g("ret")) L.push("Catheterise for urinary retention — retention itself causes agitation (expert).");
        if (!isNaN(hr) && hr <= 2 && !g("coma") && !g("seiz")) L.push("Within 1–2 h and airway protected: consider activated charcoal 1 g/kg (max 50 g); delayed gastric emptying may extend the window (expert; review via summary).");
        if (severe && !g("qrs") && !g("tca")) L.push("Physostigmine (if available) only for severe delirium/hyperthermia with no QRS widening — not for TCA overdose (Merck: 'possibly'; review). Most patients settle with benzodiazepines (Iran case series).");
        if (g("tca") || g("qrs")) L.push("Broad QRS: think tricyclic — IV sodium bicarbonate; avoid physostigmine (STG refers to TCA section; expert).");
        if (g("group")) L.push("Cluster of cases: datura seeds contaminating grain/flour or herbal tea — inform public health; check others who ate it (expert/local).");
        L.push("Do not discharge until pupils, pulse and mental state are normalising; most recover in 24–48 h (review).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    gamingchk(el, U) {
      el.innerHTML = `<h4>Gaming disorder check (WHO ICD-11 features)</h4>
<div class="row">${num("age", "Age", "e.g. 15")}${num("hrs", "Hours gaming per day (typical)", "e.g. 6")}${num("mo", "Months the pattern has lasted", "e.g. 14")}</div>
<div class="checks">${chk("ctrl", "Impaired control (cannot cut down, plays longer than planned)")}${chk("prio", "Gaming takes priority over school, work, sleep, meals, family")}${chk("cont", "Continues despite clear harm")}${chk("impair", "Significant impairment (failing school, job loss, isolation)")}${chk("money", "Spending on loot boxes / in-game betting")}${chk("mood", "Low mood, anxiety, self-harm thoughts")}${chk("adhd", "Attention problems / ADHD")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => parseFloat(U.$(`[data-k=${k}]`, el).value), g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        const age = v("age"), hrs = v("hrs"), mo = v("mo");
        if (!isNaN(hrs) && !(hrs >= 0 && hrs <= 24)) { out.innerHTML = ul(["Check hours (0–24)."]); return; }
        const core = ["ctrl", "prio", "cont"].filter(g).length;
        if (core === 3 && g("impair")) {
          L.push(`<b>Meets ICD-11 features of gaming disorder</b> — impaired control, increasing priority, continuation despite harm, with significant impairment (WHO)${!isNaN(mo) && mo < 12 ? "; usually evident for 12 months — shorter duration acceptable if severe (WHO)" : ""}.`);
        } else if (core >= 1) {
          L.push(`${core} of 3 core features${g("impair") ? " with impairment" : ""} — <b>hazardous gaming</b> pattern: brief advice and review (WHO ICD-11 hazardous gaming; advice expert).`);
        } else {
          L.push("No core features — gaming alone is not a disorder; only a small proportion of gamers are affected (WHO).");
        }
        if (hrs >= 5) L.push(`${hrs} h/day — time alone does not define the disorder, but check sleep, school and physical activity (WHO: be alert to time spent; expert).`);
        if (core >= 1) L.push("Plan: agree limits with the family, device-free bedroom and meals, replace with sport/social activity, CBT-based counselling (expert).");
        if (g("money")) L.push("Gambling-like spending — screen for gambling disorder (see gambling-disorder).");
        if (g("mood")) L.push("<b>Screen for depression and self-harm</b> — common co-occurrence; refer to psychiatry if risk (expert; see depression-adult / anxiety-depression-child).");
        if (g("adhd")) L.push("ADHD often co-exists — assess and treat (expert; see adhd-autism-child).");
        if (!isNaN(age) && age < 18) L.push("Child/adolescent: involve parents and school counsellor (expert).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    bicepsrupt(el, U) {
      el.innerHTML = `<h4>Biceps tendon problem: which one and what to do</h4>
<div class="row">${sel("site", "Site of pain/bulge", [["front", "Front of shoulder (bicipital groove)"], ["prox", "Sudden 'Popeye' bulge in mid-arm after pop at shoulder"], ["dist", "Pop at front of elbow lifting heavy load"]])}${num("age", "Age", "e.g. 45")}${num("days", "Days since injury", "e.g. 5")}</div>
<div class="checks">${chk("hook", "Hook test abnormal (cannot hook finger under tendon at elbow)")}${chk("weak", "Weak supination / elbow flexion")}${chk("fq", "Recent ciprofloxacin / levofloxacin")}${chk("manual", "Manual worker / dominant arm")}${chk("rc", "Shoulder impingement / rotator cuff symptoms")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => parseFloat(U.$(`[data-k=${k}]`, el).value), g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        const s = U.$("[data-k=site]", el).value, days = v("days"), age = v("age");
        if (!isNaN(days) && !(days >= 0 && days <= 3650)) { out.innerHTML = ul(["Check days."]); return; }
        if (s === "front") {
          L.push("<b>Bicipital tendinopathy</b> — pain with shoulder flexion or resisted supination, tender in the bicipital groove (Merck).");
          L.push("Relative rest, activity modification, progressive loading physiotherapy; NSAIDs for short-term relief only (Merck).");
          L.push("Steroid injection gives short-term relief only — never into the tendon (rupture risk) (Merck).");
          if (g("rc")) L.push("Often occurs with rotator cuff disease — treat both (Merck; see shoulder-adult).");
        }
        if (s === "prox") {
          L.push("<b>Proximal (long head) rupture</b> — usually managed without surgery, especially in older people; cosmetic bulge and cramps may persist; little strength loss (reviews via summary).");
          if (isNaN(age) || age >= 50) L.push("Check rotator cuff — often torn as well in older patients (expert).");
          if (!isNaN(age) && age < 40 && g("manual")) L.push("Young manual worker: discuss surgical opinion (reviews: limited evidence of benefit; expert).");
        }
        if (s === "dist") {
          if (g("hook") || g("weak")) {
            L.push("<b>Probable complete distal biceps rupture</b> (hook test) — refer orthopaedics <b>urgently</b>: repair is ideally within a few weeks (reviews via summary).");
            if (days > 21) L.push(`${days} days: late — retraction may need graft reconstruction (reviews).`);
          } else L.push("Possible partial distal tear — ultrasound/MRI; partial tears are mostly treated without surgery (reviews via summary).");
          L.push("Untreated complete distal rupture loses supination and flexion strength (expert).");
        }
        if (g("fq")) L.push("Fluoroquinolones increase tendinopathy and rupture risk — stop if possible (Merck).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    survivplan(el, U) {
      el.innerHTML = `<h4>Cancer survivorship follow-up plan (primary care)</h4>
<div class="row">${sel("ca", "Cancer", [["breast", "Breast"], ["colo", "Colorectal"], ["cervix", "Cervical"], ["gastric", "Stomach"], ["haem", "Lymphoma / leukaemia"], ["child", "Childhood cancer (adult survivor)"], ["other", "Other"]])}${num("yrs", "Years since treatment ended", "e.g. 2")}</div>
<div class="checks">${chk("anth", "Anthracycline (doxorubicin)")}${chk("trast", "Trastuzumab")}${chk("rt_chest", "Chest/mediastinal radiotherapy")}${chk("rt_neck", "Neck radiotherapy")}${chk("rt_pel", "Pelvic radiotherapy")}${chk("plat", "Cisplatin / oxaliplatin / taxane")}${chk("ai", "Aromatase inhibitor / androgen deprivation")}${chk("tam", "Tamoxifen")}${chk("gastr", "Gastrectomy")}${chk("fear", "Fear of recurrence / low mood")}${chk("new", "New persistent symptom")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked, L = [], ca = U.$("[data-k=ca]", el).value, y = parseFloat(U.$("[data-k=yrs]", el).value);
        if (!isNaN(y) && !(y >= 0 && y <= 80)) { out.innerHTML = ul(["Check years."]); return; }
        L.push("Every visit: recurrence symptoms, late effects, mood, pain, fatigue; healthy weight, activity, no tobacco/alcohol; age-appropriate screening for other cancers (ASCO/IOM; ACS/ASCO).");
        if (g("new")) L.push("<b>New persistent symptom</b> — assess for recurrence; refer to the treating oncology team (ASCO; see cancer-warning-adult).");
        if (ca === "breast") L.push("Breast: yearly mammogram of remaining breast tissue (ACS/ASCO); arm lymphoedema check.");
        if (ca === "colo") L.push("Colorectal: CEA and CT per oncology plan for 3–5 years; colonoscopy at 1 year (expert).");
        if (ca === "cervix") L.push("Cervical: follow oncology schedule; vaginal stenosis/dryness after radiotherapy (expert).");
        if (ca === "gastric" || g("gastr")) L.push("After gastrectomy: lifelong B12, iron, bone health (see post-gastrectomy).");
        if (ca === "child") L.push("Adult survivor of childhood cancer: lifelong risk-based follow-up (COG-type guidelines) (search summary; expert).");
        if (g("anth") || g("trast") || g("rt_chest")) L.push("<b>Cardiac</b>: BP, lipids, diabetes control; echo if symptoms or per schedule (anthracycline/chest radiotherapy) (expert).");
        if (g("rt_chest") && ca !== "breast") L.push("Chest radiotherapy at young age: earlier breast and lung cancer risk — specialist screening plan (expert).");
        if (g("rt_neck")) L.push("Neck radiotherapy: TSH yearly (hypothyroidism) (expert).");
        if (g("rt_pel")) L.push("Pelvic radiotherapy: bowel/bladder symptoms, bone fractures, fertility, sexual function (expert).");
        if (g("plat")) L.push("Platinum/taxane: neuropathy, hearing (cisplatin), kidney function (expert).");
        if (g("ai")) L.push("Aromatase inhibitor / androgen deprivation: bone density, calcium + vitamin D (expert).");
        if (g("tam")) L.push("Tamoxifen: report any vaginal bleeding (endometrial cancer), VTE symptoms (expert).");
        if (g("fear")) L.push("Fear of recurrence and depression are common — screen (PHQ-9), counsel, refer (ASCO; expert).");
        if (!isNaN(y) && y >= 5) L.push(`${y} years: recurrence less likely for many cancers but late effects continue — keep yearly review (expert).`);
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    ssicheck(el, U) {
      el.innerHTML = `<h4>Surgical site infection: prophylaxis and wound check (NICE NG125)</h4>
<div class="row">${sel("cls", "Wound class", [["clean", "Clean (no viscus entered)"], ["implant", "Clean with prosthesis/implant"], ["cc", "Clean-contaminated (GI/GU/resp tract entered, controlled)"], ["cont", "Contaminated (open trauma, spillage)"], ["dirty", "Dirty / infected (pus, perforation)"]])}${num("op", "Operation length (hours)", "e.g. 3")}${num("pod", "Post-op day (if checking wound)", "e.g. 5")}</div>
<div class="checks">${chk("red", "Wound redness/cellulitis spreading > 1 cm")}${chk("pus", "Pus / discharge / wound opened")}${chk("sys", "Fever > 38 °C, tachycardia, unwell")}${chk("deep", "Pain out of proportion, crepitus, skin necrosis")}${chk("mrsa", "Known MRSA")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => parseFloat(U.$(`[data-k=${k}]`, el).value), g = k => U.$(`[data-k=${k}]`, el).checked, L = [], c = U.$("[data-k=cls]", el).value, op = v("op"), pod = v("pod");
        if (!isNaN(op) && !(op > 0 && op <= 24)) { out.innerHTML = ul(["Check operation length."]); return; }
        if (c === "clean") L.push("Clean, no implant: <b>no routine antibiotic prophylaxis</b> (NICE 1.2.13).");
        else if (c === "dirty") L.push("Dirty/infected: give <b>treatment</b> antibiotics in addition to prophylaxis (NICE 1.2.17).");
        else L.push("Give <b>prophylaxis</b>: single IV dose at induction (earlier if tourniquet) — e.g. cefazolin 2 g; add metronidazole for bowel (NICE 1.2.12, 1.2.15; drug choice local formulary).");
        if (c !== "clean" && op > 0) L.push(op >= 4 ? `Operation ${op} h — <b>repeat dose</b> (longer than the antibiotic half-life; cefazolin every ~4 h) (NICE 1.2.16; interval expert).` : "No repeat dose needed for this length (NICE 1.2.16).");
        L.push("Prevention bundle: shower with soap before; no razor (clippers on the day); chlorhexidine in alcohol skin prep (aqueous near mucosa); keep warm and oxygenated; interactive dressing (NICE).");
        if (!isNaN(pod)) L.push(pod <= 2 ? "Up to 48 h: sterile saline for cleansing; aseptic non-touch dressing changes (NICE 1.4.1–1.4.2)." : "After 48 h: patient may shower; tap water if wound opened (NICE 1.4.3–1.4.4).");
        if (g("deep")) L.push("<b>Possible necrotising infection</b> — urgent surgical review and debridement, IV broad-spectrum antibiotics (expert).");
        if (g("red") || g("sys")) L.push(`Suspected SSI with cellulitis: antibiotic covering likely organisms — e.g. cloxacillin/cefalexin (skin); co-amoxiclav or ceftriaxone + metronidazole after bowel surgery${g("mrsa") ? "; MRSA — vancomycin/doxycycline per sensitivity" : ""}; swab first (NICE 1.4.9; choices expert).`);
        if (g("pus")) L.push("Pus/collection: open and drain the wound, culture; antibiotics alone are not enough (expert). No Eusol/gauze (NICE 1.4.6, 1.4.10).");
        if (!g("red") && !g("pus") && !g("sys") && !g("deep") && !isNaN(pod)) L.push("No infection signs — routine wound care (NICE).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    }
  });
})();
