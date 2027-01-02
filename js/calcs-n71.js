/* New-disease batch N-71 calculators (6 Dec 2026, session f75a768b). File: js/calcs-n71.js
   Calcs: added per page (see each method header). */
(function () {
  const sel = (k, t, o) => `<label>${t}<select data-k="${k}">${o.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>`;
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

  oraltnm(el, U) {
    el.innerHTML = `<h4>AJCC 8 lip and oral cavity cancer stage (via Merck 2024)</h4><div class="row"><label>Tumour size (cm)<input type="number" data-k="sz" min="0" max="15" step="0.1"></label><label>Depth of invasion (mm)<input type="number" data-k="doi" min="0" max="60" step="0.5"></label>${sel("n", "Nodes", [["0", "N0 — none"], ["1", "N1 — single ipsilateral ≤ 3 cm, no ENE"], ["2", "N2 — single ipsilateral 3–6 cm, or multiple/bilateral/contralateral ≤ 6 cm, no ENE"], ["3", "N3 — node > 6 cm, or any extranodal extension"]])}${sel("m", "Metastasis", [["0", "M0"], ["1", "M1 — distant"]])}</div><div class="checks">${chk("t4a", "Invades adjacent structures: through mandible/maxilla cortex, maxillary sinus, facial skin (lip: inferior alveolar nerve, floor of mouth, chin/nose skin)")}${chk("t4b", "Invades masticator space, pterygoid plates, skull base or encases internal carotid")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, out = U.$(".out", el), L = [];
      const sz = parseFloat(g("sz").value), d = parseFloat(g("doi").value), n = +g("n").value, m = +g("m").value;
      let T = "";
      if (c("t4b")) T = "T4b"; else if (c("t4a")) T = "T4a";
      else if (!isNaN(sz) && !isNaN(d)) T = sz <= 2 ? (d <= 5 ? "T1" : "T2") : sz <= 4 ? (d <= 10 ? "T2" : "T3") : (d <= 10 ? "T3" : "T4a");
      if (!T) { out.innerHTML = "Enter size and depth of invasion (or tick T4 features)."; return; }
      const st = m ? "IVC" : (T === "T4b" || n === 3) ? "IVB" : (T === "T4a" || n === 2) ? "IVA" : (T === "T3" || n === 1) ? "III" : T === "T2" ? "II" : "I";
      L.push(`<b>${T} N${n} M${m} → stage ${st}</b>`);
      if (!isNaN(d) && d > 3.5 && !m) L.push("Depth of invasion > ~3.5 mm: neck dissection usually advised (nodal risk > 15–20%).");
      if (st === "I" || st === "II") L.push("Early stage: surgery (preferred over primary RT — osteoradionecrosis risk).");
      else if (st !== "IVC") L.push("Advanced: surgery + neck dissection + postoperative RT or chemoradiation (tumour board).");
      else L.push("Distant metastasis: palliative systemic therapy and symptom care.");
      L.push("Dental assessment and treatment before any radiotherapy. Staging needs pathology and imaging — this is a guide.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  ophtnm(el, U) {
    el.innerHTML = `<h4>AJCC 8 oropharyngeal cancer stage (via Merck 2024)</h4><div class="row">${sel("p16", "p16 / HPV", [["pos", "p16 positive (HPV)"], ["neg", "p16 negative"]])}${sel("t", "T", [["0", "T0 — no primary found"], ["1", "T1 ≤ 2 cm"], ["2", "T2 > 2–4 cm"], ["3", "T3 > 4 cm or lingual epiglottis"], ["4a", "T4 / T4a — larynx, extrinsic tongue muscle, medial pterygoid, hard palate, mandible"], ["4b", "T4b — lateral pterygoid, pterygoid plates, lateral nasopharynx, skull base, carotid (p16−)"]])}${sel("n", "Nodes", [["0", "None"], ["1", "p16+: ≤ 4 nodes | p16−: N1 one ipsilateral ≤ 3 cm, no ENE"], ["2", "p16+: > 4 nodes | p16−: N2"], ["3", "p16−: N3 (> 6 cm or ENE as defined)"]])}${sel("m", "M", [["0", "M0"], ["1", "M1"]])}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), out = U.$(".out", el), L = [];
      const p = g("p16").value, t = g("t").value, n = +g("n").value, m = +g("m").value;
      let st;
      if (p === "pos") {
        const nn = Math.min(n, 2), T = t === "4b" ? "4a" : t;
        if (m) st = "IV"; else if (nn === 2) st = (T === "3" || T === "4a") ? "III" : "II"; else st = (T === "3" || T === "4a") ? "II" : "I";
        L.push(`<b>p16+ pathologic: T${T === "4a" ? "4" : T} pN${nn} M${m} → stage ${st}</b>`);
        if (n === 3) L.push("pN3 does not exist for p16+ pathologic staging — counted as pN2 (> 4 nodes).");
        if (t === "4b") L.push("p16+ staging has a single T4 category.");
      } else {
        if (t === "0") { out.innerHTML = "T0 applies to p16+ staging; for p16− choose T1–T4b."; return; }
        if (m) st = "IVC"; else if (t === "4b" || n === 3) st = "IVB"; else if (t === "4a" || n === 2) st = "IVA"; else if (t === "3" || n === 1) st = "III"; else st = t === "2" ? "II" : "I";
        L.push(`<b>p16−: T${t} N${n} M${m} → stage ${st}</b>`);
      }
      L.push("Neck nodes are treated in all oropharyngeal cancers (lymphatic-rich site). Treatment does not yet differ by HPV status.");
      L.push("Dental assessment before radiotherapy. Staging requires pathology and imaging — this is a guide.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  osmfstage(el, U) {
    el.innerHTML = `<h4>OSMF clinical and functional stage (More 2012)</h4><div class="row"><label>Interincisal opening (mm)<input type="number" data-k="mm" min="0" max="70" step="1"></label>${sel("s", "Clinical findings", [["1", "Stomatitis and/or blanching only"], ["2", "Palpable bands in buccal mucosa and/or oropharynx"], ["3", "Bands there and in other parts of the mouth"]])}</div><div class="checks">${chk("opmd", "Leukoplakia or erythroplakia present")}${chk("ca", "Oral cancer confirmed / suspicious ulcer or growth")}${chk("tob", "Still chewing areca nut or tobacco")}${chk("def", "Anaemia or iron/B12/folate deficiency")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, out = U.$(".out", el), L = [];
      const mm = parseFloat(g("mm").value), s = g("s").value;
      const S = c("ca") ? "S4b" : c("opmd") ? "S4a" : "S" + s;
      const M = isNaN(mm) ? "M?" : mm >= 35 ? "M1" : mm >= 25 ? "M2" : mm >= 15 ? "M3" : "M4";
      L.push(`<b>${S} ${M}</b>` + (isNaN(mm) ? " — measure opening between upper and lower incisors." : ""));
      if (c("ca") || c("opmd")) L.push("<b>Biopsy and refer</b> to oral surgeon/oncology" + (c("ca") ? " urgently" : "") + ".");
      L.push("Stop areca nut in every form (doma, supari, gutkha), tobacco and alcohol" + (c("tob") ? " — <b>still using: this is the priority</b>" : "") + ".");
      L.push("Daily mouth-opening exercises; avoid chillies while symptomatic.");
      if (M === "M3" || M === "M4") L.push("Opening < 25 mm: oral surgeon — intralesional therapy or surgical release, then long-term physiotherapy; plan airway for any anaesthesia.");
      else if (s !== "1" || M === "M2") L.push("Dentist/oral medicine: consider intralesional steroid ± hyaluronidase or other trial therapies.");
      if (c("def")) L.push("Correct iron, folate, B12 deficiency (STG: vitamins A, C and iron).");
      L.push("Lifelong review: measure opening and check for white/red patches each visit (transformation 2–9%).");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  jawlesion(el, U) {
    const F = [["mob", "Unexplained tooth mobility (no gum disease)"], ["numb", "Numb lip or chin"], ["fast", "Rapid growth or severe bone pain"], ["ulc", "Overlying ulcer / gum growth"], ["sock", "Non-healing extraction socket"], ["dead", "Adjacent tooth carious, dead or root-filled"], ["unerup", "Missing/unerupted tooth in the area"], ["multi", "Multilocular 'soap-bubble' radiolucency"], ["post", "Posterior mandible / ramus"], ["mid", "Hard bony midline palate or inner mandible, smooth mucosa"], ["oste", "Multiple bony jaw lumps"], ["infect", "Pus, fever, tender swelling"], ["arb", "On bisphosphonate/denosumab"]];
    el.innerHTML = `<h4>Jaw swelling triage (Merck 2024–26)</h4><div class="row"><label>Age (years)<input type="number" data-k="age" min="0" max="100" step="1"></label></div><div class="checks">${F.map(([k, t]) => chk(k, t)).join("")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, out = U.$(".out", el), L = [];
      const age = parseFloat(g("age").value);
      const red = ["mob", "numb", "fast", "ulc"].filter(c);
      if (red.length) L.push("<b>Red flags — urgent CT and biopsy</b>: possible SCC invading bone, sarcoma, myeloma or metastasis" + (!isNaN(age) && age > 50 ? " (age > 50: metastasis/myeloma more likely)" : "") + ".");
      if (c("sock")) L.push(c("arb") ? "Non-healing socket on antiresorptive: osteonecrosis vs tumour — oral surgeon." : "Non-healing socket: biopsy — exclude malignancy.");
      if (c("infect")) L.push("Infected: treat abscess (drain, antibiotics, treat tooth) then re-image.");
      if (c("mid") && !red.length) L.push("Torus — benign; leave unless it obstructs dentures or function.");
      if (c("oste")) L.push("Multiple osteomas: consider Gardner syndrome — colonoscopy.");
      if (c("multi")) L.push("Multilocular radiolucency" + (c("post") ? " in posterior mandible" : "") + ": ameloblastoma or keratocyst — biopsy; wide excision if ameloblastoma.");
      if (c("dead") && !c("multi")) L.push("Lesion at apex of a dead tooth: radicular cyst likely — root canal or extraction plus removal; send tissue for histology.");
      if (c("unerup") && !c("multi")) L.push("Around an unerupted tooth: dentigerous cyst or odontoma" + (!isNaN(age) && age < 20 ? " (common in children/teens)" : "") + " — dental surgeon; histology.");
      if (!L.length) L.push("Tick findings. Get a panoramic radiograph; most jaw lesions need histology.");
      else L.push("Always send removed tissue for histology (keratocyst, ameloblastoma recur).");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  lamaxdose(el, U) {
    el.innerHTML = `<h4>Dental local anaesthetic maximum dose (Bhutan formulary limits; adrenaline limits from Merck 2025)</h4><div class="row"><label>Weight (kg)<input type="number" data-k="wt" min="3" max="200" step="0.5"></label>${sel("ag", "Agent", [["la", "Lidocaine 2% + adrenaline"], ["l", "Lidocaine 2% plain"], ["b", "Bupivacaine 0.5% plain"]])}${sel("ad", "Adrenaline strength", [["80000", "1:80,000 (Bhutan NEML cartridge)"], ["100000", "1:100,000"], ["200000", "1:200,000"]])}<label>Cartridge volume (mL, optional)<input type="number" data-k="cv" min="0.5" max="5" step="0.1"></label><label>Already given (mL)<input type="number" data-k="giv" min="0" max="50" step="0.1"></label></div><div class="checks">${chk("card", "Cardiac disease")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, out = U.$(".out", el), L = [];
      const wt = parseFloat(g("wt").value), ag = g("ag").value, ad = +g("ad").value, cv = parseFloat(g("cv").value), giv = parseFloat(g("giv").value) || 0;
      if (isNaN(wt)) { out.innerHTML = "Enter weight."; return; }
      if (wt < 3 || wt > 200 || giv < 0) { out.innerHTML = "Check the numbers: weight 3 to 200 kg, and no minus values."; return; }
      const P = { la: [7, 500, 20, "lidocaine with adrenaline"], l: [3, 200, 20, "lidocaine plain"], b: [2, 150, 5, "bupivacaine plain"] }[ag];
      const mg = Math.min(P[0] * wt, P[1]), ml = mg / P[2];
      L.push(`<b>Maximum ${P[3]}: ${mg.toFixed(0)} mg = ${ml.toFixed(1)} mL</b> (${P[0]} mg/kg, ceiling ${P[1]} mg; ${P[2]} mg/mL).` + (cv > 0 ? ` ≈ ${(ml / cv).toFixed(1)} cartridges of ${cv} mL.` : ""));
      let lim = ml;
      if (ag === "la") {
        const adPerMl = 1000 / ad; // mg per mL
        if (c("card")) { const cm = 0.035 / adPerMl; lim = Math.min(lim, cm); L.push(`<b>Cardiac: adrenaline ≤ 0.035 mg (Merck: 3.5 mL of 1:100,000) → ≤ ${cm.toFixed(1)} mL at 1:${ad.toLocaleString()}</b>; otherwise use plain anaesthetic. (Systemic chapter allows up to 0.04 mg.)`); }
        else { const hm = 0.2 / adPerMl; lim = Math.min(lim, hm); L.push(`Adrenaline content ${(adPerMl).toFixed(4)} mg/mL; healthy adult ceiling 0.2 mg per visit = ${hm.toFixed(1)} mL.`); }
      } else if (c("card")) L.push("Plain solution — appropriate for cardiac patients.");
      if (giv) { const rem = lim - giv; L.push(rem > 0 ? `Remaining allowance: ${rem.toFixed(1)} mL.` : "<b>Maximum reached — give no more.</b>"); }
      L.push("Include topical anaesthetic in your total; aspirate before every injection; watch for perioral tingling, tinnitus, drowsiness, seizures, arrhythmia.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }

  });
})();
