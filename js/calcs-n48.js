/* New-disease batch N-48 calculators (6 Dec 2026). File: js/calcs-n48.js — sjogrenscore, mumpsplan, haeplan, meliplan, salivaryplan.
   sjogrenscore: 2016 ACR/EULAR criteria as reproduced by Merck (Shiboski 2016) + BSR 2025. mumpsplan: Bhutan STG §8.5.7 + CDC + Merck.
   haeplan: WAO/EAACI 2021 + Merck 2026. meliplan: Dance 2014 consensus tables + Darwin 2020 + CDC. salivaryplan: Merck + Koch 2021 + ESMO 2022. */
(function () {
  const sel = (k, t, o) => `<label>${t}<select data-k="${k}">${o.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>`;
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  const num = (k, t, ph) => `<label>${t}<input type="number" inputmode="decimal" data-k="${k}" placeholder="${ph}"></label>`;
  const ul = L => `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
  const wire = (el, go) => { el.addEventListener("input", go); el.addEventListener("change", go); go(); };
  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

  sjogrenscore(el, U) {
    el.innerHTML = `<h4>2016 ACR/EULAR primary Sjögren classification (Shiboski, via Merck)</h4><div class="checks">${chk("sym", "Entry: at least one symptom of dry eyes or dry mouth")}${chk("exc", "Exclusion present (head-neck radiotherapy, active hepatitis C, advanced HIV, sarcoidosis, amyloidosis, graft-versus-host disease, IgG4-related disease)")}</div><div class="checks" style="margin-top:8px">${chk("fs", "Labial gland focus score ≥ 1 (3 points)")}${chk("ro", "Anti-SSA (Ro) positive (3 points)")}${chk("oss", "Ocular staining score ≥ 5 in at least one eye (1 point)")}${chk("sch", "Schirmer ≤ 5 mm in 5 min in at least one eye (1 point)")}${chk("uwsf", "Unstimulated whole saliva flow ≤ 0.1 mL/min (1 point)")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const c = k => U.$(`[data-k=${k}]`, el).checked, out = U.$(".out", el);
      const s = (c("fs") ? 3 : 0) + (c("ro") ? 3 : 0) + (c("oss") ? 1 : 0) + (c("sch") ? 1 : 0) + (c("uwsf") ? 1 : 0);
      const L = [`Score: <b>${s}</b> of 9.`];
      if (c("exc")) L.push("An exclusion is present — the criteria cannot be applied; treat the other condition.");
      else if (!c("sym")) L.push("Entry criterion not met (no dry eye or dry mouth symptom) — the criteria do not apply; refer if systemic features suggest Sjögren.");
      else if (s >= 4) L.push("<b>Meets classification for primary Sjögren</b> (score ≥ 4). Screen organs (FBC, IgG, C3/C4, urine, creatinine, bicarbonate); eye and dental care; consider pilocarpine (BSR).");
      else L.push("Below 4 — does not classify. If anti-Ro is negative and suspicion remains, a lip biopsy can add 3 points (BSR).");
      if (c("fs") || c("ro")) L.push("Lymphoma watch: low C4, gland swelling, nodes, cryoglobulins, monoclonal band (BSR).");
      out.innerHTML = ul(L);
    };
    wire(el, go);
  },

  mumpsplan(el, U) {
    el.innerHTML = `<h4>Mumps: isolation and red flags (STG; CDC; Merck)</h4><div class="row">${sel("day", "Parotid swelling started", [["0", "Today"], ["1", "1 day ago"], ["2", "2 days ago"], ["3", "3 days ago"], ["4", "4 days ago"], ["5", "5 or more days ago"], ["n", "No parotid swelling"]])}${sel("who", "Patient", [["c", "Child before puberty"], ["m", "Male after puberty"], ["f", "Female after puberty"], ["p", "Pregnant woman"]])}</div><div class="checks" style="margin-top:8px">${chk("tes", "Testicular pain or swelling")}${chk("men", "Severe headache, neck stiffness, drowsiness or seizure")}${chk("abd", "Upper abdominal pain with vomiting")}${chk("ear", "New hearing loss")}${chk("pus", "Pus from the duct, very red one-sided gland")}${chk("vac", "Has had 2 doses of MMR")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, out = U.$(".out", el), d = g("day").value, w = g("who").value;
      const L = [];
      if (c("pus")) L.push("<b>Pus or very red one-sided gland</b> — think bacterial parotitis: antistaphylococcal antibiotic (see salivary gland page).");
      if (d === "n") L.push("No parotitis: mumps is still possible (other glands, meningitis, or silent). Confirm with buccal swab RT-PCR if it matters (CDC); isolate 5 days from the first symptom (Merck).");
      else if (d === "5") L.push("Isolation period over (5 days after swelling began) — may return to school or work if well (CDC; Merck).");
      else L.push(`<b>Isolate at home for ${5 - Number(d)} more day(s)</b> — until 5 days after the swelling began (CDC; Merck; STG).`);
      L.push("Supportive care: paracetamol or ibuprofen, fluids, soft food, avoid sour foods. No antibiotics unless secondary bacterial infection (STG).");
      if (c("tes")) L.push("<b>Orchitis</b>: rest, scrotal support, ice, analgesia; steroids do not help (Merck). Ultrasound if torsion is possible.");
      if (c("men")) L.push("<b>Possible meningitis/encephalitis</b> — urgent assessment; consider CSF.");
      if (c("abd")) L.push("<b>Possible pancreatitis</b> — amylase; IV fluids if vomiting (Merck).");
      if (c("ear")) L.push("<b>Hearing loss</b> — ENT/audiology referral.");
      if (w === "m" && !c("tes")) L.push("Warn: orchitis affects about 30% of unvaccinated and 6% of vaccinated post-pubertal males (CDC).");
      if (w === "p") L.push("Pregnant: MMR cannot be given in pregnancy (CDC); follow up with antenatal care.");
      L.push(c("vac") ? "Vaccinated people can still get mumps (two doses about 88% effective, CDC); usually milder." : "Unvaccinated: give MMR after recovery to household members who lack it (post-exposure MMR does not prevent this exposure, Merck).");
      out.innerHTML = ul(L);
    };
    wire(el, go);
  },

  haeplan(el, U) {
    el.innerHTML = `<h4>Angioedema: histamine or bradykinin? (WAO/EAACI; Merck)</h4><div class="checks">${chk("air", "Tongue, throat, voice or breathing involved")}${chk("hiv", "Hives (wheals) or itch")}${chk("ana", "Wheeze, low blood pressure or allergen exposure minutes before")}${chk("ace", "Taking an ACE inhibitor (e.g. enalapril)")}${chk("fam", "Family history of swellings or known HAE")}${chk("abd", "Recurrent colicky abdominal attacks")}${chk("rec", "Recurrent swellings lasting 1–3 days")}${chk("nor", "Previous attack did not respond to adrenaline, antihistamine or steroid")}${chk("spec", "C1-INH or icatibant available")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const c = k => U.$(`[data-k=${k}]`, el).checked, out = U.$(".out", el);
      const L = [];
      if (c("air")) L.push("<b>Airway at risk</b> — senior help now; prepare early intubation or surgical airway (WAO; Merck).");
      const hist = c("hiv") || c("ana");
      const brady = c("ace") || c("fam") || c("abd") || c("rec") || c("nor");
      if (hist && !brady) L.push("<b>Likely histamine (allergic) angioedema</b>: IM adrenaline if airway or circulation involved; antihistamine; steroid.");
      else if (brady && !hist) L.push("<b>Likely bradykinin angioedema</b> — adrenaline, antihistamines and steroids usually do not work (Merck).");
      else if (brady && hist) L.push("Mixed picture: give anaphylaxis treatment first (correct when unsure, WAO), but be ready to treat as bradykinin if no response.");
      else L.push("Not enough features: if unsure, treat as allergic first (WAO) and reassess.");
      if (brady) {
        L.push(c("spec") ? "Give <b>icatibant or IV C1-INH</b> early (WAO) — dose per product label." : "No specific drug: give <b>fresh frozen plasma</b> (solvent-detergent plasma preferred if available) (WAO; Merck).");
        L.push("Do not use tranexamic acid or danazol for the attack (WAO).");
      }
      if (c("ace")) L.push("<b>Stop the ACE inhibitor permanently</b>; switch class; test C4 and C1-INH (WAO).");
      if (c("fam") || c("rec") || c("abd")) L.push("Check <b>C4, C1-INH level and function</b> (C1q if adult onset); screen relatives (WAO; Merck).");
      out.innerHTML = ul(L);
    };
    wire(el, go);
  },

  meliplan(el, U) {
    el.innerHTML = `<h4>Melioidosis antibiotic plan (Dance consensus; Darwin; CDC)</h4><div class="row">${num("wt", "Weight (kg)", "e.g. 60")}${sel("sev", "Severity", [["ns", "Not in ICU"], ["icu", "Septic shock / ICU"]])}${sel("foc", "Main focus", [["pn1", "Pneumonia, one lobe"], ["pnm", "Pneumonia, several lobes or both lungs"], ["bac", "Bacteraemia, no focus"], ["skin", "Skin or soft tissue"], ["deep", "Liver, spleen or prostate abscess"], ["bone", "Bone or joint"], ["cns", "Brain or spinal cord"]])}</div><div class="checks" style="margin-top:8px">${chk("pbac", "Blood cultures still positive after 1 week")}${chk("kid", "Kidney impairment")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), out = U.$(".out", el), sev = g("sev").value, foc = g("foc").value;
      const raw = g("wt").value, w = Number(raw);
      if (raw === "" ) { out.innerHTML = "Enter the weight in kg (2–200)."; return; }
      if (!isFinite(w) || w < 2 || w > 200) { out.innerHTML = "<b>Check the weight</b> — enter a value between 2 and 200 kg."; return; }
      const L = [], child = w < 40;
      const mero = sev === "icu" || foc === "cns" || g("pbac").checked;
      if (mero) L.push(`<b>Meropenem</b> 25 mg/kg = <b>${Math.min(Math.round(w * 25), 1000)} mg</b> IV every 8 hours (max 1 g) (Dance; CDC).`);
      else L.push(`<b>Ceftazidime</b> 50 mg/kg = <b>${Math.min(Math.round(w * 50), 2000)} mg</b> IV every 8 hours (max 2 g) (Dance).`);
      if (["skin", "deep", "bone", "cns"].includes(foc)) L.push("<b>Add co-trimoxazole</b> (eradication dose below) during the IV phase for this focus (Dance; Sullivan; CDC).");
      const dur = { pn1: "at least 10–14 days (Dance); Darwin: 3 weeks if bacteraemic", pnm: "Darwin minimum 3 weeks, 4 weeks if bacteraemic (Sullivan)", bac: "at least 10–14 days (Dance)", skin: "at least 10–14 days (Dance)", deep: "often > 4 weeks; drain abscesses (Dance)", bone: "often > 4 weeks (Dance)", cns: "often > 4 weeks (Dance)" }[foc];
      L.push(`IV phase: ${dur}.`);
      let cot;
      if (child) cot = `for a child 8/40 mg/kg = <b>${Math.min(Math.round(w * 8), 320)}/${Math.min(Math.round(w * 40), 1600)} mg</b> every 12 hours (max 320/1600 mg); for an adult under 40 kg <b>one 960 mg tablet (or two 480 mg)</b> every 12 hours (Dance)`;
      else if (w <= 60) cot = "<b>three 480 mg tablets</b> every 12 hours (Dance)";
      else cot = "<b>two 960 mg tablets</b> every 12 hours (Dance)";
      L.push(`Eradication: co-trimoxazole ${cot}, with folic acid (CDC), for <b>at least 12 weeks</b>${["bone", "cns", "deep"].includes(foc) ? " — longer for this focus (Dance)" : ""}.`);
      L.push("If co-trimoxazole cannot be used: co-amoxiclav 20/5 mg/kg every 8 hours (Dance) or doxycycline (CDC).");
      if (g("kid").checked) L.push("<b>Kidney impairment</b>: adjust ceftazidime/meropenem and co-trimoxazole; monitor creatinine and potassium.");
      out.innerHTML = ul(L);
    };
    wire(el, go);
  },

  salivaryplan(el, U) {
    el.innerHTML = `<h4>Salivary swelling sorter (Merck; Koch; ESMO)</h4><div class="row">${sel("gl", "Gland", [["p", "Parotid (in front of the ear)"], ["s", "Submandibular (under the jaw)"]])}${sel("pat", "Pattern", [["meal", "Swells with meals, settles in hours"], ["acute", "Acute, hot, painful"], ["lump", "Persistent lump"], ["bil", "Both sides, with fever, contacts"], ["rec", "Repeated episodes in a child"]])}</div><div class="checks" style="margin-top:8px">${chk("pus", "Pus from the duct")}${chk("fl", "Soft fluctuant area")}${chk("red", "Rapid growth, pain, fixation, facial weakness or neck nodes")}${chk("mrsa", "Nursing-home resident or known MRSA")}${chk("dry", "Dry eyes and dry mouth")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, out = U.$(".out", el), gl = g("gl").value, p = g("pat").value;
      const L = [];
      if (p === "meal") L.push(`<b>Likely salivary stone</b>${gl === "s" ? " (submandibular — about 80% of stones)" : ""}. Ultrasound; hydration, massage, sialagogues every 2–3 hours; ENT for sialendoscopy if it persists (Merck; Koch).`);
      if (p === "acute" || c("pus")) L.push(`<b>Acute bacterial sialadenitis</b>: fluids, warm compress, massage; cloxacillin or cefalexin${c("mrsa") ? "; <b>vancomycin</b> for MRSA risk" : ""} (Merck). Pus for culture.`);
      if (c("fl")) L.push("<b>Possible abscess</b> — ultrasound and drainage (Merck).");
      if (p === "lump") L.push("<b>Persistent lump</b>: ultrasound-guided fine-needle aspiration; MRI if malignant features; ENT referral. No open biopsy (ESMO).");
      if (c("red")) L.push("<b>Red flags for cancer</b> — urgent head-and-neck referral (Merck; ESMO).");
      if (p === "bil") L.push("<b>Likely mumps</b> — isolate 5 days; supportive care (see mumps page).");
      if (p === "rec") L.push("<b>Juvenile recurrent parotitis</b> (ages 4–6 commonest; usually settles by puberty) — ultrasound; exclude Sjögren if persistent (Merck).");
      if (c("dry")) L.push("Dry eyes and mouth: check anti-Ro — Sjögren (see Sjögren page).");
      out.innerHTML = ul(L);
    };
    wire(el, go);
  }
  });
})();
