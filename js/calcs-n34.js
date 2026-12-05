/* New-disease batch N-34 calculators (5 Dec 2026, session f75a768b). File: js/calcs-n34.js
   Calcs: added per page (see each method header). */
(function () {
  const sel = (k, t, o) => `<label>${t}<select data-k="${k}">${o.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>`;
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

  whogtn(el, U) {
    el.innerHTML = `<h4>Modified WHO prognostic score for GTN (FIGO/AJCC; Merck 2024)</h4><div class="row">${sel("age", "Age", [["0", "< 40"], ["1", "≥ 40"]])}${sel("prev", "Preceding pregnancy", [["0", "Mole"], ["1", "Abortion"], ["2", "Term"]])}${sel("int", "Interval to treatment (months)", [["0", "< 4"], ["1", "4–6"], ["2", "7–12"], ["4", "> 12"]])}${sel("hcg", "Pre-treatment hCG (IU/L)", [["0", "< 1,000"], ["1", "1,000–< 10,000"], ["2", "10,000–< 100,000"], ["4", "≥ 100,000"]])}${sel("size", "Largest tumour incl. uterus", [["0", "< 3 cm"], ["1", "3–< 5 cm"], ["2", "≥ 5 cm"]])}${sel("site", "Site of metastases", [["0", "None / lung"], ["1", "Spleen, kidney"], ["2", "GI tract"], ["4", "Brain, liver"]])}${sel("num", "Number of metastases", [["0", "0"], ["1", "1–4"], ["2", "5–8"], ["4", "> 8"]])}${sel("chemo", "Failed chemotherapy", [["0", "None"], ["2", "Single drug"], ["4", "≥ 2 drugs"]])}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), out = U.$(".out", el);
      const s = ["age", "prev", "int", "hcg", "size", "site", "num", "chemo"].reduce((a, k) => a + (parseInt(g(k).value, 10) || 0), 0);
      const hi = s > 6;
      out.innerHTML = `<ul style="margin:0;padding-left:18px"><li><b>WHO score ${s}</b> — ${hi ? "<b>HIGH risk (> 6)</b>: refer to specialist centre; multi-agent chemotherapy (EMA-CO) ± surgery/radiotherapy. Cure 60–80%." : "LOW risk (≤ 6): single-agent methotrexate or actinomycin D; cure 90–95%."}</li><li>Not for placental-site or epithelioid trophoblastic tumours. Report as FIGO stage:score (e.g. III:4).</li></ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  haemolysis(el, U) {
    el.innerHTML = `<h4>Haemolysis pattern helper (Merck 2026)</h4><div class="row"><label>Hb (g/dL)<input type="number" data-k="hb" min="1" max="25" step="0.1"></label><label>Reticulocytes (%)<input type="number" data-k="ret" min="0" max="60" step="0.1"></label>${sel("dat", "Direct Coombs (DAT)", [["na", "Not done"], ["igg", "Positive IgG ± C3"], ["c3", "Positive C3 only"], ["neg", "Negative"]])}${sel("film", "Blood film", [["na", "Not seen"], ["sph", "Spherocytes"], ["sch", "Schistocytes (fragments)"], ["bite", "Bite / blister cells"], ["par", "Malaria parasites"], ["norm", "No specific change"]])}</div><div class="checks">${chk("jaun", "Jaundice / high indirect bilirubin or LDH")}${chk("urine", "Dark red-brown urine")}${chk("fam", "Family history / lifelong jaundice")}${chk("drug", "New drug (beta-lactam, methyldopa, dapsone, primaquine, quinine)")}${chk("cold", "Symptoms worse in cold / acrocyanosis")}${chk("plt", "Low platelets, fever, confusion or renal failure")}${chk("unst", "Breathless, chest pain, syncope or confusion")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, out = U.$(".out", el), L = [];
      const hb = parseFloat(g("hb").value), ret = parseFloat(g("ret").value), dat = g("dat").value, film = g("film").value;
      if (c("unst") || (!isNaN(hb) && hb < 6)) L.push("<b>Transfuse now</b> if symptomatic — do not wait for a 'compatible' unit in AIHA.");
      if (!isNaN(ret)) L.push(ret >= 2 ? `Reticulocytes ${ret}%: marrow responding — fits haemolysis (or recent bleeding).` : `Reticulocytes ${ret}% inappropriately low: <b>emergency</b> — parvovirus, infection, renal failure or marrow failure; transfuse.`);
      if (film === "sch" || c("plt")) L.push("<b>Schistocytes / low platelets: MAHA</b> — TTP, HUS, DIC, HELLP; emergency haematology.");
      if (film === "par") L.push("Malaria haemolysis — treat malaria urgently.");
      if (film === "bite" || (c("drug") && dat === "neg")) L.push("Oxidant haemolysis — G6PD deficiency (primaquine, dapsone); stop drug, check G6PD after recovery.");
      if (dat === "igg") L.push("<b>Warm AIHA</b> (or drug/transfusion): stop suspect drugs; prednisolone 1 mg/kg; folic acid; look for SLE, lymphoma, CLL; VTE prophylaxis.");
      if (dat === "c3" || c("cold")) L.push("<b>Cold agglutinin disease / PCH</b>: keep warm (warmed fluids/blood); look for mycoplasma, EBV, lymphoma.");
      if (dat === "neg" && film === "sph") L.push(c("fam") ? "<b>Hereditary spherocytosis likely</b>: osmotic fragility/EMA test; folic acid; watch for gallstones and aplastic crisis." : "Spherocytes with negative DAT: HS or DAT-negative AIHA (~5%) — specialist.");
      if (c("urine") && film !== "sch") L.push("Dark urine: intravascular haemolysis (G6PD, PCH, transfusion reaction, malaria) — check urine microscopy, renal function.");
      if (!L.length) L.push("Enter results and tick findings.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  monocheck(el, U) {
    el.innerHTML = `<h4>Glandular fever helper (Merck 2026)</h4><div class="row"><label>Age (years)<input type="number" data-k="age" min="0" max="100" step="1"></label><label>Days since symptom onset<input type="number" data-k="day" min="0" max="120" step="1"></label>${sel("mono", "Monospot", [["na", "Not done"], ["pos", "Positive"], ["neg", "Negative"]])}</div><div class="checks">${chk("post", "Posterior cervical or generalised nodes")}${chk("spl", "Splenomegaly")}${chk("atyp", "Atypical lymphocytes on film")}${chk("hiv", "HIV risk (sexual, injecting)")}${chk("airway", "Drooling, stridor or cannot swallow")}${chk("luq", "Sudden left upper abdominal / shoulder-tip pain")}${chk("par", "Swelling at angle of jaw lifting ear lobe")}${chk("sport", "Plays contact sport / heavy lifting")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, out = U.$(".out", el), L = [];
      const age = parseFloat(g("age").value), day = parseFloat(g("day").value), mono = g("mono").value;
      if (c("luq")) L.push("<b>Possible splenic rupture</b> — resuscitate, urgent surgical review, imaging.");
      if (c("airway")) L.push("<b>Airway threat</b> — steroids, ENT/anaesthesia now.");
      const feat = ["post", "spl", "atyp"].filter(c).length;
      if (feat >= 2) L.push("Clinical picture fits infectious mononucleosis.");
      if (mono === "pos") L.push("Monospot positive — confirms EBV in the right clinical setting.");
      if (mono === "neg") L.push("Monospot negative" + (!isNaN(age) && age <= 5 ? " — only ~50% positive at age 2–5;" : " — may be negative early;") + " request EBV-specific serology (VCA IgM); consider CMV, toxoplasma.");
      if (c("hiv")) L.push("<b>Test for primary HIV</b>: HIV RNA + antigen/antibody (p24) test.");
      if (c("par")) L.push("Parotid swelling — think mumps (RT-PCR buccal swab, isolate 5 days) or bacterial parotitis.");
      if (c("spl") || c("sport")) { const wait = !isNaN(day) ? Math.max(0, 30 - day) : null; L.push(`No contact sport or heavy lifting for 1 month from onset${wait !== null ? ` (about ${wait} more day${wait === 1 ? "" : "s"})` : ""} <b>and</b> until the spleen is normal (ultrasound if unsure).`); }
      if (!L.length) L.push("Enter details and tick findings.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  lpstep(el, U) {
    el.innerHTML = `<h4>Lichen planus — treatment step (Merck 2026)</h4><div class="row">${sel("ext", "Extent", [["loc", "Localised skin"], ["gen", "Generalised skin"], ["none", "No skin lesions"]])}</div><div class="checks">${chk("itch", "Symptomatic (itch / pain)")}${chk("thick", "Thick hypertrophic plaques or scalp")}${chk("face", "Face, groin or axillae")}${chk("oral", "Oral lesions")}${chk("eros", "Erosive / ulcerated oral lesions")}${chk("persist", "Oral lesion persisting, indurated, in tobacco/doma user")}${chk("drug", "On beta-blocker, NSAID, ACE inhibitor, thiazide, antimalarial, sulfonylurea")}${chk("hep", "Hepatitis B/C not yet tested")}${chk("gen", "Genital soreness")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, out = U.$(".out", el), L = [], ext = g("ext").value;
      if (c("persist")) L.push("<b>Biopsy</b> — exclude oral cancer / dysplasia before treating as LP.");
      if (c("drug")) L.push("Possible lichenoid drug eruption — stop or switch the drug if feasible; clearing takes weeks to months.");
      if (c("hep")) L.push("Check LFT and hepatitis B/C serology.");
      if (!c("itch") && !c("eros") && ext !== "gen") L.push("Asymptomatic LP does not need treatment.");
      else {
        if (ext === "loc") L.push("High-potency topical steroid to limb lesions" + (c("face") ? "; low-potency on face/groin/axillae" : "") + "; limit course length.");
        if (c("thick")) L.push("Intralesional triamcinolone 5–10 mg/mL every 4 weeks for thick or scalp lesions.");
        if (ext === "gen") L.push("Generalised: prednisolone ~20 mg/day for 2–6 weeks then taper (no long-term use), or NB-UVB / acitretin; steroid-sparing agents for relapse.");
        if (c("oral")) L.push("Oral: topical steroid in adhesive base or tacrolimus 0.1% ointment" + (c("eros") ? "; viscous lidocaine for pain (adult ≤ 200 mg/dose, 4×/day); refractory erosive — hydroxychloroquine, MMF, ciclosporin rinses." : "."));
      }
      if (c("gen") || (c("oral") && c("gen"))) L.push("Genital involvement — examine; women with oral LP often have vulval LP.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  biliaryca(el, U) {
    el.innerHTML = `<h4>Jaundice / gallbladder red flags (Merck 2026; NICE NG12 1.2.4, 1.2.10)</h4><div class="row"><label>Age (years)<input type="number" data-k="age" min="18" max="110" step="1"></label><label>Gallbladder polyp size (mm, if any)<input type="number" data-k="poly" min="0" max="80" step="1"></label></div><div class="checks">${chk("jaun", "Jaundice")}${chk("pain", "Biliary-type pain / fluctuating jaundice")}${chk("itch", "Itch, pale stools, dark urine")}${chk("wt", "Weight loss")}${chk("mass", "Upper abdominal mass like an enlarged gallbladder")}${chk("fever", "Fever, rigors (cholangitis)")}${chk("psc", "PSC / ulcerative colitis / choledochal cyst")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, out = U.$(".out", el), L = [];
      const age = parseFloat(g("age").value), poly = parseFloat(g("poly").value);
      if (c("fever") && c("jaun")) L.push("<b>Cholangitis</b> — blood cultures, IV antibiotics, urgent biliary drainage.");
      if (c("jaun") && !isNaN(age) && age >= 40) L.push("<b>Suspected-cancer pathway referral</b> (NG12 1.2.4 — jaundice at ≥ 40); ultrasound, CT/MRCP.");
      else if (c("jaun")) L.push("Jaundice: ultrasound for duct dilatation, LFT pattern, clotting.");
      if (c("jaun") && !c("pain")) L.push("Painless obstructive jaundice" + (c("itch") ? " with pruritus" : "") + " suggests cholangiocarcinoma or pancreatic head cancer.");
      if (c("jaun") && c("pain")) L.push("Pain with fluctuating jaundice favours stones — but still image.");
      if (c("mass")) L.push("<b>Urgent direct-access ultrasound</b> for gallbladder cancer (NG12 1.2.10).");
      if (c("wt") && (c("jaun") || c("mass"))) L.push("Weight loss raises cancer likelihood — staging CT.");
      if (c("psc")) L.push("High-risk group — periodic CEA/CA 19-9 and imaging (PSC).");
      if (!isNaN(poly) && poly > 0) L.push(poly > 10 ? `Polyp ${poly} mm (> 10 mm): <b>cholecystectomy</b>.` : `Polyp ${poly} mm (≤ 10 mm): ultrasound surveillance by risk and size.`);
      if (!L.length) L.push("Enter details and tick findings.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }

  });
})();
