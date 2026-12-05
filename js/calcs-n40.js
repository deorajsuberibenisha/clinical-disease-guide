/* New-disease batch N-40 calculators (5 Dec 2026). File: js/calcs-n40.js — lsplan, stamplan, flatfoot, ticcheck, ldscreen.
   lsplan: Merck lichen sclerosus 2025 + Kirtschig Dtsch Arztebl 2016 + De Luca Front Med 2023 (clobetasol 3-month taper).
   stamplan: Baxter 2015 + Maguire 2020. flatfoot: Halabchi 2013 + Dars 2018. ticcheck: Merck tics 2025 + ESSTS 2022 Part III.
   ldscreen: Merck learning disorders + dyslexia 2026 + Galuschka 2014. */
(function () {
  const sel = (k, t, o) => `<label>${t}<select data-k="${k}">${o.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>`;
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  const ul = L => `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
  const wire = (el, go) => { el.addEventListener("input", go); el.addEventListener("change", go); go(); };
  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

  lsplan(el, U) {
    el.innerHTML = `<h4>Lichen sclerosus steroid plan (De Luca; Kirtschig; Merck)</h4><div class="row">${sel("grp", "Patient", [["f", "Woman or adolescent girl"], ["m", "Man or adolescent boy"], ["c", "Prepubertal child"]])}${sel("ph", "Phase", [["new", "New diagnosis, not yet treated"], ["done", "Finished the 3-month course"]])}</div><div class="checks" style="margin-top:8px">${chk("thick", "Thickened plaque, lump, ulcer or non-healing area")}${chk("unsure", "Diagnosis uncertain")}${chk("ctrl", "Itch and skin changes controlled")}${chk("phim", "Tight foreskin (phimosis) or narrowed urinary opening")}${chk("scar", "Scarring blocks urine flow or sex")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, out = U.$(".out", el), grp = g("grp").value, ph = g("ph").value;
      const L = [];
      if (c("thick")) L.push("<b>Biopsy first</b> — rule out squamous cell carcinoma (Merck).");
      else if (c("unsure")) L.push(grp === "c" ? "Diagnosis uncertain in a child: refer to an experienced clinician; biopsy only if needed (Kirtschig)." : "Diagnosis uncertain: biopsy (Merck).");
      if (ph === "new") {
        L.push("<b>Clobetasol propionate 0.05% ointment</b>, a fingertip unit (~0.5 g): <b>month 1 once daily → month 2 alternate days → month 3 twice weekly</b> (De Luca; Kirtschig).");
        if (grp === "c") L.push("Child: use smaller amounts; mometasone may be more suitable (Kirtschig); involve a specialist.");
        else L.push("About 30 g usually lasts an adult at least 3 months (Kirtschig).");
        L.push("Soap substitute, emollient, avoid irritants; review at 3 months.");
      } else {
        if (c("ctrl")) L.push("<b>Maintenance</b>: lowest frequency that keeps it quiet — often twice weekly (Kirtschig; De Luca). Lifelong follow-up.");
        else L.push("<b>Not controlled</b>: check use and amount; repeat course; biopsy if unsure; specialist — tacrolimus 0.1% (NEML) or systemic options (Merck).");
      }
      if (c("phim")) L.push(grp === "f" ? "Narrowed urinary opening: urology/gynaecology review." : "Phimosis/meatal narrowing: clobetasol once daily 1–3 months; <b>circumcision</b> if no response (De Luca).");
      if (c("scar")) L.push("Functional scarring: refer for surgery (De Luca).");
      out.innerHTML = ul(L);
    };
    wire(el, go);
  },

  stamplan(el, U) {
    el.innerHTML = `<h4>Stammering: refer now? (Baxter; Maguire)</h4><div class="row">${sel("age", "Age", [["pre", "Under 5 years"], ["sch", "5–12 years"], ["teen", "Teenager"], ["ad", "Adult"]])}${sel("dur", "Stammering for", [["s", "Less than 6 months"], ["l", "6 months or more"]])}</div><div class="checks" style="margin-top:8px">${chk("tens", "Blocks, visible tension or part-word repetitions")}${chk("dist", "Child or family distressed; avoids speaking")}${chk("fam", "Family history of persistent stammering")}${chk("boy", "Male")}${chk("new", "New stammer after stroke, head injury or a new medicine")}${chk("lang", "Speech or language delay, or hearing concern")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, out = U.$(".out", el), a = g("age").value, d = g("dur").value;
      const L = [];
      if (c("new") || a === "ad" && !c("fam")) L.push(c("new") ? "<b>Acquired stammer</b> — neurological assessment first." : "Adult: if the stammer is new, look for a neurological or medicine cause.");
      if (c("lang")) L.push("Check <b>hearing</b> and language development.");
      const risk = [d === "l" && "lasting ≥ 6 months", c("tens") && "tension/blocks", c("dist") && "distress or avoidance", c("fam") && "family history", c("boy") && "male"].filter(Boolean);
      if (a === "pre" && risk.length === 0) L.push("Probably early developmental dysfluency — many children recover (about 75%, Baxter). Advice to parents; review; refer if it persists or worsens.");
      else L.push(`<b>Refer to speech-language therapy</b>${risk.length ? " (" + risk.join(", ") + ")" : ""}.`);
      if (a === "pre") L.push("Preschool: <b>Lidcombe Program</b> has the strongest evidence (Baxter).");
      if (a === "teen" || a === "ad" || c("dist")) L.push("Address speaking anxiety and avoidance — CBT with fluency work (Baxter; Maguire).");
      L.push("Parents/teachers: listen to what is said, give time, do not finish words or say 'slow down'; stop teasing.");
      L.push("No approved medicine for stammering (Maguire).");
      out.innerHTML = ul(L);
    };
    wire(el, go);
  },

  flatfoot(el, U) {
    el.innerHTML = `<h4>Flat foot check (Halabchi; Dars)</h4><div class="row">${sel("age", "Age", [["u5", "Under 6 years"], ["6", "6–12 years"], ["t", "Teenager"], ["ad", "Adult"]])}</div><div class="checks" style="margin-top:8px">${chk("tip", "Arch reappears on tiptoe (or when sitting)")}${chk("pain", "Foot pain, aching after walking or sport")}${chk("one", "Only one foot affected")}${chk("ach", "Ankle dorsiflexion less than 10° (tight Achilles)")}${chk("neuro", "Abnormal tone, weakness, gait or delayed development")}${chk("obese", "Overweight")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, out = U.$(".out", el), a = g("age").value;
      const L = [];
      if (!c("tip")) L.push("<b>Rigid flat foot</b> — weight-bearing AP, lateral and oblique X-rays (tarsal coalition, accessory navicular, vertical talus); refer to orthopaedics (Halabchi).");
      else if (!c("pain")) L.push(`<b>Flexible, painless flat foot</b> — ${a === "u5" ? "expected at this age; the arch forms during the first 10 years" : "usually a normal variant"}. Reassure; no insoles or special shoes (Halabchi; Dars).`);
      else L.push("<b>Painful flexible flat foot</b>: activity modification, supportive shoes, stretching and strengthening; orthoses may help (evidence uncertain — Dars); NSAID for more severe pain (Halabchi).");
      if (c("ach")) L.push("Tight Achilles tendon: regular calf stretching (Halabchi).");
      if (c("one")) L.push(a === "ad" ? "New one-sided flat foot in an adult: think tibialis posterior dysfunction — orthopaedic review." : "One-sided flat foot is not typical — examine for a rigid or secondary cause.");
      if (c("neuro")) L.push("Neurological signs: assess for neuromuscular disease (e.g. cerebral palsy) — refer.");
      if (c("obese")) L.push("Weight management (risk factor — Halabchi).");
      if (c("tip") && c("pain")) L.push("Refer if pain continues despite these measures; surgery only after non-surgical failure (Halabchi).");
      out.innerHTML = ul(L);
    };
    wire(el, go);
  },

  ticcheck(el, U) {
    el.innerHTML = `<h4>Tic disorder category and next step (Merck; ESSTS)</h4><div class="row">${sel("typ", "Tics present", [["m", "Motor only"], ["v", "Vocal only"], ["mv", "Both motor and vocal"]])}${sel("dur", "Duration", [["s", "Less than 1 year"], ["l", "More than 1 year"]])}</div><div class="checks" style="margin-top:8px">${chk("adult", "Started at age 18 or later")}${chk("drug", "Started with a stimulant or other drug")}${chk("intf", "Tics interfere with school, friends, sleep or self-image, or cause pain")}${chk("adhd", "Inattention or hyperactivity (ADHD)")}${chk("ocd", "Obsessions or compulsions")}${chk("anx", "Anxiety or low mood")}${chk("atyp", "Rhythmic movements, no urge, loss of awareness, or flowing chorea")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, out = U.$(".out", el), t = g("typ").value, d = g("dur").value;
      const L = [];
      if (c("atyp")) L.push("<b>Atypical features</b> — consider stereotypies, seizures or chorea; specialist assessment.");
      if (c("adult")) L.push("Onset at 18 or later does not meet primary tic disorder criteria — look for a secondary cause (Merck).");
      if (c("drug")) L.push("Possible drug-related (secondary) tics — review the medicine (Merck).");
      const cat = d === "s" ? "Provisional tic disorder" : t === "mv" ? "Tourette syndrome" : t === "m" ? "Persistent (chronic) motor tic disorder" : "Persistent (chronic) vocal tic disorder";
      if (!c("adult")) L.push(`<b>${cat}</b> (DSM-5-TR, via Merck).`);
      L.push("Explain tics are involuntary and usually improve in adolescence; inform the school (Merck; ESSTS).");
      if (c("intf")) L.push("Interfering tics: <b>CBIT / habit reversal</b> first; if not enough or not available, specialist medicine — aripiprazole (NEML; ESSTS first choice)" + (c("adhd") ? " or clonidine/guanfacine because ADHD coexists (Merck)" : "") + ".");
      else L.push("Not interfering: no medicine; watchful waiting (Merck).");
      const co = [c("adhd") && "ADHD (low-dose stimulant or atomoxetine — Merck)", c("ocd") && "OCD (behavioural therapy, then SSRI)", c("anx") && "anxiety/mood"].filter(Boolean);
      if (co.length) L.push("<b>Treat comorbidity</b>: " + co.join("; ") + " — often more disabling than the tics.");
      out.innerHTML = ul(L);
    };
    wire(el, go);
  },

  ldscreen(el, U) {
    el.innerHTML = `<h4>Learning difficulty screen (Merck; Galuschka)</h4><div class="row">${sel("area", "Main difficulty", [["read", "Reading and spelling"], ["write", "Writing and handwriting"], ["math", "Maths"], ["all", "All subjects"]])}${sel("dur", "Despite extra help for", [["s", "Less than 6 months"], ["l", "6 months or more"]])}</div><div class="checks" style="margin-top:8px">${chk("vis", "Vision not checked or abnormal")}${chk("hear", "Hearing not checked or abnormal")}${chk("glob", "Delay in other areas too (self-care, play, speech, understanding)")}${chk("att", "Inattentive or hyperactive at home as well as school")}${chk("mood", "Sad, anxious, sudden drop in grades, or problems at home")}${chk("rev", "Only concern is letter reversals (b/d) and child is under 8")}${chk("prem", "Born premature or low birth weight")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, out = U.$(".out", el), a = g("area").value, d = g("dur").value;
      const L = [];
      if (c("vis") || c("hear")) L.push("<b>Check " + [c("vis") && "vision", c("hear") && "hearing"].filter(Boolean).join(" and ") + " first</b> (Merck).");
      if (c("rev") && a === "read" && d === "s") L.push("Letter reversals are normal before age 8 (Merck) — review overall progress.");
      if (c("glob") || a === "all") L.push("Problems across all areas: assess for <b>intellectual disability</b>, language disorder or a health/social cause rather than a specific learning disorder (Merck).");
      else if (d === "l") L.push(`<b>Possible specific learning disorder</b> (${a === "read" ? "dyslexia" : a === "write" ? "dysgraphia" : "dyscalculia"}): refer for cognitive, educational and speech-language assessment (Merck).`);
      else L.push("Give targeted teaching and review; diagnosis needs difficulties for ≥ 6 months despite help (DSM-5-TR via Merck).");
      if (a === "read") L.push("Reading: <b>systematic phonics</b> teaching — the only approach with proven efficacy; not coloured lenses or eye exercises (Galuschka; Merck).");
      if (c("att")) L.push("Assess for <b>ADHD</b> — often coexists; treating it helps the child use teaching (Merck).");
      if (c("mood")) L.push("Look for depression, anxiety, bullying or adversity (Merck).");
      if (c("prem")) L.push("Prematurity raises the risk — support early (Merck).");
      out.innerHTML = ul(L);
    };
    wire(el, go);
  }


  });
})();
