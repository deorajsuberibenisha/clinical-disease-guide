/* N-417 calculators: pbscalc, bexcalc, chargecalc, moebcalc, polcalc */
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
    pbscalc(el, U) {
      build(el, U, "Prune belly syndrome", [["cr", "Nadir creatinine in first year (µmol/L)", "e.g. 45"], ["mo", "Age (months)", "e.g. 6"]], [["resp", "Respiratory distress/pulmonary hypoplasia"], ["empty", "Poor bladder emptying/high residual"], ["uti", "Febrile UTI"], ["testes", "Testes not yet brought down"], ["circ", "Not circumcised"]], (v, g) => {
        const c = v("cr"), m = v("mo"), L = [];
        if (!n(c) || c < 5 || c > 1500 || !n(m) || m < 0 || m > 240) return null;
        if (g("resp")) L.push("Pulmonary hypoplasia: NICU respiratory support; discuss prognosis.");
        L.push(c > 62 ? "Nadir creatinine " + c + " µmol/L (> ~0.7 mg/dL): high risk of progressive CKD — paediatric nephrology, plan for dialysis/transplant." : "Nadir creatinine " + c + " µmol/L: better long-term renal outlook; monitor.");
        L.push("Antibiotic prophylaxis (cotrimoxazole/nitrofurantoin; cefalexin in neonates).");
        if (g("empty")) L.push("Poor emptying: CIC or vesicostomy; consider ureteric reconstruction.");
        if (g("uti")) L.push("Febrile UTI: IV antibiotics, review drainage.");
        if (g("circ")) L.push("Consider circumcision to reduce UTI.");
        if (g("testes")) L.push(m >= 6 ? "Orchidopexy now (with abdominoplasty if planned)." : "Plan orchidopexy ~6–12 months.");
        return L;
      });
    },
    bexcalc(el, U) {
      build(el, U, "Bladder exstrophy", [["hrs", "Age (hours)", "e.g. 24"], ["dia", "Pubic diastasis (mm; 0 if unknown)", "e.g. 30"]], [["cloacal", "Omphalocele/bowel plate/imperforate anus (cloacal)"], ["spine", "Spinal anomaly"], ["clamp", "Plastic cord clamp on"], ["gauze", "Bladder covered with gauze"]], (v, g) => {
        const h = v("hrs"), d = v("dia"), L = [];
        if (!n(h) || h < 0 || h > 8760 || !n(d) || d < 0 || d > 150) return null;
        if (g("clamp")) L.push("Replace plastic clamp with silk ligature on cord.");
        if (g("gauze")) L.push("Remove gauze; cover bladder with non-adherent plastic film; saline irrigation.");
        L.push("No umbilical lines; keep warm; transfer to exstrophy centre.");
        if (g("cloacal")) { L.push("Cloacal exstrophy: neonatal surgery, spinal imaging, sex/genital assessment, MDT."); return L; }
        L.push(h <= 72 ? "Within 72 h: early closure may avoid osteotomy." : "Beyond 72 h: closure likely needs pelvic osteotomy.");
        if (d >= 40) L.push("Diastasis " + d + " mm: osteotomy likely needed.");
        if (g("spine")) L.push("Spinal anomaly: MRI, neurosurgery.");
        L.push("Plan: epispadias repair 6–12 months; bladder neck repair ~4–5 years; VUR prophylaxis.");
        return L;
      });
    },
    chargecalc(el, U) {
      build(el, U, "CHARGE (Verloes criteria)", [["minor", "Number of minor criteria (heart, oesophageal, hypothalamic-pituitary, ear, cranial nerve, rhombencephalic, intellectual disability)", "e.g. 2"]], [["col", "Coloboma"], ["cho", "Choanal atresia/stenosis"], ["scc", "Semicircular canal hypoplasia"], ["chd7", "Pathogenic CHD7 variant"], ["c22", "22q11 deletion found"]], (v, g) => {
        const mi = v("minor"), L = [];
        if (!n(mi) || mi < 0 || mi > 7 || mi !== Math.round(mi)) return null;
        if (g("c22")) { L.push("22q11 deletion: not CHARGE — 22q11 pathway."); return L; }
        const mj = ["col", "cho", "scc"].filter(k => g(k)).length;
        let cat = mj === 3 || (mj === 2 && mi >= 2) ? "Typical CHARGE" : (mj === 2 && mi === 1) ? "Partial CHARGE" : ((mj === 2 && mi === 0) || (mj === 1 && mi >= 3)) ? "Atypical CHARGE" : null;
        if (cat) L.push(cat + " (" + mj + " major, " + mi + " minor).");
        else L.push("Criteria not met (" + mj + " major, " + mi + " minor).");
        if (g("chd7")) L.push("CHD7 variant confirms diagnosis (proposed major criterion).");
        else if (cat || mj >= 1) L.push("Send CHD7 testing and microarray.");
        if (cat || g("chd7")) L.push("Check airway, swallow, echo, hearing, vision, kidneys, endocrine.");
        return L;
      });
    },
    moebcalc(el, U) {
      build(el, U, "Moebius syndrome", [["age", "Age (years)", "e.g. 2"]], [["bilat7", "Bilateral facial weakness"], ["abd", "Cannot abduct eyes (VI)"], ["vert", "Vertical gaze preserved"], ["eye", "Incomplete eye closure/exposure"], ["feed", "Feeding/weight problems"], ["limb", "Limb/chest anomaly"], ["trauma", "Forceps delivery, unilateral, improving"]], (v, g) => {
        const a = v("age"), L = [];
        if (!n(a) || a < 0 || a > 80) return null;
        if (g("trauma") && !g("bilat7")) { L.push("Unilateral improving palsy after instrumental delivery: birth-trauma facial palsy — usually recovers."); return L; }
        if (!(g("bilat7") && g("abd"))) { L.push("Select findings (bilateral VII + VI palsy)."); return L; }
        L.push("Moebius syndrome" + (g("vert") ? " (vertical gaze preserved)" : "") + ": MRI brainstem, hearing, development.");
        if (g("eye")) L.push("Eye: lubricants, night taping; ophthalmology.");
        if (g("feed")) L.push("Feeding team: special teats, NG/gastrostomy if faltering.");
        if (g("limb")) L.push("Limb/chest anomaly: orthopaedics/Poland assessment.");
        L.push(a >= 5 ? "Refer for smile surgery (free gracilis, masseteric nerve)." : "Speech therapy; smile surgery from ~5 years.");
        return L;
      });
    },
    polcalc(el, U) {
      build(el, U, "Poland syndrome", [["age", "Age (years)", "e.g. 10"]], [["female", "Female"], ["rib", "Rib defect/lung herniation"], ["hand", "Symbrachydactyly"], ["lat", "Latissimus dorsi absent on imaging"], ["distress", "Body-image distress"], ["breastdone", "Breast development complete"]], (v, g) => {
        const a = v("age"), L = [];
        if (!n(a) || a < 0 || a > 90) return null;
        if (g("rib")) L.push("Rib defect/lung herniation: chest wall reconstruction (thoracic surgery).");
        if (g("hand")) L.push(a < 5 ? "Hand: syndactyly release in early childhood." : "Hand: hand-surgery review for function.");
        if (g("female")) L.push(g("breastdone") ? "Definitive breast reconstruction (implant ± fat grafting, or flap)." : a >= 10 ? "Puberty: tissue expander/prosthesis until growth completes." : "Breast reconstruction after puberty.");
        else L.push(a >= 14 ? "Chest contour: custom implant or fat grafting." : "Contour surgery after growth.");
        if (g("lat")) L.push("Latissimus absent: use fat grafting or free flap (e.g. gracilis).");
        if (g("distress")) L.push("Psychological support.");
        return L;
      });
    }
  });
})();
