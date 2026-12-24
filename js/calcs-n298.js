/* N-298 calculators: mirizzicalc, pkdcalc, wspleencalc, malscalc, carolicalc. Sources on each page (Mirizzi reviews, PK deficiency guideline 2024, wandering spleen recalled, MALS cohorts, Caroli recalled). */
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
    mirizzicalc(el, U) {
      build(el, U, "Mirizzi classification tool", [["bili", "Bilirubin (µmol/L)", "e.g. 85"], ["frac", "Fistula size as % of duct circumference (0 if none)", "e.g. 0"]], [["impact", "Stone impacted in cystic duct/Hartmann's pouch"], ["chd", "Dilated CHD/intrahepatic ducts with normal distal CBD"], ["destroy", "Complete destruction of bile duct wall"], ["enteric", "Cholecystoenteric fistula"], ["ileus", "Gallstone ileus"], ["fever", "Fever/rigors (cholangitis)"], ["mass", "Mass lesion/raised CA19-9"]], (v, g) => {
        const b = v("bili"), fr = v("frac"), L = [];
        if (!n(b) || b < 0 || b > 1500 || !n(fr) || fr < 0 || fr > 100) return null;
        if (!(g("impact") && g("chd"))) { L.push("Imaging criteria for Mirizzi not met — MRCP/ERCP to clarify."); }
        else {
          let t = g("destroy") || fr > 66 ? "IV" : fr > 33 ? "III" : fr > 0 ? "II" : "I";
          if (g("enteric")) t += " + V" + (g("ileus") ? "b (gallstone ileus)" : "a");
          L.push("Csendes type " + t + ".");
          const base = t.charAt(0) === "I" && t.charAt(1) !== "I" && t.charAt(1) !== "V" ? "I" : t.split(" ")[0];
          if (base === "I") L.push("Plan: cholecystectomy (often subtotal, fundus first); avoid Calot's dissection if dense.");
          else if (base === "II") L.push("Plan: subtotal cholecystectomy + fistula closure (gallbladder flap) ± T-tube.");
          else L.push("Plan: Roux-en-Y hepaticojejunostomy (experienced HPB surgeon).");
          if (g("enteric")) L.push("Close enteric fistula" + (g("ileus") ? "; enterotomy and stone extraction for ileus." : "."));
        }
        if (b > 50 || g("fever")) L.push("Bilirubin " + b + (g("fever") ? " with fever — cholangitis: antibiotics + ERCP stent." : " — preoperative ERCP stent."));
        if (g("mass")) L.push("Exclude gallbladder cancer/cholangiocarcinoma (CT, frozen section).");
        return L;
      });
    },
    pkdcalc(el, U) {
      build(el, U, "PK deficiency tool", [["hb", "Haemoglobin (g/L)", "e.g. 85"], ["retic", "Reticulocytes (%)", "e.g. 12"], ["ferr", "Ferritin (µg/L)", "e.g. 650"], ["tx", "Transfusions in past year", "e.g. 2"]], [["dat", "DAT negative"], ["sph", "Spherocytes/EMA abnormal"], ["g6pd", "G6PD deficient"], ["hbs", "Abnormal haemoglobin studies"], ["pk", "Low PK activity or PKLR biallelic variants"], ["splen", "Already splenectomised"], ["gs", "Gallstones"], ["adult", "Age ≥ 18"]], (v, g) => {
        const hb = v("hb"), r = v("retic"), f = v("ferr"), t = v("tx"), L = [];
        if (!n(hb) || hb < 20 || hb > 200 || !n(r) || r < 0 || r > 80 || !n(f) || f < 0 || f > 20000 || !n(t) || t < 0 || t > 60) return null;
        if (g("sph") || g("g6pd") || g("hbs")) L.push("Alternative cause found (spherocytosis/G6PD/haemoglobinopathy) — manage that.");
        else if (g("pk")) L.push("PK deficiency confirmed.");
        else if (g("dat") && r > 3) L.push("DAT-negative non-spherocytic haemolysis: PK activity" + (t > 0 ? " — transfused, so prefer PKLR genetics." : " + PKLR sequencing."));
        if (f > 1000) L.push("Ferritin " + f + ": iron overload — liver MRI, chelation (deferasirox).");
        else if (f > 500) L.push("Ferritin " + f + ": monitor closely; liver MRI.");
        if (g("pk")) {
          L.push("Folic acid; transfuse by symptoms/growth" + (hb < 70 ? " (Hb " + hb + " low)." : "."));
          if (!g("splen") && t >= 6) L.push("Frequent transfusion: consider splenectomy (vaccinate first)" + (g("gs") ? " + cholecystectomy." : "."));
          if (g("adult")) L.push("Adult: consider mitapivat (genotype-dependent response).");
        }
        return L;
      });
    },
    wspleencalc(el, U) {
      build(el, U, "Wandering spleen tool", [["age", "Age (years)", "e.g. 8"], ["hrs", "Hours of current pain (0 if none)", "e.g. 0"]], [["ectopic", "Spleen absent from LUQ/ectopic on imaging"], ["whorl", "Whorled vascular pedicle"], ["noenh", "Poor/absent enhancement or Doppler flow"], ["pain", "Acute severe pain/peritonism"], ["inter", "Intermittent pain episodes"], ["gv", "Gastric volvulus"], ["preg", "Pregnant"]], (v, g) => {
        const a = v("age"), h = v("hrs"), L = [];
        if (!n(a) || a < 0 || a > 100 || !n(h) || h < 0 || h > 1000) return null;
        if (!g("ectopic")) { L.push("Spleen not ectopic — wandering spleen unlikely."); return L; }
        if (g("noenh")) L.push("Infarcted/non-viable spleen: emergency splenectomy; then pneumococcal/Hib/meningococcal vaccines, penicillin prophylaxis.");
        else if (g("whorl") || g("pain")) L.push("Torsion with viable spleen: urgent laparoscopic detorsion + splenopexy.");
        else L.push("Uncomplicated wandering spleen: elective laparoscopic splenopexy (high torsion risk)" + (a < 18 ? "; preserve spleen in children." : "."));
        if (g("gv")) L.push("Reduce gastric volvulus + gastropexy.");
        if (g("preg")) L.push("Pregnancy: obstetric + surgical team; torsion risk increased.");
        if (h > 24 && g("pain")) L.push("Pain > 24 h: infarction more likely.");
        return L;
      });
    },
    malscalc(el, U) {
      build(el, U, "MALS assessment tool", [["psvexp", "Coeliac PSV in expiration (cm/s)", "e.g. 320"], ["psvins", "Coeliac PSV in inspiration (cm/s)", "e.g. 150"], ["sten", "CTA coeliac stenosis (%)", "e.g. 70"], ["wt", "Weight loss (kg)", "e.g. 6"]], [["pp", "Postprandial epigastric pain"], ["excl", "Endoscopy, US and gastric emptying normal"], ["hook", "Hook-shaped narrowing on CTA"], ["block", "Relief from coeliac plexus block"], ["ed", "Features of an eating disorder"], ["sma", "SMA also stenosed (atherosclerotic)"]], (v, g) => {
        const e = v("psvexp"), i = v("psvins"), s = v("sten"), w = v("wt"), L = [];
        if (!n(e) || e < 0 || e > 1000 || !n(i) || i < 0 || i > 1000 || !n(s) || s < 0 || s > 100 || !n(w) || w < 0 || w > 80) return null;
        const duplex = e >= 200 && e > i, cta = s >= 50 || g("hook");
        L.push("Duplex " + (duplex ? "supports compression (expiratory PSV " + e + " cm/s, falls on inspiration)." : "not diagnostic.") + " CTA " + (cta ? "supports (stenosis " + s + "%)." : "not diagnostic."));
        const clin = [g("pp"), w >= 5, g("excl"), g("block")].filter(Boolean).length;
        L.push("Clinical support " + clin + "/4.");
        if (g("sma")) L.push("SMA disease: chronic mesenteric ischaemia — vascular work-up.");
        if (g("ed")) L.push("Eating disorder features: psychiatric assessment before surgery.");
        if (duplex && cta && clin >= 3) L.push("MALS likely: laparoscopic ligament release + coeliac neurolysis; stent/bypass only for residual stenosis.");
        else if (duplex || cta) L.push("Imaging compression without enough clinical support — common incidental finding; avoid surgery.");
        return L;
      });
    },
    carolicalc(el, U) {
      build(el, U, "Caroli management tool", [["age", "Age (years)", "e.g. 25"], ["episodes", "Cholangitis episodes per year", "e.g. 3"], ["plt", "Platelets (×10⁹/L)", "e.g. 110"]], [["local", "Disease confined to one lobe"], ["diffuse", "Diffuse bilobar disease"], ["chf", "Congenital hepatic fibrosis/varices (Caroli syndrome)"], ["kidney", "ARPKD/renal impairment"], ["stones", "Intrahepatic stones"], ["mass", "Mass/rising CA19-9"], ["decomp", "Liver decompensation"]], (v, g) => {
        const a = v("age"), e = v("episodes"), p = v("plt"), L = [];
        if (!n(a) || a < 0 || a > 100 || !n(e) || e < 0 || e > 50 || !n(p) || p < 0 || p > 2000) return null;
        if (g("mass")) L.push("Possible cholangiocarcinoma (~7% risk): MRI/CT, CA19-9, HPB MDT.");
        if (g("local")) L.push("Localised disease: hepatic resection (curative, removes cancer risk).");
        if (g("diffuse") && (e >= 3 || g("decomp"))) L.push("Diffuse disease with recurrent cholangitis/decompensation: liver transplant assessment" + (g("kidney") ? " (consider combined liver–kidney)." : "."));
        else if (g("diffuse")) L.push("Diffuse disease: medical management, transplant referral if worsening.");
        if (e >= 2) L.push(e + " cholangitis episodes/year: rotating prophylactic antibiotics.");
        if (g("stones")) L.push("Stones: ursodeoxycholic acid; ERCP/percutaneous clearance.");
        if (g("chf") || p < 150) L.push("Portal hypertension likely (platelets " + p + "): variceal screening endoscopy.");
        if (g("kidney")) L.push("Renal follow-up (ARPKD).");
        if (!L.length) L.push("Tick features.");
        return L;
      });
    }
  });
})();
