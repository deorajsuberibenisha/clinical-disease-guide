/* Calculators for batch N-206 (23 Dec 2026): tiacheck, ichscore, cshock, alicalc, arcalc.
   Sources as named on each page: NICE NG128; AHA/ASA ICH 2022/2026; SCAI SHOCK; ESVS 2020 ALI; ESC/EACTS 2021 VHD. */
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

    tiacheck(el, U) {
      build(el, U, "Suspected TIA: immediate actions", [["glu", "Capillary glucose (mmol/L)", "e.g. 6"], ["sbp", "Systolic BP (mmHg)", "e.g. 150"]],
        [["ongoing", "Symptoms still present"], ["anticoag", "On anticoagulant / bleeding disorder"], ["af", "Atrial fibrillation"], ["crescendo", "≥ 2 events in a week"], ["mono", "Transient monocular visual loss"], ["mimic", "Positive symptoms spreading (tingling, zigzag lights) — possible migraine/seizure"], ["carotid", "Known carotid stenosis"]],
        (v, g) => {
          const gl = v("glu"), s = v("sbp"), L = [];
          if ((!isNaN(gl) && (gl < 0.5 || gl > 60)) || (!isNaN(s) && (s < 50 || s > 300))) return null;
          if (!isNaN(gl) && gl < 4) L.push("<b>Hypoglycaemia: treat and reassess — may be a mimic.</b>");
          if (g("ongoing")) { L.push("<b>Symptoms persisting: treat as acute stroke — urgent CT, thrombolysis/thrombectomy pathway.</b>"); return L; }
          if (g("anticoag")) L.push("<b>On anticoagulant/bleeding disorder: urgent imaging to exclude haemorrhage before antithrombotics.</b>");
          else L.push("<b>Give aspirin 300 mg now</b> (unless contraindicated).");
          L.push("Refer for specialist TIA assessment within 24 h (do not use ABCD2 alone to delay).");
          if (g("crescendo")) L.push("Crescendo TIA: admit / same-day specialist review.");
          if (g("af")) L.push("AF: anticoagulation (DOAC) once haemorrhage excluded — instead of long-term antiplatelet.");
          else L.push("Non-cardioembolic: aspirin + clopidogrel for ~21 days then clopidogrel alone (specialist decision).");
          if (g("mono") || g("carotid")) L.push("Urgent carotid imaging; endarterectomy within 2 weeks if 50–99% symptomatic stenosis.");
          if (g("mimic")) L.push("Spreading positive symptoms suggest migraine aura/seizure — still assess, but consider mimics.");
          if (!isNaN(s) && s > 220) L.push("Very high BP: check for hypertensive emergency.");
          L.push("High-intensity statin, BP control, no driving for 1 month.");
          return L;
        });
    },

    ichscore(el, U) {
      build(el, U, "ICH score and acute targets", [["gcs", "GCS (3–15)", "e.g. 11"], ["vol", "Haematoma volume (mL, ABC/2)", "e.g. 35"], ["age", "Age (years)", "e.g. 68"], ["sbp", "Systolic BP (mmHg)", "e.g. 190"]],
        [["ivh", "Intraventricular extension"], ["infra", "Infratentorial origin"], ["warf", "On warfarin"], ["xa", "On factor Xa inhibitor (apixaban/rivaroxaban)"], ["dabi", "On dabigatran"], ["cereb", "Cerebellar haematoma &gt; 3 cm or brainstem compression/hydrocephalus"]],
        (v, g) => {
          const c = v("gcs"), vo = v("vol"), a = v("age"), s = v("sbp"), L = [];
          if ((!isNaN(c) && (c < 3 || c > 15 || c % 1)) || (!isNaN(vo) && (vo < 0 || vo > 300)) || (!isNaN(a) && (a < 18 || a > 110)) || (!isNaN(s) && (s < 50 || s > 300))) return null;
          if (!isNaN(c) && !isNaN(vo) && !isNaN(a)) {
            const sc = (c <= 4 ? 2 : c <= 12 ? 1 : 0) + (vo >= 30 ? 1 : 0) + (g("ivh") ? 1 : 0) + (g("infra") ? 1 : 0) + (a >= 80 ? 1 : 0);
            const m = ["0%", "13%", "26%", "72%", "97%", "100%", "100%"][sc];
            L.push(`<b>ICH score ${sc}/6</b> (original cohort 30-day mortality ~${m}) — prognostic only; avoid early limitation of care.`);
          } else L.push("Enter GCS, volume and age for the ICH score.");
          if (!isNaN(s)) L.push(s > 220 ? "SBP &gt; 220: lower gradually with IV infusion (avoid falls &gt; 70 mmHg)." : s >= 140 ? "<b>Lower SBP smoothly to 130–140 mmHg within 30–60 min (IV labetalol/nicardipine).</b>" : "SBP &lt; 140: avoid further lowering below 130.");
          if (g("warf")) L.push("<b>Warfarin: 4-factor PCC + IV vitamin K 10 mg now (FFP if PCC unavailable).</b>");
          if (g("xa")) L.push("<b>Factor Xa inhibitor: PCC (50 units/kg) within 60 min.</b>");
          if (g("dabi")) L.push("<b>Dabigatran: idarucizumab 5 g IV.</b>");
          if (g("cereb")) L.push("<b>Neurosurgical emergency: evacuation ± EVD.</b>");
          if (!isNaN(c) && c <= 8) L.push("GCS ≤ 8: secure airway; ICU.");
          return L;
        });
    },

    cshock(el, U) {
      build(el, U, "Cardiogenic shock: SCAI stage estimate", [["sbp", "Systolic BP (mmHg)", "e.g. 85"], ["lac", "Lactate (mmol/L)", "e.g. 3.5"], ["uo", "Urine output (mL/kg/h)", "e.g. 0.3"], ["drugs", "Number of vasoactive drugs", "e.g. 1"]],
        [["risk", "Acute MI / HF without hypotension or hypoperfusion"], ["hypop", "Hypoperfusion signs (cold, confused, mottled)"], ["worse", "Worsening despite initial therapy"], ["arrest", "Cardiac arrest / refractory collapse"], ["stemi", "STEMI as cause"], ["murmur", "New murmur / pericardial effusion on echo"]],
        (v, g) => {
          const s = v("sbp"), la = v("lac"), u = v("uo"), d = v("drugs"), L = [];
          if ((!isNaN(s) && (s < 20 || s > 300)) || (!isNaN(la) && (la < 0 || la > 30)) || (!isNaN(u) && (u < 0 || u > 20)) || (!isNaN(d) && (d < 0 || d > 6 || d % 1))) return null;
          const hypo = !isNaN(s) && s < 90, perf = g("hypop") || (!isNaN(la) && la >= 2) || (!isNaN(u) && u < 0.5);
          let st = "";
          if (g("arrest") || (!isNaN(la) && la >= 8)) st = "E (extremis)";
          else if (g("worse") || (!isNaN(d) && d >= 2)) st = "D (deteriorating)";
          else if (perf && (hypo || (!isNaN(d) && d >= 1))) st = "C (classic shock)";
          else if (hypo || perf) st = "B (beginning — hypotension or early hypoperfusion)";
          else if (g("risk")) st = "A (at risk)";
          if (!st) { L.push("Enter BP/lactate or tick findings."); return L; }
          L.push(`<b>SCAI stage ≈ ${st}</b>`);
          if (/^[CDE]/.test(st)) L.push("Shock team; arterial line; noradrenaline to MAP ≥ 65; add dobutamine for low output; echo now.");
          if (g("stemi")) L.push("<b>STEMI: emergency angiography, culprit-lesion PCI (thrombolysis if PCI not available in time).</b>");
          if (g("murmur")) L.push("<b>Mechanical complication or tamponade: echo — surgery/pericardiocentesis.</b>");
          if (/^[DE]/.test(st)) L.push("Refractory: discuss mechanical circulatory support at a specialist centre (microaxial pump in selected STEMI shock); routine VA-ECMO not shown to help.");
          if (/^B/.test(st)) L.push("Pre-shock: cautious fluids only if preload-responsive; close monitoring; treat cause.");
          return L;
        });
    },

    alicalc(el, U) {
      build(el, U, "Acute limb ischaemia: Rutherford category", [["hrs", "Hours since onset", "e.g. 4"], ["wt", "Weight (kg)", "e.g. 70"]],
        [["sens", "Sensory loss beyond toes / rest pain"], ["toes", "Sensory loss limited to toes"], ["motor", "Mild–moderate weakness"], ["paral", "Profound paralysis / rigor / fixed mottling"], ["art", "Arterial Doppler signal audible"], ["ven", "Venous Doppler signal audible"], ["af", "AF / recent MI (embolic)"], ["tense", "Tense, painful calf after revascularisation"]],
        (v, g) => {
          const h = v("hrs"), w = v("wt"), L = [];
          if ((!isNaN(h) && (h < 0 || h > 1000)) || (!isNaN(w) && (w < 20 || w > 250))) return null;
          let cat;
          if (g("paral") || (!g("ven") && !g("art") && g("sens") && g("motor"))) cat = "III (irreversible)";
          else if (g("sens") || g("motor")) cat = "IIb (immediately threatened)";
          else if (g("toes")) cat = "IIa (marginally threatened)";
          else if (g("art")) cat = "I (viable)";
          else cat = "IIa (marginally threatened) — no arterial signal";
          L.push(`<b>Rutherford ${cat}</b>`);
          if (!/^III/.test(cat)) L.push(`IV unfractionated heparin now${isNaN(w) ? " (e.g. 70–100 units/kg bolus)" : ` (~${Math.round(Math.min(w * 100, 10000) / 500) * 500} units bolus)`} then infusion; analgesia; vascular surgery now.`);
          if (/^IIb/.test(cat)) L.push(`<b>Revascularise as soon as possible, ideally within 6 h${!isNaN(h) ? ` (onset ${h} h ago)` : ""}; don't delay for CTA.</b>`);
          if (/^IIa/.test(cat)) L.push("Urgent imaging (CTA) and revascularisation (endovascular/thrombolysis or surgery).");
          if (/^I /.test(cat) || /^I \(/.test(cat)) L.push("Viable: urgent imaging; some may be managed with anticoagulation.");
          if (/^III/.test(cat)) L.push("<b>Irreversible: primary amputation or palliation (revascularisation risks fatal reperfusion).</b>");
          if (g("tense")) L.push("<b>Compartment syndrome: fasciotomy (within 2 h).</b>");
          if (g("af")) L.push("Embolic source: echo, long-term anticoagulation.");
          L.push("After reperfusion: monitor K⁺, CK, urine output.");
          return L;
        });
    },

    arcalc(el, U) {
      build(el, U, "Aortic regurgitation: surgery thresholds (ESC 2021)", [["ef", "LVEF (%)", "e.g. 55"], ["lvesd", "LVESD (mm)", "e.g. 48"], ["bsa", "Body surface area (m²)", "e.g. 1.6"], ["aorta", "Max ascending aorta / root (mm)", "e.g. 45"]],
        [["severe", "Severe AR on echo"], ["symp", "Symptoms (dyspnoea, angina)"], ["acute", "Acute (endocarditis / dissection)"], ["marfan", "Marfan syndrome"], ["bicus", "Bicuspid valve"]],
        (v, g) => {
          const ef = v("ef"), d = v("lvesd"), b = v("bsa"), ao = v("aorta"), L = [];
          if ((!isNaN(ef) && (ef < 5 || ef > 85)) || (!isNaN(d) && (d < 10 || d > 100)) || (!isNaN(b) && (b < 0.5 || b > 3)) || (!isNaN(ao) && (ao < 15 || ao > 100))) return null;
          if (g("acute")) { L.push("<b>Acute severe AR: emergency surgery; exclude dissection (CT).</b>"); return L; }
          const di = !isNaN(d) && !isNaN(b) ? d / b : NaN;
          if (!isNaN(di)) L.push(`LVESD index ${di.toFixed(1)} mm/m².`);
          if (g("severe")) {
            const ind = [];
            if (g("symp")) ind.push("symptoms");
            if (!isNaN(ef) && ef <= 50) ind.push("LVEF ≤ 50%");
            if (!isNaN(d) && d > 50) ind.push("LVESD &gt; 50 mm");
            if (!isNaN(di) && di > 25) ind.push("LVESDi &gt; 25 mm/m²");
            if (ind.length) L.push(`<b>Surgery indicated (Class I): ${ind.join(", ")}.</b>`);
            else if ((!isNaN(di) && di > 20) || (!isNaN(ef) && ef <= 55)) L.push("Approaching thresholds (LVESDi &gt; 20 or LVEF ≤ 55%): consider surgery if low risk; echo every 6 months.");
            else L.push("Asymptomatic severe AR, normal LV: echo every 6–12 months; control BP.");
          } else L.push("Not severe: echo surveillance (1–2 yearly if moderate).");
          if (!isNaN(ao)) { const t = g("marfan") ? 50 : g("bicus") ? 55 : 55; L.push(ao >= t ? `<b>Aortic diameter ${ao} mm ≥ ${t} mm: aortic surgery indicated.</b>` : `Aorta ${ao} mm (surgery threshold ~${t} mm${g("marfan") ? " in Marfan; lower with risk factors" : ""}).`); }
          return L;
        });
    }
  });
})();
