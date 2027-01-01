/* N-431 calculators: blmcalc, cocalc, ttdcalc, wrncalc, glutcalc */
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
    blmcalc(el, U) {
      build(el, U, "Bloom syndrome", [["age", "Age (years)", "e.g. 20"], ["ht", "Adult or current height (cm)", "e.g. 145"], ["igm", "Serum IgM (g/L)", "e.g. 0.3"]], [["rash", "Sun-sensitive facial telangiectatic rash"], ["blm", "Biallelic BLM variants or raised sister chromatid exchange"], ["inf", "Recurrent chest or ear infection"], ["canc", "Cancer diagnosed or suspected"], ["ct", "Repeated CT imaging planned"], ["dm", "Diabetes or insulin resistance"]], (v, g) => {
        const a = v("age"), h = v("ht"), m = v("igm"), L = [];
        if (!n(a) || a < 0 || a > 90 || !n(h) || h < 30 || h > 200 || !n(m) || m < 0 || m > 20) return null;
        if (g("canc")) L.push("Cancer suspected or diagnosed: tell the oncology team the diagnosis BEFORE the first cycle — chemotherapy doses must be reduced and radiotherapy avoided where possible.");
        if (g("blm")) L.push("Diagnosis confirmed: enrol in a written surveillance programme.");
        else if (g("rash") && h < 160) L.push("Sun-sensitive facial rash with marked short stature: test BLM, and use sister chromatid exchange studies if sequencing is inconclusive.");
        if (m < 0.4) L.push("IgM " + m + " g/L is low: immunology review, prompt antibiotics, consider immunoglobulin replacement.");
        if (g("inf")) L.push("Recurrent infection: check immunoglobulins and imaging for bronchiectasis.");
        if (a >= 10) L.push("From about 10 years: annual full blood count to look for leukaemia.");
        if (a >= 18) L.push("Adult: colonoscopy and annual skin examination; breast MRI from about 18 in women.");
        if (g("dm") || a >= 20) L.push("Check HbA1c yearly — insulin resistance and diabetes are common from the twenties.");
        if (g("ct")) L.push("Avoid repeated CT: use ultrasound or MRI, since ionising radiation adds to cancer risk.");
        L.push("Sun protection and calorie-dense feeding at every visit.");
        return L;
      });
    },
    cocalc(el, U) {
      build(el, U, "Cockayne syndrome care", [["age", "Age (years)", "e.g. 6"], ["wt", "Weight centile", "e.g. 1"], ["bp", "Systolic blood pressure centile", "e.g. 95"]], [["reg", "Loss of previously gained skills"], ["hear", "Hearing loss"], ["eye", "Retinopathy or cataract"], ["swal", "Choking or poor swallowing"], ["met", "Metronidazole prescribed or being considered"], ["cont", "Joint contractures"]], (v, g) => {
        const a = v("age"), w = v("wt"), b = v("bp"), L = [];
        if (!n(a) || a < 0 || a > 40 || !n(w) || w < 0 || w > 100 || !n(b) || b < 0 || b > 100) return null;
        if (g("met")) L.push("STOP: metronidazole can cause life-threatening liver failure in Cockayne syndrome — choose another drug and record the warning on every chart.");
        if (g("reg")) L.push("Regression recorded: confirm the diagnosis with ERCC6 and ERCC8 testing and arrange MRI (basal ganglia calcification, tigroid white matter).");
        L.push(w < 3 ? "Weight centile " + w + ": dietetic review, calorie supplementation, and discuss gastrostomy early." : "Continue plotting weight at every visit.");
        if (g("swal")) L.push("Swallowing difficulty: speech and language assessment; gastrostomy to prevent aspiration.");
        if (g("hear")) L.push("Hearing loss: audiology and hearing aids — it is progressive.");
        if (g("eye")) L.push("Retinopathy or cataract: ophthalmology review, low-vision support.");
        if (b >= 90) L.push("Blood pressure on the " + b + "th centile: check creatinine and urine — renal disease is part of the syndrome.");
        if (g("cont")) L.push("Contractures: physiotherapy, splinting, spasticity treatment.");
        L.push("Photoprotection, dental prevention and, where appropriate, early palliative care involvement.");
        return L;
      });
    },
    ttdcalc(el, U) {
      build(el, U, "Trichothiodystrophy", [["age", "Age (years)", "e.g. 5"], ["anc", "Neutrophil count (x10^9/L)", "e.g. 1.0"], ["tsh", "TSH (mIU/L)", "e.g. 6"]], [["tiger", "Tiger-tail banding on polarised microscopy"], ["photo", "Photosensitivity"], ["ich", "Ichthyosis"], ["inf", "Recurrent or severe infection"], ["sweat", "Reduced or absent sweating"], ["delay", "Developmental delay"]], (v, g) => {
        const a = v("age"), c = v("anc"), t = v("tsh"), L = [];
        if (!n(a) || a < 0 || a > 80 || !n(c) || c < 0 || c > 50 || !n(t) || t < 0 || t > 200) return null;
        L.push(g("tiger") ? "Tiger-tail banding confirms trichothiodystrophy — no genetic test is needed to start care." : "Pluck hairs and examine under polarised light: tiger-tail banding is quick, cheap and decisive.");
        if (c < 1.5) L.push("Neutrophils " + c + " x10^9/L: neutropenia — treat fever urgently and repeat counts; infection is the main cause of death.");
        if (g("inf")) L.push("Recurrent infection: immunoglobulins, blood counts, low threshold for antibiotics and chest imaging.");
        if (t > 5) L.push("TSH " + t + " mIU/L: confirm with free T4 and treat hypothyroidism — it is part of the syndrome.");
        if (g("photo")) L.push("Photosensitive form: rigorous sun protection — but reassure the family that skin cancer risk is not increased as it is in xeroderma pigmentosum.");
        if (g("ich")) L.push("Ichthyosis: generous emollients; avoid harsh keratolytics in young children.");
        if (g("sweat")) L.push("Reduced sweating: avoid heat, use cooling measures, plan for hot weather and fever.");
        if (g("delay")) L.push("Developmental delay: early intervention, schooling support, hearing and vision checks.");
        L.push("Gentle hair care — no heat, dye or chemical treatment; plot growth at every visit.");
        return L;
      });
    },
    wrncalc(el, U) {
      build(el, U, "Werner syndrome", [["age", "Age (years)", "e.g. 35"], ["hba1c", "HbA1c (%)", "e.g. 8"], ["ht", "Height (cm)", "e.g. 150"]], [["cat", "Bilateral cataracts"], ["hair", "Premature greying or thinning"], ["skin", "Scleroderma-like skin or ankle ulcer"], ["voice", "High-pitched or hoarse voice"], ["wrn", "Biallelic WRN variants confirmed"], ["surg", "Surgery or amputation being considered"]], (v, g) => {
        const a = v("age"), h = v("hba1c"), ht = v("ht"), L = [];
        if (!n(a) || a < 5 || a > 90 || !n(h) || h < 3 || h > 20 || !n(ht) || ht < 80 || ht > 200) return null;
        let card = 0; if (g("cat")) card++; if (g("hair")) card++; if (g("skin")) card++; if (ht < 160) card++;
        L.push(card >= 3 ? card + " of the four cardinal signs (cataracts, hair change, skin change, short stature) present: send WRN sequencing — it finds over 95% of variants." : card + " cardinal sign(s) present: keep Werner syndrome in mind and reassess; ask about the pubertal growth spurt.");
        if (g("voice")) L.push("A high-pitched or hoarse voice is a useful supporting sign.");
        if (h >= 6.5) L.push("HbA1c " + h + "%: insulin-resistant diabetes — metformin-based treatment, lipids, blood pressure and smoking cessation.");
        if (g("skin")) L.push("Ankle or heel ulcer: offloading and meticulous dressing; avoid radical surgery or amputation, which often does more harm than good.");
        if (g("cat")) L.push("Cataract surgery is usually needed, but warn the surgeon that wound healing is poor.");
        if (g("surg")) L.push("Any operation: plan for slow healing and choose the most conservative option.");
        if (g("wrn") || card >= 3) L.push("Surveillance: lipids, thyroid function, DEXA, and screening for breast, colorectal, thyroid and skin cancer — risk is about tenfold, with sarcomas as common as carcinomas.");
        if (a >= 40) L.push("Over 40: cardiovascular risk is high — myocardial infarction and cancer are the leading causes of death.");
        return L;
      });
    },
    glutcalc(el, U) {
      build(el, U, "GLUT1 deficiency", [["csf", "CSF glucose (mmol/L)", "e.g. 2.0"], ["blood", "Paired blood glucose (mmol/L)", "e.g. 5.0"], ["age", "Age (years)", "e.g. 2"]], [["fast", "Fasted 4–6 hours before the lumbar puncture"], ["sz", "Seizures worse before meals"], ["mov", "Ataxia, dystonia or exercise-induced dyskinesia"], ["micro", "Acquired microcephaly"], ["pb", "On phenobarbital"], ["diet", "Ketogenic diet already started"]], (v, g) => {
        const c = v("csf"), b = v("blood"), a = v("age"), L = [];
        if (!n(c) || c < 0 || c > 15 || !n(b) || b <= 0 || b > 40 || !n(a) || a < 0 || a > 90) return null;
        const ratio = c / b;
        L.push("CSF-to-blood glucose ratio " + ratio.toFixed(2) + " (CSF " + c + ", blood " + b + " mmol/L).");
        if (!g("fast")) L.push("The sample was not taken fasting: the ratio can be falsely normal — repeat after a 4–6 hour fast with a simultaneous blood sample.");
        if (c < 2.2 || ratio < 0.45) L.push("Low CSF glucose or ratio: send SLC2A1 sequencing and start planning a ketogenic diet — it is the standard of care and should begin as early as possible.");
        else L.push("CSF glucose and ratio are not in the typical range; if the clinical picture still fits, repeat fasting and test SLC2A1 anyway.");
        if (g("sz")) L.push("Seizures worse before meals strongly support the diagnosis.");
        if (g("mov")) L.push("Movement features may respond less well than seizures — counsel the family accordingly.");
        if (g("micro")) L.push("Acquired microcephaly: start diet promptly, while brain growth continues.");
        if (g("pb")) L.push("Phenobarbital inhibits GLUT1 — change to another antiseizure medicine.");
        if (g("diet")) L.push("On diet: monitor ketones, growth, lipids, acidosis and kidney stones; supplement carnitine and vitamins; avoid fasting during illness or surgery.");
        if (a >= 16) L.push("Adults find the diet harder to sustain — dietetic support is essential.");
        return L;
      });
    }
  });
})();
