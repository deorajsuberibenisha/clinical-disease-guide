/* N-239 calculators: ahfcalc, fseizcalc, diplcalc, gaitcalc, periefcalc. Sources on each page: ESC 2021 AHF reviews; NICE NG217; AAO EyeWiki/MSD diplopia; Nutt/Jahn gait; ESC 2025 pericarditis. */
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
    ahfcalc(el, U) {
      build(el, U, "Acute heart failure: profile and diuretic", [["sbp", "Systolic BP (mmHg)", "e.g. 150"], ["spo2", "SpO₂ (%)", "e.g. 88"], ["oral", "Usual daily oral furosemide (mg, 0 if none)", "e.g. 40"], ["una", "Spot urine Na at 2 h (mmol/L, optional)", "e.g. 45"], ["uo", "Urine output first 6 h (mL/h, optional)", "e.g. 80"]], [["cold", "Cold peripheries / lactate raised / oliguria"], ["wet", "Congested (oedema, crackles, raised JVP)"], ["distress", "Respiratory distress"], ["acs", "ECG/troponin suggest ACS"], ["af", "Fast AF"]], (v, g) => {
        const s = v("sbp"), o = v("spo2"), d = v("oral"), u = v("una"), q = v("uo"), L = [];
        if (!n(s) || s < 40 || s > 300 || !n(o) || o < 40 || o > 100 || !n(d) || d < 0 || d > 1000 || (n(u) && (u < 0 || u > 300)) || (n(q) && (q < 0 || q > 2000))) return null;
        const cold = g("cold") || s < 90, wet = g("wet");
        L.push("Profile: " + (cold ? "cold" : "warm") + "–" + (wet ? "wet" : "dry") + ".");
        if (s < 90 && g("cold")) L.push("CARDIOGENIC SHOCK: ICU/CCU, inotrope/vasopressor (dobutamine, noradrenaline), urgent echo, treat cause.");
        if (o < 90) L.push("SpO₂ " + o + "%: oxygen" + (g("distress") ? " + CPAP/NIV (pulmonary oedema)." : "."));
        if (wet) { const dose = d > 0 ? Math.round(d) + "–" + Math.round(2 * d) : "40"; L.push("IV furosemide " + dose + " mg (1–2 × oral dose; 40 mg if naive)" + (s < 90 ? " once perfusion restored." : ".")); }
        if (s > 110 && wet) L.push("SBP " + s + " > 110: consider IV GTN (especially hypertensive pulmonary oedema).");
        if (n(u) || n(q)) {
          const poor = (n(u) && u < 50) || (n(q) && q < 100);
          L.push(poor ? "Inadequate diuretic response (urine Na < 50–70 or output < 100–150 mL/h): double the loop dose; then add thiazide or acetazolamide." : "Adequate diuretic response: continue, reassess daily (weight, U&E).");
        }
        if (g("acs")) L.push("ACS trigger: urgent cardiology — reperfusion pathway.");
        if (g("af")) L.push("Fast AF: rate control (cautious beta-blocker/digoxin), anticoagulate; DC cardioversion if unstable.");
        L.push("Before discharge: GDMT (ACEi/ARNI, beta-blocker, MRA, SGLT2i) and review within 1–2 weeks.");
        return L;
      });
    },
    fseizcalc(el, U) {
      build(el, U, "First seizure assessment", [["age", "Age (years)", "e.g. 34"], ["glu", "Glucose (mmol/L)", "e.g. 5.6"], ["na", "Sodium (mmol/L)", "e.g. 138"]], [["alc", "Alcohol/benzodiazepine withdrawal or drug trigger"], ["fever", "Fever, neck stiffness or confusion"], ["focal", "Focal deficit or persistent confusion"], ["head", "Head injury or anticoagulated"], ["preg", "Pregnant / postpartum"], ["syncope", "Pallor, prodrome, rapid recovery (syncope-like)"], ["eeg", "Epileptiform EEG"], ["lesion", "Structural lesion on imaging"], ["noct", "Nocturnal seizure / prior brain insult"]], (v, g) => {
        const a = v("age"), gl = v("glu"), na = v("na"), L = [], prov = [];
        if (!n(a) || a < 12 || a > 110 || !n(gl) || gl < 0.5 || gl > 60 || !n(na) || na < 90 || na > 190) return null;
        if (g("syncope")) L.push("Syncope-like features: consider syncope — ECG (QT, Brugada, block) essential.");
        if (gl < 3.0) prov.push("hypoglycaemia");
        if (na < 125) prov.push("hyponatraemia (Na " + na + ")");
        if (g("alc")) prov.push("withdrawal/drug");
        if (g("preg")) prov.push("possible eclampsia (magnesium sulfate)");
        if (prov.length) L.push("Provoked seizure likely: " + prov.join(", ") + " — treat cause; long-term ASM usually not needed.");
        if (g("fever")) L.push("Fever/confusion: possible CNS infection — CT then LP; empirical antibiotics ± aciclovir.");
        if (g("focal") || g("head") || g("fever") || a >= 40) L.push("Urgent CT head indicated.");
        if (!prov.length) {
          L.push("Unprovoked: refer first-seizure clinic within 2 weeks; EEG (ideally within 72 h) and MRI.");
          const hr = g("eeg") || g("lesion") || g("focal") || g("noct");
          L.push(hr ? "High recurrence-risk features: discuss starting antiseizure medication (levetiracetam/lamotrigine; avoid valproate if could become pregnant)." : "Recurrence ≈ 21–45% at 2 years; ASM usually deferred — shared decision.");
        }
        L.push("Safety: no driving per local rules, no bathing/swimming alone; seizure > 5 min = give benzodiazepine.");
        return L;
      });
    },
    diplcalc(el, U) {
      build(el, U, "Diplopia localisation", [["age", "Age (years)", "e.g. 64"]], [["mono", "Persists with other eye covered (monocular)"], ["cn3", "Eye down-and-out ± ptosis"], ["pupil", "Dilated/poorly reactive pupil"], ["cn6", "Horizontal, worse at distance / lateral gaze"], ["cn4", "Vertical, head tilt, worse on reading"], ["fatig", "Variable/fatigable, worse in evening"], ["prop", "Proptosis / lid retraction"], ["papill", "Headache with papilloedema"], ["vasc", "Diabetes / hypertension"], ["gca", "Jaw claudication / scalp tenderness"], ["other", "Other neuro signs or multiple nerves"], ["alc", "Alcohol use / malnutrition with ataxia or confusion"]], (v, g) => {
        const a = v("age"), L = [];
        if (!n(a) || a < 1 || a > 110) return null;
        if (g("mono")) { L.push("Monocular diplopia: ocular cause (refractive, cataract, cornea) — pinhole test; ophthalmology/optometry."); return L; }
        if (g("cn3") && g("pupil")) L.push("Pupil-involving third nerve palsy: EMERGENCY CTA/MRA — posterior communicating aneurysm.");
        else if (g("cn3")) L.push("Pupil-sparing third nerve palsy" + (g("vasc") && a >= 50 ? ": likely microvascular — observe closely, image if pain, progression or no recovery by 3 months." : ": image (age < 50 or no vascular risk)."));
        if (g("cn6")) L.push("Sixth nerve palsy" + (g("papill") ? " with papilloedema: raised ICP — urgent imaging." : g("vasc") && a >= 50 ? ": likely microvascular — check fundi; image if not resolving." : ": image."));
        if (g("cn4")) L.push("Fourth nerve palsy: often trauma or congenital decompensation; microvascular in older adults.");
        if (g("fatig")) L.push("Fatigable: myasthenia gravis (pupils spared) — AChR antibodies, ice-pack test, CT thorax.");
        if (g("prop")) L.push("Thyroid eye disease — TFT, TRAb, ophthalmology.");
        if (g("gca") && a >= 50) L.push("Possible giant cell arteritis: ESR/CRP today, high-dose steroids.");
        if (g("alc")) L.push("Possible Wernicke encephalopathy: IV thiamine before glucose.");
        if (g("other")) L.push("Multiple nerves/other signs: urgent MRI (brainstem, cavernous sinus, Miller Fisher, botulism).");
        if (L.length === 0) L.push("Binocular diplopia: assess direction of gaze, pupils and ptosis to localise.");
        return L;
      });
    },
    gaitcalc(el, U) {
      build(el, U, "Gait pattern", [["age", "Age (years)", "e.g. 76"], ["tug", "Timed up-and-go (seconds, optional)", "e.g. 15"]], [["pain", "Pain on weight-bearing / limp"], ["romberg", "Romberg positive / reduced vibration sense"], ["wide", "Wide-based, cannot tandem walk, Romberg negative"], ["shuffle", "Shuffling, reduced arm swing, tremor/rigidity"], ["spastic", "Stiff legs, brisk reflexes, upgoing plantars"], ["drop", "High-stepping / foot slapping"], ["magnet", "Feet 'stuck', start hesitation"], ["cog", "Cognitive decline"], ["urine", "Urinary urgency/incontinence"], ["drugs", "Sedatives, antipsychotics, metoclopramide, phenytoin"], ["alc", "Heavy alcohol use"]], (v, g) => {
        const a = v("age"), t = v("tug"), L = [];
        if (!n(a) || a < 16 || a > 110 || (n(t) && (t < 3 || t > 300))) return null;
        if (g("pain")) L.push("Antalgic gait: assess hip/knee/foot (osteoarthritis, fracture).");
        if (g("romberg")) L.push("Sensory ataxia: B12, glucose/HbA1c, NCS; consider cord (B12, myelopathy).");
        if (g("wide")) L.push("Cerebellar ataxia: alcohol, drugs (phenytoin), stroke, MS — MRI brain.");
        if (g("shuffle")) L.push("Parkinsonian gait: review dopamine blockers; consider levodopa trial (neurology).");
        if (g("spastic")) L.push("Spastic gait: MRI cervical/thoracic spine (myelopathy, cord compression) and brain.");
        if (g("drop")) L.push("Steppage gait (foot drop): peroneal palsy, L5 radiculopathy, neuropathy — NCS; ankle-foot orthosis.");
        if (g("magnet")) L.push("Higher-level (frontal) gait: small vessel disease or NPH" + (g("cog") && g("urine") ? " — NPH triad present: CT/MRI for ventriculomegaly, CSF tap test." : " — CT/MRI brain."));
        if (g("drugs")) L.push("Medication contributes: deprescribe where possible.");
        if (g("alc")) L.push("Alcohol: thiamine, cerebellar and neuropathic assessment.");
        if (n(t)) L.push("TUG " + t + " s: " + (t >= 13.5 ? "high falls risk — falls prevention programme." : "below usual falls-risk threshold."));
        if (L.length === 0) L.push("Observe gait, Romberg, tandem walk and neuro exam to classify.");
        L.push("All: physiotherapy, strength/balance training, walking aid, vision and footwear review.");
        return L;
      });
    },
    periefcalc(el, U) {
      build(el, U, "Pericardial effusion", [["size", "Echo end-diastolic size (mm)", "e.g. 22"], ["sbp", "Systolic BP (mmHg)", "e.g. 95"], ["hr", "Heart rate (/min)", "e.g. 112"], ["pp", "Pulsus paradoxus (mmHg, optional)", "e.g. 14"]], [["collapse", "Echo: RA/RV diastolic collapse"], ["jvp", "Raised JVP"], ["fever", "Fever, weight loss, night sweats"], ["cancer", "Known malignancy"], ["uraemia", "Advanced CKD / dialysis"], ["infl", "Pleuritic pain / raised CRP"], ["hypo", "Hypothyroid features"]], (v, g) => {
        const s = v("size"), b = v("sbp"), h = v("hr"), p = v("pp"), L = [];
        if (!n(s) || s < 0 || s > 80 || !n(b) || b < 30 || b > 280 || !n(h) || h < 20 || h > 250 || (n(p) && (p < 0 || p > 60))) return null;
        L.push("Size: " + (s < 10 ? "small (< 10 mm)" : s <= 20 ? "moderate (10–20 mm)" : "large (> 20 mm)") + ".");
        const tamp = g("collapse") && (b < 100 || h > 100 || g("jvp") || (n(p) && p > 10));
        if (tamp) L.push("TAMPONADE likely: urgent echo-guided pericardiocentesis; IV fluid bridge; avoid diuretics/vasodilators.");
        else if ((n(p) && p > 10) || (g("jvp") && b < 100)) L.push("Clinical signs of tamponade: urgent echo for chamber collapse.");
        if (g("fever")) L.push("Possible TB: drain for Xpert, ADA (> 40 U/L suggests TB), culture; anti-TB therapy.");
        if (g("cancer")) L.push("Possible malignant effusion: cytology; oncology; consider pericardial window if recurrent.");
        if (g("uraemia")) L.push("Uraemic: intensify dialysis.");
        if (g("hypo")) L.push("Check TFT — thyroxine if hypothyroid.");
        if (g("infl") && !g("fever")) L.push("Inflammatory: NSAID/aspirin + colchicine, exercise restriction.");
        if (!tamp && s > 20) L.push("Large effusion: drain if symptomatic, suspected bacterial/TB/malignant, or not responding; echo surveillance.");
        else if (!tamp) L.push("Treat cause; repeat echo per size.");
        return L;
      });
    }
  });
})();
