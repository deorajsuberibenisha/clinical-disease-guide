/* N-473 calculators: hskcalc (herpes simplex keratitis: which aciclovir dose, steroid rule, newborn drip), ampcacalc (possible ampullary cancer: drain first or not, next step), livhaemcalc (adult liver haemangioma: scan again or not), ihhpropcalc (infant liver haemangioma: propranolol dose and checks). Sources are on each page. */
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
  const bad = (x, lo, hi) => n(x) && (x < lo || x > hi);
  const r0 = x => Math.round(x).toLocaleString("en-US");
  const r1 = x => String(Math.round(x * 10) / 10);
  const r2 = x => String(Math.round(x * 100) / 100);
  /* does this weight fit this age at all? wide limits, only to catch typing errors */
  const mismatch = (a, w) => n(a) && n(w) && ((a >= 16 && w < 25) || (a >= 10 && w < 12) || (a >= 2 && w < 6) || (a < 1 && w > 16) || (a < 5 && w > 40) || (a < 10 && w > 90));

  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

    hskcalc(el, U) {
      build(el, U, "Herpes simplex of the cornea: antiviral dose and steroid rule",
        [["age", "Age (years; 0.5 = 6 months)", "e.g. 34"], ["days", "Age in days, if under 3 months", "e.g. 20"], ["wt", "Weight (kg), for children", "e.g. 16"], ["crcl", "Creatinine clearance (mL/min), if known", "e.g. 60"]],
        [["den", "Dendritic (branching) ulcer"], ["geo", "Geographic (large, map-like) ulcer"],
         ["str", "Stromal disease, no surface defect (eye doctor's diagnosis)"], ["stu", "Stromal disease with an ulcer (eye doctor's diagnosis)"], ["end", "Endothelial disease (eye doctor's diagnosis)"],
         ["prev", "Healed: prevention only"], ["ster", "Steroid drops in use or planned"], ["lens", "Contact lens wearer"], ["preg", "Pregnant or breastfeeding"], ["thin", "Thinning, leak, hypopyon or white infiltrate"], ["dial", "On dialysis"]],
        (v, g) => {
          const a = v("age"), d = v("days"), w = v("wt"), c = v("crcl"), L = [];
          if (bad(a, 0, 110) || bad(d, 0, 90) || bad(w, 0.5, 250) || bad(c, 0, 250) || mismatch(a, w)) return null;
          if (n(d) && n(a) && a >= 1) return null;
          if (n(d) && n(w) && w > 10) return null;
          const forms = ["den", "geo", "str", "stu", "end", "prev"].filter(g);
          const any = [a, d, w, c].some(n) || forms.length || ["ster", "lens", "preg", "thin", "dial"].some(g);
          if (!any) return ["Enter the age and tick the form of disease. Nothing entered does not mean the eye is safe."];
          if (g("preg") && ((n(a) && (a < 10 || a > 60)) || n(d))) return null;
          if (g("thin")) L.push("<b>Emergency: same-day eye specialist.</b> Thinning, a leak, pus or a white infiltrate can mean perforation or bacterial, fungal or amoebic infection.");
          if (g("ster")) L.push("<b>Steroid drops: never without an antiviral, and not for a dendritic or geographic ulcer.</b> Only an eye doctor with a slit lamp should start, change or stop them. Do not stop long-used steroid drops suddenly: phone the eye doctor today.");
          if (g("lens")) L.push("Contact lens: stop lenses. Think of Acanthamoeba and bacteria before calling it herpes.");
          if (n(d)) {
            L.push("<b>Under 3 months: admit. Do not treat with ointment or tablets alone.</b> Test for disease of the brain and the whole body.");
            if (n(w)) {
              const m = 20 * w;
              if (w > 7.5) { L.push("Weight is high for this age: check it before any dose."); return L; }
              L.push(`<b>Aciclovir into a vein: 20 mg/kg = ${r0(m)} mg every 8 hours</b> (${r0(m * 3)} mg in 24 hours; do not go above 20 mg/kg a dose).`);
              L.push(`Dilute to 5 mg/mL = ${r1(m / 5)} mL and run over 1 hour = ${r1(m / 5)} mL an hour. Never a fast push.`);
              if (d < 14) L.push("First two weeks of life, born early, or poor kidney function: ask a newborn specialist about the interval.");
            } else L.push("Enter the weight for the dose.");
            return L;
          }
          if (n(a) && a < 0.25) { L.push("<b>Baby: enter the age in days if under 3 months.</b> Such a baby is admitted for aciclovir into a vein. From 3 months enter the age as part of a year, for example 0.5 for 6 months. No dose is shown until the age is clear."); return L; }
          if (!forms.length) { L.push("Tick the form of disease to get a dose. If you have no slit lamp, stain with fluorescein and send the patient to an eye doctor."); return L; }
          if (forms.length > 1) { L.push("Tick only one form. If you see more than one, the eye doctor decides."); return L; }
          if (!n(a)) { L.push("Enter the age for the dose."); return L; }
          const f = forms[0];
          if (a < 18 && !n(w)) { L.push("Enter the weight: under 18 years the dose depends on it."); return L; }
          if (g("dial")) { L.push("<b>On dialysis: no tablet dose is shown.</b> The eye guideline gives none for aciclovir. For a surface ulcer use the 3% ointment, and ask the kidney doctor about tablets today."); return L; }
          if (a < 12 || (a < 18 && w < 40)) {
            L.push("<b>Child under 12, or under 40 kg: no oral dose has been tested well for the cornea.</b> The figures are general herpes doses; an eye doctor may go higher.");
            if (n(c) && c < 25) { L.push("Creatinine clearance under 25: ask a children's kidney specialist for the dose."); return L; }
            if (f === "prev") {
              const m = Math.min(10 * w, 400);
              L.push(`<b>Prevention: aciclovir ${r0(m)} mg by mouth every 12 hours</b> (10 mg/kg, highest 400 mg a dose and 800 mg a day). Review at 6 months.`);
            } else {
              const m = Math.min(10 * w, 200);
              L.push(`<b>Aciclovir ${r0(m)} mg by mouth 5 times a day</b> (10 mg/kg, highest 200 mg a dose and 1,000 mg a day) = ${r0(m * 5)} mg a day. The eye doctor sets the length; review at 7 days at the latest.`);
              if (f === "den" || f === "geo") L.push("Or 3% eye ointment: a 1 cm ribbon 5 times a day until 3 days after healing, no longer than 14 days without review.");
              else L.push("This form needs an eye doctor the same day. Steroid drops are chosen by that doctor only.");
            }
            L.push("Recalculate the dose as the child grows. Check for lazy eye.");
            return L;
          }
          if (a < 18) L.push("Age 12–17 and 40 kg or more: these are adult doses for the cornea. Let the eye doctor confirm them.");
          const low = n(c) && c <= 10, mid = !low && n(c) && c <= 25;
          if (f === "den") L.push(low ? "<b>Kidney function very low: the 3% ointment is the safer choice.</b> If tablets are needed, the sources differ: 400 mg every 12 hours (United States eye guideline) or 200 mg every 12 hours (maker). Ask a kidney doctor." : mid ? "<b>Aciclovir 400 mg every 8 hours</b> for 7–10 days (reduced for the kidneys)." : "<b>Aciclovir 400 mg by mouth 3 to 5 times a day for 7–10 days</b> (highest 2,000 mg a day).");
          if (f === "geo") L.push(low ? "<b>Aciclovir 800 mg every 12 hours</b>, with a kidney doctor's advice." : mid ? "<b>Aciclovir 800 mg every 8 hours</b> for 14–21 days (reduced for the kidneys)." : "<b>Aciclovir 800 mg by mouth 5 times a day for 14–21 days</b> (highest 4,000 mg a day).");
          if (f === "den" || f === "geo") L.push("Or 3% eye ointment: a 1 cm ribbon 5 times a day until at least 3 days after healing. Ointment and tablets together do not heal faster.");
          if (f === "str") L.push((low ? "<b>Aciclovir 200 mg every 12 hours</b> (cut for the kidneys; ask a kidney doctor), for as long as the steroid drops go on." : "<b>Aciclovir 400 mg twice a day for as long as the steroid drops go on.</b>") + " The eye doctor gives prednisolone 1% drops 6–8 times a day at first, tapered over more than 10 weeks.");
          if (f === "stu") L.push(low || mid ? "Treatment dose must be cut for the kidneys: eye and kidney doctors together." : "<b>Aciclovir 800 mg 3 to 5 times a day for 7–10 days, then 400 mg twice a day</b> while steroid drops go on. The eye doctor decides on the steroid.");
          if (f === "end") L.push(low || mid ? "Treatment dose must be cut for the kidneys: eye and kidney doctors together." : "<b>Aciclovir 400 mg 3 to 5 times a day for 7–10 days, then 400 mg twice a day</b> while steroid drops go on.");
          if (f === "prev") L.push((low ? "<b>Aciclovir 200 mg every 12 hours</b> (cut for the kidneys; ask a kidney doctor)." : "<b>Aciclovir 400 mg twice a day for at least 1 year</b> (800 mg a day).") + " Worth it after stromal disease, repeated attacks, a scar near the centre, a graft, or before eye surgery.");
          if (!n(c)) L.push(a > 65 ? "Over 65: check creatinine before full tablet doses. Drink enough." : "Kidney function not entered: ask about kidney disease before full tablet doses.");
          if (g("preg")) L.push("Pregnant or breastfeeding: ointment is the first choice for a surface ulcer. Tablets when the disease is deeper, after talking with the specialist.");
          if (f === "den" || f === "geo") L.push("Eye doctor within 24 hours if possible. Not clearly better in 7 days: think again.");
          return L;
        });
    },

    ampcacalc(el, U) {
      build(el, U, "Jaundice with a possible growth at the bile duct opening: next step",
        [["age", "Age (years)", "e.g. 62"], ["bil", "Total bilirubin (µmol/L)", "e.g. 180"], ["ca", "CA 19-9 (U/mL), if done", "e.g. 90"], ["inr", "INR, if done", "e.g. 1.3"]],
        [["fev", "Fever or rigors"], ["sick", "Low blood pressure, confusion or little urine"], ["duct", "Dilated bile ducts on ultrasound"], ["stone", "Stone seen in the bile duct"],
         ["amp", "Bulky or ulcerated ampulla at endoscopy"], ["aden", "Biopsy shows adenoma only"], ["canc", "Biopsy shows cancer"], ["fap", "Familial polyposis"],
         ["far", "Spread to liver, lung or peritoneum"], ["delay", "Operation cannot be done soon, or chemotherapy planned first"], ["itch", "Severe itch"]],
        (v, g) => {
          const a = v("age"), b = v("bil"), c = v("ca"), i = v("inr"), L = [];
          if (bad(a, 0, 110) || bad(b, 1, 1200) || bad(c, 0, 1000000) || bad(i, 0.5, 20)) return null;
          const ticks = ["fev", "sick", "duct", "stone", "amp", "aden", "canc", "fap", "far", "delay", "itch"];
          if (![a, b, c, i].some(n) && !ticks.some(g)) return ["Enter the age and bilirubin and tick what you found. Nothing entered does not mean there is no cancer."];
          const jaun = n(b) && b >= 34;
          if (g("sick") || (g("fev") && (jaun || g("duct")))) L.push("<b>Treat as acute cholangitis now:</b> cultures, antibiotics, fluids and urgent drainage. Follow the cholangitis page. The cancer work-up comes after.");
          else if (g("fev")) L.push("Fever: take cultures and look for cholangitis even if the bilirubin is not known.");
          if (n(i) && i > 1.4) L.push("INR raised: give vitamin K and repeat before biopsy, endoscopic cutting or surgery.");
          if (n(b) && !jaun) L.push("Bilirubin is under 34 µmol/L today. Jaundice from an ampullary growth can come and go: one low value does not clear the patient.");
          if (g("stone")) L.push("A stone does not exclude a growth. Look at the ampulla when the stone is removed and check that the bilirubin returns to normal.");
          if (jaun && n(a) && a >= 40) L.push("<b>Jaundice at 40 or over: suspected-cancer referral.</b> Ultrasound first, then CT with contrast and MRCP.");
          else if (jaun) L.push("Jaundice: ultrasound first. Dilated ducts without a clear stone need CT, MRCP and endoscopy at any age.");
          if (g("duct") && !g("stone") && !jaun) L.push("Dilated duct without a stone: needs CT or MRCP and a look at the ampulla.");
          if (g("aden") && !g("canc")) L.push("<b>Adenoma on biopsy does not exclude cancer.</b> About a quarter had cancer in the removed piece. Needs endoscopic ultrasound and complete removal at a specialist centre.");
          else if (g("amp") && !g("canc")) L.push("Abnormal ampulla: take biopsies. A negative biopsy does not exclude cancer; repeat or go to endoscopic ultrasound.");
          if (n(c)) L.push(c > 37 ? "CA 19-9 raised: this cannot prove cancer while there is jaundice, a stone or infection. Repeat after the jaundice clears." : "CA 19-9 not raised: this does not exclude ampullary cancer. It was normal in about half of one series.");
          if (g("fap")) L.push("Familial polyposis: the ampulla needs its own look with a side-viewing scope and biopsy, for life.");
          if (g("far")) L.push("<b>Spread: a Whipple operation is not the aim.</b> Metal stent for the blocked duct, chemotherapy if fit, and palliative care from the start.");
          else if (g("canc") || g("amp")) {
            if (!jaun) L.push("No marked jaundice entered: no reason here to drain the duct before surgery.");
            else if (g("fev") || g("sick") || g("itch") || g("delay")) L.push("<b>Drain the bile duct first:</b> infection, severe itch, delayed surgery or chemotherapy first are the accepted reasons. A short metal stent is preferred.");
            else if (b > 250) L.push("<b>Bilirubin above 250 µmol/L:</b> the main trial did not include such patients. The surgical team decides on drainage.");
            else L.push("<b>No reason ticked for drainage first.</b> If a fit patient can have surgery soon, go straight to surgery: routine drainage caused more serious complications.");
          }
          if (!L.length) L.push("Not enough entered to guide the next step. Add bilirubin, ultrasound and endoscopy findings.");
          return L;
        });
    },

    livhaemcalc(el, U) {
      build(el, U, "Adult with a likely liver haemangioma: confirm, leave, watch or refer",
        [["age", "Age (years)", "e.g. 42"], ["size", "Largest size (cm)", "e.g. 2.4"], ["plt", "Platelets (× 10⁹/L), if done", "e.g. 240"]],
        [["typ", "Ultrasound typical: even, bright, sharp edge, no dark rim"], ["ct", "CT or MRI typical: edge nodules filling inwards"], ["atyp", "Any scan not typical"],
         ["cirr", "Cirrhosis or chronic hepatitis B"], ["canc", "Known or past cancer"], ["pain", "Upper abdominal pain or early fullness"], ["comp", "Jaundice, leg swelling or vomiting from pressure"],
         ["grow", "Growing between scans"], ["shock", "Sudden severe pain, fainting, low blood pressure or injury"], ["preg", "Pregnant or planning pregnancy"], ["horm", "Uses or wants hormonal contraception"]],
        (v, g) => {
          const a = v("age"), s = v("size"), p = v("plt"), L = [];
          if (bad(a, 0, 110) || bad(s, 0.1, 50) || bad(p, 1, 2000)) return null;
          const ticks = ["typ", "ct", "atyp", "cirr", "canc", "pain", "comp", "grow", "shock", "preg", "horm"];
          if (![a, s, p].some(n) && !ticks.some(g)) return ["Enter the age and size and tick the scan findings. Nothing entered does not mean the lump is harmless."];
          if (g("shock")) { L.push("<b>Emergency: possible rupture with bleeding into the abdomen.</b> Two large cannulas, blood, scan, call the surgeon and the intervention team now. No needle into the lump."); return L; }
          if (n(a) && a < 18) { L.push("Under 18: this tool is for adults. In a baby use the propranolol and checks tool; in an older child ask a children's specialist."); return L; }
          if (n(p) && p < 150) L.push("<b>Platelets under 150:</b> check INR, fibrinogen and D-dimer. Think of clotting inside a very large haemangioma, but also of cirrhosis, drugs and infection.");
          if (g("atyp")) { L.push("<b>Not typical: do not call it a haemangioma yet.</b> MRI with contrast and a specialist opinion. Do not biopsy as a first step."); return L; }
          if (g("cirr")) { L.push(g("ct") ? "<b>Cirrhosis or hepatitis B, contrast scan typical:</b> scan again every 3–6 months for at least 1 year. Any change: think of liver cancer." : "<b>Cirrhosis or hepatitis B: treat as possible liver cancer until contrast CT or MRI shows a haemangioma.</b> Then scan every 3–6 months for at least 1 year."); if (g("comp") || g("grow")) L.push("<b>Pressure or growth: refer to a liver team now.</b>"); return L; }
          if (!g("ct")) {
            if (g("canc")) L.push("Cancer now or before: confirm with contrast MRI or CT, whatever the size.");
            else if (g("typ") && n(s) && s < 3) L.push("Typical on ultrasound, under 3 cm, healthy liver: European guidance accepts ultrasound alone. United States guidance asks for CT or MRI. One contrast scan is reasonable if you are unsure.");
            else if (g("typ") && n(s)) L.push("3 cm or more: confirm once with contrast MRI or CT.");
            else { L.push("Enter the size and what the ultrasound or contrast scan shows before deciding."); if (!g("comp") && !g("pain") && !g("grow")) return L; }
          }
          const sure = g("ct") || (g("typ") && n(s) && s < 3 && !g("canc"));
          if (g("comp") || g("grow") || (n(p) && p < 150)) L.push("<b>Refer to a liver surgery team:</b> pressure on other organs, growth or low platelets are reasons to discuss treatment.");
          else if (g("pain")) L.push("Pain: look for another cause first (ulcer, gallstones, reflux, bowel). In about half of patients the lump is not the cause. Refer if it stays and nothing else is found.");
          else if (sure && n(s)) L.push(s > 5 ? "<b>No symptoms: no treatment.</b> Over 5 cm the advice differs: no scans (Europe, United States) or ultrasound once or twice a year (Brazil). One scan at 6–12 months is a fair middle way." : "<b>No symptoms, typical, 5 cm or less: no treatment and no repeat scans.</b>");
          else if (sure) L.push("Enter the size to finish the advice.");
          if (g("preg")) L.push("Pregnancy is not forbidden. If it is large, tell the obstetric team and act fast on sudden pain or fainting.");
          if (g("horm")) L.push("Hormonal contraception is not forbidden. Make sure the lump is not an adenoma, where oestrogen must stop.");
          if (!L.length) L.push("Enter the size and the scan findings before deciding.");
          return L;
        });
    },

    ihhpropcalc(el, U) {
      build(el, U, "Baby with liver haemangiomas: checks and propranolol dose",
        [["mo", "Age (months)", "e.g. 3"], ["wt", "Weight (kg)", "e.g. 5"], ["hr", "Heart rate (beats a minute)", "e.g. 140"], ["sbp", "Systolic blood pressure (mmHg)", "e.g. 80"], ["tsh", "TSH (mIU/L), if done", "e.g. 4"], ["skin", "Number of skin haemangiomas", "e.g. 7"]],
        [["many", "Many lesions or most of the liver replaced"], ["hf", "Heart failure: fast breathing, sweating, poor feeding, big liver"], ["tight", "Tense belly or hard breathing"],
         ["feed", "Not feeding, vomiting or fasting now"], ["whz", "Wheeze, chest infection or asthma"], ["prem", "Corrected age under 5 weeks"], ["face", "Large patch on the face"], ["echo", "Heart scan done"]],
        (v, g) => {
          const m = v("mo"), w = v("wt"), h = v("hr"), b = v("sbp"), t = v("tsh"), k = v("skin"), L = [];
          if (bad(m, 0, 36) || bad(w, 0.5, 25) || bad(h, 20, 300) || bad(b, 20, 180) || bad(t, 0, 2000) || bad(k, 0, 500)) return null;
          if (n(m) && n(w) && ((m < 3 && w > 9) || (m < 12 && w > 15) || (m >= 12 && w < 4))) return null;
          const ticks = ["many", "hf", "tight", "feed", "whz", "prem", "face", "echo"];
          if (![m, w, h, b, t, k].some(n) && !ticks.some(g)) return ["Enter age, weight, heart rate, blood pressure and TSH, and tick what you found. Nothing entered does not mean the baby is safe."];
          if (g("hf") || g("tight") || g("many")) L.push("<b>Urgent: transfer to a hospital with children's intensive care.</b> Disease of most of the liver, heart failure or a tense belly can kill.");
          if (!n(t)) L.push("<b>TSH not entered: send TSH and free T4 now</b>, even if the newborn screen was normal.");
          else if (t > 10) L.push("<b>TSH above 10: call the children's hormone specialist today.</b> The tumour destroys thyroid hormone. Doses needed are often much higher than usual.");
          else L.push("TSH is not clearly raised today. Repeat while the lumps grow.");
          if (!g("echo")) L.push("Heart scan: needed before treatment if there is any sign of heart strain or many lesions.");
          if (n(k) && k >= 5) L.push("5 or more skin haemangiomas: liver ultrasound. If it was normal before 1 month of age, repeat at 2 months.");
          const stop = [];
          if (g("feed")) stop.push("not feeding or vomiting (risk of low blood sugar)");
          if (g("whz")) stop.push("wheeze or chest infection");
          if (g("prem") || (n(m) && m < 1.15)) stop.push("corrected age under 5 weeks");
          if (n(w) && w < 2) stop.push("weight under 2 kg");
          if (n(h) && h < 80) stop.push("heart rate under 80");
          if (n(b) && b < 50) stop.push("systolic pressure under 50");
          if (g("hf")) stop.push("heart failure: the label forbids it when not controlled; a children's heart specialist must decide");
          if ((g("many") || g("tight")) && !g("echo")) stop.push("heart scan not done yet, with many lesions or a tense belly");
          if (stop.length) { L.push("<b>Do not start propranolol here:</b> " + stop.join("; ") + "."); return L; }
          if (g("face")) L.push("Large face patch: check the brain and neck arteries first (PHACE). Low blood pressure can cause a stroke.");
          if (!n(w) || !n(m)) { L.push("Enter age and weight for the dose."); return L; }
          if (!n(h) || !n(b)) { L.push("Enter heart rate and blood pressure before any dose is shown."); return L; }
          if (m > 12) { L.push("Over 12 months: most of these tumours are shrinking by now. Ask the specialist before starting."); return L; }
          L.push(`<b>Specialist's order only. Week 1: 1 mg/kg a day = ${r1(w)} mg a day = ${r2(w / 3)} mg three times a day.</b>`);
          L.push(`<b>From week 2: 2 mg/kg a day = ${r1(2 * w)} mg a day = ${r2(2 * w / 3)} mg three times a day.</b>`);
          L.push(`Highest: 3 mg/kg a day = ${r1(3 * w)} mg a day, ${r2(w)} mg a dose, only by the specialist.`);
          L.push("Give during or just after a feed. Check heart rate and blood pressure for 2 hours after the first dose and after each increase. Miss the dose if the baby is not feeding.");
          L.push("Bhutan lists only 40 mg tablets: a pharmacist must make and label the liquid. Write the dose in mg and in mL.");
          return L;
        });
    }

  });
})();
