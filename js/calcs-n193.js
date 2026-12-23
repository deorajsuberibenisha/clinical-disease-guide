/* Calculators for batch N-193 (23 Dec 2026): jmecheck, mcicalc, ftdcalc, ddcheck, abtbcalc.
   Sources as named on each page: MHRA valproate PPP; AAN 2018 MCI; FTD treatment reviews/ERN-RND 2024
   (Rascovsky criteria recalled); delusional disorder reviews/Cochrane; abdominal TB ADA reviews. */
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

    jmecheck(el, U) {
      build(el, U, "Juvenile myoclonic epilepsy helper", [["age", "Age at onset (years)", "e.g. 15"]],
        [["myo", "Morning myoclonic jerks"], ["gtcs", "Generalised tonic-clonic seizures"], ["abs", "Absences"], ["eeg", "EEG generalised polyspike-wave"], ["photo", "Photosensitivity"], ["fem", "Female of childbearing potential"], ["cbz", "Currently on carbamazepine/oxcarbazepine/phenytoin"], ["cog", "Cognitive decline / focal signs"]],
        (v, g) => {
          const a = v("age"), L = [];
          if (!isNaN(a) && (a < 1 || a > 80)) return null;
          if (g("cog")) L.push("<b>Cognitive decline/focal signs: atypical — MRI, consider progressive myoclonic epilepsy.</b>");
          const typ = g("myo") && (g("eeg") || g("gtcs")) && (isNaN(a) || (a >= 8 && a <= 30));
          L.push(typ ? "<b>Features consistent with JME.</b>" : g("myo") ? "Myoclonus present — EEG (sleep-deprived, photic) to confirm." : "Ask specifically about morning jerks.");
          if (g("cbz")) L.push("Sodium-channel blockers can aggravate myoclonus/absences — switch to broad-spectrum drug.");
          if (typ || g("myo")) {
            L.push(g("fem") ? "Female of childbearing potential: levetiracetam (or lamotrigine — may worsen myoclonus); valproate only within Pregnancy Prevention Programme if others fail; folic acid; contraception." : "Valproate most effective (check current national rules for males); levetiracetam alternative.");
            L.push("Lifestyle: regular sleep, limit alcohol; long-term treatment — relapse common on withdrawal.");
          }
          return L;
        });
    },

    mcicalc(el, U) {
      build(el, U, "Mild cognitive impairment helper", [["moca", "MoCA score (0–30)", "e.g. 23"], ["edu", "Years of education", "e.g. 10"]],
        [["func", "Independent in daily activities"], ["mem", "Memory predominant"], ["dep", "Depressive symptoms"], ["anti", "Anticholinergic/sedative drugs"], ["osa", "Snoring/sleep apnoea"], ["hear", "Hearing loss"], ["fast", "Rapid decline / young onset / focal signs"]],
        (v, g) => {
          const m = v("moca"), e = v("edu"), L = [];
          if ((!isNaN(m) && (m < 0 || m > 30)) || (!isNaN(e) && (e < 0 || e > 30))) return null;
          if (isNaN(m)) return ["Enter MoCA score."];
          const adj = Math.min(30, m + (!isNaN(e) && e <= 12 ? 1 : 0));
          L.push(`Adjusted MoCA ${adj}${adj >= 26 ? " — within normal range" : ""}.`);
          if (adj < 26) L.push(g("func") ? `Consistent with <b>${g("mem") ? "amnestic" : "non-amnestic"} MCI</b> (function preserved).` : "<b>Function impaired: assess for dementia.</b>");
          const rev = ["dep", "anti", "osa", "hear"].filter(g);
          if (rev.length) L.push("Address contributors: " + rev.map(k => ({ dep: "treat depression", anti: "deprescribe anticholinergics/sedatives", osa: "assess sleep apnoea", hear: "hearing assessment/aids" })[k]).join("; ") + ".");
          if (g("fast")) L.push("Red flag: urgent specialist/imaging.");
          if (adj < 26) L.push("Exercise twice weekly; cognitive training; vascular risk control; reassess in 6–12 months; cholinesterase inhibitors not routinely recommended.");
          return L;
        });
    },

    ftdcalc(el, U) {
      build(el, U, "bvFTD criteria (simplified Rascovsky)", [["age", "Age at onset (years)", "e.g. 56"]],
        [["dis", "Early disinhibition"], ["apa", "Early apathy/inertia"], ["emp", "Early loss of sympathy/empathy"], ["comp", "Perseverative/compulsive/ritual behaviour"], ["hyp", "Hyperorality/dietary change"], ["exe", "Executive deficits with relative sparing of memory/visuospatial"], ["func", "Significant functional decline"], ["mri", "Frontal/anterior temporal atrophy on MRI or hypometabolism on PET"], ["gene", "Pathogenic mutation (C9orf72, GRN, MAPT)"], ["psy", "Better explained by psychiatric illness"]],
        (v, g) => {
          const a = v("age"), L = [];
          if (!isNaN(a) && (a < 18 || a > 100)) return null;
          const n = ["dis", "apa", "emp", "comp", "hyp", "exe"].filter(g).length;
          if (g("psy")) L.push("Exclusion: features better explained by psychiatric disorder — reassess.");
          let cat = n >= 3 ? "possible bvFTD" : "criteria not met";
          if (n >= 3 && g("func") && g("mri")) cat = "probable bvFTD";
          if (n >= 3 && g("gene")) cat = "bvFTD with definite FTLD (genetic)";
          L.push(`${n}/6 core features: <b>${cat}</b>.`);
          if (!isNaN(a) && a < 65) L.push("Young-onset: specialist memory/neurology clinic; consider genetics if family history.");
          if (n >= 3) L.push("Management: caregiver support; SSRI for compulsions/disinhibition; trazodone for agitation; avoid cholinesterase inhibitors/memantine.");
          return L;
        });
    },

    ddcheck(el, U) {
      build(el, U, "Delusional disorder check", [["wk", "Duration of belief (weeks)", "e.g. 12"], ["age", "Age (years)", "e.g. 52"]],
        [["fixed", "Fixed false belief despite evidence"], ["func", "Functioning relatively preserved"], ["schz", "Prominent hallucinations, disorganisation or negative symptoms"], ["mood", "Delusion only during mood episodes"], ["org", "Cognitive impairment / substances / neurological signs"], ["cult", "Belief shared by cultural/religious group"], ["jeal", "Jealous or persecutory type with threats"], ["infest", "Somatic/infestation type"]],
        (v, g) => {
          const w = v("wk"), a = v("age"), L = [];
          if ((!isNaN(w) && (w < 0 || w > 3000)) || (!isNaN(a) && (a < 10 || a > 110))) return null;
          if (g("cult")) L.push("Culturally shared belief — not a delusion.");
          if (g("org")) L.push("<b>Exclude organic cause: cognitive testing, bloods, drug screen, imaging.</b>");
          if (g("schz")) L.push("Schizophrenia-spectrum features: consider schizophrenia.");
          if (g("mood")) L.push("Delusions confined to mood episodes: psychotic depression/bipolar.");
          const meets = g("fixed") && !isNaN(w) && w >= 4 && g("func") && !g("schz") && !g("mood") && !g("org") && !g("cult");
          L.push(meets ? "<b>Meets delusional disorder pattern.</b>" : !isNaN(w) && w < 4 ? "Duration &lt; 1 month: not yet delusional disorder." : "Criteria not fully met.");
          if (g("jeal")) L.push("<b>Risk: assess violence; partner/target safety plan.</b>");
          if (g("infest")) L.push("Infestation/somatic: joint dermatology approach; low-dose antipsychotic.");
          if (meets) L.push("Build alliance; low-dose antipsychotic; CBT if available; monitor adherence.");
          if (!isNaN(a) && a >= 65) L.push("Older onset: screen for dementia and sensory loss.");
          return L;
        });
    },

    abtbcalc(el, U) {
      build(el, U, "Abdominal TB — ascitic fluid helper", [["ada", "Ascitic ADA (IU/L)", "e.g. 45"], ["lym", "Lymphocytes (% of WBC)", "e.g. 80"], ["saag", "SAAG (g/L)", "e.g. 8"], ["prot", "Ascitic protein (g/L)", "e.g. 40"]],
        [["cirr", "Cirrhosis"], ["hiv", "HIV positive"], ["fever", "Fever, weight loss, night sweats"], ["ileo", "Ileocaecal thickening/ulcers"], ["obst", "Intestinal obstruction / perforation"], ["xpert", "Xpert/culture positive"]],
        (v, g) => {
          const ada = v("ada"), ly = v("lym"), sa = v("saag"), pr = v("prot"), L = [];
          if ((!isNaN(ada) && (ada < 0 || ada > 500)) || (!isNaN(ly) && (ly < 0 || ly > 100)) || (!isNaN(sa) && (sa < 0 || sa > 50)) || (!isNaN(pr) && (pr < 0 || pr > 100))) return null;
          if (g("xpert")) L.push("<b>Microbiologically confirmed — start 6-month ATT (2HRZE/4HR + pyridoxine).</b>");
          if (!isNaN(sa)) L.push(sa < 11 ? "SAAG &lt; 11 g/L: non-portal hypertensive (TB, malignancy, pancreatic)." : "SAAG ≥ 11 g/L: portal hypertension pattern.");
          if (!isNaN(ada)) L.push(ada >= 40 ? `ADA ${ada}: <b>strongly suggests TB peritonitis</b>${g("cirr") ? " (less reliable in cirrhosis)" : ""}.` : ada >= 30 ? `ADA ${ada}: borderline — correlate; consider laparoscopy.` : `ADA ${ada}: TB less likely (lower in HIV/cirrhosis).`);
          if (!isNaN(ly) && ly >= 70) L.push("Lymphocytic ascites supports TB (or malignancy).");
          if (g("ileo")) L.push("Ileocaecal disease: colonoscopy biopsies (histology, AFB, culture, Xpert) to separate TB from Crohn's.");
          if (g("obst")) L.push("Obstruction/perforation: surgical review.");
          if (!g("hiv")) L.push("Test for HIV.");
          else L.push("HIV: start ART within 2–8 weeks of ATT per guidance; watch for IRIS.");
          return L;
        });
    }
  });
})();
