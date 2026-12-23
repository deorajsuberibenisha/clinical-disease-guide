/* Calculators for batch N-191 (23 Dec 2026): arvccheck, pvccalc, lvtcalc, pcncheck, gbpcalc.
   Sources as named on each page: 2023 ESC cardiomyopathy (Padua); PVC burden reviews / HRS 2019;
   AHA 2022 LV thrombus statement; Kyoto 2024 IPMN; ESGAR/EAES/EFISDS/ESGE 2022 gallbladder polyps. */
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

  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

    arvccheck(el, U) {
      build(el, U, "Arrhythmogenic cardiomyopathy suspicion and risk", [["pvc", "24 h PVC count", "e.g. 1200"], ["rvef", "RV ejection fraction (%)", "e.g. 40"], ["lvef", "LV ejection fraction (%)", "e.g. 55"]],
        [["twi", "T-wave inversion V1–V3 (age &gt; 14, no RBBB)"], ["eps", "Epsilon wave"], ["lbbbvt", "VT with LBBB morphology"], ["rvimg", "RV regional akinesia/dilatation on echo/CMR"], ["lge", "LV late gadolinium enhancement"], ["fam", "First-degree relative with ACM or sudden death &lt; 35"], ["gene", "Pathogenic desmosomal variant"], ["sync", "Unexplained (arrhythmic) syncope"], ["nsvt", "Non-sustained VT"], ["arrest", "Aborted cardiac arrest / unstable sustained VT"]],
        (v, g) => {
          const p = v("pvc"), r = v("rvef"), l = v("lvef"), L = [];
          if ((!isNaN(p) && (p < 0 || p > 100000)) || (!isNaN(r) && (r < 5 || r > 80)) || (!isNaN(l) && (l < 5 || l > 80))) return null;
          const feats = ["twi", "eps", "lbbbvt", "rvimg", "lge", "fam", "gene"].filter(g).length + (!isNaN(r) && r <= 45 ? 1 : 0);
          L.push(feats >= 3 ? `<b>${feats} diagnostic features — ACM likely</b>: formal Padua criteria with cardiology.` : feats >= 1 ? `${feats} feature(s): possible ACM — ECG, Holter, echo/CMR, family history.` : "No ACM features ticked.");
          if (g("arrest")) L.push("<b>Secondary prevention ICD indicated.</b>");
          else {
            const rf = [g("sync"), g("nsvt"), !isNaN(p) && p >= 1000, !isNaN(r) && r < 40, !isNaN(l) && l < 45].filter(Boolean).length;
            if (rf) L.push(`${rf} arrhythmic risk factor(s) (syncope, NSVT, PVC ≥ 1000/24 h, RV/LV dysfunction): ICD discussion/risk calculator.`);
            if (!isNaN(l) && l <= 35) L.push("LVEF ≤ 35%: ICD generally indicated; HF therapy.");
          }
          if (feats >= 1) L.push("Avoid competitive/high-intensity endurance exercise; beta-blocker; family screening.");
          return L;
        });
    },

    pvccalc(el, U) {
      build(el, U, "PVC burden", [["pvc", "PVCs in recording", "e.g. 18000"], ["total", "Total beats in recording", "e.g. 100000"], ["ef", "LVEF (%)", "e.g. 50"]],
        [["sym", "Symptomatic"], ["struct", "Structural heart disease"], ["red", "Red flag (exertional syncope, family SCD, polymorphic/exercise-induced)"], ["rvot", "LBBB inferior axis (outflow tract)"]],
        (v, g) => {
          const p = v("pvc"), t = v("total"), e = v("ef"), L = [];
          if ((!isNaN(p) && (p < 0 || p > 200000)) || (!isNaN(t) && (t < 1000 || t > 400000)) || (!isNaN(e) && (e < 5 || e > 85))) return null;
          if (isNaN(p) || isNaN(t)) return ["Enter PVC count and total beats (24 h ≈ 100 000)."];
          if (p > t) return null;
          const b = Math.round(p / t * 1000) / 10;
          L.push(`Burden <b>${b}%</b> ${b > 20 ? "(high)" : b > 10 ? "(moderate–high)" : "(low)"}.`);
          if (g("red")) L.push("<b>Red flag: exclude ARVC, CPVT, ischaemia — CMR/exercise test, cardiology.</b>");
          const low = !isNaN(e) && e < 50;
          if (low && b >= 10) L.push("Reduced EF with burden ≥ 10%: suspect PVC-induced cardiomyopathy — catheter ablation referral; HF therapy.");
          else if (low || g("struct")) L.push("Structural disease: treat underlying condition; CMR.");
          else if (b > 10) L.push("Normal EF, burden &gt; 10%: echo surveillance 6–12-monthly.");
          L.push(g("sym") ? `Symptoms: triggers, then beta-blocker or verapamil/diltiazem${g("rvot") ? "; ablation is an option for outflow-tract PVCs" : ""}.` : "Asymptomatic: reassurance and trigger reduction.");
          return L;
        });
    },

    lvtcalc(el, U) {
      build(el, U, "LV thrombus antithrombotic planner", [["days", "Days since MI (0 if not MI)", "e.g. 3"]],
        [["thr", "LV thrombus confirmed"], ["pci", "Recent PCI with stent"], ["hbr", "High bleeding risk"], ["mech", "Mechanical valve / antiphospholipid syndrome"], ["egfr", "eGFR &lt; 15 or dialysis"], ["res", "Repeat imaging shows resolution"]],
        (v, g) => {
          const d = v("days"), L = [];
          if (!isNaN(d) && (d < 0 || d > 3650)) return null;
          if (!g("thr")) return ["Tick if LV thrombus confirmed (echo with contrast agent or CMR)."];
          const oac = g("mech") || g("egfr") ? "warfarin (INR 2–3)" : "full-dose DOAC or warfarin";
          if (g("res")) { L.push("Thrombus resolved: stop anticoagulant if LV function recovered; continue antiplatelet per ACS plan."); return L; }
          L.push(`Anticoagulate with ${oac}.`);
          L.push(g("hbr") ? "High bleeding risk: 1–3 months, then re-image." : "Duration about 3 months, then repeat imaging.");
          if (g("pci") || (!isNaN(d) && d > 0 && d < 365)) L.push("Post-MI/PCI: short triple therapy (≤ 1 week–1 month) then OAC + clopidogrel; PPI.");
          return L;
        });
    },

    pcncheck(el, U) {
      build(el, U, "Pancreatic cyst triage (Kyoto 2024)", [["size", "Cyst size (mm)", "e.g. 18"], ["mpd", "Main pancreatic duct (mm)", "e.g. 3"]],
        [["jaund", "Obstructive jaundice"], ["nod5", "Enhancing mural nodule ≥ 5 mm / solid component"], ["cyto", "Suspicious/positive cytology"], ["panc", "Pancreatitis from cyst"], ["ca199", "Raised CA 19-9"], ["grow", "Growth ≥ 2.5 mm/year"], ["nodsm", "Nodule &lt; 5 mm or thickened wall"], ["unfit", "Unfit for pancreatic surgery"], ["stable5", "Stable ≥ 5 years"]],
        (v, g) => {
          const s = v("size"), m = v("mpd"), L = [];
          if ((!isNaN(s) && (s < 1 || s > 200)) || (!isNaN(m) && (m < 0.5 || m > 40))) return null;
          if (isNaN(s)) return ["Enter cyst size."];
          const hrs = g("jaund") || g("nod5") || g("cyto") || (!isNaN(m) && m >= 10);
          const wf = [g("panc"), g("ca199"), g("grow"), g("nodsm"), s >= 30, !isNaN(m) && m >= 5 && m < 10].filter(Boolean).length;
          if (g("unfit")) L.push("Unfit for surgery: surveillance usually not appropriate — discuss goals.");
          if (hrs) L.push("<b>High-risk stigmata: resection (if fit) — MDT.</b>");
          else if (wf) L.push(`${wf} worrisome feature(s): EUS ± FNA, MDT; surveillance 3–6-monthly or surgery.`);
          else if (s <= 20 && g("stable5")) L.push("≤ 20 mm stable 5 years: surveillance may be stopped (or continued — shared decision).");
          else L.push(s < 20 ? "&lt; 20 mm: MRI at 6 months, then every 18 months if stable." : s < 30 ? "20–30 mm: MRI 6-monthly ×2, then 12-monthly if stable." : "≥ 30 mm: 6-monthly surveillance.");
          return L;
        });
    },

    gbpcalc(el, U) {
      build(el, U, "Gallbladder polyp (2022 European guideline)", [["size", "Polyp size (mm)", "e.g. 7"], ["growth", "Growth in last 2 years (mm)", "e.g. 0"]],
        [["age60", "Age &gt; 60"], ["psc", "Primary sclerosing cholangitis"], ["asian", "Asian ethnicity"], ["sess", "Sessile polyp / focal wall thickening &gt; 4 mm"], ["sym", "Biliary symptoms"], ["unfit", "Unfit for / declines surgery"]],
        (v, g) => {
          const s = v("size"), gr = v("growth"), L = [];
          if ((!isNaN(s) && (s < 1 || s > 80)) || (!isNaN(gr) && (gr < 0 || gr > 50))) return null;
          if (isNaN(s)) return ["Enter polyp size."];
          const rf = ["age60", "psc", "asian", "sess"].filter(g).length;
          L.push(`${rf} risk factor(s).`);
          let act;
          if (s >= 10 || (s >= 6 && rf) || g("sym")) act = "Cholecystectomy recommended" + (s >= 15 ? " — large polyp: stage, consider malignancy" : "") + ".";
          else if ((s >= 6) || (s <= 5 && rf)) act = "Ultrasound at 6 months, 1 year and 2 years; stop if no growth.";
          else act = "≤ 5 mm, no risk factors: no follow-up needed.";
          if (!isNaN(gr) && gr >= 2 && s < 10) act += " Growth ≥ 2 mm in 2 years: weigh size and risk factors — MDT; cholecystectomy often advised.";
          if (g("unfit") && /Cholecystectomy/.test(act)) act += " Patient unfit/declines: discuss surveillance.";
          L.push(act);
          return L;
        });
    }
  });
})();
