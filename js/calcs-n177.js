/* Calculators for batch N-177 (23 Dec 2026): cscrcheck, aioncheck, embcheck, mhcheck, vmcheck.
   Sources as named on each page: CSC reviews (Eye 2020; half-dose PDT); AAO NAION/AAION; ethambutol optic neuropathy reviews
   (dose-dependent; renal); RCOphth macular holes 2025; ISSVA vascular anomalies reviews. */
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

    cscrcheck(el, U) {
      build(el, U, "CSCR management tool", [["wk", "Duration of subretinal fluid (weeks)", "e.g. 6"], ["age", "Age (years)", "e.g. 40"]],
        [["oct", "OCT confirms serous neurosensory detachment"], ["ster", "Corticosteroid use (any route)"], ["rec", "Recurrent episode"], ["bilat", "Bilateral / RPE atrophy (chronic)"], ["cnv", "Suspected choroidal neovascularisation / haemorrhage"], ["preg", "Pregnant"], ["occ", "Visual needs urgent (occupation)"]],
        (v, g) => {
          const w = v("wk"), a = v("age"), L = [];
          if ((!isNaN(w) && (w < 0 || w > 520)) || (!isNaN(a) && (a < 10 || a > 100))) return null;
          if (!g("oct")) L.push("Confirm with OCT (subretinal fluid).");
          if (!isNaN(a) && a > 55) L.push("Age &gt; 55: exclude neovascular AMD/polypoidal choroidal vasculopathy (OCT-A/ICG).");
          if (g("cnv")) L.push("<b>Suspected CNV: urgent retina referral</b> — anti-VEGF.");
          if (g("ster")) L.push("<b>Stop/reduce corticosteroids</b> where safe (liaise with prescriber; include creams, inhalers, nasal sprays, injections).");
          if (g("preg")) L.push("Pregnancy: observe — usually resolves after delivery.");
          const chronic = (!isNaN(w) && w > 16) || g("rec") || g("bilat");
          if (g("oct")) L.push(chronic ? "<b>Persistent/recurrent/chronic CSCR: refer for half-dose photodynamic therapy</b> (best evidence); micropulse/focal laser for extrafoveal leak." : g("occ") ? "Acute, but urgent visual needs: discuss earlier half-dose PDT." : "Acute CSCR: observe 3–4 months; OCT every 4–8 weeks; stress management.");
          if (!L.length) L.push("Tick features.");
          return L;
        });
    },

    aioncheck(el, U) {
      build(el, U, "Ischaemic optic neuropathy (GCA risk) tool", [["age", "Age (years)", "e.g. 72"], ["esr", "ESR (mm/h)", "e.g. 60"], ["crp", "CRP (mg/L)", "e.g. 30"], ["plt", "Platelets (×10⁹/L)", "e.g. 450"]],
        [["disc", "Swollen disc with sudden painless monocular loss"], ["jaw", "Jaw claudication"], ["head", "New headache / scalp tenderness"], ["pmr", "PMR symptoms, weight loss, fever"], ["amf", "Preceding transient visual loss (amaurosis)"], ["pale", "Chalky white disc / NLP vision / choroidal ischaemia"], ["pain", "Pain on eye movement, age &lt; 50"], ["vrisk", "Diabetes, hypertension, OSA, small crowded disc"]],
        (v, g) => {
          const a = v("age"), e = v("esr"), c = v("crp"), p = v("plt"), L = [];
          if ((!isNaN(a) && (a < 1 || a > 110)) || (!isNaN(e) && (e < 0 || e > 150)) || (!isNaN(c) && (c < 0 || c > 500)) || (!isNaN(p) && (p < 5 || p > 2000))) return null;
          if (g("pain")) L.push("Pain on eye movement in a young patient: <b>optic neuritis</b> more likely than AION.");
          let s = 0; ["jaw", "head", "pmr", "amf", "pale"].forEach(k => g(k) && (s += k === "jaw" || k === "pale" ? 2 : 1));
          if (!isNaN(c) && c > 24.5) s += 2; if (!isNaN(e) && e > 47) s += 1; if (!isNaN(p) && p > 400) s += 1;
          const old = isNaN(a) || a >= 50;
          if (!old) L.push("Age &lt; 50: GCA very unlikely; consider optic neuritis, other causes.");
          else if (s >= 3) L.push("<b>High suspicion of arteritic AION (GCA) — start high-dose steroids now</b> (IV methylprednisolone if vision lost), then temporal artery biopsy/ultrasound within 1–2 weeks; urgent rheumatology/ophthalmology.");
          else if (s >= 1) L.push("Possible GCA: urgent same-day assessment; low threshold for steroids; temporal artery ultrasound/biopsy.");
          else if (g("disc")) L.push("No GCA features and normal markers: <b>NAION likely</b> — control vascular risks, screen for OSA, review PDE5 inhibitors/amiodarone, avoid nocturnal hypotension.");
          if (g("vrisk") && s < 3 && old) L.push("Vascular risk profile supports NAION (still check ESR, CRP, platelets).");
          if (!L.length) L.push("Enter age and inflammatory markers, tick features.");
          return L;
        });
    },

    embcheck(el, U) {
      build(el, U, "Ethambutol dose and toxicity tool", [["wt", "Weight (kg)", "e.g. 55"], ["dose", "Ethambutol dose (mg/day)", "e.g. 1100"], ["egfr", "eGFR (mL/min)", "e.g. 80"], ["mo", "Months on ethambutol", "e.g. 2"]],
        [["base", "Baseline acuity + Ishihara done"], ["vis", "New blurred vision or reduced colour vision"], ["smoke", "Smoker / alcohol / malnutrition"], ["child", "Child"]],
        (v, g) => {
          const w = v("wt"), d = v("dose"), e = v("egfr"), m = v("mo"), L = [];
          if ((!isNaN(w) && (w < 2 || w > 250)) || (!isNaN(d) && (d < 0 || d > 5000)) || (!isNaN(e) && (e < 2 || e > 200)) || (!isNaN(m) && (m < 0 || m > 60))) return null;
          if (g("vis")) L.push("<b>Visual symptoms: stop ethambutol today</b> (inform TB physician to adjust regimen) and refer to eye clinic — acuity, Ishihara, fields.");
          if (!isNaN(w) && !isNaN(d)) {
            const mk = d / w;
            L.push(`Dose ${mk.toFixed(1)} mg/kg/day — ${mk > 25 ? "<b>above recommended (15–25 mg/kg)</b>: reduce" : mk < 15 ? "below usual range (check)" : "within recommended 15–25 mg/kg"}.`);
            if (mk > 25) L.push("Toxicity is dose-dependent (~1% at &lt; 15 mg/kg vs very high at 60–100 mg/kg).");
          } else if (!isNaN(w)) L.push(`Target dose: ${Math.round(w * 15)}–${Math.round(w * 25)} mg/day (15–25 mg/kg${g("child") ? "; WHO paediatric 15–25 mg/kg" : ""}).`);
          if (!isNaN(e) && e < 30) L.push(`eGFR ${e}: <b>renal impairment raises risk</b> — give 15–25 mg/kg three times weekly (not daily), closer monitoring.`);
          if (!g("base")) L.push("Record baseline visual acuity and Ishihara before/at start.");
          if (g("smoke")) L.push("Smoking, alcohol or malnutrition add risk — check B12/folate; counsel.");
          if (!isNaN(m) && !g("vis")) L.push(`Month ${m}: ask about vision and test acuity/Ishihara monthly (onset usually after months).`);
          if (!L.length) L.push("Enter weight and dose.");
          return L;
        });
    },

    mhcheck(el, U) {
      build(el, U, "Macular hole / ERM tool", [["size", "Hole minimum diameter on OCT (µm)", "e.g. 300"], ["mo", "Symptom duration (months)", "e.g. 2"], ["va", "Visual acuity (Snellen denominator, 6/x)", "e.g. 18"]],
        [["ftmh", "Full-thickness macular hole on OCT"], ["vmt", "Vitreomacular traction attached"], ["erm", "Epiretinal membrane"], ["dist", "Troublesome distortion / reading difficulty"], ["gas", "Has intraocular gas now"], ["phakic", "Phakic (natural lens)"]],
        (v, g) => {
          const s = v("size"), m = v("mo"), va = v("va"), L = [];
          if ((!isNaN(s) && (s < 10 || s > 2000)) || (!isNaN(m) && (m < 0 || m > 240)) || (!isNaN(va) && (va < 3 || va > 120))) return null;
          if (g("gas")) L.push("<b>Intraocular gas: no flying, no high mountain passes, no nitrous oxide</b> until absorbed.");
          if (g("ftmh")) {
            const cat = isNaN(s) ? "" : s <= 250 ? "small (≤ 250 µm)" : s <= 400 ? "medium (250–400 µm)" : "large (&gt; 400 µm)";
            if (cat) L.push(`FTMH size: <b>${cat}</b>.`);
            L.push(`Refer for vitrectomy + ILM peel + gas (closure ~80–90%)${!isNaN(s) && s > 400 ? "; inverted ILM flap often used for large holes" : ""}${!isNaN(m) && m > 12 ? "; chronic hole — lower closure, still worth repairing" : ""}.`);
          } else if (g("vmt")) L.push("Vitreomacular traction: observe (may release); vitrectomy if progressive or symptomatic.");
          if (g("erm") && !g("ftmh")) L.push(g("dist") || (!isNaN(va) && va >= 12) ? "ERM with significant symptoms: vitrectomy with membrane peel." : "Mild ERM: observe; Amsler self-monitoring; look for secondary causes (RVO, diabetes, uveitis).");
          if (g("phakic") && (g("ftmh") || g("erm"))) L.push("Phakic eye: cataract likely after vitrectomy — consider combined surgery.");
          if (!L.length) L.push("Tick OCT findings.");
          return L;
        });
    },

    vmcheck(el, U) {
      build(el, U, "Vascular anomaly tool", [["age", "Age (months)", "e.g. 6"]],
        [["birth", "Present at birth"], ["grewinv", "Rapid growth in first months then shrinking"], ["blue", "Blue, compressible, swells when dependent/crying"], ["cyst", "Soft cystic swelling (neck/axilla), transilluminates"], ["warm", "Warm, pulsatile, thrill/bruit"], ["flat", "Flat pink-red stain"], ["airway", "Stridor or feeding difficulty"], ["limb", "Limb overgrowth"], ["v1", "Facial stain in forehead/eyelid (V1)"], ["pain", "Painful episodes / phleboliths"]],
        (v, g) => {
          const a = v("age"), L = [];
          if (!isNaN(a) && (a < 0 || a > 1200)) return null;
          if (g("airway")) L.push("<b>Airway/feeding compromise: urgent ENT/MDT</b> (lymphatic malformation or haemangioma).");
          if (g("grewinv") && !g("warm")) L.push("Proliferation then involution: <b>infantile haemangioma</b> (tumour) — propranolol if problematic.");
          else if (g("blue")) L.push("<b>Venous malformation</b> (slow-flow) — Doppler/MRI; compression, sclerotherapy; check D-dimer/fibrinogen if extensive.");
          else if (g("cyst")) L.push("<b>Lymphatic malformation</b> — ultrasound/MRI (macro vs microcystic); sclerotherapy or sirolimus; treat infection promptly.");
          else if (g("warm")) L.push("<b>Fast-flow: arteriovenous malformation</b> — Doppler, CT/MR angiography; embolisation ± surgery; avoid partial excision.");
          else if (g("flat")) L.push("<b>Capillary malformation</b> (port-wine stain) — pulsed dye laser.");
          if (g("flat") && g("v1")) L.push("V1 facial stain: screen for <b>Sturge–Weber</b> (glaucoma check, neurology/MRI if seizures).");
          if (g("limb")) L.push("Limb overgrowth: consider Klippel–Trenaunay/PIK3CA-related overgrowth — genetics, leg length monitoring.");
          if (g("pain") && g("blue")) L.push("Painful VM: thrombosis — aspirin or LMWH, compression.");
          if (L.length) L.push("Refer to multidisciplinary vascular anomalies team.");
          else L.push("Tick features.");
          return L;
        });
    }
  });
})();
