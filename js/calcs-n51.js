/* Calculators for batch N-51 (6 Dec 2026): encause, prcheck, toxoplan, strongyplan, mouldplan.
   Every threshold and dose comes from the sources named on the matching page (Merck, DermNet, CDC). */
(function () {
  const sel = (k, t, o) => `<label>${t}<select data-k="${k}">${o.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>`;
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  const num = (k, t, ph) => `<label>${t}<input type="number" inputmode="decimal" data-k="${k}" placeholder="${ph}"></label>`;
  const ul = L => `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
  const wire = (el, go) => { el.addEventListener("input", go); el.addEventListener("change", go); go(); };
  const numv = (el, U, k) => { const s = U.$(`[data-k=${k}]`, el).value.trim(); if (s === "") return null; const n = Number(s); return isFinite(n) ? n : NaN; };
  const r1 = x => Math.round(x * 10) / 10;

  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

    encause(el, U) {
      el.innerHTML = `<h4>Erythema nodosum: likely cause and tests</h4>
<div class="checks">${chk("throat", "Sore throat in the last 2–3 weeks")}${chk("tb", "Cough, night sweats, weight loss or TB contact")}${chk("hilar", "Hilar nodes on X-ray, ankle arthritis, fever")}${chk("gut", "Diarrhoea, abdominal pain or known IBD")}${chk("drug", "New sulfonamide, oral contraceptive or other drug")}${chk("preg", "Pregnant")}${chk("lep", "Known leprosy or numb skin patches")}${chk("atyp", "Ulcerating, off the shins or lasting > 8 weeks")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked;
        const L = ["Baseline for every patient: FBC, ESR/CRP, ASO/throat swab, chest X-ray, Mantoux or IGRA (Merck; DermNet)."];
        let any = false;
        if (g("throat")) { any = true; L.push("Likely <b>streptococcal</b> trigger (commonest in children): throat swab, ASO — repeat; treat the infection (Merck)."); }
        if (g("tb")) { any = true; L.push("<b>TB</b> possible: sputum, chest X-ray, IGRA/Mantoux. <b>No steroids</b> until TB excluded (Merck)."); }
        if (g("hilar")) { any = true; L.push("<b>Löfgren syndrome</b> (sarcoidosis, 11–25% of EN): NSAID; sarcoid work-up; usually good outcome (DermNet)."); }
        if (g("gut")) { any = true; L.push("<b>IBD or enteric infection</b> (Yersinia, Salmonella, Campylobacter): stool culture; GI referral (Merck; DermNet)."); }
        if (g("drug")) { any = true; L.push("<b>Drug-induced</b> (3–10%): stop the suspected drug (DermNet)."); }
        if (g("preg")) { any = true; L.push("<b>Pregnancy</b> (2–5% of EN): rest, paracetamol; avoid potassium iodide and late-pregnancy NSAIDs."); }
        if (g("lep")) { any = true; L.push("Leprosy: this may be <b>erythema nodosum leprosum</b> — see the leprosy page; refer."); }
        if (g("atyp")) { any = true; L.push("Atypical course: not classic EN — deep incisional biopsy (DermNet); think erythema induratum (TB), vasculitis, lymphoma."); }
        if (!any) L.push("No clue ticked: up to half of cases are idiopathic (Merck). Rest, elevation, NSAID; review results in 2–4 weeks.");
        L.push("Symptom care: rest, leg elevation, cool compresses, NSAID; steroids only after infection is excluded.");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    prcheck(el, U) {
      el.innerHTML = `<h4>Pityriasis rosea: typical or not?</h4>
<div class="checks">${chk("herald", "A single larger oval patch came first (herald patch)")}${chk("trunk", "Smaller oval patches on trunk along skin lines")}${chk("palms", "Palms or soles involved")}${chk("sex", "Mouth sores, swollen glands or recent sexual risk")}${chk("drug", "New ACE inhibitor, hydrochlorothiazide, metronidazole or allopurinol")}${chk("preg", "Pregnant")}${chk("long", "Rash lasting more than 3 months")}${chk("itch", "Troublesome itch")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked;
        const L = [];
        const atypical = g("palms") || g("sex") || !g("herald") || g("long");
        if (!g("herald") && !g("trunk")) { out.innerHTML = ul(["Tick what you see."]); return; }
        if (g("herald") && g("trunk") && !atypical) L.push("<b>Typical pityriasis rosea.</b> No tests needed; reassure — fades in about 5–10 weeks (Merck; DermNet).");
        if (g("herald") && !g("trunk") && !atypical) L.push("Herald patch alone so far: the secondary rash usually follows within 7–14 days (Merck). Tinea is the main mimic — KOH scraping; review in 2 weeks.");
        if (atypical) L.push("<b>Atypical features</b> (no herald patch, palms/soles, sexual risk or long course): RPR/VDRL for secondary syphilis (Merck); KOH if tinea possible.");
        if (g("drug")) L.push("Possible <b>drug-induced PR-like eruption</b>: review and stop the drug if possible (Merck).");
        if (g("preg")) L.push("<b>Pregnancy</b>: PR in the first 15 weeks is linked to preterm birth and fetal death — obstetric review; offer aciclovir (Merck).");
        if (g("itch")) L.push("Itch: emollient, mild–moderate topical steroid, cetirizine; sunlight or narrowband UVB may help (Merck; DermNet).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    toxoplan(el, U) {
      el.innerHTML = `<h4>Toxoplasmosis treatment and prevention planner</h4>
<div class="row">${sel("sit", "Situation", [["none", "Choose…"], ["adult", "Adult: eye or brain disease"], ["child", "Child: eye or brain disease"], ["infant", "Newborn: congenital infection"], ["hiv", "HIV: prevention"], ["preg", "Pregnancy: new infection suspected"]])}
${num("wt", "Weight (kg)", "e.g. 20")}${num("cd4", "CD4 (cells/µL)", "e.g. 80")}${num("ga", "Weeks of pregnancy", "e.g. 14")}</div>
<div class="checks" style="margin-top:8px">${chk("igg", "Toxoplasma IgG positive")}${chk("sympt", "Infant has symptoms at birth")}${chk("sulfa", "Sulfa allergy")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked;
        const s = U.$("[data-k=sit]", el).value;
        const L = [];
        if (s === "none") { out.innerHTML = ul(["Choose the situation."]); return; }
        if (s === "adult") {
          L.push("Pyrimethamine 100 mg on day 1, then 25–50 mg once daily (CDC).");
          L.push(g("sulfa") ? "Sulfa allergy: sulfadiazine and TMP-SMX unsuitable — specialist advice for an alternative." : "Sulfadiazine 2–4 g/day for 2 days, then 500 mg–1 g four times daily (CDC).");
          L.push("Leucovorin (folinic acid) 5–25 mg with each pyrimethamine dose (CDC). Weekly FBC.");
          L.push("Duration: eye disease 4–6 weeks (CDC); brain disease in HIV ≥ 6 weeks then maintenance (Merck). TMP-SMX is an alternative.");
        } else if (s === "child" || s === "infant") {
          const w = numv(el, U, "wt");
          const max = s === "infant" ? 15 : 150;
          if (w === null) { out.innerHTML = ul(["Enter the weight in kg."]); return; }
          if (isNaN(w) || w < 0.5 || w > max) { out.innerHTML = ul([`Enter a weight between 0.5 and ${max} kg.`]); return; }
          if (s === "child") {
            const load = Math.min(2 * w, 100), maint = Math.min(1 * w, 50);
            L.push(`Pyrimethamine: <b>${r1(load)} mg</b> on day 1 (2 mg/kg), then <b>${r1(maint)} mg</b> once daily (1 mg/kg) (CDC)${2 * w > 100 || w > 50 ? " — capped at the adult dose" : ""}.`);
            const sd = Math.min(50 * w, 2000);
            L.push(g("sulfa") ? "Sulfa allergy: sulfadiazine unsuitable — specialist advice." : `Sulfadiazine: <b>${Math.round(sd)} mg</b> twice daily (50 mg/kg) (CDC)${50 * w > 2000 ? " — capped at the adult daily maximum of 4 g" : ""}.`);
            L.push("Leucovorin 7.5 mg once daily (CDC). Weekly FBC.");
          } else {
            L.push(`Pyrimethamine: <b>${r1(2 * w)} mg</b> once daily for 2 days (2 mg/kg/day), then <b>${r1(w)} mg</b> once daily (1 mg/kg/day) for ${g("sympt") ? "6" : "2"} months, then ${r1(w)} mg three times a week (CDC).`);
            L.push("Leucovorin 10 mg three times a week (CDC). Sulfadiazine as per neonatal formulary.");
            L.push("Total treatment 12 months (CDC; Merck). Eye exams and development checks.");
          }
        } else if (s === "hiv") {
          const c = numv(el, U, "cd4");
          if (c === null) { out.innerHTML = ul(["Enter the CD4 count."]); return; }
          if (isNaN(c) || c < 0 || c > 3000) { out.innerHTML = ul(["Enter a CD4 count between 0 and 3000."]); return; }
          if (!g("igg")) L.push("IgG negative or unknown: check toxoplasma IgG; advise avoiding undercooked meat and cat litter.");
          if (g("igg") && c < 100) L.push(g("sulfa") ? "Prophylaxis indicated (IgG+, CD4 < 100) but sulfa allergy — specialist alternative." : "<b>Start TMP-SMX prophylaxis</b> (IgG+, CD4 < 100) (Merck).");
          else if (g("igg") && c <= 200) L.push("CD4 100–200: if already on TMP-SMX, continue until CD4 is above 200 on ART (Merck).");
          else if (g("igg")) L.push("CD4 above 200: primary prophylaxis can be stopped (Merck).");
          if (c < 50) L.push("CD4 < 50: highest risk of brain toxoplasmosis — headache, fits or weakness need urgent contrast imaging (Merck).");
          L.push("Start or continue ART.");
        } else {
          const ga = numv(el, U, "ga");
          if (ga === null) { out.innerHTML = ul(["Enter the weeks of pregnancy."]); return; }
          if (isNaN(ga) || ga < 1 || ga > 42) { out.innerHTML = ul(["Enter weeks between 1 and 42."]); return; }
          const risk = ga < 12 ? "about 2% at 6 weeks" : ga < 24 ? "about 23% at 18 weeks" : "about 56% at 30 weeks";
          L.push(`Transmission risk if infected now: ${risk} — risk rises with gestation while severity falls (Merck).`);
          if (ga <= 16) L.push("IgG avidity: a high-avidity result in the first 12–16 weeks excludes infection during pregnancy (Merck).");
          L.push("If recent maternal infection confirmed: spiramycin to reduce transmission — most effective within 8 weeks of seroconversion (CDC); not on NEML.");
          if (ga >= 18) L.push("Amniotic fluid PCR from 18 weeks; if the fetus is infected, pyrimethamine-based treatment (Merck; CDC).");
          L.push("Refer to the obstetric team.");
        }
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    strongyplan(el, U) {
      el.innerHTML = `<h4>Strongyloides: ivermectin dose and hyperinfection risk</h4>
<div class="row">${num("wt", "Weight (kg)", "e.g. 60")}</div>
<div class="checks" style="margin-top:8px">${chk("ster", "On or starting corticosteroids")}${chk("immuno", "Transplant, chemotherapy, biologic or other immunosuppressant")}${chk("htlv", "HTLV-1 infection")}${chk("hyper", "Severe diarrhoea, cough/haemoptysis, sepsis or meningitis")}${chk("loa", "Lived in Central/West Africa (Loa loa possible)")}${chk("preg", "Pregnant or breastfeeding")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked;
        const w = numv(el, U, "wt");
        const L = [];
        if (w === null) { out.innerHTML = ul(["Enter the weight in kg."]); return; }
        if (isNaN(w) || w < 1 || w > 250) { out.innerHTML = ul(["Enter a weight between 1 and 250 kg."]); return; }
        const mg = 0.2 * w, tabs = Math.max(1, Math.round(mg / 3));
        L.push(`Ivermectin 200 µg/kg = <b>${r1(mg)} mg</b> (about ${tabs} × 3 mg tablet${tabs > 1 ? "s" : ""}) once daily for 1–2 days (CDC).`);
        if (w < 15) L.push("Weight under 15 kg: ivermectin is relatively contraindicated (CDC) — specialist advice; albendazole may be considered.");
        if (g("preg")) L.push("Pregnancy/breastfeeding: ivermectin relatively contraindicated; albendazole avoided in the first trimester (CDC) — specialist advice.");
        if (g("loa")) L.push("Exclude <b>Loa loa</b> before ivermectin (Merck; CDC).");
        if (g("hyper")) L.push("<b>Possible hyperinfection</b> — mortality approaching 90% (CDC): admit; stool and sputum for larvae; blood cultures and gram-negative cover; ivermectin daily until stool and sputum negative for 2 weeks (Merck); reduce immunosuppression.");
        else if (g("ster") || g("immuno") || g("htlv")) L.push("<b>High risk of hyperinfection</b>: test (several stools + serology) or treat empirically before or alongside immunosuppression (Merck).");
        L.push("Alternative if ivermectin unavailable: albendazole 400 mg twice daily for 7 days (CDC; NEML). Stool check 2–4 weeks after treatment.");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    mouldplan(el, U) {
      el.innerHTML = `<h4>Invasive mould pathway</h4>
<div class="checks"><b style="width:100%">Host</b>${chk("dm", "Uncontrolled diabetes or ketoacidosis")}${chk("ster", "High-dose steroids (including for COVID-19)")}${chk("neut", "Neutropenia (low neutrophils > 7 days)")}${chk("tx", "Transplant or graft-versus-host disease")}${chk("defer", "On deferoxamine")}</div>
<div class="checks" style="margin-top:8px"><b style="width:100%">Findings</b>${chk("nose", "Black/necrotic nose or palate, facial pain or swelling")}${chk("eye", "Eye swelling, bulging or reduced movement")}${chk("lung", "Lung nodules or halo sign on CT")}${chk("ball", "Mass in an old lung cavity")}${chk("abpa", "Asthma or cystic fibrosis with eosinophilia")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked;
        const L = [];
        const rhino = g("nose") || g("eye");
        if (!rhino && !g("lung") && !g("ball") && !g("abpa")) { out.innerHTML = ul(["Tick the findings."]); return; }
        if (rhino) {
          L.push(`<b>Suspect rhino-orbital mucormycosis</b>${g("dm") || g("ster") || g("defer") ? " — host factors fit" : ""}: urgent ENT endoscopy and biopsy, CT/MRI sinus–orbit–brain (Merck).`);
          L.push("Start <b>liposomal amphotericin B</b> (NEML) and arrange <b>surgical debridement</b>; voriconazole does not work (Merck; CDC).");
          if (g("dm")) L.push("Correct hyperglycaemia and ketoacidosis.");
          if (g("defer")) L.push("Stop deferoxamine (Merck).");
          if (g("ster")) L.push("Reduce steroids where possible.");
        }
        if (g("lung")) {
          if (g("neut") || g("tx") || g("ster")) L.push("<b>Invasive pulmonary aspergillosis likely</b>: serum and BAL galactomannan; voriconazole, posaconazole or isavuconazole (Merck). Mucormycosis also possible — if galactomannan negative or prior voriconazole, biopsy and consider amphotericin (CDC).");
          else L.push("Lung nodules without a mould risk factor: consider TB, bacterial infection, cancer; biopsy.");
        }
        if (g("ball")) L.push("<b>Aspergilloma</b>: systemic antifungals do not help; surgery or embolisation if significant haemoptysis (Merck).");
        if (g("abpa")) L.push("Possible <b>ABPA</b>: IgE, Aspergillus-specific IgE/IgG, chest imaging; specialist (Merck).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    }
  });
})();
