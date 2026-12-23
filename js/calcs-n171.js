/* Calculators for batch N-171 (23 Dec 2026): cvccheck, etco2check, ncscheck, fdcheck, phpcheck.
   Sources as named on each page: NICE TA49 / PMC CVC reviews; AHA-based capnography summaries (LA County, QAS);
   GBS electrodiagnosis (PMC/IGOS) with general NCS patterns; FD/MAS consensus 2019; PHP consensus 2018. */
(function () {
  const sel = (k, t, o) => `<label>${t}<select data-k="${k}">${o.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>`;
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  const num = (k, t, ph) => `<label>${t}<input type="number" inputmode="decimal" data-k="${k}" placeholder="${ph}"></label>`;
  const ul = L => `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
  const wire = (el, go) => { el.addEventListener("input", go); el.addEventListener("change", go); go(); };
  const V = (el, U) => k => parseFloat(U.$(`[data-k=${k}]`, el).value);
  const G = (el, U) => k => U.$(`[data-k=${k}]`, el).checked;

  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

    cvccheck(el, U) {
      el.innerHTML = `<h4>Central line safety checklist</h4>
<div class="row">${sel("site", "Site", [["ij", "Internal jugular"], ["sc", "Subclavian"], ["fe", "Femoral"], ["pi", "PICC"]])}${num("plt", "Platelets (×10⁹/L)", "e.g. 150")}${num("inr", "INR", "e.g. 1.1")}${num("days", "Days line in place", "e.g. 3")}</div>
<div class="checks">${chk("us", "Real-time ultrasound used")}${chk("bar", "Full barrier precautions + chlorhexidine-alcohol")}${chk("wirev", "Wire confirmed in vein before dilation")}${chk("wireo", "Guidewire retrieved and counted")}${chk("tip", "Tip position confirmed")}${chk("ptx", "Pneumothorax excluded")}${chk("needed", "Line still needed today")}${chk("fever", "Fever or site redness")}${chk("dyspn", "New breathlessness / chest pain")}${chk("puls", "Pulsatile bright blood / arterial pressure")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el), v = V(el, U), g = G(el, U);
      const go = () => {
        const site = U.$("[data-k=site]", el).value, p = v("plt"), inr = v("inr"), d = v("days"), L = [];
        if ((!isNaN(p) && (p < 0 || p > 2000)) || (!isNaN(inr) && (inr < 0.5 || inr > 15)) || (!isNaN(d) && (d < 0 || d > 365))) { out.innerHTML = ul(["Check values."]); return; }
        if (g("puls")) L.push("<b>Possible arterial cannulation</b>: if dilator/catheter in artery, leave in place and call vascular surgery/IR; if needle only, remove and compress.");
        if (g("dyspn") && site !== "fe") L.push("<b>New breathlessness: exclude pneumothorax</b> (US/CXR), air embolism, haemothorax, arrhythmia.");
        if (((!isNaN(p) && p < 50) || (!isNaN(inr) && inr > 1.5)) && site === "sc") L.push("Coagulopathy/thrombocytopenia: avoid subclavian (non-compressible) — use IJ or femoral with ultrasound.");
        const miss = [];
        if (!g("us") && site !== "fe") miss.push("real-time ultrasound (NICE preferred for IJ)");
        if (!g("bar")) miss.push("full barrier + chlorhexidine-alcohol");
        if (!g("wirev")) miss.push("confirm wire in vein before dilating");
        if (!g("wireo")) miss.push("retrieve and count guidewire");
        if (!g("tip") && site !== "fe") miss.push("confirm tip position");
        if (!g("ptx") && (site === "ij" || site === "sc")) miss.push("exclude pneumothorax");
        L.push(miss.length ? `Outstanding safety steps: ${miss.join("; ")}.` : "Insertion safety steps complete.");
        if (!g("needed")) L.push("<b>Line no longer needed — remove</b> (head-down, exhale/Valsalva, occlusive dressing).");
        if (g("fever")) L.push("Fever/site redness: blood cultures from line and periphery; consider CRBSI — see central line infection.");
        if (site === "fe" && !isNaN(d) && d > 2) L.push("Femoral line &gt; 48 h: higher infection/thrombosis risk — resite if still needed.");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    etco2check(el, U) {
      el.innerHTML = `<h4>EtCO2 interpreter</h4>
<div class="row">${num("et", "EtCO2 (mmHg)", "e.g. 38")}${sel("ctx", "Context", [["int", "Just intubated"], ["cpr", "During CPR"], ["sed", "Procedural sedation"], ["vent", "Ventilated patient"]])}</div>
<div class="checks">${chk("flat", "No waveform / flat trace")}${chk("shark", "Shark-fin (sloping) upstroke")}${chk("rise", "Sudden rise")}${chk("fall", "Sudden fall")}${chk("base", "Baseline not returning to zero")}${chk("kpa", "Value entered in kPa")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el), v = V(el, U), g = G(el, U);
      const go = () => {
        let e = v("et"); const ctx = U.$("[data-k=ctx]", el).value, L = [];
        if (!isNaN(e) && g("kpa")) e = e * 7.5;
        if (!isNaN(e) && (e < 0 || e > 150)) { out.innerHTML = ul(["Check values."]); return; }
        if (g("flat") || (!isNaN(e) && e < 3 && ctx !== "cpr")) {
          if (ctx === "int") L.push("<b>No CO2 after intubation: oesophageal tube until proven otherwise — remove/re-laryngoscope</b> (also check disconnection, sensor).");
          else if (ctx === "cpr") L.push("Flat trace in CPR: check tube position, disconnection, sampling line; very low output.");
          else L.push("<b>Flat trace: apnoea, airway obstruction, disconnection or dislodgement</b> — check patient first.");
        }
        if (!isNaN(e) && !g("flat")) {
          if (ctx === "cpr") {
            if (e < 10) L.push(`EtCO2 ${Math.round(e)} in CPR: <b>poor perfusion — improve compressions</b> (depth, rate, change compressor).`);
            else L.push(`EtCO2 ${Math.round(e)} in CPR: adequate compressions.`);
            if (g("rise") || e >= 35) L.push("<b>Sudden rise / ≥ 35 mmHg: possible ROSC</b> — pulse and rhythm check.");
          } else {
            if (e > 45) L.push(`EtCO2 ${Math.round(e)}: <b>hypoventilation/hypercapnia</b>${ctx === "sed" ? " — stimulate, airway manoeuvres, reduce sedation, consider reversal (naloxone)" : " — increase ventilation if appropriate"}.`);
            else if (e < 30) L.push(`EtCO2 ${Math.round(e)}: low — hyperventilation, low cardiac output, PE, metabolic acidosis, leak.`);
            else L.push(`EtCO2 ${Math.round(e)}: normal range (35–45; 30–35 borderline).`);
          }
        }
        if (g("shark")) L.push("Shark-fin waveform: <b>bronchospasm/obstructive airway</b> — bronchodilator, check tube kinking/secretions.");
        if (g("fall") && ctx !== "cpr") L.push("Sudden fall: dislodgement, obstruction, cardiac arrest or massive PE — assess immediately.");
        if (g("base")) L.push("Raised baseline: rebreathing (exhausted CO2 absorber, valve fault).");
        if (!L.length) L.push("Enter EtCO2 and context.");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    ncscheck(el, U) {
      el.innerHTML = `<h4>NCS/EMG pattern interpreter</h4>
<div class="checks">${chk("lowamp", "Low CMAP/SNAP amplitudes")}${chk("slow", "Marked conduction slowing / prolonged latencies")}${chk("block", "Conduction block / temporal dispersion")}${chk("sens", "Sensory nerves abnormal")}${chk("snapn", "SNAPs normal in weak/numb area")}${chk("focal", "Slowing only at an entrapment site")}${chk("fib", "EMG fibrillations / positive sharp waves")}${chk("fasc", "Widespread fasciculations, multiple regions")}${chk("smallmup", "Small polyphasic MUPs, early recruitment")}${chk("decr", "Decrement on repetitive stimulation")}${chk("sural", "Sural sparing (normal sural, abnormal median/ulnar SNAP)")}${chk("acute", "Acute onset (&lt; 4 weeks)")}${chk("early", "Study within first week of symptoms")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el), g = G(el, U);
      const go = () => {
        const L = [];
        if (g("decr")) L.push("<b>Neuromuscular junction disorder</b> (decrement): myasthenia gravis — AChR/MuSK antibodies; increment after exercise suggests Lambert–Eaton.");
        if (g("smallmup")) L.push("<b>Myopathic pattern</b>: myositis, muscular dystrophy, endocrine/drug myopathy — CK, MRI, biopsy.");
        if (g("fasc") && g("fib") && !g("sens")) L.push("<b>Widespread denervation with normal sensory: anterior horn cell disease</b> — consider MND (neurology).");
        if (g("focal")) L.push("<b>Focal entrapment</b> (e.g. median at wrist, ulnar at elbow).");
        if (g("snapn") && g("fib") && !g("fasc")) L.push("Normal SNAPs with myotomal denervation: <b>radiculopathy</b> (lesion proximal to dorsal root ganglion).");
        if ((g("slow") || g("block")) && !g("focal")) L.push(`<b>Demyelinating pattern</b>${g("acute") ? " — acute: AIDP (GBS)" : " — chronic: CIDP, CMT1, anti-MAG"}${g("sural") ? "; sural sparing supports demyelinating GBS" : ""}.`);
        else if (g("lowamp") && !g("focal")) L.push(`<b>Axonal pattern</b>${g("acute") ? " — acute: AMAN/AMSAN (axonal GBS), toxins, vasculitis" : " — length-dependent: diabetes, alcohol, B12, drugs; asymmetric: vasculitis, leprosy"}.`);
        if (g("block") && g("acute")) L.push("Conduction block in GBS may reflect reversible conduction failure (axonal) — serial studies clarify subtype.");
        if (g("early")) L.push("Early study: may be normal or non-diagnostic — <b>repeat in 1–3 weeks</b>; GBS diagnosis is clinical.");
        if (!L.length) L.push("Tick report findings.");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    fdcheck(el, U) {
      el.innerHTML = `<h4>Fibrous dysplasia / McCune–Albright checker</h4>
<div class="row">${num("po4", "Serum phosphate (mmol/L)", "e.g. 0.9")}${num("age", "Age (years)", "e.g. 8")}</div>
<div class="checks">${chk("fd", "Fibrous dysplasia on imaging")}${chk("poly", "Multiple bones (polyostotic)")}${chk("cf", "Craniofacial involvement")}${chk("cal", "Jagged café-au-lait patches")}${chk("pp", "Precocious puberty / vaginal bleeding / testicular enlargement")}${chk("thy", "Hyperthyroidism")}${chk("gh", "High IGF-1 / GH excess")}${chk("pain", "Bone pain")}${chk("frac", "Fracture or deformity")}${chk("vis", "Visual or hearing change")}${chk("rapid", "Rapid lesion growth in adult")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el), v = V(el, U), g = G(el, U);
      const go = () => {
        const p = v("po4"), a = v("age"), L = [];
        if ((!isNaN(p) && (p < 0.1 || p > 5)) || (!isNaN(a) && (a < 0 || a > 110))) { out.innerHTML = ul(["Check values."]); return; }
        const ext = ["cal", "pp", "thy", "gh"].filter(g).length;
        if (!g("fd") && !ext) { out.innerHTML = ul(["Tick findings."]); return; }
        if (g("fd") && ext >= 1 || ext >= 2) L.push("<b>McCune–Albright syndrome likely</b> (FD/café-au-lait/endocrine hyperfunction) — full endocrine evaluation.");
        else if (g("fd")) L.push(`<b>${g("poly") ? "Polyostotic" : "Monostotic"} fibrous dysplasia</b> — screen for extraskeletal MAS (endocrine labs, skin).`);
        L.push("Baseline: bone scan for extent; phosphate, ALP, PTH, 25-OH vitamin D, TSH/FT4, IGF-1, puberty hormones.");
        const lowP = !isNaN(p) && (p < 0.8 || (!isNaN(a) && a < 12 && p < 1.2));
        if (lowP) L.push("<b>Low phosphate: FGF23-mediated wasting</b> — phosphate + calcitriol (reduces fracture/deformity/pain).");
        if (g("gh")) L.push("GH excess: treat (somatostatin analogue/pegvisomant) to prevent craniofacial expansion and optic neuropathy.");
        if (g("pp")) L.push("Precocious puberty: paediatric endocrinology (aromatase inhibitors in girls).");
        if (g("thy")) L.push("Hyperthyroidism: antithyroid drug then definitive therapy.");
        if (g("cf") || g("vis")) L.push(g("vis") ? "<b>Visual/hearing change with craniofacial FD: urgent ophthalmology/ENT</b>." : "Craniofacial FD: baseline ophthalmology and audiology; avoid prophylactic optic decompression.");
        if (g("pain")) L.push("Pain: analgesia, physiotherapy, bisphosphonate (helps pain, not progression).");
        if (g("frac")) L.push("Fracture/deformity: orthopaedics (intramedullary fixation).");
        if (g("rapid")) L.push("<b>Rapid growth in adult: exclude sarcomatous change</b> — MRI and biopsy.");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    phpcheck(el, U) {
      el.innerHTML = `<h4>Low calcium with high phosphate — is it PTH resistance?</h4>
<div class="row">${num("ca", "Adjusted calcium (mmol/L)", "e.g. 1.9")}${num("po4", "Phosphate (mmol/L)", "e.g. 2.0")}${num("pth", "PTH (pmol/L)", "e.g. 25")}${num("egfr", "eGFR (mL/min/1.73 m²)", "e.g. 95")}${num("mg", "Magnesium (mmol/L)", "e.g. 0.8")}</div>
<div class="checks">${chk("aho", "AHO features (short 4th/5th metacarpals, round face, short stature)")}${chk("oss", "Subcutaneous ossification")}${chk("obes", "Early-onset obesity")}${chk("tsh", "Raised TSH")}${chk("vitd", "25-OH vitamin D low")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el), v = V(el, U), g = G(el, U);
      const go = () => {
        const ca = v("ca"), p = v("po4"), pth = v("pth"), e = v("egfr"), mg = v("mg"), L = [];
        if ((!isNaN(ca) && (ca < 0.8 || ca > 4)) || (!isNaN(p) && (p < 0.1 || p > 6)) || (!isNaN(pth) && (pth < 0 || pth > 300)) || (!isNaN(e) && (e < 2 || e > 200)) || (!isNaN(mg) && (mg < 0.1 || mg > 3))) { out.innerHTML = ul(["Check values."]); return; }
        if (isNaN(ca) || isNaN(pth)) { out.innerHTML = ul(["Enter calcium and PTH (plus phosphate, eGFR)."]); return; }
        if (!isNaN(mg) && mg < 0.5) L.push("Magnesium very low — correct first (impairs PTH secretion/action), then recheck.");
        if (ca >= 2.2) L.push("Calcium normal." + (g("aho") ? " AHO features with normal calcium: pseudopseudohypoparathyroidism or early PHP1A — monitor calcium, PTH, TSH; genetic testing." : ""));
        else if (pth < 2) L.push("Low calcium with low/inappropriately normal PTH: <b>hypoparathyroidism</b> (post-surgical, autoimmune, genetic).");
        else if (!isNaN(e) && e < 45) L.push("Low calcium, high PTH with reduced eGFR: <b>CKD-mineral bone disorder</b> is likely.");
        else if (!isNaN(p) && p < 1.0 || g("vitd")) L.push("Low calcium, high PTH, low phosphate/vitamin D: <b>vitamin D deficiency</b> (secondary hyperparathyroidism) — replace vitamin D.");
        else {
          L.push(`Low calcium, ${!isNaN(p) && p > 1.45 ? "high phosphate, " : ""}high PTH, normal kidney function: <b>PTH resistance — pseudohypoparathyroidism</b>.`);
          if (g("aho") || g("oss") || g("obes") || g("tsh")) L.push("AHO / ossification / obesity / TSH resistance: suggests <b>PHP1A</b> (maternal GNAS) — genetic testing, screen other hormone resistance.");
          else L.push("No AHO: consider PHP1B (GNAS methylation defect) — methylation testing.");
          L.push("Treat: calcitriol ± calcium; aim normal calcium with PTH near upper normal; avoid hypercalciuria.");
        }
        if (ca < 1.9) L.push("<b>Calcium &lt; 1.9 or symptoms: IV calcium gluconate</b> and ECG.");
        if (g("tsh")) L.push("Raised TSH: levothyroxine.");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    }
  });
})();
