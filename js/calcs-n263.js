/* N-263 calculators: ocdcalc, drugrashcalc, sinuschildcalc, kyphosiscalc, mvpcalc. Sources on each page (AAOS OCD, BAD/RegiSCAR/CPIC, AAP 2013 sinusitis, SRS kyphosis, ACC/AHA 2020 & ESC 2021 VHD). */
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
    ocdcalc(el, U) {
      build(el, U, "Osteochondritis dissecans", [["age", "Age (years)", "e.g. 13"], ["size", "Lesion size (mm, longest)", "e.g. 15"], ["months", "Months of conservative treatment so far", "e.g. 0"]], [["open", "Growth plates open"], ["unstable", "MRI instability (fluid behind fragment, cysts, cartilage breach)"], ["loose", "Loose body / detached fragment"], ["mech", "Locking or catching"], ["elbow", "Elbow (capitellum) lesion"]], (v, g) => {
        const a = v("age"), s = v("size"), m = v("months"), L = [];
        if (!n(a) || a < 3 || a > 80 || !n(s) || s < 0 || s > 80 || !n(m) || m < 0 || m > 60) return null;
        if (g("elbow") && a < 10) L.push("Capitellar changes under 10 years: likely Panner disease — benign, rest and observe.");
        const surg = g("unstable") || g("loose") || g("mech") || !g("open") || m >= 6;
        if (surg) L.push("SURGICAL referral (orthopaedics): " + [g("unstable") && "unstable lesion", g("loose") && "loose/detached fragment", g("mech") && "mechanical symptoms", !g("open") && "adult-type (closed physes)", m >= 6 && "failed ≥ 6 months conservative care"].filter(Boolean).join(", ") + ".");
        else {
          L.push("Stable juvenile OCD: activity restriction 3–6 months (no running/jumping/throwing" + (g("elbow") ? "/no throwing or weight-bearing gymnastics" : "") + "), crutches/brace if painful, physiotherapy.");
          L.push("Repeat X-ray/MRI at 3–6 months; gradual return to sport when healed and pain-free.");
        }
        if (s >= 20) L.push("Large lesion (≥ 20 mm): lower healing rate, higher arthritis risk — closer surveillance.");
        L.push("Image the opposite joint (bilateral in up to 25%).");
        return L;
      });
    },
    drugrashcalc(el, U) {
      build(el, U, "Drug rash triage", [["days", "Days since drug started", "e.g. 9"], ["temp", "Temperature (°C)", "e.g. 37.4"], ["eos", "Eosinophils (× 10⁹/L; 0 if unknown)", "e.g. 0.3"], ["alt", "ALT (U/L; 0 if unknown)", "e.g. 25"]], [["pain", "Skin pain / dusky skin"], ["blister", "Blisters or skin detachment (Nikolsky)"], ["mucosa", "Mucosal erosions (mouth, eyes, genitals)"], ["face", "Facial swelling"], ["nodes", "Lymphadenopathy"], ["pustule", "Many small pustules"], ["urtic", "Hives or angioedema within hours"]], (v, g) => {
        const d = v("days"), t = v("temp"), e = v("eos"), a = v("alt"), L = [];
        if (!n(d) || d < 0 || d > 365 || !n(t) || t < 34 || t > 43 || !n(e) || e < 0 || e > 50 || !n(a) || a < 0 || a > 10000) return null;
        const sjs = g("blister") || g("mucosa") || g("pain");
        const dress = (g("face") || g("nodes") || e > 0.7 || a > 80) && d >= 14 && d <= 70;
        const agep = g("pustule") && d <= 7;
        if (g("urtic")) L.push("Urticaria/angioedema: IgE-type — stop drug; assess for anaphylaxis (adrenaline IM if airway/breathing/circulation affected).");
        if (sjs) L.push("POSSIBLE SJS/TEN: stop all non-essential drugs, ADMIT urgently (dermatology/burns/ICU), eye and mucosal care.");
        if (dress) L.push("POSSIBLE DRESS (day " + d + ", " + [g("face") && "facial oedema", g("nodes") && "nodes", e > 0.7 && "eosinophilia", a > 80 && "raised ALT"].filter(Boolean).join(", ") + "): admit, FBC/LFT/U&E, RegiSCAR score, systemic steroids (specialist).");
        if (agep) L.push("POSSIBLE AGEP (pustules within days): stop drug, supportive care, dermatology.");
        if (!sjs && !dress && !agep && !g("urtic")) L.push((d >= 4 && d <= 14 ? "Typical timing — " : "") + "benign morbilliform eruption likely: stop culprit, emollients, topical steroid, oral antihistamine; review in 48 h for red flags.");
        if (t >= 38.5 && !sjs && !dress) L.push("High fever: recheck for systemic involvement (FBC, LFT, U&E).");
        L.push("Document drug, reaction type and date in allergy record; avoid related drugs.");
        return L;
      });
    },
    sinuschildcalc(el, U) {
      build(el, U, "Acute bacterial sinusitis (AAP 2013)", [["age", "Age (years)", "e.g. 5"], ["days", "Days of nasal discharge/cough", "e.g. 12"], ["fever", "Highest fever (°C)", "e.g. 37.8"], ["fdays", "Days of fever ≥ 39°C with purulent discharge", "e.g. 0"], ["wt", "Weight (kg)", "e.g. 18"]], [["worse", "Worsened after initial improvement"], ["abx", "Antibiotics in last 4 weeks / daycare"], ["eye", "Eyelid swelling, proptosis or painful eye movement"], ["neuro", "Severe headache, vomiting, neck stiffness or altered consciousness"], ["pen", "Non-severe penicillin allergy"]], (v, g) => {
        const a = v("age"), d = v("days"), f = v("fever"), fd = v("fdays"), w = v("wt"), L = [];
        if (!n(a) || a < 0 || a > 18 || !n(d) || d < 0 || d > 120 || !n(f) || f < 34 || f > 43 || !n(fd) || fd < 0 || fd > 30 || !n(w) || w < 3 || w > 120) return null;
        if (g("eye") || g("neuro")) { L.push("COMPLICATION SUSPECTED: urgent contrast CT (or MRI), IV antibiotics, ENT/ophthalmology/neurosurgery."); return L; }
        if (a < 1) { L.push("Under 1 year: AAP guideline does not apply — paediatric assessment."); return L; }
        const severe = f >= 39 && fd >= 3, persistent = d > 10, worsening = g("worse");
        if (!severe && !persistent && !worsening) { L.push("Does not meet ABS criteria — likely viral URI: saline, fluids, paracetamol; review if > 10 days or worsening."); return L; }
        L.push("Meets criteria: " + [severe && "severe onset", worsening && "worsening course", persistent && "persistent (> 10 days)"].filter(Boolean).join(", ") + ".");
        if (!severe && !worsening) L.push("Persistent only: antibiotic OR observe 3 more days (shared decision).");
        const hd = g("abx") || a < 2;
        const dose = Math.min(w * (hd ? 90 : 45), hd ? 4000 : 2000);
        if (g("pen")) L.push("Non-severe penicillin allergy: cefuroxime or cefpodoxime; avoid azithromycin/co-trimoxazole.");
        else L.push((hd ? "High-dose " : "") + "amoxicillin" + (g("abx") ? "-clavulanate" : "") + " " + Math.round(dose) + " mg/day (" + (hd ? 90 : 45) + " mg/kg/day) in 2 doses, 10 days (or 7 days after resolution).");
        L.push("Reassess at 72 h: if worse/not improved, change antibiotic (co-amoxiclav) or start if observing. No imaging for uncomplicated cases.");
        return L;
      });
    },
    kyphosiscalc(el, U) {
      build(el, U, "Adolescent kyphosis", [["angle", "Thoracic kyphosis Cobb angle (°)", "e.g. 55"], ["wedge", "Number of adjacent vertebrae wedged ≥ 5°", "e.g. 3"], ["risser", "Risser grade (0–5)", "e.g. 2"]], [["corrects", "Corrects on extension / prone"], ["pain", "Significant pain"], ["neuro", "Neurological signs"], ["tb", "Fever, weight loss, night sweats or gibbus"]], (v, g) => {
        const a = v("angle"), w = v("wedge"), r = v("risser"), L = [];
        if (!n(a) || a < 0 || a > 150 || !n(w) || w < 0 || w > 12 || w % 1 !== 0 || !n(r) || r < 0 || r > 5 || r % 1 !== 0) return null;
        if (g("tb")) L.push("RED FLAGS for spinal TB/infection/tumour: urgent MRI, ESR/CRP, TB work-up before labelling Scheuermann.");
        if (g("neuro")) L.push("Neurological signs: urgent MRI and spinal surgical review.");
        if (g("corrects") && w < 3) { L.push("Flexible, no wedging: POSTURAL kyphosis — posture advice, extension/core exercises."); return L; }
        const sch = a > 45 && w >= 3;
        L.push(sch ? "Scheuermann kyphosis (" + a + "°, " + w + " wedged vertebrae)." : a > 45 ? "Increased kyphosis without Sorensen criteria — consider other causes (congenital, postural)." : "Kyphosis " + a + "° — within/near normal range (20–45°).");
        if (a >= 75) L.push("≥ 75°: refer for spinal surgery assessment (posterior fusion), especially if progressive or painful.");
        else if (a >= 60 && r <= 3) L.push("60–75° with growth remaining (Risser " + r + "): extension brace 16–23 h/day until maturity + physiotherapy.");
        else if (a > 45) L.push("Physiotherapy (extension strengthening, hamstring stretching), analgesia, X-ray every 6–12 months while growing.");
        if (g("pain") && a < 75) L.push("Pain: activity modification, physiotherapy; consider spondylolysis if lumbar pain.");
        return L;
      });
    },
    mvpcalc(el, U) {
      build(el, U, "Mitral valve prolapse follow-up", [["mr", "MR grade (0 none, 1 mild, 2 moderate, 3 severe)", "e.g. 1"], ["ef", "LVEF (%)", "e.g. 65"], ["lvesd", "LV end-systolic diameter (mm)", "e.g. 34"], ["paps", "PA systolic pressure (mmHg)", "e.g. 28"]], [["sym", "Symptoms (breathlessness, reduced exercise)"], ["af", "New atrial fibrillation"], ["bileaf", "Bileaflet prolapse / mitral annular disjunction"], ["pvc", "Complex PVCs, NSVT or syncope"], ["twi", "Inferolateral T-wave inversion"]], (v, g) => {
        const mr = v("mr"), ef = v("ef"), es = v("lvesd"), p = v("paps"), L = [];
        if (!n(mr) || mr < 0 || mr > 3 || mr % 1 !== 0 || !n(ef) || ef < 5 || ef > 90 || !n(es) || es < 10 || es > 90 || !n(p) || p < 5 || p > 150) return null;
        const names = ["no", "mild", "moderate", "severe"];
        L.push("MVP with " + names[mr] + " MR.");
        if (mr === 3) {
          const trig = [g("sym") && "symptoms", ef <= 60 && "LVEF ≤ 60%", es >= 40 && "LVESD ≥ 40 mm", g("af") && "new AF", p > 50 && "PASP > 50 mmHg"].filter(Boolean);
          L.push(trig.length ? "REFER for mitral valve REPAIR (triggers: " + trig.join(", ") + ")." : "Severe asymptomatic MR without triggers: echo every 6–12 months; consider early repair at an experienced centre.");
        } else L.push("Echo every " + (mr === 2 ? "1–2 years" : "3–5 years") + "; review sooner if symptoms.");
        const arr = [g("bileaf") && "bileaflet/MAD", g("pvc") && "complex ectopy/syncope", g("twi") && "inferolateral TWI"].filter(Boolean);
        if (arr.length) L.push("Arrhythmic MVP risk markers (" + arr.join(", ") + "): Holter, cardiac MRI (LGE), electrophysiology review" + (g("pvc") ? "; ICD if sustained VT/arrest." : "."));
        if (g("af")) L.push("AF: anticoagulate per CHA₂DS₂-VASc; rate/rhythm control.");
        L.push("No routine endocarditis prophylaxis; maintain dental hygiene.");
        return L;
      });
    }
  });
})();
