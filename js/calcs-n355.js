/* N-355 calculators: bpchildcalc, rbchildcalc, bbdcalc, nbppcalc, ttcalc. Sources on each page (AAFP paediatric back pain, paediatric rectal bleeding guides, EAU-ESPU/ICCS, CPS NBPP statement, trigger thumb meta-analysis). */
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
    bpchildcalc(el, U) {
      build(el, U, "Child back pain tool", [["age", "Age (years)", "e.g. 14"], ["wks", "Duration (weeks)", "e.g. 3"]], [["night", "Night or constant pain"], ["sys", "Fever, weight loss or malaise"], ["neuro", "Weakness, numbness, bladder/bowel change"], ["rad", "Radiating leg pain"], ["ext", "Pain on extension, sporty"], ["kyph", "Rigid rounded upper back"], ["walk", "Refuses to walk/limping (young child)"]], (v, g) => {
        const a = v("age"), w = v("wks"), L = [];
        if (!n(a) || a < 0 || a > 18 || !n(w) || w < 0 || w > 520) return null;
        if (g("neuro")) { L.push("Neurological/bladder signs: emergency MRI spine."); return L; }
        const flags = [a < 5, g("night"), g("sys"), g("rad"), g("walk"), w > 4].filter(Boolean).length;
        if (g("sys") || g("walk")) L.push("Systemic features/refusal to walk: FBC, CRP/ESR, blood culture; MRI (discitis, osteomyelitis, TB, leukaemia).");
        if (flags >= 1) L.push("Red flag(s) (" + flags + "): X-ray, FBC, CRP/ESR; MRI if positive or persisting.");
        if (g("ext")) L.push("Extension pain in athlete: spondylolysis — oblique/lateral X-ray, MRI if negative; rest from sport.");
        if (g("kyph")) L.push("Rigid kyphosis: Scheuermann — lateral spine X-ray, physiotherapy.");
        if (flags === 0 && !g("ext") && !g("kyph")) L.push("No red flags: likely mechanical — activity, physiotherapy, review 4–6 weeks.");
        return L;
      });
    },
    rbchildcalc(el, U) {
      build(el, U, "Child rectal bleeding tool", [["age", "Age (months)", "e.g. 30"], ["hr", "Heart rate (bpm)", "e.g. 110"]], [["hard", "Hard stools, pain on passing, streaks"], ["muc", "Mucousy blood in thriving infant"], ["painless", "Large painless bleed"], ["colic", "Colicky pain, vomiting, drawing up legs"], ["diarr", "Bloody diarrhoea"], ["urine", "Reduced urine output or pallor"], ["chronic", "Weight loss, chronic diarrhoea"]], (v, g) => {
        const a = v("age"), h = v("hr"), L = [];
        if (!n(a) || a < 0 || a > 216 || !n(h) || h < 40 || h > 250) return null;
        const tachy = (a < 12 && h > 160) || (a >= 12 && a < 60 && h > 140) || (a >= 60 && h > 120);
        if (tachy) L.push("Tachycardia: possible significant blood loss/sepsis — resuscitate, FBC, group & save.");
        if (g("colic") && a >= 3 && a <= 36) L.push("Colic + vomiting: intussusception — urgent ultrasound, surgical review.");
        if (g("painless")) L.push("Large painless bleed: Meckel diverticulum — Hb, Meckel scan, surgeons.");
        if (g("diarr")) L.push("Bloody diarrhoea: stool culture (E. coli O157, Shigella); " + (g("urine") ? "HUS risk — FBC, film, renal function now." : "monitor urine output for HUS."));
        if (g("muc") && a < 12) L.push("Infant with mucousy blood, thriving: cow's milk protein colitis — dairy exclusion (or maternal exclusion), review 2–4 weeks.");
        if (g("hard")) L.push("Fissure from constipation likely: inspect anus; macrogol/lactulose, stool softening.");
        if (g("chronic")) L.push("Chronic symptoms: IBD/polyp — CRP, calprotectin, colonoscopy referral.");
        if (L.length === 0) L.push("Small bleed, well child: inspect anus; consider polyp if painless and recurrent; review.");
        return L;
      });
    },
    bbdcalc(el, U) {
      build(el, U, "BBD tool", [["age", "Age (years)", "e.g. 7"], ["voids", "Voids per day", "e.g. 9"], ["stools", "Stools per week", "e.g. 2"]], [["wet", "Daytime wetting"], ["urg", "Urgency or holding manoeuvres"], ["uti", "Recurrent UTI"], ["drib", "Continuous dribbling / always damp"], ["spine", "Sacral dimple, leg weakness or poor stream"], ["thirst", "Excessive thirst / large volumes"]], (v, g) => {
        const a = v("age"), vo = v("voids"), s = v("stools"), L = [];
        if (!n(a) || a < 2 || a > 18 || !n(vo) || vo < 0 || vo > 40 || !n(s) || s < 0 || s > 50) return null;
        if (g("drib")) L.push("Continuous dribbling: ectopic ureter or structural cause — renal/bladder ultrasound, urology.");
        if (g("spine")) L.push("Spinal/stream signs: neurogenic bladder or PUV — spinal MRI/urology.");
        if (g("thirst")) L.push("Polyuria/thirst: check glucose, urine concentration (diabetes).");
        const con = s < 3;
        if (con) L.push("Fewer than 3 stools/week: constipation — macrogol disimpaction/maintenance first.");
        if (vo > 8) L.push("Frequent voiding (" + vo + "/day): overactive bladder pattern.");
        else if (vo < 4) L.push("Infrequent voiding (" + vo + "/day): voiding postponement — timed voiding.");
        if (g("wet") || g("urg") || g("uti")) L.push("Urotherapy: timed voiding every 2–3 h, fluids spread through day, good posture, diaries" + (a >= 5 ? "; anticholinergic only if refractory." : "."));
        if (g("uti")) L.push("Recurrent UTI: urine culture each episode; ultrasound.");
        if (L.length === 0) L.push("No clear dysfunction pattern: review diaries.");
        return L;
      });
    },
    nbppcalc(el, U) {
      build(el, U, "Brachial plexus palsy tool", [["age", "Age (weeks)", "e.g. 4"]], [["bic", "Antigravity elbow flexion (biceps) present"], ["full", "Full recovery of arm movement"], ["horner", "Horner syndrome (ptosis, small pupil)"], ["flail", "Whole arm flail including hand"], ["frac", "Clavicle/humerus tenderness or crepitus"], ["resp", "Breathing difficulty"]], (v, g) => {
        const a = v("age"), L = [];
        if (!n(a) || a < 0 || a > 104) return null;
        if (g("frac")) L.push("Possible fracture: X-ray; analgesia; gentle handling.");
        if (g("resp")) L.push("Breathing difficulty: phrenic palsy — chest X-ray/diaphragm ultrasound.");
        if (g("full")) { L.push("Full recovery: discharge with advice."); return L; }
        if (g("horner") || g("flail")) L.push("Horner/flail arm: severe (possible root avulsion) — early brachial plexus team referral.");
        L.push("Daily gentle range-of-motion exercises taught by physiotherapist.");
        if (a >= 4) L.push("Not recovered by 1 month: refer to brachial plexus multidisciplinary team.");
        if (a >= 12 && !g("bic")) L.push("No biceps recovery at 3 months: surgical (nerve repair) assessment.");
        else if (a < 12) L.push("Reassess biceps function at 3 months.");
        return L;
      });
    },
    ttcalc(el, U) {
      build(el, U, "Trigger thumb tool", [["age", "Age (years)", "e.g. 2"], ["flex", "Fixed IP flexion (degrees)", "e.g. 20"], ["mo", "Months observed", "e.g. 6"]], [["bil", "Both thumbs"], ["fing", "Other fingers affected"], ["tone", "Increased tone / thumb-in-palm"]], (v, g) => {
        const a = v("age"), f = v("flex"), m = v("mo"), L = [];
        if (!n(a) || a < 0 || a > 16 || !n(f) || f < 0 || f > 90 || !n(m) || m < 0 || m > 200) return null;
        if (g("tone")) { L.push("Thumb-in-palm with tone change: neurological cause (CP) — paediatric review."); return L; }
        if (g("fing")) L.push("Multiple digits: consider inflammatory/metabolic causes — paediatric review.");
        const poor = f > 30 || g("bil");
        if (a >= 3 && m >= 12 && f > 0) L.push("Persistent at age " + a + " after " + m + " months: refer for A1 pulley release.");
        else if (poor && a >= 1) L.push("IP flexion " + f + "°" + (g("bil") ? ", bilateral" : "") + ": lower chance of resolution — orthopaedic opinion; surgery reasonable.");
        else L.push("Observe ± stretching/splinting; about half resolve; review 6–12 monthly.");
        return L;
      });
    }
  });
})();
