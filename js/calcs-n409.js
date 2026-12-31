/* N-409 calculators: aldcalc, mldcalc, krabcalc, akucalc, eppcalc */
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
  const n = x => !isNaN(x);
  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {
    aldcalc(el, U) {
      build(el, U, "X-ALD", [["loes", "MRI Loes score (0–34)", "e.g. 3"], ["age", "Age (years)", "e.g. 7"]], [["vlcfa", "Raised VLCFA / ABCD1 variant"], ["enh", "Gadolinium enhancement"], ["neuro", "Neurological symptoms/signs"], ["adrenal", "Adrenal insufficiency"], ["female", "Female carrier"], ["donor", "Matched donor available"]], (v, g) => {
        const lo = v("loes"), a = v("age"), L = [];
        if (!n(lo) || lo < 0 || lo > 34 || !n(a) || a < 0 || a > 100) return null;
        if (!g("vlcfa")) { L.push("Confirm with plasma VLCFA and ABCD1 testing."); if (g("adrenal") && !g("female")) L.push("Boy/man with adrenal insufficiency: test VLCFA."); return L; }
        if (g("adrenal")) L.push("Adrenal insufficiency: hydrocortisone ± fludrocortisone, sick-day rules.");
        if (g("female")) { L.push("Carrier: neurological review for myelopathy, especially after 40."); return L; }
        if (lo === 0 && !g("enh")) L.push(a <= 12 ? "No cerebral disease: MRI every 6–12 months (age 2–12)." : "No cerebral disease: yearly MRI; monitor for AMN.");
        else if (g("enh") && lo < 10 && !g("neuro")) L.push("Early active cerebral ALD (Loes " + lo + "): urgent " + (g("donor") ? "allogeneic HSCT" : "HSCT or gene therapy (elivaldogene)") + " referral.");
        else if (g("neuro") || lo >= 10) L.push("Advanced cerebral ALD (Loes " + lo + "): transplant benefit limited — supportive/palliative discussion.");
        else L.push("Loes " + lo + " without enhancement: repeat MRI in 3–6 months.");
        return L;
      });
    },
    mldcalc(el, U) {
      build(el, U, "Metachromatic leukodystrophy", [["arsa", "ARSA activity (% of normal)", "e.g. 5"], ["onset", "Age at onset (months; 0 if presymptomatic)", "e.g. 0"]], [["sulf", "Urine sulfatides raised"], ["gene", "Two pathogenic ARSA variants"], ["sib", "Affected sibling"], ["symp", "Symptoms present"], ["mri", "White-matter changes on MRI"]], (v, g) => {
        const a = v("arsa"), o = v("onset"), L = [];
        if (!n(a) || a < 0 || a > 200 || !n(o) || o < 0 || o > 900) return null;
        if (a >= 20) { L.push("ARSA " + a + "%: MLD unlikely" + (g("mri") ? " — consider saposin B deficiency (normal ARSA, high sulfatides) or other leukodystrophy." : ".")); return L; }
        if (!g("sulf") && !g("gene")) { L.push("Low ARSA without sulfatiduria: possible pseudodeficiency — check urine sulfatides and genetics."); return L; }
        L.push("MLD confirmed.");
        if (g("symp") && o === 0) { L.push("Symptomatic: enter age at onset to classify form."); return L; }
        const form = o === 0 ? (g("sib") ? "presymptomatic (sibling form predicts type)" : "presymptomatic") : o < 30 ? "late-infantile" : o < 192 ? "juvenile" : "adult";
        L.push("Form: " + form + ".");
        if (!g("symp")) L.push("Presymptomatic: urgent referral for gene therapy (arsa-cel) or HSCT.");
        else if (o >= 30) L.push("Early-symptomatic juvenile/adult: assess for HSCT/gene therapy promptly.");
        else L.push("Symptomatic late-infantile: supportive and palliative care.");
        return L;
      });
    },
    krabcalc(el, U) {
      build(el, U, "Krabbe disease", [["psy", "Dried blood spot psychosine (nmol/L)", "e.g. 15"], ["days", "Age (days)", "e.g. 10"]], [["galc", "Low GALC activity"], ["gene", "Two pathogenic GALC variants"], ["symp", "Irritability, stiffness, feeding problems"], ["mri", "Abnormal MRI/CSF protein"]], (v, g) => {
        const p = v("psy"), d = v("days"), L = [];
        if (!n(p) || p < 0 || p > 1000 || !n(d) || d < 0 || d > 40000) return null;
        if (!g("galc")) { L.push(g("symp") ? "Check GALC activity and psychosine urgently." : "Select findings."); return L; }
        if (p >= 10) L.push("Psychosine " + p + " nmol/L: high — infantile Krabbe likely.");
        else if (p >= 2) L.push("Psychosine " + p + ": intermediate — later-onset possible; monitor closely.");
        else L.push("Psychosine low: carrier/pseudodeficiency or later-onset; neurology follow-up.");
        if (p >= 10 && !g("symp")) L.push(d <= 30 ? "Presymptomatic, day " + d + ": urgent HSCT referral (target < 30 days)." : "Presymptomatic beyond 30 days: urgent HSCT assessment.");
        if (g("symp") && p >= 10 && d < 365) L.push("Symptomatic infantile: palliative care, spasm and feeding support.");
        if (d <= 14 && !g("gene")) L.push("Send GALC genetics now (result before day 14).");
        return L;
      });
    },
    akucalc(el, U) {
      build(el, U, "Alkaptonuria", [["hga", "Urine HGA (mmol/day; 0 if not done)", "e.g. 30"], ["tyr", "Plasma tyrosine (µmol/L; 0 if not on nitisinone)", "e.g. 0"], ["age", "Age (years)", "e.g. 40"]], [["dark", "Urine darkens on standing"], ["ochro", "Ear/scleral pigmentation"], ["spine", "Spine/large-joint arthritis"], ["nit", "On nitisinone"], ["eye", "Eye pain/photophobia"], ["murmur", "Ejection systolic murmur"]], (v, g) => {
        const h = v("hga"), t = v("tyr"), a = v("age"), L = [];
        if (!n(h) || h < 0 || h > 500 || !n(t) || t < 0 || t > 3000 || !n(a) || a < 0 || a > 110) return null;
        if (h === 0) { L.push(g("dark") || g("ochro") ? "Suspected alkaptonuria: measure 24-h urine HGA." : "Select findings."); return L; }
        L.push(h > 1 ? "Urine HGA " + h + " mmol/day: alkaptonuria." : "Urine HGA low/normal.");
        if (h > 1 && !g("nit") && a >= 16) L.push("Adult: discuss nitisinone 10 mg daily with low-protein diet.");
        if (g("nit") && t === 0) L.push("On nitisinone: measure plasma tyrosine" + (g("eye") ? "; eye symptoms — slit-lamp exam." : "."));
        else if (g("nit")) L.push(t > 700 || g("eye") ? "Tyrosine " + t + (g("eye") ? " with eye symptoms" : "") + ": slit-lamp exam, tighten protein restriction." : "Tyrosine " + t + ": acceptable; continue monitoring.");
        if (g("murmur") || a >= 40) L.push("Echocardiography for aortic valve disease.");
        if (g("spine")) L.push("Physiotherapy, analgesia; joint replacement when needed.");
        return L;
      });
    },
    eppcalc(el, U) {
      build(el, U, "Erythropoietic protoporphyria", [["pp", "Erythrocyte protoporphyrin (µmol/L RBC)", "e.g. 30"], ["alt", "ALT (U/L)", "e.g. 25"], ["vitd", "25-OH vitamin D (nmol/L)", "e.g. 35"]], [["pain", "Burning pain within minutes of sun"], ["blister", "Blisters/skin fragility"], ["metalfree", "Mostly metal-free protoporphyrin"], ["bili", "Raised bilirubin/jaundice"], ["ferr", "Low ferritin"]], (v, g) => {
        const p = v("pp"), alt = v("alt"), d = v("vitd"), L = [];
        if (!n(p) || p < 0 || p > 500 || !n(alt) || alt < 1 || alt > 5000 || !n(d) || d < 0 || d > 500) return null;
        if (g("blister")) L.push("Blisters suggest porphyria cutanea tarda/variegate — check plasma/urine porphyrins.");
        if (p > 2 && (g("metalfree") || g("pain"))) L.push("Protoporphyrin " + p + ": consistent with EPP (confirm metal-free fraction, FECH genetics).");
        else if (p > 2) L.push("Protoporphyrin raised: check if zinc-protoporphyrin (iron deficiency/lead) vs metal-free.");
        else L.push("Normal protoporphyrin: EPP unlikely.");
        if (g("bili") || alt > 80 || p > 40) L.push("Liver risk (ALT " + alt + ", PP " + p + "): hepatology review, ultrasound.");
        if (d < 50) L.push("Vitamin D " + d + ": supplement cholecalciferol.");
        if (g("ferr")) L.push("Low ferritin: cautious iron replacement with protoporphyrin monitoring.");
        if (p > 2) L.push("Visible-light protection; consider afamelanotide referral.");
        return L;
      });
    }
  });
})();
