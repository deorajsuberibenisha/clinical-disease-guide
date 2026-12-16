/* Calculators for batch N-131 (16 Dec 2026): ntmplan, travfever, travprep, pfapachk, dimplechk.
   Sources as named on each page: Merck Nontuberculous mycobacterial infections (Feb 2026 — MAC lung disease in older men with prior lung
   disease, bronchiectasis, silicosis; fibronodular, thin-walled cavities; sputum AFB and culture to distinguish from TB; nodular/bronchiectatic
   MAC azithromycin 500 mg + ethambutol 25 mg/kg + rifampicin 600 mg three times weekly; cavitary/severe daily clarithromycin/azithromycin +
   rifampicin/rifabutin + ethambutol ± amikacin; continue ≥ 12 months after culture conversion; childhood cervical lymphadenitis 1–5 years —
   excision usually adequate; disseminated MAC in advanced HIV — clarithromycin/azithromycin + ethambutol; skin disease doxycycline/minocycline,
   clarithromycin). CDC Yellow Book post-travel evaluation and NHS/RCH guides via search (incubation periods — < 10–14 days: falciparum malaria,
   dengue, typhoid; 2–6 weeks: hepatitis, acute HIV, malaria, typhoid, leishmaniasis; malaria always tested regardless of prophylaxis;
   thrombocytopenia → malaria/dengue/HIV; deranged LFT → hepatitis/leptospirosis; meningococcal sepsis). Merck Foreign travel (routine vaccines
   up to date; hepatitis A/B, typhoid, rabies, JE, influenza per destination; malaria chemoprophylaxis and mosquito protection DEET/picaridin,
   permethrin nets; food and water precautions; loperamide except fever/bloody stool/< 2 years; ORS; road traffic deaths; freshwater
   schistosomiasis screening). Merck PFAPA (onset 2–5 years; fevers 3–6 days every 21–28 days; pharyngitis, aphthous ulcers, adenopathy; well
   between, normal growth; ≥ 3 regular episodes; CRP raised only during attacks; exclude cyclic neutropenia; single-dose prednisone or
   betamethasone aborts attacks; prophylaxis cimetidine/colchicine; rarely tonsillectomy). Sacral dimple guidelines via search (simple: midline,
   ≤ 5 mm, ≤ 2.5 cm from anus, base visible, no markers — no imaging; atypical features → spinal ultrasound (before ~3 months) then MRI if
   abnormal; cutaneous markers (hair tuft, haemangioma) or neurological signs → MRI and neurosurgery). */
(function () {
  const sel = (k, t, o) => `<label>${t}<select data-k="${k}">${o.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>`;
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  const num = (k, t, ph) => `<label>${t}<input type="number" inputmode="decimal" data-k="${k}" placeholder="${ph}"></label>`;
  const ul = L => `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
  const wire = (el, go) => { el.addEventListener("input", go); el.addEventListener("change", go); go(); };

  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

    ntmplan(el, U) {
      el.innerHTML = `<h4>Nontuberculous mycobacteria (NTM / 'atypical TB')</h4>
<div class="row">${sel("f", "Form", [["lung", "Lung disease (AFB+ but not TB)"], ["node", "Neck lymph node in child 1–5 years"], ["skin", "Skin/soft tissue, injection or surgical-site infection"], ["dis", "Disseminated (advanced HIV)"]])}${num("wt", "Weight (kg)", "e.g. 55")}${num("cd4", "CD4 (if HIV)", "e.g. 30")}</div>
<div class="checks">${chk("xpertneg", "AFB smear positive but GeneXpert MTB negative")}${chk("bx", "Bronchiectasis / old TB / COPD")}${chk("cav", "Cavity on X-ray / severe")}${chk("two", "≥ 2 positive sputum cultures of the same NTM")}${chk("notresp", "Not improving on standard TB treatment")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => U.$(`[data-k=${k}]`, el).value, g = k => U.$(`[data-k=${k}]`, el).checked, L = [], f = v("f"), wt = parseFloat(v("wt")), cd4 = parseFloat(v("cd4"));
        if (!isNaN(wt) && !(wt >= 3 && wt <= 200)) { out.innerHTML = ul(["Check weight."]); return; }
        if (f === "lung") {
          if (g("xpertneg") || g("notresp")) L.push("AFB-positive but Xpert-negative or not responding to TB treatment: <b>think NTM</b> — send sputum for mycobacterial culture and species ID (Merck: culture distinguishes from TB; Xpert logic expert).");
          L.push(g("two") ? "≥ 2 positive cultures with compatible symptoms and imaging — treat as NTM lung disease (ATS/IDSA criteria — expert)." : "One positive culture can be contamination — repeat cultures before treating (expert).");
          L.push(g("cav") ? `Cavitary/severe MAC: daily azithromycin 250–500 mg (or clarithromycin 500 mg BD) + rifampicin 600 mg + ethambutol 15 mg/kg${wt > 0 ? ` (${Math.round(wt * 15)} mg)` : ""} ± amikacin 2–3 months (Merck).` : `Nodular/bronchiectatic MAC: azithromycin 500 mg + ethambutol 25 mg/kg${wt > 0 ? ` (${Math.round(wt * 25)} mg)` : ""} + rifampicin 600 mg <b>three times weekly</b> (Merck).`);
          L.push("Continue ≥ 12 months after culture conversion (Merck). Do not use macrolide alone (resistance) (expert). Treat bronchiectasis (airway clearance) (expert; see bronchiectasis-adult).");
        }
        if (f === "node") L.push("Child 1–5 with chronic one-sided submandibular/cervical node, violaceous skin, well: likely NTM — <b>complete excision</b> is usually adequate; antibiotics (macrolide) for recurrent cases (Merck). Avoid incision and drainage (sinus) (expert). Exclude TB (contact, CXR) (expert).");
        if (f === "skin") L.push("Skin/injection/surgical-site NTM (rapid growers): biopsy and culture; prolonged combination therapy by sensitivity (e.g. clarithromycin ± doxycycline) and debridement; investigate clusters (Merck; expert).");
        if (f === "dis") L.push(`Disseminated MAC (CD4 low${!isNaN(cd4) ? ` — ${cd4}` : ""}): blood cultures; clarithromycin 500 mg BD (or azithromycin) + ethambutol 15 mg/kg ± rifabutin; start/optimise ART; suppression until immune recovery (Merck).`);
        L.push("NTM are not transmitted person-to-person — no contact tracing needed (expert).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    travfever(el, U) {
      el.innerHTML = `<h4>Fever after travel</h4>
<div class="row">${num("d", "Days since return (or since leaving risk area)", "e.g. 9")}${sel("reg", "Where", [["ind", "India / South Asian plains, Terai"], ["sea", "Southeast Asia"], ["afr", "Sub-Saharan Africa"], ["bt", "Within Bhutan (southern districts)"], ["oth", "Other"]])}</div>
<div class="checks">${chk("conf", "Confusion, seizures, jaundice, bleeding, breathless, shock")}${chk("rash", "Rash / retro-orbital pain / myalgia")}${chk("plt", "Low platelets")}${chk("eschar", "Eschar / rural, bushes")}${chk("abd", "Abdominal pain, constipation/diarrhoea, gradual fever")}${chk("lft", "Jaundice / raised ALT")}${chk("water", "Floodwater/rice fields/rats")}${chk("diar", "Diarrhoea")}${chk("sex", "New sexual partner")}${chk("proph", "Took malaria prophylaxis")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => U.$(`[data-k=${k}]`, el).value, g = k => U.$(`[data-k=${k}]`, el).checked, L = [], d = parseFloat(v("d"));
        if (!isNaN(d) && !(d >= 0 && d <= 3650)) { out.innerHTML = ul(["Check days."]); return; }
        if (g("conf")) L.push("<b>Severe features</b> — treat as severe malaria/sepsis now: IV artesunate if malaria possible, blood cultures, IV ceftriaxone; consider meningococcal disease (CDC/NHS; see malaria-adult, sepsis-adult).");
        L.push(`<b>Test for malaria now${g("proph") ? " (prophylaxis does not exclude it)" : ""}</b> — RDT/smear; repeat if negative and fever continues (NHS: always test regardless of prophylaxis; repeats expert).`);
        if (!isNaN(d)) L.push(d <= 14 ? "≤ 14 days: falciparum malaria, dengue, chikungunya, typhoid, rickettsia, leptospirosis, influenza (incubation tables)." : d <= 42 ? "2–6 weeks: malaria, typhoid, hepatitis A/E, acute HIV, leptospirosis (CDC)." : "> 6 weeks: vivax/ovale malaria, TB, hepatitis B, leishmaniasis, schistosomiasis (CDC; expert).");
        if (g("rash") || g("plt")) L.push("Dengue — NS1/IgM, avoid NSAIDs, warning signs (thrombocytopenia: malaria, dengue, HIV — NHS) (see dengue-adult).");
        if (g("eschar")) L.push("Scrub typhus — doxycycline (see scrub-adult).");
        if (g("abd")) L.push("Enteric fever — blood cultures, azithromycin or ceftriaxone (see enteric-adult).");
        if (g("lft") || g("water")) L.push(g("water") ? "Leptospirosis — doxycycline/ceftriaxone (deranged LFT: hepatitis, leptospirosis — NHS)." : "Hepatitis A/E — serology (NHS: deranged LFTs).");
        if (g("diar")) L.push("Traveller's diarrhoea with fever/blood: stool culture, azithromycin; no loperamide (Merck).");
        if (g("sex")) L.push("Acute HIV — HIV test (CDC).");
        if (v("reg") === "afr") L.push("Africa: higher falciparum risk; ask about freshwater (schistosomiasis) and VHF exposure (CDC; expert).");
        L.push("Bloods: FBC, film/RDT, LFT, creatinine, blood cultures, urine (CDC/NHS).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    travprep(el, U) {
      el.innerHTML = `<h4>Before travel: advice checklist</h4>
<div class="row">${sel("dest", "Destination", [["ind", "India (plains, pilgrimage)"], ["sea", "Southeast Asia"], ["afr", "Africa"], ["west", "Europe / Australia / N America"], ["alt", "High altitude (> 2500 m) trek"]])}${num("wk", "Trip length (weeks)", "e.g. 3")}</div>
<div class="checks">${chk("rural", "Rural / trekking / animal contact")}${chk("preg", "Pregnant")}${chk("chronic", "Chronic illness (diabetes, heart, HIV)")}${chk("child", "Travelling with young child")}${chk("long", "Long flight / bus > 6 h")}${chk("study", "Studying or working abroad (long stay)")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => U.$(`[data-k=${k}]`, el).value, g = k => U.$(`[data-k=${k}]`, el).checked, L = [], dest = v("dest");
        L.push("Routine vaccines up to date (MMR, tetanus/diphtheria, polio, influenza, varicella, pneumococcal as indicated) (Merck).");
        if (["ind", "sea", "afr"].includes(dest)) {
          L.push("Hepatitis A and typhoid vaccines; hepatitis B if long stay, health work or new partners (Merck).");
          if (g("rural")) L.push("Rural/animal contact: pre-exposure rabies vaccine; Japanese encephalitis vaccine for long rural stays in Asia (Merck; JE expert).");
          L.push("<b>Malaria</b>: mosquito protection (DEET/picaridin, permethrin-treated net, long sleeves) and chemoprophylaxis where indicated (e.g. doxycycline 100 mg daily from 1–2 days before to 4 weeks after) (Merck; drug choice expert).");
          L.push("Food and water: bottled/boiled water, avoid ice, eat hot food, peel fruit; carry ORS; loperamide only without fever/blood and not < 2 years; azithromycin standby for severe diarrhoea (Merck; standby expert).");
        }
        if (dest === "afr") L.push("Yellow fever vaccine and certificate may be required for parts of Africa (expert).");
        if (dest === "alt") L.push("Altitude: ascend slowly (sleeping altitude +300–500 m/day above 3000 m), rest day every 3–4 days; acetazolamide 125 mg BD prevention for fast ascent; descend for severe symptoms (expert; see altitude-adult).");
        if (g("preg")) L.push("Pregnancy: avoid malaria areas if possible; no live vaccines; doxycycline contraindicated (expert; see malaria-pregnancy).");
        if (g("chronic")) L.push("Chronic illness: enough medicines + letter, insurance, plan for sick days (Merck: carry medications; rest expert).");
        if (g("child")) L.push("Children: ORS, sun, rabies risk from dogs, car seats (expert).");
        if (g("long")) L.push("Long journeys: mobilise, hydrate; compression stockings if VTE risk (expert).");
        L.push("Road traffic crashes are the commonest non-natural cause of death in travellers — seatbelts, avoid night driving (Merck).");
        L.push("After return: fever within a year of visiting a malaria area needs a malaria test (see fever-returned-traveller) (NHS via summary).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    pfapachk(el, U) {
      el.innerHTML = `<h4>Recurrent fevers in a child: PFAPA?</h4>
<div class="row">${num("age", "Age at onset (years)", "e.g. 3")}${num("len", "Fever length (days)", "e.g. 4")}${num("int", "Interval between episodes (days)", "e.g. 25")}${num("n", "Number of episodes", "e.g. 5")}</div>
<div class="checks">${chk("phar", "Sore throat / pharyngitis")}${chk("aph", "Mouth ulcers")}${chk("node", "Tender neck nodes")}${chk("well", "Completely well and growing normally between")}${chk("neut", "Low neutrophils during episodes")}${chk("other", "Diarrhoea, rash, cough, joint swelling, weight loss")}${chk("fam", "Family history of periodic fever")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => parseFloat(U.$(`[data-k=${k}]`, el).value), g = k => U.$(`[data-k=${k}]`, el).checked, L = [], age = v("age"), len = v("len"), int = v("int"), n = v("n");
        if (!isNaN(age) && !(age >= 0 && age <= 18)) { out.innerHTML = ul(["Check age (0–18)."]); return; }
        const crit = n >= 3 && (len <= 6) && g("phar") && (g("aph") || g("node")) && g("well");
        if (g("neut")) L.push("<b>Low neutrophils in episodes — exclude cyclic neutropenia</b>: FBC twice weekly for 6 weeks (Merck; schedule expert).");
        if (g("other")) L.push("Other features (diarrhoea, rash, cough, arthritis, weight loss) argue <b>against</b> PFAPA — consider infection, IBD, JIA, lymphoma, hereditary periodic fevers (Merck).");
        if (g("fam")) L.push("Family history: think hereditary periodic fever (FMF, TRAPS, HIDS) — paediatric rheumatology (Merck).");
        if (crit && !g("neut") && !g("other")) L.push(`<b>Fits PFAPA</b>: ≥ 3 regular episodes${int > 0 ? ` (every ~${Math.round(int)} days)` : ""}, pharyngitis with ulcers/nodes, well between (Merck). Most common periodic fever in children; onset 2–5 years (Merck).`);
        else if (!g("neut") && !g("other")) L.push("Criteria not complete — keep a fever diary (dates, temperature, symptoms, photos of ulcers/throat), CRP during and between episodes (Merck: CRP raised only in attacks).");
        if (crit) {
          L.push("Abort attacks: <b>single dose prednisolone 1–2 mg/kg</b> (or betamethasone) at onset — fever usually stops within hours; may shorten the interval (Merck; dose expert).");
          L.push("Frequent attacks: prophylaxis with colchicine or cimetidine; tonsillectomy rarely (Merck). Avoid repeated antibiotics — throat swabs are negative (expert).");
          L.push("Usually resolves spontaneously in later childhood (expert).");
        }
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    dimplechk(el, U) {
      el.innerHTML = `<h4>Sacral dimple in a baby: image or not?</h4>
<div class="row">${num("size", "Dimple size (mm)", "e.g. 3")}${num("dist", "Distance from anus (cm)", "e.g. 1.5")}${num("age", "Baby's age (weeks)", "e.g. 2")}</div>
<div class="checks">${chk("mid", "Off the midline / deviated gluteal cleft")}${chk("base", "Base cannot be seen")}${chk("multi", "More than one dimple")}${chk("mark", "Hair tuft, haemangioma, skin tag, lipoma, discoloration")}${chk("neuro", "Weak legs, foot deformity, abnormal bladder/bowel, scoliosis")}${chk("ano", "Anorectal malformation")}${chk("drain", "Discharge / infection from the pit")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => parseFloat(U.$(`[data-k=${k}]`, el).value), g = k => U.$(`[data-k=${k}]`, el).checked, L = [], size = v("size"), dist = v("dist"), age = v("age");
        if (!isNaN(size) && !(size >= 0 && size <= 50)) { out.innerHTML = ul(["Check size."]); return; }
        const atyp = size > 5 || dist > 2.5 || g("mid") || g("base") || g("multi");
        if (g("mark") || g("neuro") || g("drain")) L.push(`<b>${g("drain") ? "Draining sinus = dermal sinus tract (meningitis risk)" : "Cutaneous marker or neurological signs"}</b> — <b>MRI spine and neurosurgical referral</b> (Hopkins pathway via summary).`);
        else if (atyp || g("ano")) L.push(`<b>Atypical dimple</b>${size > 5 ? " (> 5 mm)" : ""}${dist > 2.5 ? " (> 2.5 cm from anus)" : ""} — spinal ultrasound${age > 12 ? " (after ~3 months ossification limits ultrasound — MRI preferred)" : " (best before 3 months)"}; MRI if abnormal (Worcester/WA/NSW via summary; age limit expert).`);
        else L.push("<b>Simple dimple</b> (midline, ≤ 5 mm, ≤ 2.5 cm from anus, base seen, no markers) — <b>no imaging needed</b>; reassure (WA guidance via summary).");
        if (atyp && !g("mark")) L.push("Some guidelines also advise renal/urinary tract ultrasound with atypical dimples (NSW via summary).");
        L.push("Check legs, feet, anus and bladder/bowel at every visit (expert). Spinal ultrasound yield in simple dimples is very low (series via summary).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    }
  });
})();
