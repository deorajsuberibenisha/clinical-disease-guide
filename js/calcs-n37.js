/* New-disease batch N-37 calculators (5 Dec 2026). File: js/calcs-n37.js — vomitplan, mecfscheck, halplan, hvgrade, legpainkid.
   vomitplan: UEG/ESNM gastroparesis consensus 2021 + ANMS cyclic vomiting guideline 2019 + Merck nausea and vomiting 2026.
   mecfscheck: NICE NG206 (2021) 1.2.2, 1.2.3, 1.4.1. halplan: Merck halitosis 2026 + Bollen 2012.
   hvgrade: Ray et al. Foot Ankle Orthop 2019 Table 1. legpainkid: Evans 2008 Table 1 + Uziel 2007 + Corbi 2022. */
(function () {
  const sel = (k, t, o) => `<label>${t}<select data-k="${k}">${o.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>`;
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  const num = (k, t, ph) => `<label>${t}<input type="number" inputmode="decimal" data-k="${k}" placeholder="${ph}"></label>`;
  const ul = L => `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
  const wire = (el, go) => { el.addEventListener("input", go); el.addEventListener("change", go); go(); };
  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

  vomitplan(el, U) {
    el.innerHTML = `<h4>Chronic or recurrent vomiting: next step (UEG 2021; ANMS 2019)</h4><div class="row">${sel("pat", "Pattern", [["cont", "Most days, worse after meals"], ["epi", "Discrete attacks, well in between"]])}</div><div class="checks" style="margin-top:8px">${chk("alarm", "Alarm feature: GI bleeding, anaemia, dysphagia, weight loss, mass")}${chk("endo", "Upper GI endoscopy done and normal")}${chk("ge", "Gastric emptying test abnormal")}${chk("dm", "Diabetes")}${chk("op", "Opioids or other drugs that slow the stomach")}${chk("can", "Regular cannabis use")}${chk("bath", "Hot showers or baths relieve symptoms")}${chk("sev", "≥ 4 attacks a year, attacks > 2 days, ED visits or admissions, or major disruption")}${chk("wt", "Unexplained weight loss")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, out = U.$(".out", el);
      const L = ["Exclude first: pregnancy, DKA, uraemia, hypercalcaemia, drugs, obstruction. Check electrolytes and fluids."];
      if (c("alarm") && !c("endo")) L.push("<b>Alarm feature → urgent upper GI endoscopy</b> (ulcer, cancer, outlet obstruction).");
      if (c("wt")) L.push("Weight loss: rule out an eating disorder (UEG) and assess nutrition; dietitian.");
      if (g("pat").value === "cont") {
        if (!c("endo")) L.push("<b>Next: upper GI endoscopy</b> — mandatory before diagnosing gastroparesis (UEG).");
        else if (!c("ge")) L.push("Endoscopy normal. <b>Next: gastric emptying test</b> (scintigraphy at 4 h or breath test). Where unavailable, label <i>provisional</i> and treat; refer if severe.");
        else L.push("<b>Gastroparesis confirmed.</b> Small frequent small-particle meals; metoclopramide at lowest dose, review by 12 weeks (tardive dyskinesia); antiemetic as needed.");
        if (c("dm")) L.push("Diabetes: improve glucose control; review insulin timing because food empties late; watch for hypoglycaemia.");
        if (c("op")) L.push("Reduce or stop opioids and other stomach-slowing drugs.");
        if (c("can")) L.push("Cannabis also delays emptying (ANMS) — advise stopping.");
      } else {
        if (c("can") || c("bath")) L.push("<b>Cannabinoid hyperemesis likely</b> if cannabis is used: relieved by hot baths; resolves only after stopping cannabis (Merck).");
        if (!c("endo")) L.push("First presentation: upper GI endoscopy ± imaging to exclude structural disease.");
        L.push(c("sev") ? "<b>Moderate–severe CVS → prophylaxis</b>: amitriptyline (ECG at baseline and during titration; 10–25 mg steps to ~75–100 mg/day); topiramate or aprepitant second-line (ANMS)." : "Mild CVS: avoid triggers; abortive plan only.");
        L.push("Abortive at first warning: ondansetron (sumatriptan where available). In ED: IV saline if dry, dextrose-saline, ondansetron 8 mg IV, consider metoclopramide 10 mg IV, lorazepam 1–2 mg IV; quiet dark room.");
        L.push("Screen for anxiety, depression, migraine and substance use (ANMS).");
      }
      out.innerHTML = ul(L);
    };
    wire(el, go);
  },

  mecfscheck(el, U) {
    el.innerHTML = `<h4>Could this be ME/CFS? (NICE NG206 2021)</h4><div class="row">${sel("age", "Age group", [["a", "Adult"], ["c", "Child or young person"]])}${num("wk", "Weeks with these symptoms", "e.g. 8")}</div><div class="checks" style="margin-top:8px">${chk("f", "Debilitating fatigue, worse with activity, not relieved by rest")}${chk("pem", "Post-exertional malaise (delayed, disproportionate, slow recovery)")}${chk("sl", "Unrefreshing sleep or sleep disturbance")}${chk("cog", "Cognitive difficulties ('brain fog')")}${chk("fn", "Ability to work, study or socialise significantly reduced")}${chk("oth", "Another condition could explain the symptoms")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, out = U.$(".out", el);
      const v = g("wk").value;
      if (v === "") { out.innerHTML = "<p style='margin:0'>Enter the number of weeks.</p>"; return; }
      const w = parseFloat(v);
      if (isNaN(w) || w < 0 || w > 2000) { out.innerHTML = "<p style='margin:0'>Enter weeks between 0 and 2000.</p>"; return; }
      const core = ["f", "pem", "sl", "cog"].filter(c).length;
      const min = g("age").value === "a" ? 6 : 4;
      const L = [`Core symptoms present: <b>${core} of 4</b>.`];
      if (c("oth")) L.push("<b>Another condition may explain this</b> — investigate and treat it first; ME/CFS is diagnosed only when symptoms are not explained by another condition.");
      if (core < 4) L.push("Not all 4 core symptoms → ME/CFS not suspected by NICE criteria. Look for other causes of fatigue (anaemia, thyroid, diabetes, depression, sleep apnoea, infection).");
      else if (!c("fn")) L.push("All 4 symptoms but function not clearly reduced — review again; ME/CFS needs significant reduction from pre-illness activity.");
      else if (w < min) L.push(`Symptoms < ${min} weeks — too early to suspect ME/CFS (NICE). Advise rest and convalescence; review.`);
      else if (w < 13) L.push(`<b>Suspect ME/CFS</b> (≥ ${min} weeks). Do NICE 1.2.3 tests (urine dip, FBC, U&E, LFT, TFT, ESR/CRP, Ca, PO₄, HbA1c, ferritin, coeliac, CK). Advise: do not push through; stay within energy limits.${g("age").value === "c" ? " Refer to a paediatrician; contact the school." : ""}`);
      else L.push("<b>Symptoms ≥ 3 months</b>: if tests are normal and no other cause, <b>ME/CFS can be diagnosed</b> (NICE 1.4.1). Care plan, energy management, symptom treatment; refer to a specialist team. No graded exercise therapy.");
      out.innerHTML = ul(L);
    };
    wire(el, go);
  },

  halplan(el, U) {
    el.innerHTML = `<h4>Bad breath: likely source (Merck 2026; Bollen 2012)</h4><div class="row">${sel("sm", "Smell test result", [["m", "Worse from the mouth"], ["n", "Worse from the nose"], ["b", "Same from nose and mouth"], ["0", "No odour detected"]])}</div><div class="checks" style="margin-top:8px">${chk("fev", "Fever")}${chk("pus", "Purulent nasal discharge or sputum")}${chk("les", "Visible or palpable mouth lesion")}${chk("gum", "Bleeding gums, plaque, tongue coating")}${chk("dry", "Dry mouth or anticholinergic drugs")}${chk("smk", "Smoking or doma chewing")}${chk("reg", "Regurgitation of undigested food")}${chk("kid", "Child with one-sided nasal discharge")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, out = U.$(".out", el), sm = g("sm").value;
      const L = [];
      if (c("fev") || c("pus") || c("les")) L.push("<b>Red flag present</b> (Merck): " + [c("fev") && "fever", c("pus") && "pus from nose or chest", c("les") && "mouth lesion"].filter(Boolean).join(", ") + " — investigate the cause (sinus imaging, chest X-ray, biopsy).");
      if (c("kid")) L.push("<b>Nasal foreign body</b> until proven otherwise — look and remove.");
      if (sm === "m") L.push("<b>Oral source likely</b> (about 85% of cases): dentist for cleaning and gum treatment; brush teeth twice daily, floss, clean the back of the tongue daily; rinse (chlorhexidine, cetylpyridinium or zinc) as an extra.");
      else if (sm === "n") L.push("<b>Nose or sinus source likely</b>: examine nose; treat sinusitis; nasal endoscopy or CT if persistent.");
      else if (sm === "b") L.push("<b>Systemic or lung source possible</b>: chest (abscess, bronchiectasis), glucose/ketones, LFT, creatinine.");
      else L.push("<b>No odour detected</b>: pseudohalitosis or halitophobia — explain the normal test; psychological support if belief persists.");
      if (c("gum")) L.push("Gum disease or tongue coating — the commonest causes.");
      if (c("dry")) L.push("Dry mouth: review drugs; sip water; check for Sjögren disease.");
      if (c("smk")) L.push("Stop smoking and doma chewing.");
      if (c("reg")) L.push("Regurgitation: Zenker diverticulum or reflux — barium swallow or endoscopy.");
      out.innerHTML = ul(L);
    };
    wire(el, go);
  },

  hvgrade(el, U) {
    el.innerHTML = `<h4>Hallux valgus severity (Ray 2019, weight-bearing AP X-ray)</h4><div class="row">${num("hva", "Hallux valgus angle (°)", "e.g. 28")}${num("ima", "Intermetatarsal angle 1–2 (°)", "e.g. 13")}</div><div class="checks" style="margin-top:8px">${chk("pain", "Pain or walking difficulty despite wide shoes, pads and orthotics")}${chk("oa", "Stiff painful joint / arthritis on X-ray")}</div><div class="out" aria-live="polite"></div>`;
    const grade = (h, i) => {
      const gh = h < 15 ? 0 : h < 20 ? 1 : h <= 40 ? 2 : 3;
      const gi = i < 9 ? 0 : i <= 11 ? 1 : i <= 16 ? 2 : 3;
      return Math.max(gh, gi);
    };
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), out = U.$(".out", el);
      const hv = g("hva").value, iv = g("ima").value;
      if (hv === "" || iv === "") { out.innerHTML = "<p style='margin:0'>Enter both angles.</p>"; return; }
      const h = parseFloat(hv), i = parseFloat(iv);
      if (isNaN(h) || isNaN(i) || h < 0 || h > 90 || i < 0 || i > 40) { out.innerHTML = "<p style='margin:0'>Enter HVA 0–90° and IMA 0–40°.</p>"; return; }
      const gr = grade(h, i);
      const names = ["Normal", "Mild", "Moderate", "Severe"];
      const surg = ["No deformity to correct", "Distal osteotomy (e.g. chevron) ± soft-tissue procedure", "Proximal osteotomy ± soft-tissue procedure", "Proximal osteotomy or first tarsometatarsal fusion (Lapidus) ± soft-tissue procedure"];
      const L = [`<b>${names[gr]}</b> (HVA ${h}°, IMA ${i}°; grade set by the worse of the two). Normal: HVA &lt; 15°, IMA &lt; 9°.`];
      L.push("All grades: wide toe-box shoes, bunion pads, toe spacers, orthotics; NSAID for pain; steroid injection for bursitis (Merck).");
      if (U.$("[data-k=pain]", el).checked && gr > 0) L.push(`Persistent symptoms → orthopaedic referral. Usual operation for this grade (Ray): <b>${surg[gr]}</b>.`);
      else if (gr > 0) L.push("Surgery is for persistent pain or walking difficulty, not appearance alone.");
      if (U.$("[data-k=oa]", el).checked) L.push("Arthritis (hallux rigidus): stiff-soled shoes or orthotics; joint fusion is an option if severe.");
      out.innerHTML = ul(L);
    };
    wire(el, go);
  },

  legpainkid(el, U) {
    el.innerHTML = `<h4>Leg pain in a child (Evans 2008; Uziel 2007; Corbi 2022)</h4><div class="row">${sel("site", "Main pattern", [["gp", "Both legs, muscles, evenings or night"], ["osg", "Lump below kneecap, worse with sport/kneeling"], ["oth", "Other / unclear"]])}</div><div class="checks" style="margin-top:8px">${chk("uni", "One side only")}${chk("jt", "Joint pain or joint swelling")}${chk("morn", "Pain still present in the morning")}${chk("limp", "Limp or reduced activity")}${chk("red", "Redness, local tenderness or trauma")}${chk("sys", "Fever, weight loss, night sweats, pallor or bruising")}${chk("pers", "Persistent or increasing pain")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, out = U.$(".out", el), site = g("site").value;
      const flags = ["uni", "jt", "morn", "limp", "red", "sys", "pers"].filter(c);
      const L = [];
      if (c("sys")) L.push("<b>Systemic features → urgent FBC and film, ESR/CRP</b> (leukaemia, infection); X-ray of the painful area.");
      if (site === "gp") {
        if (flags.length) L.push(`<b>Not typical growing pains</b> — ${flags.length} exclusion feature(s) (Evans). Investigate: FBC, ESR/CRP, X-ray; examine hips and joints.`);
        else L.push("<b>Fits growing pains</b> (Evans criteria). No tests needed. Explain benign course; massage; leg stretches twice daily; paracetamol or ibuprofen on bad nights. Review if pattern changes.");
      } else if (site === "osg") {
        if (c("sys") || c("morn") || c("pers")) L.push("<b>Atypical for Osgood-Schlatter</b> — knee X-ray to exclude fracture, tumour or infection (Corbi).");
        else L.push("<b>Fits Osgood-Schlatter</b>: reduce painful jumping/kneeling, ice after sport, quadriceps and hamstring stretches, NSAID if needed. No steroid injection. Settles with skeletal maturity.");
        if (c("uni") && c("red")) L.push("One-sided with trauma — X-ray to exclude tibial tuberosity avulsion.");
      } else {
        L.push(flags.length ? "Red flag(s) present — examine fully (hips, spine, all joints) and investigate: FBC, ESR/CRP, X-ray." : "Examine hips, knees, feet and spine; consider hypermobility, flat feet, restless legs, rickets. Review if it persists.");
      }
      out.innerHTML = ul(L);
    };
    wire(el, go);
  }

  });
})();
