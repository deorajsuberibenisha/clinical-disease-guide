/* Calculators for batch N-120 (16 Dec 2026). Sources as named on each page. */
(function () {
  const sel = (k, t, o) => `<label>${t}<select data-k="${k}">${o.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>`;
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  const num = (k, t, ph) => `<label>${t}<input type="number" inputmode="decimal" data-k="${k}" placeholder="${ph}"></label>`;
  const ul = L => `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
  const wire = (el, go) => { el.addEventListener("input", go); el.addEventListener("change", go); go(); };

  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

    lactosechk(el, U) {
      el.innerHTML = `<h4>Lactose intolerance: likelihood and red flags</h4>
<div class="row">${num("age", "Age (years; months as decimal)", "e.g. 25")}${num("ml", "Milk that triggers symptoms (mL)", "e.g. 300")}</div>
<div class="checks">${chk("gas", "Bloating, wind, rumbling, cramps after dairy")}${chk("diar", "Loose stools within hours of dairy")}${chk("better", "Better off dairy")}${chk("allergy", "Rash, hives, wheeze, lip swelling or vomiting with milk")}${chk("recent", "Started after gastroenteritis")}${chk("red", "Weight loss, blood in stool, anaemia or night symptoms")}${chk("other", "Symptoms with many non-dairy foods too")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => parseFloat(U.$(`[data-k=${k}]`, el).value), g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        const age = v("age"), ml = v("ml");
        if (!isNaN(age) && !(age >= 0 && age <= 110)) { out.innerHTML = ul(["Check age (0–110)."]); return; }
        if (!isNaN(ml) && !(ml >= 0 && ml <= 3000)) { out.innerHTML = ul(["Check milk volume (0–3000 mL)."]); return; }
        if (g("allergy")) L.push("<b>Allergy features</b> — suggests cow's milk allergy, not intolerance (Merck); severe swelling/breathing difficulty = anaphylaxis.");
        if (g("red")) L.push("<b>Red flags</b> — investigate: CBC, coeliac serology, stool tests, endoscopy as needed (NHS; tests expert).");
        if (!isNaN(age) && age < 1) L.push("Infant: primary lactase deficiency is rare — consider allergy, secondary intolerance after infection, other causes; continue breastfeeding (expert).");
        const s = (g("gas") ? 1 : 0) + (g("diar") ? 1 : 0) + (g("better") ? 1 : 0);
        if (s >= 2 && !g("allergy")) L.push("Typical pattern — lactose intolerance likely (Merck).");
        else if (s && !g("allergy")) L.push("Possible — try 2 weeks lactose-free, then reintroduce (expert).");
        if (!isNaN(ml) && ml < 120) L.push(`Symptoms after only ${ml} mL: most people with lactase deficiency tolerate 250–375 mL — consider another diagnosis (Merck).`);
        if (g("recent")) L.push("Secondary lactase deficiency after gastroenteritis — temporary; recovers as the mucosa heals (Merck).");
        if (g("other")) L.push("Many trigger foods: consider irritable bowel syndrome (Merck notes overlap).");
        if (!L.length) L.push("Tick features to assess.");
        L.push("Plan: reduce lactose to tolerance, prefer curd and aged cheese, keep calcium intake (expert).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    }
  ,
    iodinechk(el, U) {
      el.innerHTML = `<h4>Iodine: status and replacement</h4>
<div class="row">${sel("grp", "Group", [["adult", "Adult (not pregnant)"], ["preg", "Pregnant or breastfeeding"], ["child", "Child"], ["infant", "Infant (< 1 year)"], ["pop", "Population survey (median urinary iodine)"]])}${num("ui", "Median urinary iodine (µg/L) — surveys", "e.g. 120")}${num("wt", "Weight (kg) — infants", "e.g. 5")}${num("tsh", "TSH (mIU/L), if known", "e.g. 4")}</div>
<div class="checks">${chk("goitre", "Goitre present")}${chk("rock", "Household uses rock/crystal or non-iodised salt")}${chk("nod", "Older adult with nodular goitre")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => parseFloat(U.$(`[data-k=${k}]`, el).value), g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        const grp = U.$("[data-k=grp]", el).value, ui = v("ui"), wt = v("wt"), tsh = v("tsh");
        if (!isNaN(ui) && !(ui >= 0 && ui <= 2000)) { out.innerHTML = ul(["Check urinary iodine (0–2000 µg/L)."]); return; }
        if (!isNaN(wt) && !(wt >= 0.5 && wt <= 15)) { out.innerHTML = ul(["Infant weight 0.5–15 kg."]); return; }
        if (!isNaN(tsh) && !(tsh >= 0 && tsh <= 500)) { out.innerHTML = ul(["Check TSH (0–500)."]); return; }
        if (grp === "pop") {
          if (isNaN(ui)) { out.innerHTML = ul(["Enter the median urinary iodine of the survey."]); return; }
          L.push(ui < 20 ? "Severe deficiency (< 20 µg/L) (WHO cut-off, expert)." : ui < 50 ? "Moderate deficiency (20–49 µg/L) (expert)." : ui < 100 ? "Mild deficiency (50–99 µg/L) (expert)." : ui < 200 ? "Adequate (100–199 µg/L) (review)." : ui < 300 ? "Above requirement (200–299 µg/L) (expert)." : "Excessive (≥ 300 µg/L) — risk of iodine-induced thyroid disease (expert).");
          L.push("In pregnancy surveys, adequate is 150–249 µg/L (review). Urinary iodine describes populations, not individuals (expert).");
          out.innerHTML = ul(L); return;
        }
        if (!isNaN(tsh)) L.push(tsh > 5 ? `TSH ${tsh}: raised — hypothyroidism; add levothyroxine and monitor TSH until < 5 (Merck).` : `TSH ${tsh}: within target (< 5) (Merck).`);
        if (grp === "infant") L.push(!isNaN(wt) ? `Infant: levothyroxine ${(3 * wt).toFixed(1)} µg once daily (3 µg/kg) for 1 week + iodide 50–90 µg daily for several weeks (Merck).` : "Infant: levothyroxine 3 µg/kg daily for 1 week + iodide 50–90 µg daily — enter weight (Merck).");
        if (grp === "child") L.push("Child: iodide 90–120 µg once daily, plus levothyroxine until able to make T4 (Merck).");
        if (grp === "adult") L.push("Adult: iodide 150 µg once daily (Merck).");
        if (grp === "preg") L.push("Pregnancy/breastfeeding: need 220/290 µg/day; supplement 225–375 µg daily where iodised salt is not regularly used, 150 µg where it is (Merck).");
        if (g("rock")) L.push("Switch to packaged iodised salt — the main prevention (Merck; expert).");
        if (g("goitre")) L.push("Goitre: TSH, ultrasound if nodular — see goitre chapter (Merck).");
        if (g("nod")) L.push("<b>Caution</b>: iodine repletion in older adults with nodular goitre can trigger hyperthyroidism — check TSH before and after (expert).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    }
  ,
    zincdose(el, U) {
      el.innerHTML = `<h4>Zinc dose</h4>
<div class="row">${sel("ind", "Indication", [["diar", "Child diarrhoea (Bhutan STG)"], ["def", "Zinc deficiency / acrodermatitis enteropathica (Merck)"]])}${num("wt", "Weight (kg)", "e.g. 10")}${num("mo", "Age (months) — diarrhoea", "e.g. 18")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => parseFloat(U.$(`[data-k=${k}]`, el).value), L = [];
        const ind = U.$("[data-k=ind]", el).value, wt = v("wt"), mo = v("mo");
        if (!isNaN(wt) && !(wt >= 0.5 && wt <= 200)) { out.innerHTML = ul(["Check weight (0.5–200 kg)."]); return; }
        if (!isNaN(mo) && !(mo >= 0 && mo <= 240)) { out.innerHTML = ul(["Check age (0–240 months)."]); return; }
        if (ind === "diar") {
          L.push("Zinc sulphate <b>20 mg once daily for 14 days</b>, with ORS (Bhutan STG).");
          if (!isNaN(mo) && mo < 6) L.push("Under 6 months: WHO uses 10 mg daily for 14 days — either is acceptable; follow local STG (expert).");
          L.push("Dissolve the tablet in a little breast milk, ORS or water; continue all 14 days even after diarrhoea stops (expert).");
        } else {
          if (isNaN(wt)) { out.innerHTML = ul(["Enter weight."]); return; }
          const lo = wt * 1, hi = Math.min(wt * 3, 150);
          L.push(`Elemental zinc <b>${lo.toFixed(0)}–${hi.toFixed(0)} mg once daily</b> (1–3 mg/kg) until signs resolve; lifelong for acrodermatitis enteropathica (Merck).`);
          L.push(`As zinc sulphate heptahydrate (≈ 23% elemental): about ${(lo / 0.227).toFixed(0)}–${(hi / 0.227).toFixed(0)} mg of salt (conversion expert) — check your product label.`);
          if (wt * 3 > 150) L.push("Upper value capped at 150 mg elemental; long courses above ~40 mg/day risk copper deficiency — monitor (expert).");
        }
        out.innerHTML = ul(L);
      };
      wire(el, go);
    }
  ,
    domaquit(el, U) {
      el.innerHTML = `<h4>Doma (areca nut): exposure, mouth check and quit plan</h4>
<div class="row">${num("pd", "Doma/areca portions per day", "e.g. 8")}${num("yr", "Years of chewing", "e.g. 10")}${sel("ready", "Ready to stop?", [["no", "Not now"], ["think", "Thinking about it"], ["yes", "Yes — within a month"]])}</div>
<div class="checks">${chk("tob", "Also chews or smokes tobacco")}${chk("alc", "Drinks alcohol regularly")}${chk("white", "White or red patch in mouth")}${chk("ulcer", "Ulcer > 2 weeks / lump")}${chk("stiff", "Burning with spicy food, stiff cheeks, limited opening")}${chk("teen", "Under 18")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => parseFloat(U.$(`[data-k=${k}]`, el).value), g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        const pd = v("pd"), yr = v("yr"), rd = U.$("[data-k=ready]", el).value;
        if (!isNaN(pd) && !(pd >= 0 && pd <= 100)) { out.innerHTML = ul(["Check portions (0–100)."]); return; }
        if (!isNaN(yr) && !(yr >= 0 && yr <= 90)) { out.innerHTML = ul(["Check years (0–90)."]); return; }
        if (g("ulcer")) L.push("<b>Urgent referral</b>: non-healing ulcer or lump — biopsy for oral cancer (Merck).");
        if (g("white")) L.push("<b>Refer for biopsy</b>: persistent white/red patch — leukoplakia/erythroplakia (Merck; STG premalignant lesions).");
        if (g("stiff")) L.push("Features of oral submucous fibrosis — measure mouth opening; see OSMF chapter; must stop areca completely (review).");
        if (!isNaN(pd) && !isNaN(yr)) { const py = pd * yr; L.push(`Exposure ≈ ${py} portion-years (${pd}/day × ${yr} y) — ${py >= 100 ? "heavy" : py >= 30 ? "moderate" : "lower"} cumulative exposure (bands expert; risk rises with amount and duration).`); }
        if (g("tob") || g("alc")) L.push(`Combined ${[g("tob") ? "tobacco" : "", g("alc") ? "alcohol" : ""].filter(Boolean).join(" + ")} multiplies oral cancer risk — address both (Merck).`);
        if (g("teen")) L.push("Adolescent: brief advice with family/school involvement; supari is areca too (expert).");
        L.push(rd === "yes" ? "Plan: set a quit date within 2 weeks; remove doma from home/pocket; tell family/colleagues; substitutes (sugar-free gum, cardamom, cloves, water); expect craving for 2–4 weeks; follow up at 1–2 weeks (5A's, expert)." : rd === "think" ? "Explore reasons and barriers; offer to reduce first, then set a date; review in 1 month (expert)." : "Advise clearly that doma causes mouth cancer and fibrosis even without tobacco; offer help any time; check mouth each visit (expert).");
        L.push("Long-term chewers: mouth examination at least yearly (expert).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    }
  ,
    colourvis(el, U) {
      el.innerHTML = `<h4>Colour vision: interpret and next step</h4>
<div class="row">${num("err", "Ishihara plates misread (of the screening plates)", "e.g. 0")}${num("tot", "Screening plates shown", "e.g. 14")}${num("age", "Age (years)", "e.g. 10")}</div>
<div class="checks">${chk("child", "Difficulty since childhood")}${chk("asym", "One eye worse than the other")}${chk("acuity", "Reduced visual acuity or field loss")}${chk("emb", "On ethambutol")}${chk("hcq", "Long-term hydroxychloroquine")}${chk("pain", "Eye pain on movement / sudden loss")}${chk("dm", "Diabetes, glaucoma, MS or head injury")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => parseFloat(U.$(`[data-k=${k}]`, el).value), g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        const e = v("err"), t = v("tot"), age = v("age");
        if (!isNaN(t) && !(t >= 1 && t <= 40)) { out.innerHTML = ul(["Check plates shown (1–40)."]); return; }
        if (!isNaN(e) && !(e >= 0 && e <= (isNaN(t) ? 40 : t))) { out.innerHTML = ul(["Errors must be between 0 and plates shown."]); return; }
        if (!isNaN(age) && !(age >= 2 && age <= 110)) { out.innerHTML = ul(["Check age (2–110)."]); return; }
        if (!isNaN(e) && !isNaN(t)) L.push(e <= 2 ? `${e}/${t} misread — normal screening result (pass threshold ≤ 2 errors on the screening plates; expert).` : `${e}/${t} misread — colour vision deficiency likely (Ishihara screens red–green, NHS); confirm with arrangement test to grade (NHS).`);
        if (g("emb")) L.push("<b>On ethambutol</b>: any new colour or vision change — stop ethambutol and arrange urgent eye review (TB chapter red flag; action expert).");
        if (g("pain")) L.push("<b>Eye pain/sudden loss</b>: possible optic neuritis — urgent ophthalmology (expert).");
        const acq = g("asym") || g("acuity") || g("emb") || g("hcq") || g("dm") || (!g("child") && !isNaN(e) && e > 2 && !isNaN(age) && age >= 18);
        if (acq) L.push("Pattern suggests <b>acquired</b> loss: check acuity, fields, fundus; treat cause or change drug (NHS).");
        if (g("hcq")) L.push("Hydroxychloroquine: retinal screening (OCT, fields) per ophthalmology schedule (expert).");
        if (!acq && g("child")) L.push("Inherited deficiency: no treatment; inform school, use labels/patterns, early career advice (pilot, train driver, some electrical/military roles) (NHS).");
        if (!L.length) L.push("Enter the Ishihara result and tick the history.");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    }

  });
})();
