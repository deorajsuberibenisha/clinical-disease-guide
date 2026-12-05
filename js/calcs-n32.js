/* New-disease batch N-32 calculators (5 Dec 2026, session f75a768b). File: js/calcs-n32.js
   Calcs: added per page (see each method header). */
(function () {
  const sel = (k, t, o) => `<label>${t}<select data-k="${k}">${o.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>`;
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

  factordose(el, U) {
    el.innerHTML = `<h4>Factor VIII / IX dose and desmopressin (Merck 2025–26)</h4><div class="row">${sel("ty", "Disorder", [["a", "Haemophilia A (factor VIII)"], ["b", "Haemophilia B (factor IX)"]])}<label>Weight (kg)<input type="number" data-k="wt" min="1" max="200" step="0.1"></label><label>Baseline factor level (%)<input type="number" data-k="base" min="0" max="100" step="1" value="0"></label>${sel("tg", "Situation / target", [["50", "Dental extraction, early joint bleed — 50%"], ["80", "Severe joint or muscle bleed — 50–80% (calc 80%)"], ["100", "Major surgery, head/life-threatening bleed — 100%"]])}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), out = U.$(".out", el), L = [];
      const w = +g("wt").value, b = +g("base").value || 0, t = +g("tg").value, A = g("ty").value === "a";
      if (!w) { out.innerHTML = "Enter weight."; return; }
      const rise = Math.max(0, t - b), u = A ? w * rise / 2 : w * rise;
      L.push(`Raise ${b}% → ${t}%: <b>${Math.round(u)} units</b> factor ${A ? "VIII (1 unit/kg ≈ +2%)" : "IX (1 unit/kg ≈ +1%)"} — round to whole vials.`);
      L.push(A ? "Repeat every 8–12 h to keep trough at target." : "Repeat every 12–24 h; subsequent doses can be ~25% lower than this first dose.");
      if (t === 100) L.push("Head injury/serious bleed: give <b>before</b> CT. Then 50–80% troughs 7–14 days (ICH: 100% for 7 days, taper to day 21, then lifelong prophylaxis).");
      if (A) L.push(`No concentrate: cryoprecipitate ≈ 80 units FVIII per unit → about ${Math.ceil(u / 80)} units (emergency only).`); else L.push("No concentrate: fresh frozen plasma (contains IX) — volume limits make full correction difficult; refer.");
      if (A && b >= 5) L.push(`Mild haemophilia A (≥ 5%), known responder: desmopressin 0.3 mcg/kg IV = <b>${(w * 0.3).toFixed(1)} mcg</b> in 50 mL saline over 15–30 min; watch sodium.`);
      L.push("Add tranexamic acid for mouth/dental bleeding. No IM injections, no NSAIDs.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  g6pdcheck(el, U) {
    el.innerHTML = `<h4>G6PD: is this drug safe, and primaquine dose (Merck 2026; Bhutan IMNCI 2024 / malaria guideline)</h4><div class="row">${sel("st", "G6PD status", [["u", "Unknown / not tested"], ["n", "Normal"], ["d", "Deficient"]])}${sel("dr", "Planned drug", [["", "—"], ["pqv", "Primaquine — vivax radical cure"], ["pqf", "Primaquine — single low dose (falciparum)"], ["dap", "Dapsone"], ["sul", "Co-trimoxazole / sulfonamide"], ["nit", "Nitrofurantoin / nalidixic acid"], ["mb", "Methylene blue"], ["ras", "Rasburicase"]])}<label>Weight (kg)<input type="number" data-k="wt" min="2" max="150" step="0.1"></label></div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), out = U.$(".out", el), L = [];
      const s = g("st").value, d = g("dr").value, w = +g("wt").value || 0, mg = x => w ? ` = <b>${(w * x).toFixed(1)} mg</b>` : "";
      if (!d) L.push("Choose a drug.");
      if (d === "pqf") L.push("Single low-dose primaquine 0.25 mg/kg" + mg(0.25) + " — may be given without G6PD testing.");
      if (d === "pqv") {
        if (s === "n") L.push("Primaquine 0.5 mg/kg daily × 7 days" + mg(0.5) + " (adult max about 30 mg/day), with food.");
        if (s === "d") L.push("<b>Deficient:</b> primaquine 0.75 mg/kg once weekly × 8 weeks" + mg(0.75) + ", supervised; stop for dark urine, pallor, breathlessness.");
        if (s === "u") L.push("<b>Test G6PD first.</b> If no test available: individual risk–benefit decision, close supervision, stop for dark urine/jaundice/pallor.");
        L.push("No primaquine in pregnancy or when breastfeeding an infant under 6 months.");
      }
      const ox = { dap: "Dapsone", sul: "Sulfonamides", nit: "Nitrofurantoin/nalidixic acid", mb: "Methylene blue", ras: "Rasburicase" };
      if (ox[d]) {
        if (d === "ras" || d === "mb") L.push(`<b>${ox[d]}: ${s === "d" ? "contraindicated" : "check G6PD first in high-risk patients"}</b>${d === "mb" ? " — methylene blue can cause severe haemolysis; specialist advice" : ""}.`);
        else L.push(s === "d" ? `<b>${ox[d]}: oxidant — avoid; choose an alternative.</b>` : s === "u" ? `${ox[d]} is an oxidant trigger — test G6PD where possible, warn about dark urine.` : `${ox[d]}: G6PD normal — usual precautions.`);
      }
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  pubertycheck(el, U) {
    el.innerHTML = `<h4>Is puberty early, late or normal? (Merck 2026)</h4><div class="row">${sel("sx", "Sex", [["f", "Girl"], ["m", "Boy"]])}<label>Age (years)<input type="number" data-k="age" min="0" max="20" step="0.1"></label></div><div class="checks">${chk("gon", "Breast development (girl) / testes ≥ 4 mL (boy)")}${chk("hair", "Pubic/axillary hair, body odour or acne")}${chk("men", "Periods started (girl)")}${chk("fast", "Rapid progression or growth spurt / bone age advanced")}${chk("neuro", "Headache, visual change, seizures, café-au-lait spots")}${chk("vir", "Virilisation in a girl / virilisation with small testes in a boy")}${chk("chron", "Chronic disease, undernutrition, heavy exercise, eating concerns")}${chk("anos", "Poor sense of smell")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, out = U.$(".out", el), L = [];
      const f = g("sx").value === "f", a = g("age").value === "" ? null : +g("age").value;
      if (a === null) { out.innerHTML = "Enter age."; return; }
      const early = f ? 8 : 9;
      if (c("neuro")) L.push("<b>Neurological signs: urgent referral and brain MRI.</b>");
      if (c("vir")) L.push("<b>Discordant virilisation → peripheral cause</b> (CAH, adrenal/gonadal tumour, exogenous testosterone): 17-OH progesterone, DHEA-S, testosterone, ultrasound — specialist.");
      if (c("gon") && a < early) {
        if (f && a >= 7 && !c("fast")) L.push("Girl 7–8 with early breast development and no rapid progression: may be a normal variant — re-examine with height in 4–6 months.");
        else if (f && a < 2 && !c("fast")) L.push("Girl under 2 with breast buds only: likely premature thelarche — watch.");
        else L.push(`<b>Early puberty (before ${early}).</b> Bone age, morning ultrasensitive LH + ${f ? "oestradiol" : "testosterone"}; ` + (!f || a < 6 ? "<b>brain MRI</b> (boys and girls under 6 have more brain causes); " : "") + "refer paediatric endocrinology — GnRH agonist if progressive central puberty.");
      } else if (c("hair") && !c("gon") && a < early) L.push("Hair/odour without breast/testicular change: likely premature adrenarche — bone age; watch if not advanced.");
      const lateG = f ? (!c("gon") && a >= 13) || (!c("men") && a >= 15) : (!c("gon") && a >= 14);
      if (lateG) L.push(`<b>Delayed puberty.</b> TSH/T4, FBC, creatinine, tTG, CRP; morning LH, FSH, ${f ? "oestradiol" : "testosterone"}; bone age. FSH > 20 IU/L → karyotype (${f ? "Turner" : "Klinefelter"}).` + (c("anos") ? " Poor smell: think Kallmann — pituitary MRI." : "") + (c("chron") ? " Treat chronic disease/undernutrition first." : "") + (!f ? " Constitutional delay: low-dose testosterone 4–6 months if distressed." : ""));
      if (!L.length) L.push("Timing appears within the usual range — plot height and recheck at routine visits.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  cobb(el, U) {
    el.innerHTML = `<h4>Scoliosis: Cobb angle severity and next step (Merck 2026)</h4><div class="row"><label>Cobb angle (°)<input type="number" data-k="cobb" min="0" max="120" step="1"></label>${sel("gr", "Growth remaining", [["y", "Still growing (pre/early puberty)"], ["n", "Skeletally mature"]])}</div><div class="checks">${chk("pain", "Significant pain or night pain")}${chk("neuro", "Neurological signs, or onset under 10 years, or left thoracic curve")}${chk("prog", "Curve progressing on repeat X-ray")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, out = U.$(".out", el), L = [];
      const v = g("cobb").value === "" ? null : +g("cobb").value, grow = g("gr").value === "y";
      if (c("pain") || c("neuro")) L.push("<b>Atypical features: not presumed idiopathic</b> — MRI spine, ESR; exclude TB, tumour, neuromuscular cause.");
      if (v === null) L.push("Enter the Cobb angle from a standing PA/AP X-ray.");
      else if (v <= 10) L.push(`${v}°: below the clinically significant threshold (> 10°) — re-examine during growth.`);
      else if (v < 20) L.push(`<b>Mild (${v}°)</b>: observe with repeat examination/X-ray${grow ? " during growth" : ""}.`);
      else if (v <= 40) L.push(`<b>Moderate (${v}°)</b>: ${grow ? "orthopaedic referral for bracing and physiotherapy to stop progression" : "orthopaedic review; physiotherapy; monitor"}.`);
      else L.push(`<b>Severe (${v}°)</b>: orthopaedic/spinal surgical referral — fusion may be needed.`);
      if (c("prog")) L.push("Progressing curve: prompt orthopaedic referral.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  lymphcheck(el, U) {
    el.innerHTML = `<h4>Lymphoedema and filariasis: cause, drug doses, care (Merck 2026; Bhutan STG)</h4><div class="checks">${chk("end", "Lived/worked in a filariasis-endemic area")}${chk("att", "Recurrent attacks of fever with painful red swelling")}${chk("mf", "Microfilariae on night blood or positive antigen test")}${chk("hyd", "Hydrocele or milky urine")}${chk("surg", "Previous node surgery/radiotherapy, cancer, venous disease or immobility")}${chk("stem", "Stemmer sign positive / skin folds, hyperkeratosis")}${chk("preg", "Pregnant or child under 8")}</div><div class="row"><label>Weight (kg)<input type="number" data-k="wt" min="3" max="200" step="0.5"></label></div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, out = U.$(".out", el), L = [];
      const w = +g("wt").value || 0;
      const fil = c("mf") || (c("end") && (c("att") || c("hyd")));
      if (fil) {
        L.push(c("mf") ? "<b>Lymphatic filariasis confirmed.</b>" : "<b>Possible lymphatic filariasis</b> — night blood concentrate or antigen test.");
        L.push("DEC 6 mg/kg once" + (w ? ` = <b>${Math.round(w * 6)} mg</b>` : "") + " (or 2 mg/kg three times daily × 12 days" + (w ? ` = ${Math.round(w * 2)} mg per dose` : "") + "); or albendazole 400 mg + ivermectin 200 mcg/kg where onchocerciasis is co-endemic.");
        L.push(c("preg") ? "Doxycycline: avoid in pregnancy and young children." : "Add doxycycline 200 mg/day for 4–6 weeks (adult) — kills adult worms and improves lymphoedema.");
      } else if (c("surg")) L.push("Lymphoedema likely secondary (surgery, cancer, venous, immobility) — exclude recurrence of cancer/DVT as appropriate.");
      if (c("att")) L.push("Acute attack: rest, elevate, cool, paracetamol; antibiotics for bacterial infection.");
      if (c("stem") || c("surg") || fil) L.push("Lifelong care: daily washing and drying (toe webs), emollient, treat fungus, exercise, elevation, massage and compression.");
      if (!L.length) L.push("Tick the findings.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }

  });
})();
