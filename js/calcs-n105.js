/* Calculators for batch N-105 (14 Dec 2026): skingrowth, hemangioma, suicrisk, elderabuse, cannabisuse.
   Sources as named on each page: Merck benign skin growths (seborrhoeic keratoses, skin tags, dermatofibromas, cherry angiomas, pyogenic
   granulomas, moles — ABCDE), Merck infantile hemangiomas, Bhutan STG 2024 mental health (ASQ-3 suicide screening, psychological first aid)
   + Merck suicidal behaviour, Merck elder abuse, Bhutan STG 1.4.15 cannabis + Merck marijuana. */
(function () {
  const sel = (k, t, o) => `<label>${t}<select data-k="${k}">${o.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>`;
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  const num = (k, t, ph) => `<label>${t}<input type="number" inputmode="decimal" data-k="${k}" placeholder="${ph}"></label>`;
  const ul = L => `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
  const wire = (el, go) => { el.addEventListener("input", go); el.addEventListener("change", go); go(); };

  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

    skingrowth(el, U) {
      el.innerHTML = `<h4>Skin lump or spot: benign or needs a closer look? (Merck)</h4>
<div class="row">${sel("look", "What it looks like", [["sk", "Brown/black, warty, 'stuck-on' (older adult)"], ["tag", "Small soft flesh-coloured stalk (neck, armpit, groin)"], ["df", "Firm button in the skin, dimples when pinched (often leg)"], ["cherry", "Small bright red dome, many (adult)"], ["pg", "Red fleshy lump that bleeds easily, grew in weeks"], ["mole", "Brown mole"], ["other", "Other / unsure"]])}${num("age", "Age (years)", "e.g. 55")}</div>
<div class="checks">${chk("a", "Asymmetric")}${chk("b", "Irregular border")}${chk("c", "Several colours (black, blue, red)")}${chk("d", "Diameter > 6 mm")}${chk("e", "Changing in size, shape or colour")}${chk("ugly", "Looks different from the person's other spots ('ugly duckling')")}${chk("bleed", "Bleeds, ulcerates or will not heal")}${chk("many", "Sudden appearance of many warty spots")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => U.$(`[data-k=${k}]`, el).value, g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        const age = parseFloat(v("age")), look = v("look");
        if (v("age") !== "" && !(age >= 0 && age <= 110)) { out.innerHTML = ul(["Age must be 0–110."]); return; }
        const abcde = ["a", "b", "c", "d", "e"].filter(g).length;
        const red = abcde >= 2 || g("e") || g("ugly") || (g("bleed") && look !== "pg");
        if (red) L.push(`<b>Concerning features (ABCDE ${abcde}/5${g("ugly") ? ", ugly duckling" : ""}${g("bleed") ? ", bleeding/non-healing" : ""})</b> — refer for excision biopsy to exclude melanoma or other skin cancer; do not freeze or shave it (Merck; see skin-cancer).`);
        if (g("many")) L.push("Sudden eruption of many seborrhoeic keratoses (Leser–Trélat sign) can signal internal cancer — examine and investigate (expert).");
        const M = {
          sk: "Seborrhoeic keratosis: benign, increases with age; no treatment needed. If irritated or unsightly: cryotherapy or curettage under local anaesthetic (Merck).",
          tag: "Skin tag: benign; common with obesity and diabetes — check glucose if many (expert). Snip, freeze or cautery if irritating (Merck).",
          df: "Dermatofibroma: benign firm papule that dimples on pinching (Fitzpatrick sign); excise only if bothersome (Merck).",
          cherry: "Cherry angiomas: benign capillary papules increasing with age; no treatment (Merck).",
          pg: "Pyogenic granuloma: benign but bleeds easily; curettage with cautery or excision, send for histology (amelanotic melanoma can mimic); may recur. In pregnancy on gums — often regresses after delivery (Merck; expert).",
          mole: "Common mole: usually benign. People with > 50 moles, atypical moles or family melanoma have higher risk — teach self-checks, sun protection (Merck).",
          other: "Uncertain lesion: photograph, review in 6–8 weeks or refer if growing (expert)."
        };
        if (!red || look === "pg") L.push(M[look]);
        if (look === "sk" && age > 0 && age < 30) L.push("Seborrhoeic keratoses are unusual under 30 — reconsider the diagnosis (expert).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    hemangioma(el, U) {
      el.innerHTML = `<h4>Infantile haemangioma: watch or treat? (Merck)</h4>
<div class="row">${num("wk", "Baby's age (weeks)", "e.g. 8")}${num("sz", "Largest diameter (cm)", "e.g. 2")}${num("wt", "Weight (kg)", "e.g. 5")}</div>
<div class="checks">${chk("eye", "Around the eye (periocular)")}${chk("airway", "Beard area / noisy breathing / lip")}${chk("face", "Large on the face (or nose tip, lip)")}${chk("ulc", "Ulcerated or bleeding")}${chk("multi", "5 or more haemangiomas")}${chk("lumb", "Lower back (lumbosacral) or perineum")}${chk("seg", "Large flat segmental patch on face")}${chk("asth", "Asthma, heart block, low glucose risk (preterm, poor feeding)")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => U.$(`[data-k=${k}]`, el).value, g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        const wk = parseFloat(v("wk")), sz = parseFloat(v("sz")), wt = parseFloat(v("wt"));
        if ((v("wk") !== "" && !(wk >= 0 && wk <= 520)) || (v("sz") !== "" && !(sz > 0 && sz <= 50)) || (v("wt") !== "" && !(wt >= 0.5 && wt <= 40))) { out.innerHTML = ul(["Check values: age 0–520 weeks, size 0–50 cm, weight 0.5–40 kg."]); return; }
        const high = ["eye", "airway", "face", "ulc", "multi", "lumb", "seg"].filter(g);
        if (g("eye")) L.push("<b>Periocular haemangioma is an emergency</b> — can cause amblyopia; see paediatrics/ophthalmology this week (Merck).");
        if (g("airway")) L.push("Beard-area haemangioma may hide airway haemangioma — noisy breathing needs urgent ENT airway check (Merck; expert).");
        if (g("multi")) L.push("≥ 5 haemangiomas → ultrasound the liver (hepatic haemangiomas, hypothyroidism) (expert).");
        if (g("lumb")) L.push("Lumbosacral haemangioma may signal spinal or genitourinary anomalies → spinal ultrasound/MRI (Merck).");
        if (g("seg")) L.push("Large segmental facial haemangioma → check for PHACE (brain, heart, eye, arteries) — echo, eye exam, MRI (expert).");
        if (g("ulc")) L.push("Ulcerated: wound care (barrier/non-stick dressing), pain relief, treat infection; topical timolol may help (Merck).");
        if (high.length) {
          L.push(`<b>High-risk — treat</b>: oral propranolol is first-line (Merck). Usual dose 1 mg/kg/day in 2–3 doses, increasing to 2–3 mg/kg/day, given with feeds${wt > 0 ? ` (≈ ${(wt * 1).toFixed(1)}–${(wt * 3).toFixed(1)} mg/day for ${wt} kg)` : ""}, for ~6–12 months; start under paediatric supervision with heart rate, BP and glucose monitoring (dose: expert).`);
          if (g("asth")) L.push("Caution: asthma/wheeze, heart block, hypoglycaemia risk — specialist decision; hold propranolol when not feeding or unwell (expert).");
          if (wk > 0 && wk <= 20) L.push("Best treated early — most growth is complete by 5 months; 80% of final size by 3 months (Merck).");
        } else {
          L.push("<b>Uncomplicated</b> — no treatment needed: most involute slowly from 12–18 months and many regress by 3–5 years; take serial photographs, reassure parents (Merck).");
          if (sz > 0 && sz <= 2) L.push("Small superficial lesion bothering parents: topical timolol 0.5% gel twice daily is an option (Merck; dose expert).");
          L.push("Review monthly during the growth phase (first 5 months); return early if it grows fast, ulcerates or affects eye/airway (expert).");
        }
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    suicrisk(el, U) {
      el.innerHTML = `<h4>Suicide risk screen and safety plan (Bhutan STG ASQ-3; Merck)</h4>
<p>Ask directly — asking does not put the idea in their mind.</p>
<div class="checks">${chk("q1", "Q1 In the past few weeks, wished you were dead?")}${chk("q2", "Q2 Felt you or your family would be better off if you were dead?")}${chk("q3", "Q3 In the past week, thoughts about killing yourself?")}${chk("q4", "Q4 Ever tried to kill yourself?")}${chk("now", "Thinking of killing yourself RIGHT NOW (acuity question)")}</div>
<div class="checks">${chk("plan", "Has a plan or has prepared (pesticide, rope, tablets)")}${chk("recent", "Self-harm/attempt in the last 24 h")}${chk("alc", "Alcohol or drug use")}${chk("mi", "Depression, psychosis, bipolar")}${chk("alone", "Lives alone / no support / recent loss")}${chk("hopeless", "Hopelessness")}${chk("youth", "Age < 25 or > 65, male")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        const pos = ["q1", "q2", "q3", "q4"].some(g);
        const rf = ["alc", "mi", "alone", "hopeless", "youth"].filter(g).length;
        if (g("recent")) L.push("<b>Recent attempt</b>: treat the medical problem first (poisoning, injury) and refer to hospital; no attempt should be taken lightly (Bhutan STG).");
        if (!pos && !g("now")) { L.push("ASQ negative — no further suicide assessment needed now; ask again if circumstances change (Bhutan STG ASQ-3)."); out.innerHTML = ul(L); return; }
        if (g("now") || g("plan") && g("q3")) {
          L.push("<b>Acute positive — imminent risk</b>: keep the person safe and under constant observation; do not leave alone; remove means; urgent full mental-health assessment (psychiatry/emergency) (Bhutan STG; Merck).");
        } else {
          L.push(`<b>Non-acute positive</b> (${rf} other risk factor${rf === 1 ? "" : "s"}) — needs a full suicide risk assessment by a doctor/counsellor before leaving${rf >= 3 ? "; high risk — involve psychiatry the same day" : ""} (Bhutan STG ASQ-3; expert).`);
        }
        L.push("<b>Safety plan</b> with the person and family: warning signs, coping steps, people to call, crisis line, and <b>means restriction</b> — lock away pesticides, rope, medicines; family to hold medicines (Merck; expert).");
        L.push("Psychological first aid: listen without judgement, involve family (non-critical), treat depression/alcohol use, follow up within the first week after discharge (Bhutan STG; Merck).");
        if (g("mi")) L.push("Treat the illness: antidepressant (fluoxetine, dispense small amounts), lithium for bipolar or clozapine for schizophrenia reduce suicide (Merck).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    elderabuse(el, U) {
      el.innerHTML = `<h4>Elder abuse and neglect: suspicion and action (Merck)</h4>
<div class="checks">${chk("delay", "Delay between injury and seeking care")}${chk("story", "Story differs between patient and carer / does not fit the injury")}${chk("bruise", "Bruises of different ages, grip marks, burns, injuries on face/neck/back")}${chk("neglect", "Dehydration, malnutrition, pressure sores, poor hygiene")}${chk("meds", "Medicines not given or over-sedated")}${chk("money", "Money, land or pension taken; signing papers under pressure")}${chk("fear", "Fearful, withdrawn, or carer will not leave the room")}${chk("dep", "Dementia or heavily dependent on the carer")}${chk("cstress", "Carer stressed, alcohol use, or financially dependent on the patient")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        const signs = ["delay", "story", "bruise", "neglect", "meds", "money", "fear"].filter(g).length;
        const risk = ["dep", "cstress"].filter(g).length;
        if (!signs && !risk) { out.innerHTML = ul(["Tick findings. Ask every frail older person privately: 'Is anyone hurting you, taking your money or not looking after you?' (expert)."]); return; }
        if (signs >= 2 || g("bruise") && g("story")) L.push(`<b>Abuse or neglect likely</b> (${signs} warning signs). Interview the older person alone; examine fully; document injuries in their own words with a body map/photos (Merck).`);
        else if (signs === 1) L.push("One warning sign — interview alone, examine, and review again soon (Merck).");
        if (risk) L.push(`Risk factors present (${risk}) — ${g("dep") ? "cognitive impairment raises the risk of financial abuse and neglect" : ""}${g("dep") && g("cstress") ? "; " : ""}${g("cstress") ? "carer stress or dependence on the older person contributes" : ""} (Merck).`);
        if (signs) {
          L.push("Safety first: if in danger, admit or arrange a safe place; involve family members not implicated, the gewog/dzongkhag authorities, police, and the hospital social worker/medical social services (expert; local).");
          L.push("Assess capacity — a competent person can decline intervention; respect choices but offer help and follow-up (Merck).");
          L.push("Support carers: respite, home help, treat carer alcohol use or depression (Merck).");
        }
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    cannabisuse(el, U) {
      el.innerHTML = `<h4>Cannabis: intoxication, harms and use disorder (Bhutan STG; Merck)</h4>
<div class="row">${sel("sit", "Situation", [["acute", "Acute intoxication (now)"], ["chs", "Repeated vomiting in a regular user"], ["chronic", "Regular use — review"]])}${num("age", "Age (years)", "e.g. 19")}${sel("freq", "Use", [["0", "Occasional"], ["1", "Weekly"], ["2", "Daily or almost daily"]])}</div>
<div class="checks">${chk("child", "Child ate edible/plant")}${chk("chest", "Chest pain or palpitations")}${chk("psy", "Hallucinations, paranoia, aggression")}${chk("hot", "Vomiting relieved by hot showers")}${chk("crave", "Craving, failed attempts to cut down")}${chk("func", "Problems at school/work/home")}${chk("preg", "Pregnant or breastfeeding")}${chk("drive", "Drives or operates machinery")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => U.$(`[data-k=${k}]`, el).value, g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        const age = parseFloat(v("age")), sit = v("sit"), fr = +v("freq");
        if (v("age") !== "" && !(age >= 1 && age <= 100)) { out.innerHTML = ul(["Age must be 1–100."]); return; }
        if (sit === "acute") {
          L.push("Intoxication (euphoria, anxiety, paranoia, red eyes, dry mouth, tachycardia, hunger): supportive care in a calm room; usually settles in hours (Bhutan STG 1.4.15; Merck).");
          if (g("child")) L.push("<b>Child ingestion</b>: drowsiness, ataxia, even coma and seizures — observe in hospital; charcoal only within 2 h if airway safe (Merck; expert).");
          if (g("chest")) L.push("Chest pain: ECG and troponin — myocardial injury reported (Merck).");
          if (g("psy")) L.push("Severe agitation/psychosis: diazepam; haloperidol if psychotic; persistent psychosis beyond intoxication needs psychiatric review (expert).");
        }
        if (sit === "chs" || g("hot")) L.push("<b>Cannabinoid hyperemesis syndrome</b>: IV fluids, antiemetics (ondansetron), haloperidol, topical capsaicin cream to the abdomen; only cure is stopping cannabis (Merck). Check electrolytes and kidney function (expert).");
        const cud = ["crave", "func"].filter(g).length + (fr === 2 ? 1 : 0);
        if (sit === "chronic" || cud) {
          L.push(cud >= 2 ? "<b>Probable cannabis use disorder</b> — brief intervention, motivational interviewing, CBT; no approved medicine (Merck)." : "Advise on harms; brief intervention (expert).");
          L.push("Withdrawal after heavy use: irritability, insomnia, poor appetite, craving — starts ~12 h after last use, mild; supportive (Merck).");
        }
        if (age > 0 && age < 25) L.push("Adolescent/young adult: higher risk of psychosis, depression, suicidality, and lasting cognitive problems (Merck).");
        if (g("preg")) L.push("Pregnancy/breastfeeding: avoid cannabis (Merck).");
        if (g("drive")) L.push("Driving and fine coordination are impaired for up to 24 h (Merck).");
        L.push("Bhutan: cannabis grows wild; possession and use are offences under the Narcotic Drugs, Psychotropic Substances and Substance Abuse Act — treat confidentially and refer to treatment (BNCA) (local).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    }
  });
})();
