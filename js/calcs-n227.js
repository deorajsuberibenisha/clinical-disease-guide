/* Calculators for batch N-227 (23 Dec 2026): idhccalc, herbcalc, genecalc, dietcalc, behavcalc.
   Sources as named on each page: LeDeR studies; WHO herbal interactions / NCCIH; thalassaemia counselling sources; WHO healthy diet; NICE PH49. */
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

  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

    idhccalc(el, U) {
      build(el, U, "Annual health check (intellectual disability)", [["age", "Age (years)", "e.g. 34"], ["bmi", "BMI (kg/m²)", "e.g. 31"]],
        [["down", "Down syndrome"], ["epi", "Epilepsy"], ["swallow", "Coughing/choking with food, chest infections"], ["bowel", "Constipation / no bowel record"], ["behav", "New behaviour change / distress"], ["antipsy", "On antipsychotic for behaviour"], ["senses", "Vision/hearing not checked in 2 years"], ["teeth", "No dental review in a year"], ["female", "Female"], ["nonverbal", "Limited verbal communication"]],
        (v, g) => {
          const a = v("age"), b = v("bmi"), L = [];
          if ((!isNaN(a) && (a < 10 || a > 110)) || (!isNaN(b) && (b < 10 || b > 80))) return null;
          L.push("Core: weight/BMI, BP, medication review, vaccines, health action plan, reasonable adjustments recorded.");
          if (!isNaN(b)) L.push(b >= 30 ? `BMI ${b}: obesity — diet/activity plan, screen diabetes/lipids.` : b < 18.5 ? `BMI ${b}: underweight — assess feeding/dysphagia, nutrition.` : `BMI ${b}: healthy range.`);
          if (g("behav")) L.push("<b>Behaviour change: exclude pain, constipation, dental abscess, reflux, infection, seizures, abuse before psychiatric labels.</b>");
          if (g("swallow")) L.push("<b>Dysphagia/aspiration risk: speech & language swallow assessment, posture, texture modification.</b>");
          if (g("bowel")) L.push("Constipation: bowel chart, laxatives; watch for obstruction/volvulus.");
          if (g("epi")) L.push("Epilepsy: seizure diary, rescue plan, drug levels/side effects, SUDEP risk discussion.");
          if (g("antipsy")) L.push("Antipsychotic for behaviour: STOMP review — reduce/stop with behaviour support; check weight, glucose, lipids, ECG.");
          if (g("down")) L.push("Down syndrome: annual TSH, cardiac review, hearing/vision, dementia screen from 40, atlanto-axial symptoms.");
          if (g("senses")) L.push("Arrange vision and hearing assessment.");
          if (g("teeth")) L.push("Dental review (desensitisation/sedation if needed).");
          if (g("female") && !isNaN(a) && a >= 25) L.push("Cervical/breast screening per national programme with adjustments.");
          if (g("nonverbal")) L.push("Use communication passport, pain tool (PAINAD/DisDAT), carer input.");
          return L;
        });
    },

    herbcalc(el, U) {
      build(el, U, "Herb–drug interaction check", [],
        [["sjw", "St John's wort"], ["ginkgo", "Ginkgo / garlic / ginger / dong quai"], ["liq", "Liquorice"], ["trad", "Traditional pills (unknown ingredients / metals)"], ["warf", "Warfarin / anticoagulant / antiplatelet"], ["tx", "Ciclosporin / tacrolimus"], ["ocp", "Hormonal contraception"], ["art", "Antiretrovirals"], ["dig", "Digoxin"], ["ssri", "SSRI / SNRI / tramadol"], ["bp", "Hypertension / diuretic"], ["surg", "Surgery planned"], ["preg", "Pregnant / breastfeeding"]],
        (v, g) => {
          const L = [];
          if (g("sjw")) {
            const hits = [["warf", "warfarin (↓ INR)"], ["tx", "ciclosporin/tacrolimus (rejection)"], ["ocp", "contraception (failure)"], ["art", "antiretrovirals (failure, resistance)"], ["dig", "digoxin (↓ levels)"], ["ssri", "serotonergic drugs (serotonin syndrome)"]].filter(x => g(x[0])).map(x => x[1]);
            L.push(hits.length ? `<b>St John's wort interacts with: ${hits.join("; ")} — stop SJW.</b>` : "St John's wort: potent enzyme inducer — check all medicines.");
          }
          if (g("ginkgo") && g("warf")) L.push("<b>Bleeding risk: ginkgo/garlic/ginger/dong quai with anticoagulant — avoid, monitor INR.</b>");
          if (g("liq") && g("bp")) L.push("Liquorice: hypokalaemia, hypertension — avoid.");
          if (g("trad")) L.push("Unknown traditional products: may contain mercury/lead/arsenic, aconite or undeclared drugs — identify, check LFT/renal/K⁺, report reactions.");
          if (g("surg") && (g("sjw") || g("ginkgo"))) L.push("Stop herbal products 2 weeks before surgery.");
          if (g("preg")) L.push("Pregnancy/breastfeeding: avoid herbs without established safety.");
          if (!L.length) L.push("Tick herbs and medicines to check.");
          return L;
        });
    },

    genecalc(el, U) {
      build(el, U, "Recurrence risk by inheritance", [],
        [["ad", "Autosomal dominant — one parent affected"], ["ar", "Autosomal recessive — both parents carriers"], ["ar1", "Autosomal recessive — one parent carrier, other not tested"], ["xl", "X-linked recessive — mother carrier"], ["xlf", "X-linked recessive — father affected"], ["cousin", "First-cousin couple, no known family condition"], ["thal", "Both partners thalassaemia carriers"]],
        (v, g) => {
          const L = [];
          if (g("ad")) L.push("AD: 50% risk to each child (consider penetrance/variable expression).");
          if (g("ar") || g("thal")) L.push(`<b>AR${g("thal") ? " (thalassaemia)" : ""}: each pregnancy 25% affected, 50% carrier, 25% unaffected non-carrier.</b> Offer prenatal diagnosis (CVS/amniocentesis) or PGT; non-directive counselling.`);
          if (g("ar1")) L.push("One known carrier: test the partner — if negative, risk very low.");
          if (g("xl")) L.push("X-linked, carrier mother: each son 50% affected; each daughter 50% carrier.");
          if (g("xlf")) L.push("X-linked, affected father: all daughters carriers; sons unaffected.");
          if (g("cousin")) L.push("First cousins: ~4–6% risk of congenital anomaly/recessive disease (vs 2–3%); offer carrier testing if a family condition exists.");
          if (!L.length) L.push("Tick the inheritance scenario.");
          return L;
        });
    },

    dietcalc(el, U) {
      build(el, U, "Diet vs WHO targets", [["salt", "Salt intake (g/day)", "e.g. 9"], ["fv", "Fruit + vegetables (g/day)", "e.g. 250"], ["sug", "Free sugars (g/day)", "e.g. 60"], ["kcal", "Energy intake (kcal/day)", "e.g. 2000"], ["suja", "Cups of salted butter tea/day", "e.g. 4"]],
        [["htn", "Hypertension"], ["ckd", "CKD (eGFR < 30)"]],
        (v, g) => {
          const s = v("salt"), f = v("fv"), su = v("sug"), k = v("kcal"), sj = v("suja"), L = [];
          if ((!isNaN(s) && (s < 0 || s > 60)) || (!isNaN(f) && (f < 0 || f > 5000)) || (!isNaN(su) && (su < 0 || su > 1000)) || (!isNaN(k) && (k < 300 || k > 10000)) || (!isNaN(sj) && (sj < 0 || sj > 50))) return null;
          if (!isNaN(s)) L.push(s >= 5 ? `Salt ${s} g: <b>above &lt; 5 g target</b> by ${(s - 5).toFixed(1)} g${g("htn") ? " — reduction lowers BP ~5/3 mmHg" : ""}.` : `Salt ${s} g: within target.`);
          if (!isNaN(sj) && sj > 0) L.push(`Salted suja: ~${(sj * 0.5).toFixed(1)}–${(sj * 1).toFixed(1)} g salt/day (estimate) — use less or no salt.`);
          if (!isNaN(f)) L.push(f >= 400 ? `Fruit/veg ${f} g: meets ≥ 400 g.` : `Fruit/veg ${f} g: add ${400 - f} g (≈ ${Math.ceil((400 - f) / 80)} portions).${g("ckd") ? " CKD: check potassium first." : ""}`);
          if (!isNaN(su)) {
            const kc = isNaN(k) ? 2000 : k, pct = su * 4 / kc * 100;
            L.push(`Free sugars ${su} g = ${pct.toFixed(1)}% of energy — ${pct < 5 ? "ideal (&lt; 5%)" : pct < 10 ? "within &lt; 10%, aim &lt; 5%" : "<b>above 10%</b>: cut sugary drinks/sweets"}.`);
          }
          if (!L.length) L.push("Enter intakes to compare with WHO targets.");
          return L;
        });
    },

    behavcalc(el, U) {
      build(el, U, "Readiness and intervention level", [["imp", "Importance ruler (0–10)", "e.g. 7"], ["conf", "Confidence ruler (0–10)", "e.g. 4"], ["mins", "Time available (minutes)", "e.g. 5"]],
        [["smoke", "Tobacco / doma"], ["alc", "Alcohol"], ["diet", "Diet / weight"], ["act", "Physical inactivity"], ["adh", "Medication adherence"]],
        (v, g) => {
          const i = v("imp"), c = v("conf"), m = v("mins"), L = [];
          if ([i, c].some(x => !isNaN(x) && (x < 0 || x > 10)) || (!isNaN(m) && (m < 0 || m > 240))) return null;
          if (!isNaN(m)) L.push(m < 3 ? "Level: very brief intervention (Ask–Advise–Act/signpost)." : m <= 30 ? "Level: brief intervention (structured discussion, SMART goal)." : "Level: extended/high-intensity (MI, multi-session).");
          if (!isNaN(i)) {
            if (i <= 3) L.push(`Importance ${i}: not ready — 5Rs (relevance, risks, rewards, roadblocks, repetition); ask "what would make it more important?"`);
            else if (!isNaN(c) && c <= 4) L.push(`Importance ${i}, confidence ${c}: build confidence — small steps, past successes, address barriers, support.`);
            else L.push(`Importance ${i}${!isNaN(c) ? `, confidence ${c}` : ""}: ready — SMART goal, action/coping plan, self-monitoring, follow-up date.`);
            L.push(`Ask: "Why ${i} and not ${Math.max(0, i - 3)}?" to elicit change talk.`);
          }
          if (g("smoke")) L.push("Tobacco: very brief advice + offer cessation support/NRT.");
          if (g("alc")) L.push("Alcohol: AUDIT-C, brief intervention with feedback.");
          if (g("diet") || g("act")) L.push("Diet/activity: one specific swap or step goal; diary or pedometer.");
          if (g("adh")) L.push("Adherence: explore beliefs, simplify regimen, reminders.");
          if (!L.length) L.push("Enter rulers or time available.");
          return L;
        });
    }
  });
})();
