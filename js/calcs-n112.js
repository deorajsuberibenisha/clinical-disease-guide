/* Calculators for batch N-112 (14 Dec 2026): labadh, cvsplan, vkdbcheck, tallstat, birthmark.
   Sources as named on each page: Better Health Channel (Victoria) labial adhesions (most resolve by puberty without treatment; oestrogen cream
   once or twice daily for 2–8 weeks, ~80% success; recurrence; severe → cannot pass urine; manual separation with antibiotic/barrier cream)
   + BMC Pediatrics 2018 cohort (recurrence 11–41%; 40% spontaneous resolution) via search; NASPGHAN 2008 consensus and 2018 review (via search:
   targeted tests by red flags; prophylaxis if episodes ≥ every 4–6 weeks or > 2 days/hospitalisation; cyproheptadine < 5 y, amitriptyline
   ≥ 5 y, propranolol second line; abortive antiemetics/triptans); Merck vitamin K deficiency (neonates prone; breastfed; late form 2–12 weeks
   without prophylaxis; intracranial haemorrhage; phytonadione 1 mg SC/IM once; PT/INR correcting after vitamin K); AAFP 2015 short and tall
   stature (tall > 2 SD/97th centile; growth velocity; midparental height; > 10 cm from target suggests pathology; bone age; familial, obesity,
   Klinefelter, Marfan, precocious puberty); AAFP 2008 Newborn skin II: birthmarks (nevus simplex 33%; port-wine near eye → glaucoma testing;
   large CMN → surgeon, melanoma 0.5–0.7% in mostly large lesions; ≥ 2 midline lumbosacral lesions → spinal dysraphism). */
(function () {
  const sel = (k, t, o) => `<label>${t}<select data-k="${k}">${o.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>`;
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  const num = (k, t, ph) => `<label>${t}<input type="number" inputmode="decimal" data-k="${k}" placeholder="${ph}"></label>`;
  const ul = L => `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
  const wire = (el, go) => { el.addEventListener("input", go); el.addEventListener("change", go); go(); };
  const r1 = x => Math.round(x * 10) / 10;

  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

    labadh(el, U) {
      el.innerHTML = `<h4>Labial adhesions: treat or watch? (Better Health; cohort data)</h4>
<div class="checks">${chk("none", "No symptoms — found on examination")}${chk("drib", "Dribbling after voiding, recurrent vulvitis or UTI")}${chk("retn", "Cannot pass urine / bladder distended")}${chk("prev", "Previous oestrogen course with recurrence")}${chk("lich", "White, thin, crinkly skin or itching around vulva and anus")}${chk("story", "Unexplained genital injury, bleeding or disclosure")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        if (g("retn")) L.push("<b>Urinary retention</b> — urgent referral for separation (Better Health).");
        if (g("story")) L.push("Injury or disclosure — follow the child protection pathway (see child-abuse) (expert).");
        if (g("lich")) L.push("Possible lichen sclerosus — potent topical steroid, not oestrogen; refer (expert; see lichen-sclerosus).");
        if (g("none") && !g("drib") && !g("retn")) L.push("<b>Asymptomatic</b> — no treatment needed; most resolve by puberty; ~40% resolve spontaneously in a cohort (Better Health; BMC Pediatr 2018).");
        if (g("drib") && !g("retn")) L.push("<b>Symptomatic</b>: oestrogen cream thinly to the line of fusion once or twice daily for 2–8 weeks (~80% success), then a bland barrier ointment nightly for months to prevent re-fusion (Better Health; barrier advice expert). Treat UTI (see uti-child).");
        if (g("prev")) L.push("Recurrence is common (11–41%) — repeat course or gentle manual separation with barrier cream after; avoid forceful separation without analgesia (cohort data; expert).");
        L.push("Hygiene: avoid soaps/bubble baths, cotton underwear, wipe front to back (expert).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    cvsplan(el, U) {
      el.innerHTML = `<h4>Recurrent vomiting episodes: cyclic vomiting syndrome? (NASPGHAN via reviews)</h4>
<div class="row">${num("age", "Age (years)", "e.g. 7")}${num("wt", "Weight (kg)", "e.g. 22")}</div>
<div class="checks">${chk("ster", "Stereotyped episodes (same timing, length, symptoms), ≥ 2–3 episodes")}${chk("well", "Completely well between episodes")}${chk("mig", "Personal or family history of migraine")}${chk("bil", "Bilious vomiting, severe abdominal pain or tenderness")}${chk("neuro", "Headache worse lying down/morning, ataxia, focal signs, abnormal eyes")}${chk("fast", "Episodes triggered by fasting or illness, with drowsiness/hypoglycaemia")}${chk("freq", "Episodes every ≤ 4–6 weeks, last > 2 days, or need admission")}${chk("cann", "Adolescent using cannabis (hot showers relieve)")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => U.$(`[data-k=${k}]`, el).value, g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        const age = parseFloat(v("age")), w = parseFloat(v("wt"));
        if ((v("age") !== "" && !(age >= 0 && age <= 18)) || (v("wt") !== "" && !(w > 0 && w <= 120))) { out.innerHTML = ul(["Check age (0–18) and weight."]); return; }
        const red = g("bil") || g("neuro") || g("fast");
        if (g("bil")) L.push("<b>Red flag — bilious vomiting/abdominal signs</b>: exclude malrotation with intermittent volvulus, intussusception, obstruction (urgent imaging) (NASPGHAN; expert).");
        if (g("neuro")) L.push("<b>Red flag — neurological</b>: brain imaging for tumour/hydrocephalus (NASPGHAN; expert).");
        if (g("fast")) L.push("<b>Red flag — fasting/illness trigger</b>: metabolic screen during an episode (glucose, ketones, ammonia, lactate, urine organic acids) (NASPGHAN; expert).");
        if (g("cann")) L.push("Cannabis hyperemesis — stopping cannabis is the treatment (see cannabis-use).");
        if (g("ster") && g("well") && !red) L.push("<b>Cyclic vomiting syndrome likely</b> — targeted rather than 'shotgun' testing; often a migraine variant" + (g("mig") ? " (migraine history supports)" : "") + " (NASPGHAN).");
        if (g("ster") && g("well") && !red) {
          L.push("Episode: dark quiet room, IV dextrose-containing fluids (e.g. 10% dextrose with saline), ondansetron" + (w > 0 ? ` ${r1(Math.min(0.15 * w, 8))} mg` : " 0.15 mg/kg (max 8 mg)") + ", sedation if needed; early treatment in prodrome may abort (reviews; doses expert).");
          if (g("freq")) {
            if (age > 0 && age < 5) L.push("Prophylaxis (frequent/severe episodes): cyproheptadine 0.25–0.5 mg/kg/day" + (w > 0 ? ` (${r1(0.25 * w)}–${r1(0.5 * w)} mg/day)` : "") + "; propranolol second line (NASPGHAN 2008).");
            else L.push("Prophylaxis (frequent/severe episodes): amitriptyline titrated to 1–1.5 mg/kg at night" + (w > 0 ? ` (${r1(w)}–${r1(1.5 * w)} mg)` : "") + " — ECG for QTc first; propranolol 0.5–1 mg/kg/day second line (NASPGHAN 2008; reviews).");
          }
          L.push("Triggers: sleep, stress, excitement, fasting — regular meals, sleep, migraine lifestyle measures (expert).");
        }
        if (!L.length) L.push("Tick features of the episodes.");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    vkdbcheck(el, U) {
      el.innerHTML = `<h4>Vitamin K: newborn prophylaxis and bleeding infant (Merck)</h4>
<div class="row">${num("gw", "Birth weight (kg)", "e.g. 2.8")}${num("ageD", "Age now (days)", "e.g. 35")}</div>
<div class="checks">${chk("given", "Vitamin K given at birth (check card/register)")}${chk("home", "Born at home / outside facility")}${chk("bf", "Exclusively breastfed")}${chk("chol", "Prolonged jaundice, pale stools or dark urine")}${chk("bleed", "Bleeding now: umbilical, GI, bruising, injection site, or nose")}${chk("ich", "Bulging fontanelle, vomiting, seizures, pallor, drowsiness")}${chk("drug", "Mother on anticonvulsants, rifampicin or warfarin in pregnancy")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => U.$(`[data-k=${k}]`, el).value, g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        const bw = parseFloat(v("gw")), d = parseFloat(v("ageD"));
        if ((v("gw") !== "" && !(bw >= 0.3 && bw <= 6)) || (v("ageD") !== "" && !(d >= 0 && d <= 365))) { out.innerHTML = ul(["Check birth weight (0.3–6 kg) and age (0–365 days)."]); return; }
        if (g("ich")) L.push("<b>Suspected intracranial haemorrhage</b> — vitamin K 1 mg IV/IM now, fresh frozen plasma 10–15 mL/kg, urgent head imaging/neurosurgery, resuscitate (Merck; FFP expert).");
        else if (g("bleed")) L.push("<b>Bleeding infant</b> — check PT/INR; give vitamin K 1 mg IM/SC (or slow IV) — PT should correct within hours; FFP if severe (Merck; FFP expert).");
        if ((g("bleed") || g("ich")) && g("chol")) L.push("Cholestasis (pale stools) → fat malabsorption of vitamin K — investigate for biliary atresia urgently (see biliary-atresia) (Merck; expert).");
        if (!g("bleed") && !g("ich")) {
          if (!g("given")) {
            const dose = bw > 0 && bw < 1.5 ? "0.5 mg" : "1 mg";
            L.push(`<b>No record of vitamin K</b> — give ${dose} IM now${bw > 0 && bw < 1.5 ? " (< 1.5 kg: 0.5 mg)" : ""}${g("home") ? " (home birth: common gap)" : ""}. With the NEML 10 mg/mL ampoule this is ${bw > 0 && bw < 1.5 ? "0.05" : "0.1"} mL — use an insulin/1 mL syringe (Merck dose; volume expert).`);
            if (d > 14 && g("bf")) L.push("Late VKDB occurs at 2–12 weeks in breastfed infants without prophylaxis — it is still worth giving now (Merck).");
          } else L.push("Vitamin K given at birth — protected; still investigate any bleeding (expert).");
        }
        if (g("drug")) L.push("Maternal enzyme-inducing drugs — early VKDB risk (first 24 h): give vitamin K at birth without delay (expert).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    tallstat(el, U) {
      el.innerHTML = `<h4>Tall child: familial or pathological? (AAFP 2015)</h4>
<div class="row">${sel("sex", "Sex", [["m", "Boy"], ["f", "Girl"]])}${num("father", "Father's height (cm)", "e.g. 172")}${num("mother", "Mother's height (cm)", "e.g. 158")}${num("proj", "Child's projected adult height from centile (cm)", "e.g. 182")}</div>
<div class="checks">${chk("vel", "Growth velocity increased (crossing centiles upward)")}${chk("pub", "Early puberty signs (breasts < 8 y girls, testes/pubic hair < 9 y boys)")}${chk("mar", "Long arms (span > height), lax joints, scoliosis, chest deformity, lens problems")}${chk("kline", "Boy with small firm testes, learning difficulty, gynaecomastia")}${chk("thy", "Weight loss, tremor, tachycardia (hyperthyroid)")}${chk("acro", "Large hands/feet, coarse face, headaches (GH excess)")}${chk("dys", "Dysmorphic features, overgrowth from birth, developmental delay")}${chk("obese", "Obese child (often tall, early puberty)")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => U.$(`[data-k=${k}]`, el).value, g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        const f = parseFloat(v("father")), m = parseFloat(v("mother")), p = parseFloat(v("proj"));
        if ((v("father") !== "" && !(f >= 120 && f <= 230)) || (v("mother") !== "" && !(m >= 120 && m <= 230)) || (v("proj") !== "" && !(p >= 100 && p <= 240))) { out.innerHTML = ul(["Check heights (120–230 cm)."]); return; }
        if (f > 0 && m > 0) {
          const mph = v("sex") === "m" ? (f + m + 13) / 2 : (f + m - 13) / 2;
          L.push(`Mid-parental target height: <b>${r1(mph)} cm</b> (range ± 8.5 cm: ${r1(mph - 8.5)}–${r1(mph + 8.5)}) (AAFP; ± range expert).`);
          if (p > 0) L.push(Math.abs(p - mph) > 10 ? `Projected height differs from target by ${r1(Math.abs(p - mph))} cm (> 10 cm) — suggests a pathological cause (AAFP).` : "Projected height within 10 cm of target — fits familial tall stature (AAFP).");
        }
        const path = [];
        if (g("pub")) path.push("precocious puberty (see puberty-disorders) — bone age, LH/FSH, oestradiol/testosterone");
        if (g("mar")) path.push("Marfan/homocystinuria — echo, eye exam (see marfan-ehlers-danlos)");
        if (g("kline")) path.push("Klinefelter — karyotype (see sex-chromosome-disorders)");
        if (g("thy")) path.push("hyperthyroidism — TSH, FT4 (see thyroid-child)");
        if (g("acro")) path.push("GH excess — IGF-1, pituitary MRI (see acromegaly)");
        if (g("dys")) path.push("overgrowth syndrome (Sotos, Beckwith–Wiedemann) — genetics referral");
        if (path.length || g("vel")) L.push(`<b>Investigate</b>${g("vel") ? " (accelerating growth velocity)" : ""}: ${path.join("; ") || "bone age, TFT, IGF-1, pubertal assessment"} (AAFP).`);
        else if (g("obese")) L.push("Obesity-related tall stature: advanced bone age, earlier puberty, final height usually normal — manage weight (see obesity-child) (AAFP).");
        else L.push("No red flags: <b>familial tall stature</b> likely — reassure, measure again in 6–12 months (AAFP).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    birthmark(el, U) {
      el.innerHTML = `<h4>Birthmark: which one, and does it need action? (AAFP 2008)</h4>
<div class="row">${sel("type", "Appearance", [["mong", "Blue-grey flat patch on back/buttocks (Mongolian spot)"], ["salmon", "Pink flat patch on eyelids, forehead or nape (salmon patch)"], ["pws", "Red-purple flat patch, sharply bordered, one side (port-wine stain)"], ["haem", "Bright red raised lump appearing in first weeks (haemangioma)"], ["cmn", "Brown/black mole present at birth (congenital naevus)"], ["cal", "Light-brown flat patch (café-au-lait)"]])}${num("size", "Largest size (cm)", "e.g. 2")}${num("n", "Number of similar marks", "e.g. 1")}</div>
<div class="checks">${chk("eye", "On forehead/eyelid (V1 area)")}${chk("mid", "Over the lower spine (midline), with dimple, hair tuft or lump")}${chk("leg", "Limb larger than the other side")}${chk("change", "Changing colour, shape, bleeding, lump in a mole")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => U.$(`[data-k=${k}]`, el).value, g = k => U.$(`[data-k=${k}]`, el).checked, L = [], t = v("type");
        const s = parseFloat(v("size")), n = parseFloat(v("n"));
        if ((v("size") !== "" && !(s > 0 && s <= 100)) || (v("n") !== "" && !(n >= 1 && n <= 200))) { out.innerHTML = ul(["Check size (0–100 cm) and number."]); return; }
        if (t === "mong") L.push("Congenital dermal melanocytosis — harmless, very common in Asian babies, usually fades in childhood; <b>document at birth</b> so it is not mistaken for bruising (AAFP; documentation expert).");
        if (t === "salmon") L.push("Naevus simplex (33% of newborns) — face patches fade by ~2 years; nape ones may persist; no treatment (AAFP).");
        if (t === "pws") {
          L.push("Port-wine stain (capillary malformation) — permanent, darkens with age; pulsed-dye laser best started early (AAFP; Merck).");
          if (g("eye")) L.push("<b>Near the eye/forehead</b>: refer to ophthalmology for glaucoma testing; consider Sturge–Weber (seizures) — neurology/MRI (AAFP).");
          if (g("leg")) L.push("Limb overgrowth: Klippel–Trenaunay — refer (expert).");
        }
        if (t === "haem") L.push("Infantile haemangioma — see infantile-haemangioma (propranolol for high-risk sites).");
        if (t === "cmn") {
          if (s >= 20) L.push("<b>Large/giant congenital naevus</b> (≥ 20 cm projected) — refer to dermatology/surgeon; melanoma risk ~0.5–0.7% in studies of mostly large lesions; MRI if many satellites (AAFP).");
          else if (s > 0) L.push("Small/medium congenital naevus — low risk (lesions < 1.5 cm adult size rarely progress); photograph and review yearly (AAFP).");
          if (g("change")) L.push("Changing mole — refer for excision/biopsy (AAFP).");
        }
        if (t === "cal") L.push(n >= 6 ? "<b>≥ 6 café-au-lait macules</b> (> 5 mm before puberty) — consider neurofibromatosis type 1; look for axillary freckling, neurofibromas; refer (expert; see neurocutaneous-syndromes)." : "1–5 café-au-lait macules are common and harmless (expert).");
        if (g("mid")) L.push("<b>Midline lumbosacral lesion</b> with dimple/hair/lump — ultrasound/MRI spine for occult dysraphism; ≥ 2 midline lesions strongest predictor (AAFP).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    }
  });
})();
