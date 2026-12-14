/* Calculators for batch N-101 (14 Dec 2026): thyrpreg, tedcas, photoderm, hypogonad, pterygplan.
   Sources as named on each page: ATA 2026 + RCOG 2025 thyroid-in-pregnancy updates (summary PMC13542375) and overview PMC11963318 + Merck;
   EUGOGO 2021 / ATA-ETA 2022 TED guidance via Ophthalmol Ther 2026 (PMC12976230) and Drugs Context 2026 (PMC13574231) + Merck hyperthyroidism;
   Merck photosensitivity + sunburn; Merck male hypogonadism; Merck pinguecula and pterygium + Bhutan STG 15.10.3. */
(function () {
  const sel = (k, t, o) => `<label>${t}<select data-k="${k}">${o.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>`;
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  const num = (k, t, ph) => `<label>${t}<input type="number" inputmode="decimal" data-k="${k}" placeholder="${ph}"></label>`;
  const ul = L => `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
  const wire = (el, go) => { el.addEventListener("input", go); el.addEventListener("change", go); go(); };

  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

    thyrpreg(el, U) {
      el.innerHTML = `<h4>Thyroid test in pregnancy: what it means and what to do (ATA 2026 / RCOG 2025)</h4>
<div class="row">${num("wk", "Weeks of pregnancy", "e.g. 9")}${num("tsh", "TSH (mU/L)", "e.g. 6.2")}${sel("ft4", "Free T4", [["n", "Normal"], ["l", "Low"], ["h", "High"], ["u", "Not done"]])}${num("wt", "Weight (kg)", "e.g. 55")}</div>
<div class="checks">${chk("lt4", "Already on levothyroxine before pregnancy")}${chk("tpo", "TPO antibodies positive")}${chk("graves", "Known Graves disease / TRAb positive / goitre with eye signs")}${chk("vom", "Marked vomiting (hyperemesis) or twins/molar pregnancy")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => U.$(`[data-k=${k}]`, el).value, g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        const wk = parseFloat(v("wk")), tsh = parseFloat(v("tsh")), wt = parseFloat(v("wt")), f = v("ft4");
        if ((v("wk") !== "" && !(wk >= 0 && wk <= 44)) || (v("tsh") !== "" && !(tsh >= 0 && tsh <= 200)) || (v("wt") !== "" && !(wt >= 25 && wt <= 200))) { out.innerHTML = ul(["Check values: weeks 0–44, TSH 0–200 mU/L, weight 25–200 kg."]); return; }
        if (!(tsh >= 0)) { out.innerHTML = ul(["Enter TSH. Test only women with risk factors (thyroid history, antibodies, autoimmune disease, goitre, type 1 diabetes, family history, infertility/miscarriage) — not universal screening (ATA 2026)."]); return; }
        const t1 = !(wk > 13);
        if (g("lt4")) {
          if (tsh > 2.5) L.push(`On levothyroxine with TSH ${tsh} — <b>above the 0.5–2.5 target</b>: increase the dose by about 25% (e.g. add 25 µg/day) and recheck in 4 weeks (ATA 2026).`);
          else if (tsh < 0.1) L.push("On levothyroxine with TSH below 0.1 — reduce the dose slightly and recheck in 4 weeks.");
          else L.push(`On levothyroxine, TSH ${tsh} — within the 0.5–2.5 target. Recheck every 4–6 weeks until 20 weeks, then at least once at 24–28 weeks (ATA 2026).`);
          L.push("Women on levothyroxine should raise the dose by 20–30% themselves as soon as the pregnancy test is positive (or take a double dose on 2 days each week); return to the pre-pregnancy dose after delivery and check at 6 weeks (ATA 2026).");
          out.innerHTML = ul(L); return;
        }
        if (tsh < 0.1 || f === "h") {
          if (g("graves")) L.push("<b>Graves hyperthyroidism</b>: start/continue antithyroid drug at the lowest dose — <b>propylthiouracil in the first trimester</b> (50–100 mg every 8 h), switching to carbimazole after 16 weeks (switch timing: expert); TFTs every 2–4 weeks in the first half, 4–8 weeks after 20 weeks (ATA 2026). Check TRAb; if high, fetal ultrasound from 20 weeks and neonatal TFTs (review 2025). Propranolol only for severe symptoms.");
          else if (t1) L.push(`Low TSH in the first trimester${g("vom") ? " with hyperemesis/twins/mole" : ""}: most likely <b>gestational transient thyrotoxicosis</b> (hCG effect) — usually no antithyroid drug; supportive care, propranolol for severe symptoms; settles by 14–20 weeks. Check TRAb and goitre/eye signs to exclude Graves (review 2025).`);
          else L.push("Low TSH after the first trimester — Graves disease is more likely than gestational thyrotoxicosis: check free T4/T3 and TRAb; refer to a physician (review 2025).");
          out.innerHTML = ul(L); return;
        }
        if (tsh < 0.4 && f !== "l") { L.push(`TSH ${tsh} — mildly low with ${f === "n" ? "normal" : "unknown"} free T4. Low TSH is common in the first trimester (hCG); subclinical hyperthyroidism is not linked to adverse outcomes — no treatment${f === "u" ? "; check free T4" : ""} (review 2025).`); out.innerHTML = ul(L); return; }
        if (f === "l" && tsh <= 4.0) { L.push(`Low free T4 with TSH ${tsh} (not raised) — isolated hypothyroxinaemia (often an assay effect in pregnancy) is not routinely treated; if TSH is low or very low-normal, think of pituitary disease — refer (expert).`); out.innerHTML = ul(L); return; }
        const lim = 4.0;
        if (tsh > 10 || (tsh > lim && f === "l")) {
          const dose = wt > 0 ? `${Math.round(wt * 1.6 / 12.5) * 12.5} µg/day (≈ 1.6 µg/kg)` : "about 1.6 µg/kg/day";
          L.push(`<b>Overt hypothyroidism</b> (TSH ${tsh}${f === "l" ? ", low free T4" : ""}) — start levothyroxine now, ${dose} (dose: expert), aim TSH 0.5–2.5; recheck every 4 weeks (ATA 2026).`);
        } else if (tsh > lim) {
          if (t1) L.push(`<b>Subclinical hypothyroidism</b> (TSH ${tsh}, above 4.0 with normal free T4, first trimester) — repeat TSH within 3 weeks; treatment with levothyroxine 25–50 µg/day can be considered if confirmed (ATA 2026; dose expert)${g("tpo") ? ". TPO-positive: lower threshold to treat" : ""}.`);
          else L.push(`<b>Subclinical hypothyroidism</b> diagnosed after the first trimester — no automatic treatment; monitor TSH every 4–6 weeks (ATA 2026).`);
        } else {
          L.push(`TSH ${tsh} — <b>normal</b> (below the 4.0 mU/L threshold; use your laboratory's pregnancy range if it has one) (ATA 2026/RCOG 2025).`);
          if (g("tpo")) L.push("TPO-positive but euthyroid: do not start levothyroxine (TABLET trial — no gain in live births); check TSH every trimester and 6 weeks postpartum (risk of postpartum thyroiditis) (ATA 2026).");
        }
        L.push("Iodine: pregnant and breastfeeding women need about 250 µg/day — iodised salt; supplement 150 µg/day where diet is poor (review 2025).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    tedcas(el, U) {
      el.innerHTML = `<h4>Thyroid eye disease: Clinical Activity Score and severity (EUGOGO 2021 / ATA-ETA 2022)</h4>
<p style="margin:4px 0">Activity (1 point each):</p>
<div class="checks">${chk("c1", "Spontaneous pain behind the eye")}${chk("c2", "Pain on looking up, down or sideways")}${chk("c3", "Redness of the eyelids")}${chk("c4", "Swelling of the eyelids")}${chk("c5", "Redness of the conjunctiva")}${chk("c6", "Swelling of the conjunctiva (chemosis)")}${chk("c7", "Swelling of the caruncle or plica")}</div>
<p style="margin:4px 0">Severity:</p>
<div class="checks">${chk("don", "Reduced vision, colour vision loss, field loss or new RAPD (optic neuropathy)")}${chk("cor", "Corneal ulcer/breakdown or cannot close the eye over the cornea")}${chk("dip", "Double vision in straight-ahead or reading gaze")}${chk("prop", "Proptosis ≥ 3 mm above normal, or lid retraction ≥ 2 mm, or moderate–severe soft-tissue swelling")}${chk("prog", "Worsening over the last 1–3 months")}${chk("smk", "Smoker")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        const cas = ["c1", "c2", "c3", "c4", "c5", "c6", "c7"].filter(g).length;
        const active = cas >= 3 || g("prog");
        L.push(`Clinical Activity Score <b>${cas}/7</b> → <b>${active ? "active" : "inactive"}</b> TED${cas < 3 && g("prog") ? " (counted active because it is worsening — ATA-ETA 2022)" : ""} (CAS ≥ 3/7 = active).`);
        if (g("don") || g("cor")) {
          L.push("<b>Sight-threatening TED</b> (optic neuropathy or corneal breakdown) — <b>same-day ophthalmology</b>; high-dose IV methylprednisolone; urgent orbital decompression if no response within 1–2 weeks (EUGOGO/ATA-ETA).");
        } else if (g("dip") || g("prop")) {
          L.push(`<b>Moderate-to-severe TED</b>${active ? " and active" : " (inactive)"} — refer to an ophthalmologist/thyroid eye clinic.`);
          L.push(active ? "Active: IV methylprednisolone 500 mg weekly × 6 then 250 mg weekly × 6 (4.5 g total; never > 8 g; check liver tests, glucose, BP) is first line; alternatives at specialist centres: mycophenolate add-on, tocilizumab, teprotumumab, orbital radiotherapy (Drugs Context 2026)." : "Inactive: rehabilitative surgery when stable for 6 months — decompression, then squint, then eyelid surgery (expert).");
        } else {
          L.push("<b>Mild TED</b> — lubricants (gel at night), sunglasses, raise the head of the bed; selenium 200 µg daily for 6 months if active (most useful in selenium-deficient areas) (EUGOGO; Drugs Context 2026).");
        }
        L.push("For everyone: make the patient euthyroid promptly and avoid hypothyroidism; " + (g("smk") ? "<b>stop smoking</b> (raises risk and severity many-fold)" : "keep smoke-free") + " (all guidelines).");
        L.push("Radioactive iodine can trigger or worsen TED (10–30%) — avoid when TED is active; if given with mild/inactive TED, cover with oral prednisolone (Merck; Drugs Context 2026).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    photoderm(el, U) {
      el.innerHTML = `<h4>Rash after sun exposure: likely type (Merck photosensitivity)</h4>
<div class="row">${sel("on", "When it starts after sun", [["min", "Within minutes"], ["hrs", "Hours to 1–2 days"], ["burn", "Like a bad sunburn within hours"], ["days", "Days, spreads beyond exposed skin"]])}${sel("les", "What it looks like", [["wheal", "Wheals (hives) that fade within hours"], ["pap", "Itchy red papules, vesicles or plaques"], ["ery", "Burning redness ± blisters, sharp edge at clothing"], ["ecz", "Eczema (scaly, itchy), may spread to covered skin"], ["streak", "Streaks/blotches where a plant/lime juice touched, then dark marks"], ["malar", "Butterfly/annular scaly plaques"]])}</div>
<div class="checks">${chk("drug", "New drug: doxycycline/tetracycline, thiazide, sulfonamide, NSAID, amiodarone, quinolone, isotretinoin, chlorpromazine")}${chk("sys", "Joint pains, mouth ulcers, fever, or other lupus features")}${chk("blis", "Fragile skin, blisters and scars on the backs of hands; dark urine")}${chk("pel", "Poor diet or heavy alcohol, diarrhoea, confusion, symmetrical dark scaly rash on neck/hands")}${chk("child", "Child with severe burns after little sun, freckling, skin cancers")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => U.$(`[data-k=${k}]`, el).value, g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        const on = v("on"), les = v("les");
        if (g("sys") || les === "malar") L.push("<b>Consider lupus</b> (acute or subacute cutaneous lupus) — ANA, FBC, urine; see cutaneous-lupus (Merck).");
        if (g("blis")) L.push("<b>Consider porphyria cutanea tarda</b> — urine porphyrins, liver tests, hepatitis C, iron studies; refer (Merck).");
        if (g("pel")) L.push("<b>Consider pellagra</b> (niacin deficiency) — give nicotinamide; see scurvy-pellagra (Merck).");
        if (g("child")) L.push("<b>Consider xeroderma pigmentosum</b> — strict UV protection and dermatology referral (Merck).");
        if (les === "streak") L.push("<b>Phytophotodermatitis</b> — plant furocoumarins (lime, celery, parsley, some wild plants) + UVA; cool compresses, topical steroid; dark marks fade over months (Merck).");
        else if (on === "min" || les === "wheal") L.push("<b>Solar urticaria</b> — wheals on exposed skin within minutes, fading within hours (Merck). Non-sedating antihistamine (e.g. cetirizine, up to 4× dose by specialist), broad-spectrum sunscreen, clothing; phototherapy hardening if severe (Merck).");
        else if (on === "burn" || les === "ery") L.push(g("drug") ? "<b>Phototoxic drug reaction</b> — exaggerated sunburn on exposed skin only (Merck). Stop/replace the drug if possible, cool compresses, NSAID, topical steroid; sun protection while on it." : "<b>Sunburn</b> (or phototoxicity) — cool compresses, oral NSAID, water-based lotions; treat blisters like a partial-thickness burn (Merck sunburn).");
        else if (on === "days" || les === "ecz") L.push(g("drug") ? "<b>Photoallergic reaction</b> — eczema starting on exposed skin that may spread; causes: sulfonamides, sunscreens, fragrances, aftershave (Merck). Stop the agent, topical steroid; patch/photopatch testing." : "<b>Photoallergic or chronic actinic dermatitis</b> — eczema in exposed areas; photopatch testing; dermatology referral (Merck; chronic actinic dermatitis: expert).");
        else L.push("<b>Polymorphous light eruption (PLE)</b> — most common: itchy papules/vesicles/plaques on exposed skin 30 min to hours after the first strong sun of the season (Merck). Sun protection, topical steroid for flares; low-dose narrowband UVB 'hardening' in early spring for severe cases; oral steroids/hydroxychloroquine if disabling (Merck).");
        if (g("drug") && !(on === "burn" || les === "ery" || on === "days" || les === "ecz")) L.push("A photosensitising drug was ticked — consider drug phototoxicity/photoallergy too.");
        L.push("All: broad-spectrum sunscreen SPF ≥ 30 reapplied every 2 h, hat, long sleeves, avoid 10 am–4 pm sun; UV is stronger at altitude (Merck; altitude: local).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    hypogonad(el, U) {
      el.innerHTML = `<h4>Low testosterone in a man: confirm, classify and plan (Merck)</h4>
<div class="row">${num("t", "Morning total testosterone (nmol/L)", "e.g. 7")}${sel("rep", "Repeated?", [["n", "Single result"], ["y", "Low on 2 morning samples, ≥ 4 weeks after any acute illness"]])}${num("lh", "LH (IU/L)", "e.g. 2")}${num("fsh", "FSH (IU/L)", "e.g. 3")}${num("age", "Age (years)", "e.g. 42")}</div>
<div class="row">${num("hct", "Haematocrit (%)", "e.g. 45")}${num("psa", "PSA (ng/mL)", "optional")}</div>
<div class="checks">${chk("sym", "Symptoms: low libido, erectile dysfunction, fewer morning erections, loss of body hair, small testes, gynaecomastia, low-trauma fracture")}${chk("fert", "Wants children now or soon")}${chk("prl", "Prolactin high, headache or visual field loss")}${chk("rev", "Reversible cause: obesity, opioids, steroids, heavy alcohol, uncontrolled diabetes, acute illness")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => U.$(`[data-k=${k}]`, el).value, g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        const t = parseFloat(v("t")), lh = parseFloat(v("lh")), fsh = parseFloat(v("fsh")), age = parseFloat(v("age")), hct = parseFloat(v("hct")), psa = parseFloat(v("psa"));
        if ((v("t") !== "" && !(t >= 0 && t <= 80)) || (v("age") !== "" && !(age >= 10 && age <= 100)) || (v("hct") !== "" && !(hct >= 15 && hct <= 75))) { out.innerHTML = ul(["Check values: testosterone 0–80 nmol/L (ng/dL ÷ 28.8), age 10–100, haematocrit 15–75%."]); return; }
        if (!(t >= 0)) { out.innerHTML = ul(["Enter a morning (before 10 am) total testosterone. Normal adult range about 10.4–34.7 nmol/L (300–1000 ng/dL) (Merck)."]); return; }
        if (t >= 10.4) { L.push(`Testosterone ${t} nmol/L — <b>normal</b> (≥ 10.4 nmol/L / 300 ng/dL) (Merck). Look for other causes of the symptoms (depression, thyroid, diabetes, vascular erectile dysfunction).`); out.innerHTML = ul(L); return; }
        L.push(`Testosterone ${t} nmol/L — <b>low</b> (< 10.4 nmol/L) ${g("sym") ? "with symptoms" : "— but treat only if symptomatic"}.`);
        if (v("rep") !== "y") L.push("<b>Repeat first</b>: a second morning sample, at least 4 weeks after any acute illness, before diagnosing hypogonadism (Merck).");
        if (lh >= 0 || fsh >= 0) {
          if (lh > 9.4 || fsh > 15) L.push("<b>Primary (testicular) hypogonadism</b> — high LH/FSH (Merck adult range 5–15 IU/L). Consider karyotype for Klinefelter (47,XXY) if testes are small; no imaging needed. Fertility rarely restored by hormones (Merck).");
          else L.push("<b>Secondary (pituitary/hypothalamic) hypogonadism</b> — low or inappropriately normal LH/FSH. Check prolactin, ferritin/transferrin saturation (haemochromatosis), other pituitary hormones (Merck).");
          if (!(lh > 9.4 || fsh > 15) && ((age > 0 && age < 60) || t < 6.9 || g("prl"))) L.push("<b>Pituitary MRI</b> indicated (age < 60 with no cause, testosterone < 6.9 nmol/L [200 ng/dL], high prolactin or mass symptoms) (Merck).");
        } else L.push("Measure LH and FSH to separate primary from secondary hypogonadism (Merck).");
        if (g("rev")) L.push("Treat the reversible cause first (weight loss, stop opioids/alcohol, control diabetes), then recheck (Merck).");
        if (g("fert")) L.push("<b>Do not give testosterone</b> — it stops sperm production (Merck). " + ((lh > 9.4 || fsh > 15) ? "Primary hypogonadism: semen analysis; hormones rarely restore fertility — refer for microsurgical sperm retrieval + ICSI (Merck)." : "Secondary hypogonadism: hCG ± FSH injections restore fertility in most; refer (Merck)."));
        else {
          L.push("Testosterone replacement if symptomatic and confirmed: gel, IM enanthate/cypionate/undecanoate or oral undecanoate (not in Bhutan NEML — referral) (Merck; availability local).");
          L.push("Before and during treatment: haematocrit, PSA ± prostate exam (men ≥ 40) at baseline, every 3 months in year 1, then 6-monthly (Merck).");
        }
        if (hct >= 54) L.push(`<b>Haematocrit ${hct}% (≥ 54%)</b> — do not start/hold testosterone; reduce dose, consider venesection (Merck).`);
        if (psa > 4) L.push("PSA raised — urology review before testosterone (Merck: contraindicated in prostate cancer).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    pterygplan(el, U) {
      el.innerHTML = `<h4>Pterygium: grade and plan (Merck; Bhutan STG)</h4>
<div class="row">${sel("ext", "How far onto the cornea", [["0", "Not on cornea (pinguecula — yellow, beside the limbus)"], ["1", "Up to 2 mm onto the cornea"], ["2", "Between 2 mm and halfway to the pupil"], ["3", "Reaching or crossing the pupil"]])}${sel("sym", "Symptoms", [["none", "None / cosmetic"], ["irr", "Redness, gritty, watering"], ["vis", "Blurred vision or astigmatism"]])}</div>
<div class="checks">${chk("rec", "Recurrence after previous surgery")}${chk("atyp", "Atypical: gelatinous/white plaque, feeder vessels, not at 3 or 9 o'clock, fast growth, bleeding")}${chk("hiv", "HIV or immunosuppression")}${chk("mot", "Double vision or restricted eye movement")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => U.$(`[data-k=${k}]`, el).value, g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        const ext = parseInt(v("ext"), 10), sym = v("sym");
        if (g("atyp") || g("hiv")) L.push("<b>Atypical lesion — rule out ocular surface squamous neoplasia (OSSN)</b>: refer to an ophthalmologist for excision biopsy; do not treat as a simple pterygium (expert; HIV link: expert).");
        if (ext === 0) L.push("<b>Pinguecula</b> — yellowish nodule beside the cornea that does not grow onto it; lubricants, short steroid drops if inflamed (pingueculitis); no surgery needed (Merck).");
        else {
          L.push(`Pterygium on the cornea (grade ${ext}) — triangular fleshy growth at 3 or 9 o'clock (Merck; Bhutan STG).`);
          if (sym === "irr") L.push("Symptoms: artificial tears; short course of steroid drops for inflamed episodes (check pressure if > 2 weeks) (Merck).");
          const surg = ext >= 2 || sym === "vis" || g("mot") || g("rec");
          if (surg) L.push("<b>Refer for surgery</b> (encroaching on the visual axis, astigmatism, restricted movement or recurrence): excision with <b>conjunctival autograft</b> gives the lowest recurrence (Merck); mitomycin/5-FU adjuncts at specialist level only (scleral melt risk).");
          else L.push("No surgery yet: monitor size every 6–12 months (photo or measure) (expert).");
        }
        L.push("Prevent growth: UV-blocking sunglasses and a wide-brimmed hat; avoid wind and dust (Merck; Bhutan STG). UV is high at Bhutan altitudes (local).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    }
  });
})();
