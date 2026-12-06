/* New-disease batch N-77 calculators (7 Dec 2026, session f75a768b). File: js/calcs-n77.js
   Calcs: added per page (see each method header). */
(function () {
  const sel = (k, t, o) => `<label>${t}<select data-k="${k}">${o.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>`;
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

  inphgs(el, U) {
    const G = [["0", "0 Normal"], ["1", "1 Unstable but independent"], ["2", "2 Walks with a cane"], ["3", "3 Two canes / walking frame"], ["4", "4 Cannot walk"]];
    const C = [["0", "0 Normal"], ["1", "1 Apathetic, no apparent dementia"], ["2", "2 Socially dependent, independent at home"], ["3", "3 Partly dependent at home"], ["4", "4 Totally dependent"]];
    const Ur = [["0", "0 Absent"], ["1", "1 Frequency/urgency only"], ["2", "2 Incontinence sometimes at night"], ["3", "3 Sometimes during day"], ["4", "4 Frequent"]];
    el.innerHTML = `<h4>iNPH grading scale (Japanese guideline) and diagnostic level</h4><div class="row">${sel("g", "Gait", G)}${sel("c", "Cognition", C)}${sel("u", "Urinary", Ur)}<label>Evans index (frontal horns ÷ inner skull)<input type="number" data-k="ei" min="0.1" max="0.6" step="0.01"></label><label>CSF opening pressure (mmH2O)<input type="number" data-k="op" min="0" max="500"></label></div><div class="checks">${chk("sec", "Preceding SAH, meningitis, head injury, aqueduct stenosis")}${chk("other", "Symptoms fully explained by another disease")}${chk("desh", "DESH on MRI/CT (tight high convexity, wide Sylvian)")}${chk("csfab", "CSF content abnormal")}${chk("tap", "Clear improvement after 30–50 mL tap test")}${chk("unfit", "High surgical risk")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, out = U.$(".out", el), L = [];
      const gv = +g("g").value, cv = +g("c").value, uv = +g("u").value, tot = gv + cv + uv;
      const ei = parseFloat(g("ei").value), op = parseFloat(g("op").value);
      L.push(`<b>iNPHGS ${tot}/12</b> (gait ${gv}, cognition ${cv}, urinary ${uv}).`);
      if (!isNaN(ei)) L.push(`Evans index ${ei.toFixed(2)} — ${ei >= 0.3 ? "<b>ventriculomegaly (≥ 0.3)</b>" : "below 0.3 (check other indices, e.g., callosal angle)"}.`);
      const sym = gv + cv + uv > 0;
      let lvl = "Not iNPH by criteria";
      if (c("sec")) lvl = "Consider <b>secondary NPH</b> (preceding cause present)";
      else if (sym && !c("other")) {
        lvl = "<b>Possible iNPH</b>";
        const pOK = !isNaN(op) && op <= 200 && !c("csfab");
        if (pOK && ((c("desh") && gv > 0) || c("tap"))) lvl = "<b>Probable iNPH</b>";
      }
      L.push("Diagnostic level: " + lvl + ".");
      if (!isNaN(op) && op > 200) L.push("Opening pressure > 200 mmH2O: not 'normal pressure' — look for another cause.");
      if (lvl.includes("Probable")) L.push(c("unfit") ? "High risk: discuss extended lumbar drainage, carefully weighed shunt, physiotherapy." : "Refer for shunt (VP or LP with programmable valve); gait and continence improve most.");
      else if (lvl.includes("Possible")) L.push("Next: LP opening pressure + 30–50 mL tap test; reassess gait within 24 h and up to a week (sensitivity ~58% — negative test does not exclude).");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  cidpcheck(el, U) {
    el.innerHTML = `<h4>CIDP — checklist and first treatment</h4><div class="row"><label>Weeks of progression to nadir<input type="number" data-k="wk" min="0" max="520"></label><label>Age (years)<input type="number" data-k="age" min="1" max="100"></label><label>CSF protein (g/L)<input type="number" data-k="prot" min="0" max="10" step="0.01"></label></div><div class="checks">${chk("sym", "Symmetric proximal + distal weakness")}${chk("are", "Reflexes reduced/absent")}${chk("ncs", "NCS: demyelinating criteria met")}${chk("para", "Paraprotein (IgM or lambda)")}${chk("fam", "Family history / pes cavus / very slow over years")}${chk("motor", "Pure motor, asymmetric, conduction block")}${chk("dm", "Diabetes")}${chk("sev", "Severe or rapidly worsening (cannot walk)")}${chk("steroidrisk", "Steroid risk: uncontrolled diabetes, osteoporosis, psychosis")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, out = U.$(".out", el), L = [];
      const wk = parseFloat(g("wk").value), age = parseFloat(g("age").value), pr = parseFloat(g("prot").value);
      if (!isNaN(wk)) L.push(wk < 4 ? "Nadir < 4 weeks: <b>Guillain–Barré</b> pattern (if relapses or progression beyond 8 weeks → reconsider CIDP)." : wk < 8 ? "4–8 weeks: subacute — follow closely (subacute CIDP vs GBS)." : "Progression > 8 weeks: fits <b>CIDP</b>.");
      const core = c("sym") && c("are") && c("ncs");
      L.push(core ? "Clinical + electrodiagnostic core features present." : "Core features incomplete — NCS demyelination is essential; avoid diagnosis on CSF alone.");
      if (!isNaN(pr)) { const cut = !isNaN(age) && age > 50 ? 0.6 : 0.45; L.push(`CSF protein ${pr} g/L — ${pr > cut ? "raised (supportive)" : "not clearly raised"} (cut-off ~${cut} g/L ${cut === 0.6 ? "for age > 50" : ""}).`); }
      const mim = [];
      if (c("para")) mim.push("paraprotein — anti-MAG (IgM) or <b>POEMS</b> (lambda): haematology");
      if (c("fam")) mim.push("hereditary demyelinating neuropathy (CMT1, HNPP)");
      if (c("motor")) mim.push("<b>multifocal motor neuropathy</b> (IVIG; steroids may worsen)");
      if (c("dm")) mim.push("diabetic neuropathy (CSF protein may be mildly raised)");
      if (mim.length) L.push("Check mimics: " + mim.join("; ") + ".");
      if (core && !c("motor")) {
        if (c("sev")) L.push("Severe: <b>IVIG</b> or <b>plasma exchange</b> induction.");
        else if (c("steroidrisk")) L.push("Prefer <b>IVIG</b> (avoid steroids).");
        else L.push("First line: <b>IVIG</b> or <b>steroids</b> (daily prednisolone, pulsed dexamethasone 4 days every 4 weeks, or IV methylprednisolone) — steroids cheaper and may give longer remission.");
        L.push("Measure strength/disability before and after — continue only with objective benefit.");
      }
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  nmosdcrit(el, U) {
    el.innerHTML = `<h4>NMOSD — IPND 2015 criteria (simplified)</h4><div class="row">${sel("ab", "AQP4-IgG (cell-based assay)", [["pos", "Positive"], ["neg", "Negative"], ["na", "Not tested / unavailable"]])}${sel("mog", "MOG-IgG", [["na", "Not tested"], ["neg", "Negative"], ["pos", "Positive"]])}</div><div class="checks">${chk("on", "Optic neuritis")}${chk("my", "Acute myelitis")}${chk("letm", "MRI: myelitis lesion ≥ 3 contiguous segments (LETM)")}${chk("ap", "Area postrema syndrome (hiccups/nausea/vomiting)")}${chk("med", "MRI: dorsal medulla lesion")}${chk("bs", "Other acute brainstem syndrome")}${chk("dien", "Diencephalic syndrome / symptomatic narcolepsy")}${chk("cer", "Symptomatic cerebral syndrome")}${chk("mri", "Other required MRI features present")}${chk("prog", "Gradually progressive over months (red flag)")}${chk("alt", "Alternative diagnosis better explains")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, out = U.$(".out", el), L = [];
      const ab = g("ab").value;
      const core = ["on", "my", "ap", "bs", "dien", "cer"].filter(c);
      L.push(`Core clinical characteristics: ${core.length}.`);
      if (c("prog")) L.push("<b>Red flag:</b> progressive course is very uncommon (1–2%) in NMOSD — look for other causes.");
      if (c("alt")) L.push("Alternative diagnosis better explains — NMOSD criteria not met.");
      else if (ab === "pos") L.push(core.length >= 1 ? "<b>Meets NMOSD with AQP4-IgG</b> (≥ 1 core characteristic). Start relapse prevention." : "AQP4-IgG positive but no clinical attack — not diagnosed yet; monitor.");
      else {
        const big = (c("on")) || (c("my") && c("letm")) || (c("ap") && c("med"));
        if (core.length >= 2 && big && c("mri")) L.push("<b>Meets NMOSD without AQP4-IgG / unknown status</b> (≥ 2 core, one is ON/LETM-myelitis/area postrema, MRI requirements met).");
        else L.push("Seronegative/untested criteria <b>not met</b> — need ≥ 2 different core characteristics, at least one optic neuritis, myelitis with LETM, or area postrema with medullary lesion, plus MRI requirements." + (ab === "na" ? " Send AQP4-IgG (cell-based)." : ""));
      }
      if (g("mog").value === "pos") L.push("MOG-IgG positive: <b>MOG-antibody disease</b> — often better recovery and fewer relapses.");
      if (c("my") && !c("letm")) L.push("Short myelitis lesion: 7–14% of AQP4+ attacks are not LETM — keep NMOSD in mind but consider MS.");
      L.push("Acute attack: high-dose IV methylprednisolone; plasma exchange if poor response. Avoid natalizumab/fingolimod.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  botcheck(el, U) {
    el.innerHTML = `<h4>Botulism — suspicion and immediate actions</h4><div class="row">${sel("age", "Patient", [["adult", "Adult / child ≥ 1 year"], ["inf", "Infant < 12 months"]])}<label>Vital capacity (mL/kg, if measured)<input type="number" data-k="vc" min="0" max="100" step="1"></label><label>Single breath count (if no spirometer)<input type="number" data-k="sbc" min="0" max="80" step="1"></label></div><div class="checks">${chk("cn", "Symmetric cranial nerve palsies (ptosis, diplopia, dysarthria, dysphagia)")}${chk("desc", "Descending weakness (arms before legs, proximal first)")}${chk("alert", "Alert, no sensory loss")}${chk("afeb", "Afebrile")}${chk("food", "Shared home-preserved/fermented food, or others affected")}${chk("wound", "Wound or drug injection in past 2 weeks")}${chk("const", "Infant: constipation, weak cry, poor suck, floppy")}${chk("honey", "Infant: honey eaten")}${chk("asym", "Clearly asymmetric weakness or sensory level")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, out = U.$(".out", el), L = [];
      const inf = g("age").value === "inf";
      let pts = ["cn", "desc", "alert", "afeb"].filter(c).length;
      const exp = c("food") || c("wound") || (inf && (c("const") || c("honey")));
      if (inf && c("const")) pts++;
      if (c("asym")) L.push("Asymmetry or a sensory level points away from botulism — think stroke, cord lesion, GBS.");
      const high = (c("cn") && pts >= 3) || (c("cn") && exp);
      L.push(high ? "<b>High suspicion of botulism.</b> Give antitoxin now (no skin test); do not wait for toxin results. Benefit falls after 72 h." : pts >= 2 ? "<b>Possible botulism</b> — examine cranial nerves repeatedly; consider it whenever myasthenia or GBS is suspected." : "Pattern not typical — keep botulism in the differential if cranial nerve signs appear.");
      if (inf) L.push("Infant: human botulism immune globulin (BabyBIG) where available; <b>no antibiotics</b> (gut lysis releases toxin); contact precautions; stool toxin.");
      if (c("wound")) L.push("Wound: debride and give penicillin or metronidazole.");
      if (c("food")) L.push("Keep suspect food; notify public health — others who ate it need observation.");
      const vc = parseFloat(g("vc").value), sbc = parseFloat(g("sbc").value);
      if (!isNaN(vc)) L.push(vc < 20 ? `VC ${vc} mL/kg (< 20): <b>high risk of needing ventilation</b> — ICU, prepare to intubate.` : `VC ${vc} mL/kg — repeat often; patients may not look distressed.`);
      if (!isNaN(sbc)) L.push(sbc < 25 ? `Single breath count ${sbc} (< 25): reduced respiratory reserve — measure VC, ICU review.` : `Single breath count ${sbc} — about normal; repeat.`);
      L.push("Avoid aminoglycosides (worsen neuromuscular block).");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  tmsort(el, U) {
    el.innerHTML = `<h4>Acute myelopathy — cause sorter</h4><div class="row">${sel("nadir", "Time from onset to worst", [["mid", "4 hours – 21 days"], ["hyper", "Under 4 hours"], ["slow", "Over 21 days / gradual"]])}${sel("len", "MRI lesion length", [["na", "MRI not yet done"], ["short", "1–2 vertebral segments"], ["long", "≥ 3 segments (LETM)"], ["comp", "Compressive lesion"]])}<label>Age (years)<input type="number" data-k="age" min="0" max="110" step="1"></label></div><div class="checks">${chk("bil", "Bilateral signs")}${chk("lvl", "Clear sensory level")}${chk("infl", "CSF pleocytosis / raised IgG index or gadolinium enhancement")}${chk("diss", "Lost pain/temperature, preserved vibration")}${chk("on", "Optic neuritis or intractable hiccups/vomiting")}${chk("brain", "MS-type brain MRI lesions")}${chk("fever", "Fever, back pain, TB or cancer history")}${chk("ret", "Urinary retention")}${chk("shock", "Flaccid, areflexic limbs")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, out = U.$(".out", el), L = [];
      const nadir = g("nadir").value, len = g("len").value, age = parseFloat(g("age").value);
      if (len === "na") L.push("<b>Emergency MRI of the whole spine</b> (with gadolinium) and brain — exclude compression first.");
      if (len === "comp" || c("fever")) L.push("<b>Compression / abscess / spinal TB possible</b> — urgent neurosurgical review.");
      if (nadir === "hyper" || c("diss")) L.push("Apoplectic onset or dissociated sensory loss: <b>cord infarction</b> (anterior spinal artery) more likely" + (!isNaN(age) && age > 50 ? ", especially over 50" : "") + ".");
      if (nadir === "slow") L.push("Gradual course: think B12/copper deficiency, tumour, dural fistula, HTLV/HIV — not typical TM.");
      if (nadir === "mid" && c("bil") && c("lvl") && len !== "comp") L.push(c("infl") ? "<b>Fits acute transverse myelitis</b> (TMCWG pattern: bilateral, sensory level, inflammation, nadir 4 h–21 d)." : "Clinical pattern of TM — confirm inflammation with CSF or gadolinium MRI.");
      if (len === "long" || c("on")) L.push("LETM or optic neuritis/area postrema: test <b>AQP4-IgG and MOG-IgG</b> — NMOSD/MOGAD; also SLE, infection, sarcoid.");
      if (len === "short" && c("brain")) L.push("Short lesion with MS-type brain lesions: ~80% risk of MS within 3–5 years.");
      if (c("shock")) L.push("Flaccid areflexic limbs with a sensory level = spinal shock, not GBS; predicts poorer recovery.");
      if (c("ret")) L.push("Catheterise; retention means a severe cord syndrome.");
      L.push("If inflammatory and infection excluded: IV methylprednisolone 1 g daily 3–7 days; plasma exchange if not improving (best within 15 days).");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }

  });
})();
