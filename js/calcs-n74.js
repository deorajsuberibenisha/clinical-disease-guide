/* New-disease batch N-74 calculators (6 Dec 2026, session f75a768b). File: js/calcs-n74.js
   Calcs: added per page (see each method header). */
(function () {
  const sel = (k, t, o) => `<label>${t}<select data-k="${k}">${o.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>`;
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

  cholstage(el, U) {
    const ex = [["fp", "Facial palsy"], ["fis", "Labyrinthine fistula / labyrinthitis"], ["pa", "Postauricular, zygomatic or neck abscess/fistula"], ["cw", "Canal wall destroyed > half bony canal"], ["teg", "Tegmen defect needing repair"], ["adh", "Total adhesive otitis (pars tensa)"]];
    const ic = [["men", "Purulent meningitis"], ["abs", "Epidural, subdural or brain abscess"], ["st", "Sigmoid sinus thrombosis"], ["her", "Brain herniation into mastoid"]];
    el.innerHTML = `<h4>Cholesteatoma — EAONO/JOS stage (Ardıç 2020)</h4>${sel("ty", "Type", [["pf", "Retraction pocket — pars flaccida (attic)"], ["pt", "Retraction pocket — pars tensa"], ["co", "Retraction pocket — combined"], ["perf", "Non-retraction — secondary to perforation"], ["tr", "Non-retraction — after trauma/surgery"], ["cg", "Congenital (intact drum)"]])}<p style="margin:6px 0">Sites involved (STAM)</p><div class="checks">${chk("T", "Tympanic cavity")}${chk("A", "Attic")}${chk("M", "Mastoid")}${chk("S1", "Supratubal recess (S1)")}${chk("S2", "Sinus tympani (S2)")}</div><p style="margin:6px 0">Extracranial complications</p><div class="checks">${ex.map(([k, t]) => chk(k, t)).join("")}</div><p style="margin:6px 0">Intracranial complications</p><div class="checks">${ic.map(([k, t]) => chk(k, t)).join("")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, out = U.$(".out", el), L = [];
      const sites = ["T", "A", "M", "S1", "S2"].filter(c), ty = g("ty").value;
      const icx = ic.filter(([k]) => c(k)).map(x => x[1]), exx = ex.filter(([k]) => c(k)).map(x => x[1]);
      let st;
      if (icx.length) st = "IV"; else if (exx.length) st = "III"; else if (sites.length >= 2) st = "II"; else if (sites.length === 1) st = "I"; else st = "";
      if (!st) { L.push("Tick the sites involved (from otoscopy/CT/surgery)."); }
      else {
        L.push(`<b>EAONO/JOS stage ${st}</b>` + (sites.length ? ` — sites: ${sites.join(", ")}` : "") + ".");
        if (st === "IV") L.push(`<b>Intracranial complication (${icx.join(", ")}): emergency — IV antibiotics, brain imaging, neurosurgery + ENT.</b>`);
        else if (st === "III") L.push(`<b>Extracranial complication (${exx.join(", ")}): urgent surgery.</b>`);
        const rr = { I: "3.7%", II: "6.0%", III: "11.0%", IV: "—" }[st], hb = { I: "58%", II: "40%", III: "27%", IV: "0%" }[st], fn = { I: "6%", II: "23%", III: "44%", IV: "60%" }[st];
        L.push(`Ardıç series: residual + recurrent ${rr}; air–bone gap ≤ 20 dB at 1 year ${hb}; facial canal dehiscence ${fn}.`);
        if (ty === "cg") L.push("Congenital cholesteatoma: EAONO/JOS staging above is for acquired disease — use as a guide only.");
      }
      L.push("All: temporal bone CT before surgery, audiogram; dry ear, no cotton buds; follow ≥ 5 years (MRI or second look).");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  otoforks(el, U) {
    el.innerHTML = `<h4>Tuning forks (512 Hz) and audiogram — type of hearing loss</h4><div class="row">${sel("ear", "Ear with worse hearing", [["r", "Right"], ["l", "Left"], ["b", "Both similar"]])}${sel("rin", "Rinne in worse ear", [["pos", "Positive (air > bone)"], ["neg", "Negative (bone > air)"]])}${sel("web", "Weber lateralises to", [["mid", "Midline"], ["worse", "Worse ear"], ["better", "Better ear"]])}<label>Air conduction PTA (dB, worse ear)<input type="number" data-k="ac" min="0" max="130"></label><label>Bone conduction PTA (dB, worse ear)<input type="number" data-k="bc" min="0" max="80"></label></div><div class="checks">${chk("drum", "Ear drum normal")}${chk("fam", "Family history of hearing loss")}${chk("dis", "Discharge or perforation")}${chk("sud", "Sudden onset (< 72 h)")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, out = U.$(".out", el), L = [];
      const rin = g("rin").value, web = g("web").value, ac = parseFloat(g("ac").value), bc = parseFloat(g("bc").value);
      if (c("sud")) L.push("<b>Sudden hearing loss: same-day ENT/audiometry — sudden sensorineural loss needs urgent steroids.</b>");
      let fork = "";
      if (rin === "neg" && web === "worse") fork = "conductive";
      else if (rin === "pos" && web === "better") fork = "sensorineural";
      else if (rin === "pos" && web === "mid") fork = "normal or symmetrical";
      else fork = "mixed/indeterminate";
      L.push(`Tuning forks suggest <b>${fork}</b> hearing loss in the worse ear.`);
      if (!isNaN(ac) && !isNaN(bc)) {
        const gap = ac - bc;
        const sev = ac <= 25 ? "normal" : ac <= 40 ? "mild" : ac <= 60 ? "moderate" : ac <= 80 ? "severe" : "profound";
        const typ = ac <= 25 ? "normal" : gap >= 15 ? (bc <= 25 ? "conductive" : "mixed") : "sensorineural";
        L.push(`Audiogram: air–bone gap ${gap} dB → <b>${typ}</b>, ${sev} (AC ${ac} dB).`);
        if ((typ === "conductive" || typ === "mixed") && c("drum") && !c("dis")) L.push("Conductive/mixed loss with a normal drum: think <b>otosclerosis</b> (especially young adult, family history) — tympanometry, HRCT; options hearing aid or stapedotomy." + (typ === "mixed" && bc < 50 ? " Mixed with SNHL < 50 dB: sodium fluoride may slow progression." : ""));
        if (c("dis")) L.push("Discharge/perforation: chronic otitis media or cholesteatoma — microscopy, CT if attic disease.");
        if (typ === "sensorineural" && g("ear").value !== "b") L.push("Asymmetric SNHL: MRI internal auditory canals (vestibular schwannoma).");
        if (ac > 40) L.push("Hearing aid candidate.");
        if (ac > 80) L.push("Severe–profound: consider cochlear implant assessment.");
      } else L.push("Enter audiogram thresholds for air–bone gap.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  koosvs(el, U) {
    el.innerHTML = `<h4>Vestibular schwannoma — Koos grade and management options</h4><div class="row"><label>Largest extrameatal diameter (mm, 0 = intracanalicular)<input type="number" data-k="mm" min="0" max="80"></label><label>Age (years)<input type="number" data-k="age" min="5" max="100"></label>${sel("hear", "Hearing in tumour ear", [["use", "Useful (serviceable)"], ["poor", "Poor / non-serviceable"]])}</div><div class="checks">${chk("bs", "Brain-stem or cranial nerve displacement on MRI")}${chk("grow", "Growth on serial MRI")}${chk("sym", "Disabling symptoms (imbalance, facial/trigeminal)")}${chk("bil", "Bilateral tumours")}${chk("unfit", "Unfit for surgery")}${chk("hyd", "Hydrocephalus / raised ICP")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, out = U.$(".out", el), L = [];
      const mm = parseFloat(g("mm").value), age = parseFloat(g("age").value);
      if (c("hyd")) L.push("<b>Hydrocephalus/raised ICP: urgent neurosurgery.</b>");
      if (isNaN(mm)) { out.innerHTML = "Enter tumour size."; return; }
      let k = mm === 0 ? 1 : (mm <= 20 && !c("bs")) ? 2 : (mm <= 30 && !c("bs")) ? 3 : 4;
      const desc = ["", "intracanalicular", "protrudes into CPA, ≤ 20 mm", "fills CPA, ≤ 30 mm, no brain-stem displacement", "> 30 mm or displacing brain stem/cranial nerves"][k];
      L.push(`<b>Koos grade ${["", "I", "II", "III", "IV"][k]}</b> — ${desc}.`);
      if (k === 4) L.push("Grade IV: microsurgery usually needed (radiosurgery less suited with significant brain-stem compression).");
      else if (!c("grow") && !c("sym")) L.push("Small, stable, few symptoms: <b>wait-and-scan</b> — repeat MRI and audiogram; treat if growth or symptoms.");
      else {
        if (c("unfit") || (!isNaN(age) && age >= 65)) L.push("Growing/symptomatic, older or unfit: <b>stereotactic radiation</b> favoured.");
        else L.push("Growing/symptomatic: stereotactic radiation or microsurgery — discuss in skull-base MDT.");
        if (g("hear").value === "use" && mm < 25 && (isNaN(age) || age < 70)) L.push("Useful hearing and tumour < 25 mm: hearing-preservation approach possible (middle fossa/retrosigmoid); best when < 10 mm.");
        if (g("hear").value === "poor") L.push("No useful hearing: translabyrinthine approach an option.");
      }
      if (c("bil") || (!isNaN(age) && age < 30)) L.push("Bilateral or age < 30: <b>NF2 genetic testing</b>.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  tmtriage(el, U) {
    el.innerHTML = `<h4>Traumatic perforation / barotrauma — triage</h4><div class="row">${sel("cause", "Mechanism", [["slap", "Slap / blast"], ["obj", "Cotton bud / object / instrument"], ["baro", "Flying / diving / hyperbaric"], ["head", "Head injury"]])}${sel("size", "Perforation size", [["none", "No perforation seen"], ["small", "Small (< 1/4 drum)"], ["mid", "Medium"], ["large", "Large / flaps displaced"]])}<label>Weeks since injury<input type="number" data-k="wk" min="0" max="52"></label></div><div class="checks">${chk("vert", "Vertigo / nystagmus")}${chk("snhl", "Sensorineural loss (Weber to good ear)")}${chk("face", "Facial weakness")}${chk("csf", "Clear fluid (CSF) from ear")}${chk("dirty", "Contaminated (water, dirty object)")}${chk("pus", "Purulent discharge")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, out = U.$(".out", el), L = [];
      const size = g("size").value, wk = parseFloat(g("wk").value), cause = g("cause").value;
      if (c("vert") || c("snhl")) L.push("<b>Vertigo or SNHL: same-day ENT and audiometry — inner-ear injury / perilymph fistula.</b>");
      if (c("face")) L.push("<b>Facial weakness: urgent ENT — facial nerve injury.</b>");
      if (c("csf") || cause === "head") L.push("<b>Head injury / CSF leak: CT head and temporal bone; neurosurgery; no ear drops or packing.</b>");
      if (size === "large") L.push("Large hole or displaced flaps: ENT review — flaps may need repositioning.");
      if (size === "none" && cause === "baro") L.push("Intact drum after pressure change: decongestant, Valsalva/swallowing, analgesia; myringotomy if severe pain with conductive loss. Avoid flying/diving until settled.");
      if (size !== "none") {
        L.push("Dry-ear precautions (petroleum-jelly cotton ball when bathing, no swimming); analgesia; no syringing.");
        if (c("pus")) L.push("Infected: quinolone ear drops (ciprofloxacin/ofloxacin); oral amoxicillin 500 mg 8-hourly 7 days if needed. <b>No aminoglycoside/polymyxin drops.</b>");
        else if (c("dirty")) L.push("Contaminated: prophylactic quinolone ear drops.");
        else L.push("Clean injury: no routine antibiotic drops.");
        const heal = { small: "most small holes heal within ~4 weeks", mid: "medium holes heal more slowly", large: "large holes often need 2 months or repair" }[size];
        L.push(`Expected course: ${heal}.`);
        if (!isNaN(wk) && wk >= 8) L.push("<b>Not closed at ≥ 8 weeks: refer for myringoplasty</b>; persistent conductive loss → ossicular assessment.");
        else L.push("Review at 4–8 weeks with audiogram.");
      }
      if (cause === "slap") L.push("Document injury (possible assault); in a child consider safeguarding.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  ototoxrisk(el, U) {
    el.innerHTML = `<h4>Ototoxicity risk and monitoring planner</h4><div class="row">${sel("drug", "Drug", [["ag", "Aminoglycoside (gentamicin, amikacin, streptomycin)"], ["plat", "Cisplatin / carboplatin"], ["vanc", "Vancomycin"], ["loop", "IV furosemide / ethacrynic acid"], ["sal", "High-dose aspirin / quinine"]])}<label>Planned duration (days)<input type="number" data-k="days" min="1" max="730"></label><label>Age (years; 0 for neonate)<input type="number" data-k="age" min="0" max="110"></label></div><div class="checks">${chk("ren", "Renal impairment")}${chk("combo", "Another ototoxic drug at same time")}${chk("preg", "Pregnant")}${chk("hl", "Pre-existing hearing loss")}${chk("mt", "Known m.1555A>G or maternal-line aminoglycoside deafness")}${chk("sym", "New tinnitus, hearing loss or imbalance")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, out = U.$(".out", el), L = [];
      const d = g("drug").value, days = parseFloat(g("days").value), age = parseFloat(g("age").value);
      let score = 0; ["ren", "combo", "hl"].forEach(k => { if (c(k)) score++; });
      if (!isNaN(age) && age >= 65) score++;
      if (d === "ag" && !isNaN(days) && days > 7) score++;
      if (d === "ag" && !isNaN(days) && days > 180) score++;
      if (d === "plat") score++;
      if (c("mt") && d === "ag") L.push("<b>MT-RNR1 m.1555A>G / family history: avoid aminoglycosides unless life-threatening infection with no alternative — use a cephalosporin-based regimen.</b>");
      if (c("preg") && d === "ag") L.push("<b>Pregnancy: avoid ototoxic antibiotics (fetal labyrinth).</b>");
      if (c("sym")) L.push("<b>New symptoms: audiogram now; stop or switch drug if possible — no specific antidote.</b>");
      if (d === "loop" && c("ren")) L.push("IV loop diuretic in renal failure (esp. with aminoglycoside): profound permanent loss reported — avoid combination.");
      if (d === "sal") L.push("Salicylate/quinine loss is usually reversible on stopping.");
      const lvl = score >= 3 ? "High" : score >= 1 ? "Moderate" : "Low";
      L.push(`Risk factors counted: ${score} → <b>${lvl} risk</b>.`);
      const mon = [];
      if (d !== "sal") mon.push("baseline audiogram before or within 72 h");
      if (d === "ag" || d === "vanc") mon.push("drug levels and renal function");
      if (d === "ag" && !isNaN(days) && days > 14) mon.push("monthly audiometry (MDR-TB: risk climbs after 6 months)");
      if (d === "plat") mon.push("audiogram before each cycle and after treatment — loss may be delayed months");
      if (d === "ag" && (isNaN(age) || age > 0)) mon.push("ask about imbalance/oscillopsia (vestibular toxicity)");
      if (!isNaN(age) && age === 0) mon.push("newborn hearing screen before discharge");
      if (mon.length) L.push("Monitor: " + mon.join("; ") + ".");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }

  });
})();
