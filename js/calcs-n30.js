/* New-disease batch N-30 calculators (5 Dec 2026, session f75a768b). File: js/calcs-n30.js
   Calcs: added per page (see each method header). */
(function () {
  const sel = (k, t, o) => `<label>${t}<select data-k="${k}">${o.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>`;
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

  fourat(el, U) {
    el.innerHTML = `<h4>4AT — rapid delirium assessment (the4at.com; NICE CG103 2023)</h4><div class="row">${sel("al", "1. Alertness", [["0", "Normal or mild sleepiness <10 s after waking (0)"], ["4", "Clearly abnormal — very drowsy or agitated (4)"]])}${sel("amt", "2. AMT4 (age, DOB, place, year)", [["0", "No mistakes (0)"], ["1", "1 mistake (1)"], ["2", "2+ mistakes / untestable (2)"]])}${sel("att", "3. Months backwards from December", [["0", "≥7 months correct (0)"], ["1", "<7 months / refuses (1)"], ["2", "Untestable (2)"]])}${sel("ac", "4. Acute change or fluctuation (last 2 weeks, still in 24 h)", [["0", "No (0)"], ["4", "Yes (4)"]])}</div><div class="checks" style="margin-top:8px">${chk("icu", "Patient is in ICU / recovery room")}${chk("pd", "Parkinson disease or Lewy body dementia")}${chk("wd", "Possible alcohol or benzodiazepine withdrawal")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, out = U.$(".out", el);
      const s = ["al", "amt", "att", "ac"].reduce((t, k) => t + Number(g(k).value), 0), L = [];
      L.push(`4AT score <b>${s}</b>/12 — ` + (s >= 4 ? "<b>suggests delirium</b>. Confirm clinically; find and treat causes now." : s >= 1 ? "possible cognitive impairment — reassess and look for delirium if anything changes." : "no delirium or moderate–severe cognitive impairment suggested."));
      if (c("icu")) L.push("In ICU/recovery use CAM-ICU or ICDSC instead of the 4AT (NICE).");
      if (s >= 4) L.push("Check: glucose, SpO2, drugs (anticholinergics, opioids, sedatives, new drugs), infection, dehydration, urinary retention, constipation, pain, Na/Ca/urea, head injury; thiamine if alcohol or malnutrition.");
      if (c("wd")) L.push("Withdrawal: benzodiazepines are first line (not antipsychotics); give thiamine.");
      if (s >= 4) L.push("Non-drug care first (reorientation, family, glasses/hearing aids, sleep, mobilise). If distressed or a risk after de-escalation: short-term haloperidol, lowest dose, ≤1 week." + (c("pd") ? " <b>Parkinson/Lewy body: avoid haloperidol — specialist advice.</b>" : ""));
      L.push("A positive 4AT is not diagnostic — diagnosis is by clinical judgement.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  aortahelp(el, U) {
    el.innerHTML = `<h4>Aortic helper: AAA size (NICE NG156) and dissection targets (Merck 2024)</h4><div class="row">${sel("mode", "Situation", [["aaa", "Known/suspected AAA, stable"], ["rup", "Suspected ruptured / symptomatic AAA"], ["dis", "Suspected acute dissection"]])}<label>AAA diameter cm<input type="number" data-k="d" step="0.1" placeholder="e.g. 5.1"></label><label>Growth in last year cm<input type="number" data-k="g" step="0.1" placeholder="e.g. 0.4"></label><label>Heart rate /min<input type="number" data-k="hr" placeholder="e.g. 100"></label><label>Systolic BP mmHg<input type="number" data-k="sbp" placeholder="e.g. 165"></label></div><div class="checks" style="margin-top:8px">${chk("asc", "Ascending aorta involved (Stanford A)")}${chk("mal", "Malperfusion, persistent pain, expansion or rupture")}${chk("bb", "Already on IV beta-blocker / non-DHP CCB")}${chk("arr", "Cardiac arrest or persistent loss of consciousness")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, out = U.$(".out", el), m = g("mode").value;
      const d = U.num(g("d")), gr = U.num(g("g")), hr = U.num(g("hr")), sbp = U.num(g("sbp")), L = [];
      if (m === "aaa") {
        if (!(d > 0)) L.push("Enter the ultrasound diameter.");
        else if (d < 3) L.push(`${d} cm: below 3 cm — not an AAA.`);
        else {
          L.push(d >= 5.5 ? `<b>${d} cm: refer to vascular service within 2 weeks</b>; repair is indicated if fit.` : `${d} cm: refer to vascular service within 12 weeks; ultrasound surveillance.`);
          if (d > 4 && gr > 1) L.push("<b>&gt;4.0 cm and grown &gt;1 cm in a year: consider repair.</b>");
          L.push("Stop smoking, control blood pressure. Symptomatic (pain, tenderness) at any size → urgent assessment for repair.");
        }
      } else if (m === "rup") {
        L.push(c("arr") ? "Confirmed rupture with cardiac arrest/persistent loss of consciousness: survival after repair negligible — discuss end-of-life care." : "<b>Emergency:</b> call vascular service; leave the referring unit within 30 minutes of acceptance; two large-bore lines, cross-match; <b>restrictive fluids (permissive hypotension)</b>.");
      } else {
        L.push("Confirm with CT angiogram (TEE at bedside if unstable); ICU, arterial line, cross-match 4–6 units; analgesia.");
        const t = [];
        if (hr > 80) t.push(`HR ${hr} → target 60–80`);
        if (sbp > 120) t.push(`SBP ${sbp} → target ≤120`);
        if (t.length) L.push("<b>" + t.join("; ") + "</b>: IV beta-blocker first (metoprolol, esmolol, labetalol; labetalol 5 mg/mL injection is the one on NEML 2025, down to district hospital); verapamil/diltiazem if intolerant.");
        else if (hr > 0 && sbp > 0) L.push("HR and SBP within target — keep monitoring perfusion (urine, mental state).");
        if (sbp > 110 && c("bb")) L.push("SBP still &gt;110 on beta-blockade: add nitroprusside infusion.");
        else if (sbp > 110) L.push("Do NOT start a vasodilator before beta-blockade.");
        L.push(c("asc") ? "<b>Type A: urgent cardiothoracic surgery.</b>" : c("mal") ? "<b>Complicated type B: endovascular repair.</b>" : "Uncomplicated type B: medical treatment and serial imaging.");
      }
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  divert(el, U) {
    el.innerHTML = `<h4>Acute diverticulitis: where and how to treat (NICE NG147)</h4><div class="checks"><p style="margin:4px 0"><b>Complicated features (NICE Table 1)</b></p>${chk("mass", "Abdominal mass / peri-rectal fullness (abscess)")}${chk("rig", "Rigidity and guarding (perforation)")}${chk("sep", "Sepsis signs: confusion, high RR/HR, low SBP, no urine, mottled skin")}${chk("fis", "Faecaluria, pneumaturia, faeces per vagina (fistula)")}${chk("obs", "Colicky pain, absolute constipation, vomiting, distension (obstruction)")}${chk("unc", "Pain not controlled")}<p style="margin:4px 0"><b>Patient</b></p>${chk("unw", "Systemically unwell (fever, rigors) but no complicated feature")}${chk("imm", "Immunosuppressed or significant comorbidity")}${chk("pen", "Penicillin allergy")}${chk("ct", "CT shows abscess >3 cm")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, out = U.$(".out", el), L = [];
      const comp = ["mass", "rig", "sep", "fis", "obs"].filter(c);
      if (comp.length || c("unc")) {
        L.push("<b>Suspected complicated diverticulitis — same-day hospital assessment.</b> FBC, U&amp;E, CRP; contrast CT within 24 h if markers raised.");
        L.push(c("pen") ? "IV antibiotics (penicillin allergy): cefuroxime + metronidazole (caution), or ciprofloxacin + metronidazole only if penicillins and cephalosporins both unsuitable." : "IV antibiotics: co-amoxiclav 1.2 g TDS (or cefuroxime + metronidazole, or amoxicillin + gentamicin + metronidazole). Review at 48 h → oral.");
        if (c("sep")) L.push("Sepsis pathway now (fluids, cultures, senior review).");
        if (c("rig")) L.push("Perforation: surgical team — lavage or resection; resection if faecal peritonitis.");
        if (c("fis") || c("obs")) L.push("Fistula/obstruction: surgical referral; elective resection may be needed.");
      } else if (c("unw") || c("imm")) {
        L.push(c("pen") ? "Oral antibiotics (penicillin allergy): cefalexin 500 mg BD–TDS + metronidazole 400 mg TDS, or trimethoprim 200 mg BD + metronidazole, for 5 days." : "Oral co-amoxiclav 500/125 mg TDS for 5 days.");
        L.push("Paracetamol; review if not improving.");
      } else L.push("Systemically well, uncomplicated: <b>consider no antibiotics</b>; paracetamol (avoid NSAIDs/opioids); re-present if worse.");
      if (c("ct")) L.push("Abscess &gt;3 cm: percutaneous drainage (or surgery); send pus for culture; antibiotics up to 14 days.");
      L.push("After recovery: colonoscopy at 6–8 weeks if complicated, alarm features, or not up to date with screening (Merck). Long-term fibre, activity, stop smoking.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  endomet(el, U) {
    el.innerHTML = `<h4>Postmenopausal bleeding / endometrial cancer helper (NICE NG12 2026, Merck 2026)</h4><div class="row"><label>Age years<input type="number" data-k="age" placeholder="e.g. 61"></label><label>Endometrial thickness on TVUS mm<input type="number" data-k="et" step="0.1" placeholder="e.g. 11"></label>${sel("hist", "Biopsy result", [["", "Not yet"], ["neg", "Benign / atrophic"], ["atyp", "Atypical hyperplasia"], ["g12", "Endometrioid grade 1–2"], ["hr", "Grade 3 / serous / clear cell / carcinosarcoma"]])}${sel("inv", "Myometrial invasion (MRI/surgery)", [["", "Unknown"], ["lt", "<50%"], ["gt", ">50%"]])}</div><div class="checks" style="margin-top:8px">${chk("pmb", "Postmenopausal bleeding")}${chk("hrt", "Bleeding explained by HRT")}${chk("dis", "New unexplained vaginal discharge, or visible haematuria with low Hb / high platelets / high glucose")}${chk("fam", "Age <50 or family history of endometrial/ovarian/colorectal cancer or Lynch")}${chk("fert", "Wishes to preserve fertility")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, v = k => g(k).value, out = U.$(".out", el), age = U.num(g("age")), et = U.num(g("et")), L = [];
      if (c("pmb") && !c("hrt")) L.push(age >= 55 ? "<b>Age ≥55 with unexplained PMB: suspected-cancer pathway referral</b> (NG12 1.5.12)." : age > 0 ? "Under 55 with unexplained PMB: <b>consider</b> suspected-cancer referral (NG12 1.5.14)." : "Enter age.");
      else if (c("pmb")) L.push("Bleeding on HRT: follow unscheduled-HRT-bleeding guidance; scan if persistent or unexplained.");
      if (c("dis") && age >= 55) L.push("Consider urgent direct-access ultrasound (NG12 1.5.13).");
      if (et > 0) L.push(et > 4 ? `Endometrium ${et} mm (&gt;4 mm): <b>endometrial biopsy needed</b>; hysteroscopy/D&amp;C if inconclusive.` : `Endometrium ${et} mm (≤4 mm): low risk in average-risk postmenopausal women; biopsy if bleeding recurs or risk factors.`);
      const h = v("hist");
      if (h === "neg") L.push("Benign biopsy: reassess if bleeding persists.");
      if (h === "atyp") L.push("Atypical hyperplasia: gynaecology — hysterectomy, or LNG-IUD/progestin if fertility wanted.");
      if (h === "g12" || h === "hr") {
        L.push("Cancer: FBC, U&amp;E, LFT, CXR, pelvic MRI" + (h === "hr" ? ", CT chest/abdomen/pelvis" : "") + "; total hysterectomy + BSO en bloc (minimally invasive if uterus-confined).");
        const nodes = h === "hr" || v("inv") === "gt";
        L.push(nodes ? "<b>Nodal staging needed</b> (pelvic + para-aortic, or bilateral sentinel nodes)." : v("inv") === "lt" ? "Grade 1–2, &lt;50% invasion: node risk &lt;2% — nodes usually not needed." : "Myometrial invasion decides nodal staging.");
        if (c("fert") && h === "g12") L.push("Fertility wish: progestin or LNG-IUD only if grade 1 and NO myometrial invasion on MRI; D&amp;C at 3 months.");
      }
      if (c("fam")) L.push("Offer genetic counselling / Lynch testing.");
      if (!L.length) L.push("Tick findings to see the next step.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  trigem(el, U) {
    el.innerHTML = `<h4>Facial pain: trigeminal neuralgia check and treatment step (Merck 2025; FDA carbamazepine label)</h4><div class="checks"><p style="margin:4px 0"><b>Typical features</b></p>${chk("par", "Paroxysms lasting seconds up to 2 minutes")}${chk("trg", "Triggered by chewing, brushing teeth, talking, touch or wind")}${chk("uni", "One side, in trigeminal territory (cheek, jaw, forehead)")}${chk("free", "Pain-free between attacks")}<p style="margin:4px 0"><b>Red flags / other causes</b></p>${chk("numb", "Facial numbness or other neurological deficit")}${chk("young", "Young adult or bilateral pain")}${chk("long", "Attacks 5–8 min (think paroxysmal hemicrania — indometacin)")}${chk("const", "Constant burning pain after shingles rash")}${chk("tooth", "Tooth sensitivity, swelling or sinus symptoms")}<p style="margin:4px 0"><b>Treatment</b></p>${chk("asian", "Asian ancestry (HLA-B*1502 risk)")}${chk("cbz", "Carbamazepine tried at adequate dose")}${chk("fail", "Not controlled or not tolerated on ≥2 drugs")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, out = U.$(".out", el), L = [];
      const typ = ["par", "trg", "uni", "free"].filter(c).length;
      L.push(`Typical features: <b>${typ}/4</b>` + (typ >= 3 ? " — consistent with trigeminal neuralgia." : " — diagnosis less certain; consider other causes."));
      if (c("numb") || c("young")) L.push("<b>Red flag: MRI brain</b> — secondary cause (tumour, MS plaque, vascular malformation).");
      if (c("long")) L.push("Longer attacks: chronic paroxysmal hemicrania — trial of indometacin (specialist).");
      if (c("const")) L.push("Constant post-shingles pain: postherpetic neuralgia, not TN.");
      if (c("tooth")) L.push("Dental or sinus cause: dental/ENT assessment — but avoid extractions without a dental diagnosis.");
      if (!c("cbz")) L.push("Start carbamazepine 100 mg twice daily (day 1), titrate to lowest effective dose, max 1200 mg/day." + (c("asian") ? " <b>Asian ancestry: test HLA-B*1502 first if possible; if positive, avoid carbamazepine</b> (and use caution with oxcarbazepine/lamotrigine)." : "") + " Warn: rash, fever, mouth ulcers, sore throat → stop.");
      else if (!c("fail")) L.push("Not controlled on carbamazepine: switch to or add oxcarbazepine, lamotrigine (slow titration), gabapentin, baclofen, pregabalin or amitriptyline.");
      if (c("fail")) L.push("<b>Refer to neurosurgery</b>: microvascular decompression, radiosurgery or percutaneous procedures; botulinum toxin as an option.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }

  });
})();
