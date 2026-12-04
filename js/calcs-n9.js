/* New-disease batch N-9 calculators (4 Dec 2026). File: js/calcs-n9.js — perianalplan, prolapseplan, bfcheck, vitaplan, teencheck.
   perianalplan: ASCRS 2022 anorectal abscess/fistula guideline; Merck anorectal abscess (2025); Bhutan NEML antibiotics. */
(function () {
  const sel = (k, t, o) => `<label>${t}<select data-k="${k}">${o.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>`;
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  const r1 = v => Math.round(v * 10) / 10, r2 = v => Math.round(v * 100) / 100;
  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

  perianalplan(el, U) {
    el.innerHTML = `<h4>Perianal abscess / fistula: plan (ASCRS 2022 / Merck 2025)</h4><div class="row">${sel("t", "Presentation", [["abs", "Acute painful swelling (abscess)"], ["fis", "Recurrent discharge from an opening (fistula)"]])}</div><div class="checks" style="margin-top:8px">${chk("four", "Black or dusky skin, crepitus, rapidly spreading, shock")}${chk("deep", "Severe pain with little to see, or fever without local swelling")}${chk("cell", "Spreading cellulitis or systemic signs (fever, tachycardia)")}${chk("dm", "Diabetes")}${chk("imm", "HIV, steroids, chemotherapy or neutropenia")}${chk("rec", "Recurrent, multiple or unusual (granulation tissue, induration)")}${chk("crohn", "Known or suspected Crohn's disease")}${chk("cx", "High/anterior track, woman with anterior fistula, or poor continence")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, t = g("t").value, out = U.$(".out", el);
      if (c("four")) { out.innerHTML = "<p style='margin:0'><b>Possible Fournier gangrene — emergency</b>: resuscitate, broad IV antibiotics, urgent surgical debridement; transfer if no surgeon.</p>"; return; }
      const L = [];
      if (t === "abs") {
        L.push(c("deep") ? "<b>Suspected deep (intersphincteric/ischiorectal/supralevator) abscess</b>: CT or MRI and examination under anaesthesia with drainage in theatre." : "<b>Incision and drainage promptly</b> (do not wait for fluctuance); incise close to the anal verge; break loculations.");
        const abx = c("cell") || c("dm") || c("imm");
        L.push(abx ? "<b>Add antibiotics</b> (cellulitis, systemic infection, diabetes or immunosuppression): ciprofloxacin 500 mg twice daily + metronidazole 400–500 mg 8-hourly, or amoxicillin–clavulanate 625 mg 8-hourly, 5–7 days (IV if septic)." : "No antibiotics needed after drainage in a healthy person with a superficial abscess.");
        if (c("imm")) L.push("Neutropenia: may need antibiotics alone (Merck) — discuss with the treating team.");
        L.push("Check glucose; analgesia, sitz baths, stool softener; review at 48 h. Persisting discharge at 6–8 weeks = fistula.");
      } else {
        const complex = c("cx") || c("crohn") || c("rec");
        L.push(complex ? "<b>Complex fistula</b>: imaging (MRI/endoanal US), loose draining seton, then advancement flap or LIFT by an experienced surgeon; cutting seton only selectively; avoid plug/glue (ASCRS)." : "<b>Simple low fistula with normal continence</b>: lay-open fistulotomy (ASCRS strong).");
        if (c("crohn")) L.push("Crohn's: draining seton + medical therapy; colonoscopy.");
      }
      if (c("rec")) L.push("Recurrent or unusual: <b>biopsy for histology and TB</b> (Xpert/culture), HIV test, glucose; colonoscopy if Crohn's suspected.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  },

  prolapseplan(el, U) {
    el.innerHTML = `<h4>Pelvic organ prolapse: options (NICE NG123 / Merck POP-Q)</h4><div class="row">${sel("st", "POP-Q stage (worst compartment)", [["1", "I — more than 1 cm above the hymen"], ["2", "II — within 1 cm of the hymen"], ["3", "III — more than 1 cm below the hymen"], ["4", "IV — complete eversion (procidentia)"]])}<label>BMI (kg/m²)<input type="number" step="any" data-k="bmi" placeholder="optional"></label></div><div class="checks" style="margin-top:8px">${chk("both", "Symptoms bother her")}${chk("mass", "Pelvic mass on bimanual examination")}${chk("ulc", "Ulcer on exposed cervix/vagina")}${chk("ret", "Has to push the bulge back to pass urine, or retention")}${chk("atr", "Postmenopausal dryness/atrophy")}${chk("kids", "Wants more children")}${chk("surg", "Wants surgery / other options failed")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, st = +g("st").value, bmi = U.num(g("bmi")), out = U.$(".out", el);
      if (c("mass")) { out.innerHTML = "<p style='margin:0'><b>Pelvic mass found</b>: ultrasound and gynaecology referral first — the mass may be causing the descent (NICE).</p>"; return; }
      const L = [];
      L.push("Lifestyle: " + (bmi > 30 ? "<b>lose weight (BMI over 30)</b>; " : "") + "avoid heavy lifting; prevent constipation; treat chronic cough.");
      if (!c("both")) L.push("Not bothersome: no treatment needed; teach pelvic floor exercises; review if symptoms appear.");
      else {
        if (st <= 2) L.push("<b>Supervised pelvic floor muscle training for at least 16 weeks</b> (8 contractions, 3 times a day); continue if it helps (NICE).");
        L.push("<b>Pessary</b> (ring first) — alone or with exercises; remove and check at least every 6 months; several fittings may be needed (NICE).");
        if (c("atr")) L.push("Vaginal oestrogen where available (not on NEML) before and with a pessary.");
        if (c("surg")) L.push(c("kids") ? "Surgery: avoid hysterectomy while she wants children — specialist/regional review; pessary meanwhile." : "<b>Surgery</b> (gynaecologist): vaginal hysterectomy ± sacrospinous fixation, sacrospinous hysteropexy or Manchester repair for uterine prolapse; colporrhaphy for cystocele/rectocele. Do not add continence surgery if she has no incontinence.");
      }
      if (c("ulc")) L.push("<b>Ulcer</b>: reduce, pack or pessary, oestrogen if available, treat infection; biopsy if not healing (exclude cancer).");
      if (c("ret")) L.push("<b>Voiding difficulty</b>: reduce the prolapse, check residual urine and kidneys (hydronephrosis), treat UTI.");
      out.innerHTML = `<p style="margin:0">POP-Q stage <b>${["", "I", "II", "III", "IV"][st]}</b>.</p><ul style="margin:6px 0 0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  },

  bfcheck(el, U) {
    el.innerHTML = `<h4>Breastfeeding check (Bhutan IMNCI 2024 / WHO 2017)</h4><div class="row"><label>Baby's age (days)<input type="number" step="1" data-k="age" placeholder="e.g. 5"></label><label>Birth weight (g)<input type="number" step="any" data-k="bw" placeholder="optional"></label><label>Today's weight (g)<input type="number" step="any" data-k="w" placeholder="optional"></label><label>Feeds in 24 h<input type="number" step="1" data-k="feeds" placeholder="e.g. 8"></label></div><p style="margin:8px 0 2px"><b>Attachment</b></p><div class="checks">${chk("a1", "Mouth wide open")}${chk("a2", "Lower lip turned out")}${chk("a3", "Chin touching the breast")}${chk("a4", "More areola above than below")}</div><p style="margin:8px 0 2px"><b>Position</b></p><div class="checks">${chk("p1", "Body supported")}${chk("p2", "Head, neck and body in line")}${chk("p3", "Whole body facing mother")}${chk("p4", "Tummy to tummy")}</div><p style="margin:8px 0 2px"><b>Other findings</b></p><div class="checks">${chk("suck", "Slow deep sucks with pauses")}${chk("pain", "Sore or cracked nipples")}${chk("eng", "Hard, full, painful breasts")}${chk("thr", "White patches in baby's mouth / shiny itchy nipples")}${chk("other", "Other drinks, formula or bottle given")}${chk("ill", "Baby lethargic, not feeding, fever or very yellow")}${chk("hiv", "Mother living with HIV")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, out = U.$(".out", el);
      const age = U.num(g("age")), bw = U.num(g("bw")), w = U.num(g("w")), feeds = U.num(g("feeds"));
      if (c("ill")) { out.innerHTML = "<p style='margin:0'><b>Danger sign — assess the baby now</b> for sepsis, jaundice, hypoglycaemia and dehydration (IMNCI young infant chart). Keep giving breast milk (expressed by cup if not sucking).</p>"; return; }
      if (c("hiv")) { out.innerHTML = "<p style='margin:0'><b>Bhutan HIV guideline</b>: breastfeeding is not recommended; give government-supplied formula (2 years) and teach safe preparation and cup feeding; suppress lactation (pyridoxine 100 mg daily for 5 days, firm bra, paracetamol); infant prophylaxis and testing per HIV-exposed infant plan.</p>"; return; }
      const att = ["a1", "a2", "a3", "a4"].filter(c).length, pos = ["p1", "p2", "p3", "p4"].filter(c).length;
      const L = [];
      L.push(att === 4 ? "Attachment <b>good</b> (4/4 signs)." : `Attachment <b>${att === 0 ? "not seen" : "poor"}</b> (${att}/4 signs): help the mother bring the baby to the breast with a wide open mouth, chin first, lower lip out; recheck.`);
      L.push(pos === 4 ? "Positioning <b>good</b> (4/4 signs)." : `Positioning needs help (${pos}/4 signs): baby close, facing the breast, head and body in line, whole body supported.`);
      if (!c("suck")) L.push("Sucking not effective: watch the whole feed; look in the mouth (thrush, tongue-tie); if still poor, express and give by cup.");
      if (feeds > 0 && feeds < 8) L.push(`Only ${feeds} feeds in 24 h: feed on demand, <b>at least 8 times</b> day and night; wake a sleepy baby.`);
      if (bw > 0 && w > 0) {
        const pct = r1((bw - w) / bw * 100);
        if (pct > 10) L.push(`<b>Weight loss ${pct}%</b> of birth weight (over 10%): full feeding assessment, check jaundice, glucose and sodium; express and top up with expressed milk by cup; review within 24–48 h.`);
        else if (pct > 0 && age >= 14) L.push(`Still ${pct}% below birth weight at ${age} days: not regained by 2 weeks — assess feeding and look for illness.`);
        else if (pct > 0) L.push(`Weight loss ${pct}% — within the usual early range; recheck weight in a few days.`);
        else L.push(`Above birth weight by ${r1(-pct)}%.`);
      }
      if (c("pain")) L.push("Sore nipples: usually attachment — correct it; apply a little expressed milk after feeds; keep feeding.");
      if (c("eng")) L.push("Engorgement: feed often; hand-express a little to soften the areola before latching; cold compresses; paracetamol or ibuprofen. Red, hot, painful area with fever — see mastitis.");
      if (c("thr")) L.push("Thrush: treat baby (nystatin) and mother's nipples together; keep breastfeeding.");
      if (c("other")) L.push("Other drinks or bottles: stop water and prelacteal feeds; if a supplement is needed use expressed milk first, by <b>cup or spoon</b> (IMNCI).");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  },

  vitaplan(el, U) {
    el.innerHTML = `<h4>Vitamin A dose and schedule (Bhutan IMNCI 2024 / WHO 2014 / Merck)</h4><div class="row">${sel("age", "Age", [["0", "Under 6 months"], ["1", "6–12 months"], ["2", "Over 12 months (child or non-pregnant adult)"], ["p", "Pregnant woman"]])}${sel("ind", "Reason", [["eye", "Eye signs (night blindness, xerosis, Bitot spots, cornea)"], ["measles", "Measles"], ["sam", "Severe acute malnutrition, no eye signs"], ["pd", "Persistent diarrhoea"], ["prog", "Routine 6-monthly supplement"]])}</div><div class="checks" style="margin-top:8px">${chk("recent", "Vitamin A dose given in the last month")}${chk("cornea", "Cornea hazy, ulcerated or melting (X2/X3)")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, age = g("age").value, ind = g("ind").value, out = U.$(".out", el);
      if (age === "p") { out.innerHTML = "<p style='margin:0'><b>Pregnancy</b>: do not give 100,000–200,000 IU doses. Maximum <b>10,000 IU a day</b> (Merck); WHO recommends supplements only where deficiency is a severe public-health problem. Active corneal disease in pregnancy — discuss with obstetrics and ophthalmology.</p>"; return; }
      const dose = ["50,000", "100,000", "200,000"][+age];
      const L = [];
      if (ind === "prog") {
        L.push(age === "0" ? "Routine supplements are <b>not</b> given under 6 months (WHO: neonatal and 1–5-month supplementation not recommended)." : `<b>${dose} IU</b> orally once; repeat every 6 months to 5 years; record in the MCH Handbook.`);
      } else if (ind === "eye" || ind === "measles") {
        const eyes = ind === "eye" || c("cornea");
        L.push(`<b>${dose} IU</b> orally on <b>day 1 and day 2</b>${eyes ? " and <b>day 14</b>" : " (add day 14 if any eye signs)"} — give even if a programme dose was given recently.`);
      } else {
        L.push(c("recent") ? "Dose given in the last month and no eye signs: <b>no further dose now</b> (IMNCI)." : `<b>${dose} IU</b> orally, single dose (IMNCI).`);
      }
      if (c("cornea")) L.push("<b>Corneal involvement — emergency</b>: chloramphenicol or ciprofloxacin eye drops 2–3-hourly, atropine 1% eye drops 3 times a day for 7–10 days, saline-soaked pad and bandage; examine gently; refer to ophthalmology.");
      if (age !== "2" && !(ind === "prog" && age === "0") && !(c("recent") && ind !== "eye" && ind !== "measles")) L.push("Capsule 200,000 IU: about half the drops ≈ 100,000 IU, a quarter ≈ 50,000 IU.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  },

  teencheck(el, U) {
    el.innerHTML = `<h4>Adolescent check: puberty, periods, HEEADSSS flags (Merck 2026 / WHO 2020)</h4><div class="row">${sel("sex", "Sex", [["f", "Girl"], ["m", "Boy"]])}<label>Age (years)<input type="number" step="any" data-k="age" placeholder="e.g. 14"></label>${sel("pub", "Puberty signs", [["none", "None yet"], ["early", "Started (breast buds / testicular enlargement)"], ["adv", "Well advanced"]])}${sel("men", "Periods (girls)", [["na", "Not applicable"], ["no", "Not started"], ["yes", "Started"]])}</div><div class="checks" style="margin-top:8px">${chk("plan", "Suicidal thoughts with a plan, or recent self-harm")}${chk("sad", "Low mood, hopelessness or loss of interest for 2 weeks or more")}${chk("abuse", "Abuse, exploitation or violence at home")}${chk("sub", "Alcohol, drugs or doma use")}${chk("sex2", "Sexually active")}${chk("preg", "Period late / possible pregnancy")}${chk("eat", "Restricting food, vomiting or fear of weight gain")}${chk("pain", "Period pain stopping school or activities")}${chk("heavy", "Heavy periods (flooding, more than 7 days) or tired and pale")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, out = U.$(".out", el);
      const sex = g("sex").value, age = U.num(g("age")), pub = g("pub").value, men = g("men").value;
      const urgent = [], L = [];
      if (c("plan")) urgent.push("<b>Suicide risk — act today</b>: same-day psychiatric assessment; remove means (pesticides, medicines); do not leave alone; involve family with the young person's knowledge.");
      if (c("abuse")) urgent.push("<b>Abuse or exploitation</b>: ensure safety; report to police or a child welfare officer (Child Care and Protection Act 2011 s.60); helpline 1098.");
      if (age > 0) {
        if (pub !== "none" && ((sex === "f" && age < 8) || (sex === "m" && age < 9))) L.push(`<b>Possible precocious puberty</b> (signs before ${sex === "f" ? 8 : 9} years, Merck): plot height, bone age, refer to paediatric endocrinology.`);
        if (pub === "none" && ((sex === "f" && age >= 13) || (sex === "m" && age >= 14))) L.push(`<b>Delayed puberty</b> (no ${sex === "f" ? "breast development by 13" : "testicular enlargement by 14"}, Merck): growth chart, LH, FSH, ${sex === "f" ? "oestradiol" : "testosterone"}, TSH, bone age${sex === "f" ? ", karyotype if short" : ""}; ask about chronic illness and diet.${sex === "f" && men === "no" ? " With no periods: delayed puberty with primary amenorrhoea." : ""}`);
        if (sex === "f" && men === "no" && age >= 15) L.push("<b>Primary amenorrhoea</b> (no periods by 15, Merck): pregnancy test, examine, FSH, LH, prolactin, TSH, pelvic ultrasound; refer.");
      }
      if (c("sad")) L.push("Low mood: PHQ-9; psychological support (WHO rec D — e.g. group CBT); review in 1–2 weeks.");
      if (c("sub")) L.push("Substance use: non-judgemental brief advice; ask about frequency, driving and sex while intoxicated; refer for heavy use.");
      if (c("sex2")) L.push("Sexually active: contraception and condoms; STI and HIV testing; check consent and age of partner.");
      if (c("preg")) L.push("<b>Pregnancy test today</b>; emergency contraception if unprotected sex in the last 72 h; counsel on options and early antenatal care.");
      if (c("eat")) L.push("<b>Possible eating disorder</b>: weight, BMI centile, heart rate, BP, glucose and electrolytes; refer.");
      if (c("pain") && sex === "f") L.push("Period pain: ibuprofen started 1–2 days before the period and for the first 1–2 days (Merck); hormonal contraception if not enough; refer if pain persists or occurs between periods.");
      if (c("heavy") && sex === "f") L.push("Heavy periods: Hb, consider bleeding disorder (especially from menarche); iron; see AUB page.");
      if (!urgent.length && !L.length) L.push("No flags selected: praise strengths; HPV vaccine at 12 and Td at 13 (Bhutan); diet, activity, sleep; annual HEEADSSS check.");
      out.innerHTML = `${urgent.length ? `<ul style="margin:0 0 6px;padding-left:18px">${urgent.map(x => `<li>${x}</li>`).join("")}</ul>` : ""}${L.length ? `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>` : ""}`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }

  });
})();
