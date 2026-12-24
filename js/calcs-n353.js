/* N-353 calculators: bgascalc, ldhcalc, discswellcalc, complcalc, secabcalc. Sources on each page (ABG primers, LDH review, bilateral disc swelling CPG, complement lab guides, secondary immunodeficiency guidance). */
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
    bgascalc(el, U) {
      build(el, U, "Blood gas tool", [["ph", "pH", "e.g. 7.25"], ["pco2", "pCO2 (kPa)", "e.g. 3.2"], ["hco3", "Bicarbonate (mmol/L)", "e.g. 12"], ["na", "Sodium (mmol/L)", "e.g. 138"], ["cl", "Chloride (mmol/L)", "e.g. 102"], ["alb", "Albumin (g/L)", "e.g. 40"]], [["chronic", "Chronic lung disease (CO2 retainer)"]], (v, g) => {
        const ph = v("ph"), pk = v("pco2"), h = v("hco3"), na = v("na"), cl = v("cl"), al = v("alb"), L = [];
        if (!n(ph) || ph < 6.5 || ph > 8 || !n(pk) || pk < 1 || pk > 20 || !n(h) || h < 1 || h > 60 || !n(na) || na < 100 || na > 180 || !n(cl) || cl < 60 || cl > 140 || !n(al) || al < 5 || al > 60) return null;
        const pm = pk * 7.5;
        const ag = na - cl - h, agc = ag + 0.25 * (40 - al);
        L.push(ph < 7.35 ? "Acidaemia (pH " + ph + ")." : ph > 7.45 ? "Alkalaemia (pH " + ph + ")." : "pH " + ph + " normal — check for mixed disorder.");
        if (ph < 7.35) {
          if (h < 22) {
            const exp = 1.5 * h + 8;
            L.push("Metabolic acidosis. Winters expected pCO2 " + (exp - 2).toFixed(0) + "–" + (exp + 2).toFixed(0) + " mmHg; measured " + pm.toFixed(0) + ": " + (pm > exp + 2 ? "plus respiratory acidosis." : pm < exp - 2 ? "plus respiratory alkalosis." : "appropriate compensation."));
            L.push("Anion gap " + ag.toFixed(0) + " (albumin-corrected " + agc.toFixed(0) + "): " + (agc > 12 ? "high — lactate, ketones, renal failure, toxins." : "normal — GI/renal bicarbonate loss."));
            if (agc > 12) { const dr = (agc - 12) / (24 - h); L.push("Delta ratio " + dr.toFixed(1) + (dr > 2 ? ": coexisting metabolic alkalosis." : dr < 0.8 ? ": coexisting normal-AG acidosis." : ".")); }
          } else if (pm > 45) {
            const acute = 24 + (pm - 40) / 10, chron = 24 + 3.5 * (pm - 40) / 10;
            L.push("Respiratory acidosis (pCO2 " + pm.toFixed(0) + " mmHg). Expected HCO3 acute ~" + acute.toFixed(0) + ", chronic ~" + chron.toFixed(0) + (g("chronic") ? " — likely acute-on-chronic if HCO3 between." : "."));
          }
        } else if (ph > 7.45) {
          if (h > 26) { const exp = 40 + 0.7 * (h - 24); L.push("Metabolic alkalosis; expected pCO2 ~" + exp.toFixed(0) + " mmHg (measured " + pm.toFixed(0) + ")."); }
          else if (pm < 35) L.push("Respiratory alkalosis (pCO2 " + pm.toFixed(0) + " mmHg): hyperventilation, PE, sepsis, salicylate, pregnancy.");
        } else if ((h < 22 && pm < 35) || (h > 26 && pm > 45)) L.push("Both abnormal with normal pH: mixed or fully compensated disorder.");
        return L;
      });
    },
    ldhcalc(el, U) {
      build(el, U, "LDH tool", [["ldh", "LDH (U/L)", "e.g. 900"], ["uln", "Upper limit of normal (U/L)", "e.g. 250"]], [["hsamp", "Lab reported sample haemolysed"], ["hapt", "Low haptoglobin / high bilirubin / reticulocytosis"], ["plt", "Low platelets with schistocytes"], ["mcv", "Macrocytosis (MCV > 110)"], ["nodes", "Lymphadenopathy or mass"], ["hiv", "Immunocompromised with hypoxia"], ["ck", "Raised CK or AST/ALT"]], (v, g) => {
        const l = v("ldh"), u = v("uln"), L = [];
        if (!n(l) || l < 1 || l > 100000 || !n(u) || u < 50 || u > 1000) return null;
        const x = l / u;
        if (g("hsamp")) { L.push("Haemolysed sample: repeat carefully drawn sample first."); return L; }
        L.push("LDH " + x.toFixed(1) + "× upper limit" + (x <= 1 ? " — normal." : x < 2 ? " — mild, often non-specific." : x < 5 ? " — moderate." : " — very high."));
        if (g("plt")) L.push("Thrombocytopenia + schistocytes: TTP/HUS/HELLP — urgent haematology.");
        if (g("hapt")) L.push("Haemolysis screen positive: haemolytic anaemia work-up (DAT, film).");
        if (g("mcv") && x >= 3) L.push("Macrocytosis + high LDH: megaloblastic anaemia (B12/folate).");
        if (g("nodes")) L.push("Mass/nodes: lymphoma or other tumour — biopsy; check uric acid (tumour lysis).");
        if (g("hiv")) L.push("Immunocompromised + hypoxia: consider Pneumocystis pneumonia.");
        if (g("ck")) L.push("Muscle/liver enzymes raised: rhabdomyolysis, liver injury, ischaemia.");
        if (x > 1 && !g("hapt") && !g("plt") && !g("nodes") && !g("hiv") && !g("ck") && !g("mcv")) L.push("No pointer: haemolysis screen, LFT, CK, FBC, review drugs; repeat in 2–4 weeks.");
        return L;
      });
    },
    discswellcalc(el, U) {
      build(el, U, "Disc swelling tool", [["sbp", "Systolic BP (mmHg)", "e.g. 130"], ["dbp", "Diastolic BP (mmHg)", "e.g. 80"]], [["bil", "Both discs swollen"], ["pain", "Pain on eye movement / reduced acuity one eye"], ["drusen", "Drusen on OCT/ultrasound"], ["head", "Headache, worse lying, visual obscurations"], ["fever", "Fever, neck stiffness, confusion"], ["focal", "Focal neurological signs or reduced consciousness"]], (v, g) => {
        const s = v("sbp"), d = v("dbp"), L = [];
        if (!n(s) || s < 50 || s > 300 || !n(d) || d < 20 || d > 200) return null;
        if (s >= 180 || d >= 120) L.push("BP " + s + "/" + d + ": possible hypertensive emergency — treat per protocol.");
        if (g("drusen")) { L.push("Drusen confirmed: pseudopapilloedema — routine ophthalmology; visual fields."); return L; }
        if (!g("bil")) { L.push("Unilateral swelling: " + (g("pain") ? "optic neuritis likely" : "consider NAION, optic neuritis, compressive lesion") + " — urgent ophthalmology."); return L; }
        L.push("Bilateral swelling: treat as papilloedema — same-day MRI brain + MRV (or CT/CTV).");
        if (g("focal")) L.push("Focal signs/reduced consciousness: emergency imaging; no LP until mass excluded.");
        if (g("fever")) L.push("Fever/meningism: start meningitis treatment; image then LP.");
        L.push("If imaging normal: LP with opening pressure and CSF (IIH if > 25 cmH2O, normal CSF).");
        return L;
      });
    },
    complcalc(el, U) {
      build(el, U, "Complement tool", [["c3", "C3 (g/L)", "e.g. 0.6"], ["c4", "C4 (g/L)", "e.g. 0.08"], ["wks", "Weeks since infection (0 if none)", "e.g. 0"]], [["neph", "Haematuria/proteinuria"], ["swell", "Recurrent swelling without urticaria"], ["ana", "ANA/dsDNA positive"], ["neiss", "Recurrent Neisseria infection"]], (v, g) => {
        const c3 = v("c3"), c4 = v("c4"), w = v("wks"), L = [];
        if (!n(c3) || c3 < 0 || c3 > 5 || !n(c4) || c4 < 0 || c4 > 2 || !n(w) || w < 0 || w > 520) return null;
        const l3 = c3 < 0.75, l4 = c4 < 0.14;
        if (l3 && l4) L.push("Low C3 + low C4: classical pathway consumption — " + (g("ana") ? "active SLE/lupus nephritis likely." : "SLE, cryoglobulinaemia, endocarditis — check ANA, cryoglobulins."));
        else if (l3) L.push("Low C3, normal C4: alternative pathway — " + (w > 0 && w <= 12 ? "post-infectious GN likely; recheck C3 at 8–12 weeks." : w > 12 ? "persisting > 12 weeks: C3 glomerulopathy/aHUS — renal biopsy." : "C3 glomerulopathy, aHUS, post-infectious GN."));
        else if (l4) L.push("Low C4, normal C3: " + (g("swell") ? "hereditary angioedema likely — C1-inhibitor level and function." : "check C1-inhibitor; also early lupus, cryoglobulins."));
        else L.push("C3 and C4 normal (use local ranges).");
        if (g("neph") && (l3 || l4)) L.push("Nephritis with low complement: urgent nephrology.");
        if (g("neiss")) L.push("Recurrent Neisseria: CH50/AH50 for terminal complement deficiency; meningococcal vaccines.");
        return L;
      });
    },
    secabcalc(el, U) {
      build(el, U, "Antibody deficiency tool", [["igg", "IgG (g/L)", "e.g. 3.5"], ["inf", "Significant infections in last 12 months", "e.g. 4"]], [["sev", "Severe infection (sepsis, hospital IV antibiotics)"], ["proph", "Already on prophylactic antibiotics"], ["vacc", "Poor response to test vaccination"], ["loss", "Protein loss (nephrotic, enteropathy)"], ["bx", "Bronchiectasis"]], (v, g) => {
        const ig = v("igg"), i = v("inf"), L = [];
        if (!n(ig) || ig < 0 || ig > 40 || !n(i) || i < 0 || i > 50) return null;
        if (g("loss")) L.push("Protein loss: treat cause; IgG may recover.");
        if (ig >= 7) { L.push("IgG " + ig + " g/L: normal range — look for other causes of infection."); return L; }
        L.push("IgG " + ig + " g/L: " + (ig < 4 ? "markedly low." : "low."));
        const crit = ig < 4 && (i > 3 || g("sev"));
        if (crit && (g("proph") || g("vacc"))) L.push("Meets common criteria: immunoglobulin replacement (IVIG/SCIG); review at 12 months.");
        else if (crit) L.push("Near criteria: vaccinate (no live), test vaccine responses, start prophylactic antibiotics; IgRT if infections continue.");
        else L.push("Vaccinate (no live vaccines), early antibiotics for infections, monitor IgG 3–6 monthly.");
        if (g("bx")) L.push("Bronchiectasis: airway clearance, respiratory team.");
        return L;
      });
    }
  });
})();
