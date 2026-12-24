/* N-311 calculators: sbbcalc, gavecalc, desmoidcalc, pouchcalc, srhcalc. Sources on each page (ACG/ESGE small bowel, GAVE reviews, desmoid global consensus, pouchitis reviews, SRH series). */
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
    sbbcalc(el, U) {
      build(el, U, "Small bowel bleed tool", [["age", "Age (years)", "e.g. 68"], ["hb", "Haemoglobin (g/L)", "e.g. 85"]], [["scopes", "Good-quality OGD + colonoscopy normal"], ["overt", "Overt bleeding (melaena/maroon)"], ["unstable", "Haemodynamically unstable/active brisk bleed"], ["stricture", "Crohn's, prior bowel surgery or obstructive symptoms"], ["nsaid", "NSAID/antithrombotic use"], ["as", "Aortic stenosis/LVAD/CKD"]], (v, g) => {
        const a = v("age"), h = v("hb"), L = [];
        if (!n(a) || a < 1 || a > 110 || !n(h) || h < 20 || h > 200) return null;
        if (g("unstable")) { L.push("Unstable/active: resuscitate, transfuse, CT angiography → embolisation/urgent enteroscopy."); return L; }
        if (!g("scopes")) L.push("Ensure adequate OGD + colonoscopy first (missed Cameron, GAVE, angioectasia).");
        else if (g("stricture")) L.push("Stricture risk: CT enterography (or patency capsule) before capsule.");
        else L.push("Capsule endoscopy" + (g("overt") ? " within 48 h of overt bleed." : "."));
        L.push(a >= 40 ? "Likely causes: angioectasia, NSAID enteropathy, tumour." : "Likely causes: Crohn's, Meckel's (consider Meckel scan), tumour, Dieulafoy.");
        if (g("scopes")) L.push("Positive capsule → device-assisted enteroscopy for therapy.");
        if (g("nsaid")) L.push("Stop NSAIDs; review antithrombotics.");
        if (g("as")) L.push("Angioectasia association (Heyde/LVAD/CKD) — octreotide if recurrent.");
        if (h < 100) L.push("Iron replacement (IV if intolerant/ongoing loss); transfuse if Hb < 70 or symptomatic.");
        return L;
      });
    },
    gavecalc(el, U) {
      build(el, U, "GAVE tool", [["hb", "Haemoglobin (g/L)", "e.g. 80"], ["tx", "Transfusions in last 3 months", "e.g. 2"], ["sess", "APC sessions done", "e.g. 0"]], [["antral", "Antral striped/punctate pattern"], ["cirr", "Cirrhosis"], ["ssc", "Systemic sclerosis"], ["fundal", "Fundal/body mosaic pattern"]], (v, g) => {
        const h = v("hb"), t = v("tx"), s = v("sess"), L = [];
        if (![h, t, s].every(n) || h < 20 || h > 200 || t < 0 || t > 100 || s < 0 || s > 50) return null;
        if (g("fundal") && !g("antral")) L.push("Mosaic fundal pattern: portal hypertensive gastropathy — non-selective beta-blocker.");
        if (g("antral")) {
          L.push("GAVE: " + (s === 0 ? "start APC (or band ligation)." : s < 4 ? "continue APC sessions every 2–6 weeks; consider band ligation." : "refractory after " + s + " sessions: band ligation/RFA; surgical opinion (antrectomy)."));
          if (g("cirr")) L.push("Cirrhosis: beta-blockers/TIPS do not help GAVE; transplant assessment if eligible.");
          if (g("ssc")) L.push("Systemic sclerosis: rheumatology co-management.");
        }
        if (h < 70 || t >= 3) L.push("Severe anaemia/transfusion dependence (" + t + " units/3 months): transfuse and expedite endoscopic therapy.");
        L.push("IV iron replacement; monitor Hb monthly.");
        return L;
      });
    },
    desmoidcalc(el, U) {
      build(el, U, "Desmoid tool", [["size0", "Size at diagnosis (cm)", "e.g. 5"], ["size1", "Size now (cm)", "e.g. 5.5"]], [["abwall", "Abdominal wall site"], ["fap", "FAP/APC-associated or mesenteric"], ["sympt", "Pain/functional impairment"], ["threat", "Threatens organ (bowel/ureter/vessel/nerve)"], ["confirmed", "Biopsy confirmed (β-catenin/CTNNB1)"]], (v, g) => {
        const a = v("size0"), b = v("size1"), L = [];
        if (!n(a) || !n(b) || a <= 0 || b <= 0 || a > 60 || b > 60) return null;
        if (!g("confirmed")) { L.push("Core biopsy with β-catenin/CTNNB1 at a sarcoma centre; MRI."); return L; }
        const ch = Math.round((b - a) / a * 100);
        const prog = ch >= 20;
        L.push("Size change " + (ch >= 0 ? "+" : "") + ch + "%" + (prog ? " — progression (≥ 20%)." : " — stable/regressing."));
        if (g("fap")) L.push("Familial/mesenteric: colonoscopy/FAP genetics; avoid surgery if possible.");
        if (g("threat")) L.push("Organ-threatening: urgent sarcoma MDT — systemic therapy (sorafenib, nirogacestat) ± intervention.");
        else if (!prog && !g("sympt")) L.push("Active surveillance: MRI 1–2 months then 3–6 monthly.");
        else if (g("abwall") && !g("fap")) L.push("Progressive sporadic abdominal wall: surgery (or systemic therapy) per MDT.");
        else L.push("Progressive/symptomatic: systemic therapy (sorafenib, nirogacestat, pazopanib, low-dose chemotherapy) or cryoablation.");
        return L;
      });
    },
    pouchcalc(el, U) {
      build(el, U, "Pouch tool", [["freq", "Stools per day (baseline ~6)", "e.g. 12"], ["eps", "Episodes in last 12 months", "e.g. 1"]], [["scope", "Pouchoscopy confirms pouchitis"], ["cdiff", "C. difficile/CMV positive"], ["cuff", "Inflammation limited to rectal cuff"], ["fistula", "Fistula/abscess/pre-pouch ileitis"], ["dep", "Relapses on stopping antibiotics"], ["fail", "Failed rotation/combination antibiotics"]], (v, g) => {
        const f = v("freq"), e = v("eps"), L = [];
        if (!n(f) || f < 0 || f > 50 || !n(e) || e < 0 || e > 50) return null;
        if (g("cdiff")) L.push("Treat C. difficile/CMV first.");
        if (g("cuff")) L.push("Cuffitis: topical mesalazine/steroid suppositories.");
        if (g("fistula")) L.push("Fistula/pre-pouch ileitis: consider Crohn's of pouch — MRI, biologic.");
        if (!g("scope")) L.push("Confirm with pouchoscopy + biopsy before repeated antibiotics.");
        if (g("fail")) L.push("Refractory: vedolizumab (or other biologic); budesonide; consider pouch failure assessment.");
        else if (g("dep") || e >= 4) L.push("Chronic antibiotic-dependent: low-dose ciprofloxacin 250–500 mg/day or rotation (1–3 weekly) incl. rifaximin; probiotic maintenance.");
        else if (g("scope")) L.push("Acute pouchitis (" + f + "/day): ciprofloxacin 500 mg bd (or metronidazole) for 2 weeks.");
        return L;
      });
    },
    srhcalc(el, U) {
      build(el, U, "SRH tool", [["hb0", "Baseline Hb (g/L)", "e.g. 125"], ["hb1", "Current Hb (g/L)", "e.g. 85"], ["sbp", "Systolic BP (mmHg)", "e.g. 105"]], [["warf", "On warfarin"], ["doac", "On DOAC"], ["lmwh", "On heparin/LMWH"], ["blush", "Active extravasation on CTA"], ["femoral", "Weak knee extension/thigh numbness"], ["valve", "Mechanical valve"]], (v, g) => {
        const a = v("hb0"), b = v("hb1"), s = v("sbp"), L = [];
        if (![a, b, s].every(n) || a < 20 || a > 220 || b < 20 || b > 220 || s < 30 || s > 260) return null;
        const drop = a - b;
        L.push("Hb drop " + drop + " g/L" + (drop >= 20 ? " — significant bleed." : "."));
        const unstable = s < 90 || drop >= 40;
        L.push(unstable ? "UNSTABLE: resuscitate, activate major haemorrhage protocol, urgent CTA → embolisation." : "Stable: CTA to locate bleed; monitor Hb 6–12 hourly.");
        if (g("warf")) L.push("Warfarin: IV vitamin K + PCC.");
        if (g("doac")) L.push("DOAC: specific reversal (idarucizumab/andexanet) or PCC; check level.");
        if (g("lmwh")) L.push("Heparin/LMWH: stop; protamine (partial for LMWH).");
        if (g("valve")) L.push("Mechanical valve: cardiology input on reversal and restart timing.");
        if (g("blush")) L.push("Extravasation: interventional radiology for embolisation.");
        if (b < 70) L.push("Transfuse red cells (Hb " + b + ").");
        if (g("femoral")) L.push("Femoral neuropathy (iliopsoas haematoma): document; consider decompression if progressive.");
        return L;
      });
    }
  });
})();
