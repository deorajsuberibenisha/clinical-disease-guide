/* Calculators for batch N-172 (23 Dec 2026): silicocheck, eplcheck, papcheck, lamcheck, spscheck.
   Sources as named on each page: Eur Respir Rev 2024 silicotuberculosis / ILO; eosinophilic lung disease reviews (BAL > 25%);
   NEJM 2025 molgramostim; ATS/JRS 2016 LAM (VEGF-D 800 pg/mL, sirolimus); Dalakas 2022 GAD spectrum. Educational rule summaries. */
(function () {
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  const num = (k, t, ph) => `<label>${t}<input type="number" inputmode="decimal" data-k="${k}" placeholder="${ph}"></label>`;
  const ul = L => `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
  const build = (el, U, title, nums, checks, fn) => {
    el.innerHTML = `<h4>${title}</h4>${nums.length ? `<div class="row">${nums.map(a => num(...a)).join("")}</div>` : ""}<div class="checks">${checks.map(a => chk(...a)).join("")}</div><div class="out" aria-live="polite"></div>`;
    const out = U.$(".out", el), v = k => parseFloat(U.$(`[data-k=${k}]`, el).value), g = k => U.$(`[data-k=${k}]`, el).checked;
    const go = () => { const r = fn(v, g); out.innerHTML = ul(r === null ? ["Check values."] : r); };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  };

  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

    silicocheck(el, U) {
      build(el, U, "Silica-exposed worker — assessment", [["yrs", "Years of dust exposure", "e.g. 12"]],
        [["exp", "Silica exposure (quarry, stone cutting, mining, construction, engineered stone)"], ["nod", "Small rounded upper-zone opacities"], ["pmf", "Conglomerate masses &gt; 1 cm"], ["egg", "Eggshell hilar calcification"], ["tbsym", "Cough &gt; 2 weeks, fever, night sweats, weight loss"], ["xpert", "Sputum GeneXpert/culture positive"], ["igra", "IGRA/TST positive"], ["hiv", "HIV positive"], ["smoke", "Current smoker"], ["hyp", "Resting SpO2 &lt; 90%"]],
        (v, g) => {
          const y = v("yrs"), L = [];
          if (!isNaN(y) && (y < 0 || y > 70)) return null;
          if (!g("exp")) return ["Silicosis requires silica exposure — take a detailed occupational history."];
          const img = g("nod") || g("pmf") || g("egg");
          if (!img) L.push("Exposed but no typical imaging: surveillance (questionnaire, spirometry, CXR with ILO reading); reduce exposure.");
          else {
            const form = g("pmf") ? "progressive massive fibrosis (complicated silicosis)" : !isNaN(y) && y < 10 ? "accelerated silicosis (heavy exposure &lt; 10 y)" : "chronic simple silicosis";
            L.push(`Compatible with <b>${form}</b> — after excluding TB, sarcoidosis, fungal infection and cancer.`);
          }
          if (g("xpert")) L.push("<b>Active TB: silicotuberculosis</b> — full TB treatment, notify.");
          else if (g("tbsym")) L.push("<b>TB symptoms: sputum GeneXpert/culture urgently</b> before labelling as silicosis alone.");
          else if (g("igra") && img) L.push("Latent TB with silicosis: <b>TB preventive therapy</b> after excluding active TB.");
          if (g("hiv")) L.push("HIV + silica exposure: very high TB risk — ART, regular TB screening, TPT.");
          if (g("pmf")) L.push("Enlarging mass: exclude lung cancer (CT ± biopsy).");
          if (g("smoke")) L.push("Smoking cessation (multiplies lung cancer/COPD risk).");
          if (g("hyp")) L.push("Resting hypoxaemia: assess for long-term oxygen; screen for cor pulmonale.");
          if (img) L.push("Remove from further silica exposure; vaccines; pulmonary rehabilitation; notify occupational health/compensation.");
          return L;
        });
    },

    eplcheck(el, U) {
      build(el, U, "Eosinophilic pneumonia classifier", [["eos", "Blood eosinophils (×10⁹/L)", "e.g. 1.2"], ["bal", "BAL eosinophils (%)", "e.g. 30"]],
        [["acute", "Onset &lt; 1 month with fever and hypoxaemia"], ["smoke", "New or resumed smoking"], ["chronic", "Symptoms &gt; 1 month, weight loss"], ["periph", "Peripheral infiltrates"], ["asthma", "Asthma / atopy"], ["drug", "New drug (nitrofurantoin, phenytoin, antibiotics, NSAIDs)"], ["para", "Parasite exposure / migratory infiltrates"], ["vasc", "Neuropathy, purpura, sinusitis (vasculitis features)"], ["endemic", "From Strongyloides-endemic area"]],
        (v, g) => {
          const e = v("eos"), b = v("bal"), L = [];
          if ((!isNaN(e) && (e < 0 || e > 100)) || (!isNaN(b) && (b < 0 || b > 100))) return null;
          if (!isNaN(b)) L.push(b > 25 ? `BAL eosinophils ${b}%: <b>supports eosinophilic pneumonia</b> (after excluding infection).` : `BAL eosinophils ${b}%: below 25% — less likely unless already on steroids.`);
          if (g("drug")) L.push("<b>Drug-induced</b> — stop the drug; steroids if severe.");
          if (g("para")) L.push("<b>Löffler syndrome</b> — stool O&amp;P, serology; antiparasitic; usually resolves within a month.");
          if (g("vasc")) L.push("Vasculitis features with asthma: consider <b>EGPA</b> — ANCA, urgent rheumatology.");
          if (g("acute") && !g("drug") && !g("para")) L.push(`<b>Acute eosinophilic pneumonia</b>${g("smoke") ? " (smoking-related)" : ""}: steroids (≈ 2 weeks), supportive care; blood eosinophils may be normal initially.`);
          if (g("chronic") && (g("periph") || g("asthma"))) L.push("<b>Chronic eosinophilic pneumonia</b>: prednisolone for months, slow taper; relapse common.");
          if (!isNaN(e) && e >= 1.5 && !g("drug") && !g("para")) L.push("Eosinophils ≥ 1.5: also consider hypereosinophilic syndrome, ABPA, EGPA, strongyloidiasis.");
          if (L.length && (g("endemic") || g("para"))) L.push("<b>Give ivermectin before steroids</b> (Strongyloides hyperinfection risk).");
          if (!L.length) L.push("Enter results and tick features.");
          return L;
        });
    },

    papcheck(el, U) {
      build(el, U, "PAP severity and treatment", [["pao2", "PaO2 on air (kPa)", "e.g. 8.5"], ["dlco", "DLCO (% predicted)", "e.g. 55"]],
        [["crazy", "Crazy-paving pattern on HRCT"], ["milky", "Milky/PAS-positive BAL"], ["gmcsf", "Anti-GM-CSF antibody positive"], ["dust", "Heavy dust/silica exposure"], ["haem", "Haematological disorder (MDS, CML)"], ["child", "Infant/child onset"], ["fever", "Fever, nodules or cavities"]],
        (v, g) => {
          const p = v("pao2"), d = v("dlco"), L = [];
          if ((!isNaN(p) && (p < 2 || p > 15)) || (!isNaN(d) && (d < 5 || d > 150))) return null;
          if (!g("crazy") && !g("milky") && !g("gmcsf")) return ["Tick findings (CT, BAL, antibody)."];
          if (g("gmcsf")) L.push("<b>Autoimmune PAP</b> (anti-GM-CSF).");
          else if (g("dust") || g("haem")) L.push("<b>Secondary PAP</b> — treat/remove cause (dust, haematological disease).");
          else if (g("child")) L.push("Consider <b>congenital PAP</b> (surfactant/GM-CSF receptor genes) — specialist.");
          else L.push("PAP pattern — check anti-GM-CSF antibody to classify.");
          const severe = (!isNaN(p) && p < 8) || (!isNaN(d) && d < 40);
          if (severe) L.push("<b>Severe (hypoxaemia/low DLCO): whole lung lavage</b>" + (g("gmcsf") ? "; inhaled GM-CSF (molgramostim) as adjunct/alternative." : "."));
          else if (!isNaN(p) || !isNaN(d)) L.push(g("gmcsf") ? "Mild–moderate: observation or inhaled GM-CSF (molgramostim improved DLCO in IMPALA-2)." : "Mild: observe; treat underlying cause.");
          if (g("fever")) L.push("<b>Exclude opportunistic infection</b> (Nocardia, mycobacteria, fungi).");
          L.push("Stop smoking; monitor SpO2, DLCO.");
          return L;
        });
    },

    lamcheck(el, U) {
      build(el, U, "LAM diagnostic status", [["vegf", "Serum VEGF-D (pg/mL)", "e.g. 950"], ["fev1", "FEV1 (% predicted)", "e.g. 65"], ["decl", "FEV1 decline (mL/year)", "e.g. 90"]],
        [["female", "Female"], ["cysts", "Diffuse thin-walled cysts on HRCT"], ["tsc", "Tuberous sclerosis complex"], ["aml", "Renal angiomyolipoma"], ["chyle", "Chylous effusion/ascites"], ["lymph", "Lymphangioleiomyoma"], ["ptx", "Pneumothorax"], ["smoker", "Smoker with upper-zone nodules"]],
        (v, g) => {
          const vg = v("vegf"), f = v("fev1"), dc = v("decl"), L = [];
          if ((!isNaN(vg) && (vg < 0 || vg > 20000)) || (!isNaN(f) && (f < 5 || f > 150)) || (!isNaN(dc) && (dc < -500 || dc > 1000))) return null;
          if (!g("cysts")) return ["LAM needs characteristic cystic HRCT — tick if present."];
          if (g("smoker")) L.push("Upper-zone nodules + cysts in a smoker: consider Langerhans cell histiocytosis.");
          const conf = g("tsc") || g("aml") || g("chyle") || g("lymph") || (!isNaN(vg) && vg >= 800);
          if (conf) L.push(`<b>Definite LAM</b> (typical CT + ${!isNaN(vg) && vg >= 800 ? "VEGF-D ≥ 800" : "confirmatory feature"}) — no biopsy needed.`);
          else if (isNaN(vg)) L.push("Typical cysts without confirmatory feature: <b>check serum VEGF-D</b> before any biopsy.");
          else L.push("VEGF-D &lt; 800 does not exclude LAM — consider transbronchial biopsy; exclude Birt–Hogg–Dubé, LIP.");
          if (!g("female")) L.push("LAM is rare in men — reconsider diagnosis (except TSC).");
          if ((!isNaN(f) && f < 70) || (!isNaN(dc) && dc > 75)) L.push("<b>Abnormal/declining lung function: sirolimus</b> (ATS/JRS).");
          if (g("ptx")) L.push("Pneumothorax: pleurodesis after first episode (high recurrence).");
          if (g("aml")) L.push("Angiomyolipoma &gt; 4 cm: mTOR inhibitor or embolisation.");
          L.push("Avoid oestrogen-containing medicines; counsel on pregnancy and air travel.");
          return L;
        });
    },

    spscheck(el, U) {
      build(el, U, "Stiff person syndrome checker", [],
        [["axial", "Axial/proximal leg stiffness, lumbar hyperlordosis"], ["spasm", "Painful spasms triggered by noise, touch, emotion"], ["fear", "Fear of falling / task-specific phobia"], ["emg", "EMG: continuous motor unit activity"], ["gadh", "Very high anti-GAD titre"], ["gadl", "Low anti-GAD titre only"], ["csf", "CSF GAD antibodies / oligoclonal bands"], ["amph", "Amphiphysin antibody positive"], ["dm", "Type 1 diabetes or other autoimmunity"], ["brain", "Encephalopathy, myoclonus, brainstem signs"], ["tet", "Wound / not vaccinated against tetanus"]],
        (v, g) => {
          const L = [], cl = ["axial", "spasm", "fear", "emg"].filter(g).length;
          if (!cl && !["gadh", "gadl", "csf", "amph"].some(g)) return ["Tick clinical and test findings."];
          if (g("tet")) L.push("<b>Exclude tetanus</b> (trismus, wound) — urgent.");
          if (cl >= 2 && (g("gadh") || g("csf"))) L.push("<b>Stiff person syndrome likely</b> (typical features + high-titre GAD/CSF antibodies).");
          else if (cl >= 2) L.push("Clinical picture fits SPS — test GAD titre, amphiphysin, glycine receptor antibodies; EMG.");
          else L.push("Few typical features — consider other diagnoses (dystonia, Parkinsonism, myelopathy, functional).");
          if (g("gadl") && !g("gadh")) L.push("Low GAD titre is non-specific (common in type 1 diabetes).");
          if (g("amph")) L.push("<b>Amphiphysin: paraneoplastic</b> — screen for breast cancer and small cell lung cancer.");
          if (g("brain")) L.push("Encephalopathy/myoclonus: consider PERM (glycine receptor antibodies) — urgent neurology.");
          if (cl >= 2) L.push("Treatment: diazepam (titrate), baclofen, gabapentin; IVIG if disabling; physiotherapy and fall prevention.");
          return L;
        });
    }
  });
})();
