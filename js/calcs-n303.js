/* N-303 calculators: hdfncalc, ntepcalc, abscalc, softmcalc, nihfcalc. Sources on each page (Moise 2024, SMFM #63, #57, #75; ABS recalled). */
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
    hdfncalc(el, U) {
      build(el, U, "HDFN risk tool", [["ga", "Gestation (weeks)", "e.g. 24"], ["titre", "Antibody titre (reciprocal, e.g. 32 for 1:32; 0 if not done)", "e.g. 32"], ["mom", "MCA-PSV (MoM; 0 if not done)", "e.g. 1.2"]], [["kell", "Anti-Kell antibody"], ["neg", "Fetus antigen-negative (cffDNA/paternal)"], ["prev", "Previous affected pregnancy/IUT"], ["iut2", "≥ 2 previous IUTs this pregnancy"], ["hyd", "Hydrops on scan"]], (v, g) => {
        const ga = v("ga"), t = v("titre"), m = v("mom"), L = [];
        if (!n(ga) || ga < 4 || ga > 43 || !n(t) || t < 0 || t > 100000 || !n(m) || m < 0 || m > 5) return null;
        if (g("neg")) { L.push("Fetus antigen-negative: no fetal risk — routine care (repeat titres not needed per local policy)."); return L; }
        if (g("hyd")) L.push("Hydrops: severe anaemia likely — urgent fetal medicine for IUT.");
        const crit = g("kell") || g("prev") || t >= 16;
        L.push(crit ? "Above critical threshold" + (g("kell") ? " (Kell — refer at any titre)" : "") + ": fetal medicine referral; MCA-PSV every 1–2 weeks." : "Below critical titre: repeat titre every 4 weeks (2-weekly after 28 weeks).");
        if (m > 0) {
          const cut = g("iut2") ? 1.5 : 1.5;
          if (m > cut) L.push("MCA-PSV " + m + " MoM > 1.5: moderate–severe anaemia suspected — fetal blood sampling ± IUT" + (ga >= 35 ? " or delivery" : "") + (g("iut2") ? " (reduced reliability after ≥ 2 IUTs)" : "") + ".");
          else L.push("MCA-PSV " + m + " MoM ≤ 1.5: continue surveillance.");
        }
        L.push("Neonate: cord Hb, bilirubin, DAT; phototherapy/exchange; weekly Hb to 3 months (late anaemia).");
        return L;
      });
    },
    ntepcalc(el, U) {
      build(el, U, "Non-tubal ectopic tool", [["hcg", "β-hCG (IU/L)", "e.g. 15000"], ["sbp", "Systolic BP (mmHg)", "e.g. 115"]], [["scar", "Sac at anterior lower segment caesarean scar, empty cavity/cervix"], ["inter", "Eccentric sac, myometrial mantle < 5 mm (interstitial)"], ["cerv", "Sac in cervix below internal os"], ["fh", "Embryonic heart activity"], ["bleed", "Heavy bleeding/haemoperitoneum"], ["ivf", "IVF pregnancy with intrauterine sac too"]], (v, g) => {
        const h = v("hcg"), s = v("sbp"), L = [];
        if (!n(h) || h < 0 || h > 1000000 || !n(s) || s < 40 || s > 250) return null;
        if (s < 90 || g("bleed")) L.push("UNSTABLE/bleeding: resuscitate, crossmatch, major haemorrhage protocol; emergency surgery ± uterine artery embolisation.");
        if (g("scar")) L.push("Caesarean scar ectopic: NOT for expectant management — operative resection or ultrasound-guided aspiration, or intragestational methotrexate; avoid sharp curettage alone and systemic MTX alone.");
        if (g("inter")) L.push("Interstitial: MTX if stable" + (h < 5000 && !g("fh") ? " (favourable)" : " (less favourable — consider laparoscopic cornuostomy)") + ".");
        if (g("cerv")) L.push("Cervical: MTX (systemic/local) ± UAE; prepare for haemorrhage.");
        if (g("ivf")) L.push("Heterotopic: surgical removal of ectopic preserving intrauterine pregnancy (no MTX).");
        if (!g("scar") && !g("inter") && !g("cerv") && !g("ivf")) L.push("Site unclear: expert TVUS ± MRI; follow tubal ectopic/PUL pathway.");
        L.push("RhD-negative: no anti-D up to 11+6 weeks; from 12+0 weeks at least 250 IU with medical or surgical treatment (NICE, June 2026, covers up to 12+6 weeks). Serial hCG to negative.");
        return L;
      });
    },
    abscalc(el, U) {
      build(el, U, "ABS severity tool", [["rings", "Number of constriction rings", "e.g. 2"]], [["comp", "Distal cyanosis/poor capillary refill"], ["oedema", "Marked distal lymphoedema"], ["amp", "Digit/limb amputation"], ["syn", "Acrosyndactyly"], ["club", "Clubfoot"], ["cranio", "Craniofacial cleft/encephalocele"], ["wall", "Body wall defect"]], (v, g) => {
        const r = v("rings"), L = [];
        if (!n(r) || r < 0 || r > 30) return null;
        if (g("wall") || g("cranio")) L.push("Severe spectrum (limb–body wall/craniofacial): neonatal/surgical MDT; counselling.");
        if (g("comp")) L.push("URGENT: distal compromise — same-day band release.");
        else if (g("oedema")) L.push("Marked oedema: early release (days–weeks).");
        if (r > 0) L.push(r + " ring(s): staged Z-plasty release (≤ 50% circumference per stage traditionally).");
        if (g("syn")) L.push("Acrosyndactyly: early release of tip fusion, later separation.");
        if (g("club")) L.push("Clubfoot: Ponseti casting.");
        if (g("amp")) L.push("Amputation: hand surgery/prosthetics referral.");
        L.push("Recurrence risk very low (sporadic).");
        return L;
      });
    },
    softmcalc(el, U) {
      build(el, U, "Soft marker tool", [["nf", "Nuchal fold (mm; 0 if not measured)", "e.g. 4"]], [["screened", "Prior aneuploidy screen negative (cfDNA/serum)"], ["eif", "Echogenic intracardiac focus"], ["cpc", "Choroid plexus cyst"], ["bowel", "Echogenic bowel"], ["sua", "Single umbilical artery"], ["utd", "Urinary tract dilatation"], ["nasal", "Absent/hypoplastic nasal bone"], ["short", "Short femur/humerus"], ["struct", "Structural anomaly or ≥ 2 markers"]], (v, g) => {
        const nf = v("nf"), L = [];
        if (!n(nf) || nf < 0 || nf > 20) return null;
        if (g("struct")) { L.push("Structural anomaly/multiple markers: fetal medicine; offer diagnostic testing (CMA)."); return L; }
        if (!g("screened")) L.push("No prior screening: offer cfDNA (or quad screen if unavailable).");
        else L.push("Negative screen: no diagnostic testing solely for an isolated soft marker (SMFM 1B).");
        if (g("eif") || g("cpc")) L.push("EIF/CPC: normal variant if screen-negative — no further evaluation.");
        if (g("bowel")) L.push("Echogenic bowel: CF carrier testing, CMV serology/PCR, third-trimester growth scan.");
        if (g("sua")) L.push("SUA: no aneuploidy work-up; check kidneys/heart; third-trimester growth scan.");
        if (g("utd")) L.push("UTD: repeat scan ~32 weeks.");
        if (nf >= 6 || g("nasal")) L.push((nf >= 6 ? "Nuchal fold " + nf + " mm" : "Nasal bone finding") + ": higher-risk marker — discuss cfDNA/diagnostic testing.");
        if (g("short")) L.push("Short long bones: growth scans (FGR/skeletal dysplasia).");
        return L;
      });
    },
    nihfcalc(el, U) {
      build(el, U, "NIHF work-up tool", [["ga", "Gestation (weeks)", "e.g. 24"], ["fhr", "Fetal heart rate (bpm)", "e.g. 140"], ["mom", "MCA-PSV (MoM; 0 if not done)", "e.g. 1.0"]], [["ab", "Maternal antibody screen negative"], ["cardiac", "Structural heart disease on echo"], ["mc", "Monochorionic twins"], ["effusion", "Large isolated pleural effusion"], ["asian", "Parents of Asian ancestry / low MCV"], ["mbp", "Mother: new hypertension/oedema/proteinuria"]], (v, g) => {
        const ga = v("ga"), f = v("fhr"), m = v("mom"), L = [];
        if (!n(ga) || ga < 10 || ga > 43 || !n(f) || f < 30 || f > 350 || !n(m) || m < 0 || m > 5) return null;
        if (!g("ab")) L.push("Check antibody screen first (exclude immune hydrops).");
        if (f > 200) L.push("Tachyarrhythmia (FHR " + f + "): likely SVT/flutter — maternal digoxin/flecainide/sotalol (fetal cardiology).");
        else if (f < 80) L.push("Bradycardia (FHR " + f + "): heart block — maternal anti-Ro/La, fetal cardiology.");
        if (m > 1.5) L.push("MCA-PSV " + m + " MoM: fetal anaemia — parvovirus PCR, Kleihauer, alpha-thalassaemia; IUT.");
        if (g("asian")) L.push("Parental Hb electrophoresis/DNA (alpha-thalassaemia major).");
        if (g("cardiac")) L.push("Cardiac cause: fetal cardiology; CMA (aneuploidy association).");
        if (g("mc")) L.push("Monochorionic: assess for TTTS (laser).");
        if (g("effusion")) L.push("Large effusion: consider thoracoamniotic shunt.");
        if (g("mbp")) L.push("Mirror syndrome suspected: maternal assessment — delivery usually needed.");
        L.push("Amniocentesis: CMA ± karyotype, exome/genome; infection PCR. Counsel: survival often < 50%.");
        return L;
      });
    }
  });
})();
