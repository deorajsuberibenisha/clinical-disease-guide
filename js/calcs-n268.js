/* N-268 calculators: circadiancalc, folatecalc, heparincalc, placentacalc, bpsdcalc. Sources on each page (AASM 2015, BSH 2014/WHO, ACCP 2012/Raschke/ASH, WHO 2012/2020 PPH, NICE NG97). */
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
  const hh = h => { h = ((h % 24) + 24) % 24; const H = Math.floor(h), M = Math.round((h - H) * 60); return String(H).padStart(2, "0") + ":" + String(M === 60 ? 0 : M).padStart(2, "0"); };
  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {
    circadiancalc(el, U) {
      build(el, U, "Circadian disorder helper", [["sleep", "Usual sleep onset on free days (24-h clock, e.g. 3 = 03:00, 22.5 = 22:30)", "e.g. 3"], ["wake", "Usual wake time on free days (24-h)", "e.g. 11"], ["need", "Required wake time on work/school days (24-h)", "e.g. 7"]], [["shift", "Works night or rotating shifts"], ["normal", "Sleep is normal in length/quality when on own schedule"], ["blind", "Totally blind"], ["dementia", "Dementia / institutional care with fragmented sleep"], ["drowsy", "Drowsy driving or near-misses"]], (v, g) => {
        const s = v("sleep"), w = v("wake"), nd = v("need"), L = [];
        if (![s, w, nd].every(x => n(x) && x >= 0 && x < 24)) return null;
        if (g("drowsy")) L.push("SAFETY: stop driving when drowsy; nap or alternative transport.");
        if (g("shift")) {
          L.push("Shift work disorder plan: forward-rotating roster, ≤ 3–4 consecutive nights, ≥ 11 h between shifts; 20–30 min nap before night shift; bright light early in shift; caffeine only in first half; dark glasses home; blackout room, protected 7–9 h sleep; melatonin 0.5–3 mg before daytime sleep.");
        }
        if (g("blind")) L.push("Non-24 likely: melatonin 0.5–3 mg at the same clock time each evening (or tasimelteon).");
        if (g("dementia")) L.push("Irregular sleep–wake rhythm: daytime bright light and activity, fixed routine, limit naps, avoid hypnotics/antipsychotics.");
        const mid = s < 12 ? s : s - 24;
        if (!g("shift") && !g("blind") && !g("dementia")) {
          if (mid >= 1 && g("normal") && w > nd) {
            L.push("Pattern fits DELAYED sleep–wake phase (sleep onset " + hh(s) + "): confirm with 1–2-week sleep diary/actigraphy.");
            L.push("Melatonin 0.5–3 mg at about " + hh(s - 4) + " (3–5 h before habitual sleep onset); bright light 30 min on waking; dim lights/screens after " + hh(s - 3) + "; fixed wake time incl. weekends; advance bedtime 15–30 min every few days.");
          } else if (mid <= -3 && g("normal")) {
            L.push("Pattern fits ADVANCED sleep–wake phase (sleep onset " + hh(s) + "): evening bright light (e.g. 19:00–21:00), avoid early morning light.");
          } else L.push("Timing not clearly shifted or sleep not normal on free days: consider insomnia disorder, depression, OSA, substance use — CBT-I first line for insomnia.");
        }
        L.push("Avoid long-term hypnotics; review in 4–6 weeks with repeat diary.");
        return L;
      });
    },
    folatecalc(el, U) {
      build(el, U, "Folate deficiency helper", [["hb", "Haemoglobin (g/L)", "e.g. 95"], ["mcv", "MCV (fL)", "e.g. 108"], ["fol", "Serum folate (µg/L; 0 if not done)", "e.g. 2"], ["b12", "Serum B12 (ng/L; 0 if not done)", "e.g. 250"]], [["preg", "Planning pregnancy / pregnant"], ["high", "High NTD risk (previous NTD, diabetes, antiepileptic, BMI ≥ 30, haemoglobinopathy, coeliac)"], ["haemolysis", "Chronic haemolysis (sickle cell, thalassaemia, spherocytosis)"], ["mtx", "On methotrexate"], ["neuro", "Neuropathy, ataxia or cognitive change"]], (v, g) => {
        const hb = v("hb"), m = v("mcv"), f = v("fol"), b = v("b12"), L = [];
        if (!n(hb) || hb < 20 || hb > 220 || !n(m) || m < 50 || m > 150 || !n(f) || f < 0 || f > 50 || !n(b) || b < 0 || b > 5000) return null;
        if (m > 100) L.push("Macrocytosis (MCV " + m + "): B12, folate, retics, LFT, TFT, alcohol history, film.");
        const lowF = f > 0 && f < 3, lowB = b > 0 && b < 200, borderB = b >= 200 && b < 300;
        if (b === 0) L.push("B12 not measured: CHECK B12 before starting folic acid alone.");
        if (lowB || g("neuro")) L.push((lowB ? "Low B12 (" + b + ")" : "Neurological features") + ": start B12 (hydroxocobalamin IM) first or together — folic acid alone may worsen cord damage.");
        else if (borderB) L.push("Borderline B12: check MMA/holotranscobalamin; consider B12 replacement alongside folate.");
        if (lowF) L.push("Folate deficiency (" + f + " µg/L): folic acid 5 mg daily for 4 months" + (g("haemolysis") ? " — continue long-term (haemolysis)" : "") + "; find cause (diet, alcohol, coeliac serology, drugs).");
        else if (f >= 3) L.push("Serum folate not low: consider red cell folate if recent diet change; look for other causes of macrocytosis.");
        if (hb < 70) L.push("Hb " + hb + ": severe anaemia — assess for heart failure; monitor potassium early in treatment; transfuse only if compromised.");
        if (g("preg")) L.push("Pregnancy/planning: folic acid " + (g("high") ? "5 mg" : "400 µg") + " daily from ≥ 1 month before conception to 12 weeks" + (lowF ? " (therapeutic 5 mg now for deficiency)" : "") + ".");
        if (g("mtx")) L.push("Methotrexate: folic acid 5 mg once weekly, on a different day from methotrexate.");
        L.push("Recheck FBC in 2–4 weeks (reticulocytes rise by 5–7 days).");
        return L;
      });
    },
    heparincalc(el, U) {
      build(el, U, "Heparin dose calculator", [["wt", "Weight (kg)", "e.g. 75"], ["crcl", "Creatinine clearance (mL/min)", "e.g. 70"], ["aptt", "Current aPTT ratio (0 if starting)", "e.g. 0"], ["plt", "Platelets (× 10⁹/L)", "e.g. 220"]], [["acs", "Indication ACS (not VTE)"], ["ufh", "Using UFH infusion (else LMWH)"], ["proph", "Prophylaxis only"], ["preg", "Pregnant"], ["bleed", "Active bleeding on heparin"]], (v, g) => {
        const w = v("wt"), c = v("crcl"), a = v("aptt"), p = v("plt"), L = [];
        if (!n(w) || w < 20 || w > 300 || !n(c) || c < 0 || c > 250 || !n(a) || a < 0 || a > 10 || !n(p) || p < 1 || p > 2000) return null;
        if (g("bleed")) { L.push("BLEEDING: stop heparin; UFH → protamine 1 mg per 100 U given in last 2–3 h (max 50 mg, slow IV); LMWH within 8 h → protamine 1 mg per 1 mg enoxaparin (partial reversal). Transfuse/assess."); return L; }
        if (p < 100) L.push("Platelets " + p + ": if fallen > 50% from baseline at days 5–10, assess HIT (4T score) — stop all heparin, use argatroban/fondaparinux.");
        if (g("proph")) {
          L.push(g("ufh") ? "UFH prophylaxis: 5000 units SC every 8–12 h." : "Enoxaparin prophylaxis: " + (c < 30 ? "20 mg" : w > 150 ? "40 mg bd (obesity)" : w > 100 ? "40 mg bd or 60 mg od (obesity — per local protocol)" : w < 50 ? "20–40 mg (low weight)" : "40 mg") + " SC once daily.");
          return L;
        }
        if (g("ufh") || (c < 30 && !g("preg"))) {
          const bol = g("acs") ? Math.min(60 * w, 4000) : 80 * w, inf = g("acs") ? Math.min(12 * w, 1000) : 18 * w;
          L.push("UFH (" + (g("acs") ? "ACS" : "VTE") + "): bolus " + Math.round(bol) + " units, then " + Math.round(inf) + " units/h; aPTT 6 h after start and after each change.");
          if (a > 0) {
            const adj = a < 1.2 ? "Re-bolus " + Math.round(40 * w) + " U, increase by " + Math.round(4 * w) + " U/h" : a < 1.5 ? "Re-bolus " + Math.round(40 * w) + " U, increase by " + Math.round(2 * w) + " U/h" : a <= 2.5 ? "In range — no change; recheck 6 h (daily once 2 in range)" : a <= 3 ? "Decrease by " + Math.round(2 * w) + " U/h" : "Hold 1 h, then decrease by " + Math.round(3 * w) + " U/h";
            L.push("aPTT ratio " + a + ": " + adj + " (Raschke-type nomogram; follow local lab range).");
          }
          if (c < 30 && !g("ufh")) L.push("CrCl " + c + ": UFH preferred (or enoxaparin 1 mg/kg once daily with anti-Xa).");
        } else {
          L.push("Enoxaparin treatment: " + Math.round(w) + " mg SC every 12 h (1 mg/kg)" + (g("preg") ? "" : " or " + Math.round(w * 1.5) + " mg once daily (1.5 mg/kg)") + ".");
          if (g("preg") || w < 50 || w > 120 || c < 30) L.push("Anti-Xa monitoring advised (peak 3–4 h post-dose; target ~0.5–1.0 IU/mL for bd dosing).");
        }
        L.push("Monitor platelets (UFH: days 4–14), potassium; neuraxial timing: stop prophylactic LMWH ≥ 12 h / treatment ≥ 24 h before.");
        return L;
      });
    },
    placentacalc(el, U) {
      build(el, U, "Third stage / retained placenta", [["mins", "Minutes since birth of baby", "e.g. 40"], ["ebl", "Estimated blood loss (mL)", "e.g. 300"]], [["oxy", "Oxytocin given at birth"], ["physio", "Physiological (expectant) management chosen"], ["bleed", "Ongoing heavy bleeding"], ["shock", "Signs of shock (HR > 100, SBP < 90, pallor)"], ["theatre", "Theatre/anaesthesia available here"], ["htn", "Hypertension / pre-eclampsia"], ["noplane", "At manual removal: no cleavage plane"]], (v, g) => {
        const m = v("mins"), e = v("ebl"), L = [];
        if (!n(m) || m < 0 || m > 1440 || !n(e) || e < 0 || e > 10000) return null;
        if (!g("oxy") && !g("physio")) L.push("Give oxytocin 10 IU IM/IV now (active management)" + (g("htn") ? "; avoid ergometrine (hypertension)" : "") + ".");
        if (g("noplane")) { L.push("NO CLEAVAGE PLANE: suspect placenta accreta — stop, do not force; senior obstetrician, blood products, possible hysterectomy or conservative management."); return L; }
        const limit = g("physio") ? 60 : 30;
        if (g("bleed") || g("shock") || e >= 500) {
          L.push("PPH" + (g("shock") ? " WITH SHOCK" : "") + ": call for help, 2 large-bore IV, crossmatch, warm fluids, oxytocin infusion, tranexamic acid 1 g IV; URGENT manual removal" + (g("theatre") ? " in theatre" : " — refer/transfer immediately with IV fluids, NASG if available") + ".");
        } else if (m >= limit) {
          L.push("Retained placenta (> " + limit + " min): call help, IV access, FBC/crossmatch, catheterise bladder, breastfeeding/nipple stimulation, repeat CCT when uterus contracted; further oxytocin 10 IU IM/IV if not given recently.");
          L.push("Do NOT use umbilical vein oxytocin or ergometrine.");
          L.push(g("theatre") ? "If still retained: manual removal in theatre under regional/GA with single-dose ampicillin or cefazolin." : "No theatre: refer urgently to a hospital with theatre; monitor bleeding during transfer.");
        } else L.push("Within normal third-stage time (" + m + " of " + limit + " min): continue " + (g("physio") ? "expectant care" : "CCT with uterine counter-traction when contracted") + "; monitor bleeding.");
        L.push("After delivery: check placenta and membranes complete; uterine tone; observations.");
        return L;
      });
    },
    bpsdcalc(el, U) {
      build(el, U, "BPSD helper", [["age", "Age (years)", "e.g. 82"], ["bowel", "Days since bowels opened", "e.g. 2"]], [["pain", "Signs of pain (grimacing, guarding, Abbey/PAINAD positive)"], ["acute", "Sudden change over hours–days / fluctuating attention"], ["urine", "Urinary retention or new incontinence"], ["drugs", "New or anticholinergic/sedative drug"], ["env", "Recent move, noise, new carers"], ["sensory", "Hearing aids/glasses missing"], ["harm", "Risk of harm to self/others or severe distress"], ["dlb", "Lewy body or Parkinson's dementia"], ["psychosis", "Distressing hallucinations or delusions"]], (v, g) => {
        const a = v("age"), b = v("bowel"), L = [];
        if (!n(a) || a < 30 || a > 115 || !n(b) || b < 0 || b > 60) return null;
        if (g("acute")) L.push("Acute change: screen for DELIRIUM (4AT) — infection, dehydration, hypoxia, retention, drugs; treat cause.");
        if (b >= 3) L.push("Bowels not opened " + b + " days: treat constipation (examine, laxatives).");
        if (g("pain")) L.push("Pain likely: regular paracetamol 1 g qds (adjust for weight/frailty) as a trial; reassess with Abbey/PAINAD.");
        if (g("urine")) L.push("Bladder scan for retention; catheter if needed.");
        if (g("drugs")) L.push("Medication review: stop/reduce anticholinergics, benzodiazepines, opioids if possible.");
        if (g("env") || g("sensory")) L.push("Environment: familiar carers/objects, reduce noise, restore glasses/hearing aids, daylight and routine.");
        L.push("Non-drug plan (DICE): ABC chart, person-centred activities, music, exercise, carer training; evaluate in 1–2 weeks.");
        if (g("harm") || g("psychosis")) {
          if (g("dlb")) L.push("Lewy body/Parkinson's dementia: AVOID haloperidol/risperidone (severe sensitivity) — specialist advice (low-dose quetiapine or clozapine; optimise cholinesterase inhibitor).");
          else L.push("Antipsychotic may be considered: risperidone 0.25 mg bd (max 1 mg bd), alongside non-drug care; discuss stroke/mortality risk; review at 6 weeks and attempt withdrawal.");
        }
        L.push("Avoid benzodiazepines (falls, delirium) except short crisis use.");
        return L;
      });
    }
  });
})();
