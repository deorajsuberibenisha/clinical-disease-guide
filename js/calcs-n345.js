/* N-345 calculators: dfcalc, pilocalc, steatocalc, ofgcalc, nataltcalc. Sources on each page (dermatofibroma reviews, pilomatrixoma reviews, steatocystoma reviews, PCDS OFG, BDJ natal teeth). */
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
    dfcalc(el, U) {
      build(el, U, "Dermatofibroma check", [["size", "Diameter (mm)", "e.g. 7"]], [["dimple", "Dimple sign positive"], ["classic", "Classic dermoscopy (central white patch + network)"], ["grow", "Growing over months"], ["ulcer", "Ulcerated or bleeding"], ["atyp", "Atypical/asymmetric pigment on dermoscopy"], ["many", "Many new lesions appeared quickly"]], (v, g) => {
        const s = v("size"), L = [], why = [];
        if (!n(s) || s <= 0 || s > 200) return null;
        if (s > 20) why.push("size " + s + " mm");
        if (g("grow")) why.push("growth");
        if (g("ulcer")) why.push("ulceration");
        if (g("atyp")) why.push("atypical dermoscopy");
        if (why.length) L.push("Biopsy/refer (" + why.join(", ") + "): exclude DFSP, melanoma, BCC.");
        else if (g("dimple") && g("classic")) L.push("Typical dermatofibroma: reassure; no treatment needed.");
        else L.push("Not fully typical: dermoscopy review or biopsy if uncertain.");
        if (g("many")) L.push("Multiple eruptive lesions: check HIV, SLE, immunosuppression.");
        return L;
      });
    },
    pilocalc(el, U) {
      build(el, U, "Pilomatrixoma tool", [["age", "Age (years)", "e.g. 7"], ["size", "Size (mm)", "e.g. 12"]], [["hard", "Rock-hard, irregular"], ["tent", "Tent sign / bluish"], ["us", "Calcification on ultrasound"], ["rapid", "Rapid growth"], ["multi", "Multiple lesions"]], (v, g) => {
        const a = v("age"), s = v("size"), L = [];
        if (!n(a) || a < 0 || a > 110 || !n(s) || s <= 0 || s > 200) return null;
        const score = (g("hard") ? 1 : 0) + (g("tent") ? 1 : 0) + (g("us") ? 1 : 0);
        L.push(score >= 2 ? "Pilomatrixoma likely: refer for complete excision (curative)." : "Uncertain: ultrasound; consider cyst, node, haemangioma.");
        if (g("rapid") && (a >= 40 || s > 30)) L.push("Rapid growth" + (a >= 40 ? " in adult" : "") + ": exclude pilomatrix carcinoma — urgent excision/histology.");
        else if (g("rapid")) L.push("Rapid growth: expedite excision.");
        if (g("multi")) L.push("Multiple: consider myotonic dystrophy, Gardner or Turner syndrome.");
        return L;
      });
    },
    steatocalc(el, U) {
      build(el, U, "Steatocystoma tool", [["count", "Number of cysts", "e.g. 20"], ["inflamed", "Inflamed cysts now", "e.g. 2"]], [["oily", "Oily fluid on puncture"], ["family", "Family history"], ["nails", "Thick nails / painful soles"], ["scar", "Recurrent abscesses with scarring"]], (v, g) => {
        const c = v("count"), i = v("inflamed"), L = [];
        if (!n(c) || c < 1 || c > 2000 || !n(i) || i < 0 || i > c) return null;
        L.push(g("oily") || c >= 5 ? "Consistent with steatocystoma multiplex (" + c + " cysts)." : "Few cysts: consider epidermoid cysts.");
        if (g("nails")) L.push("Nail/sole features: evaluate pachyonychia congenita (genetics).");
        else if (g("family")) L.push("Familial: likely autosomal dominant (KRT17).");
        if (i > 0) L.push(i + " inflamed: doxycycline course and/or intralesional steroid.");
        if (g("scar")) L.push("Suppurativa variant: dermatology; consider isotretinoin (specialist).");
        L.push("Troublesome cysts: mini-incision extraction or laser.");
        return L;
      });
    },
    ofgcalc(el, U) {
      build(el, U, "OFG work-up tool", [["age", "Age (years)", "e.g. 14"], ["months", "Months of swelling", "e.g. 4"]], [["persist", "Persistent (not episodic hours-long) swelling"], ["urtic", "Episodic swelling with hives"], ["gut", "Abdominal pain, diarrhoea, weight loss"], ["palsy", "Facial palsy / fissured tongue"], ["cough", "Cough, lymph nodes, eye inflammation"], ["diet", "Completed 3-month cinnamon/benzoate-free diet"]], (v, g) => {
        const a = v("age"), m = v("months"), L = [];
        if (!n(a) || a < 0 || a > 110 || !n(m) || m < 0 || m > 600) return null;
        if (g("urtic") && !g("persist")) { L.push("Episodic swelling with hives: angioedema pathway (allergy, ACE-inhibitor, C1-inhibitor)."); return L; }
        L.push("Biopsy lip; FBC, ferritin, B12, folate, CRP, ACE, faecal calprotectin.");
        if (g("gut") || a < 18) L.push((g("gut") ? "Gut symptoms" : "Child/adolescent") + ": low threshold for gastroenterology (Crohn).");
        if (g("cough")) L.push("Consider sarcoidosis: chest X-ray, ACE, calcium.");
        if (g("palsy")) L.push("Melkersson-Rosenthal features.");
        L.push(g("diet") ? "Diet completed: intralesional steroid every 6–12 weeks if persisting." : "Start strict cinnamon- and benzoate-free diet for 3 months.");
        return L;
      });
    },
    nataltcalc(el, U) {
      build(el, U, "Natal teeth tool", [["days", "Baby's age (days)", "e.g. 5"]], [["mobile", "Very mobile tooth (>2 mm)"], ["ulcer", "Tongue ulcer (Riga-Fede)"], ["feed", "Feeding difficulty / nipple pain"], ["super", "Supernumerary on X-ray"], ["vitk", "Vitamin K given at birth"], ["smooth", "Smoothing already tried"]], (v, g) => {
        const d = v("days"), L = [];
        if (!n(d) || d < 0 || d > 400) return null;
        const extract = g("mobile") || g("super") || (g("ulcer") && g("smooth"));
        if (extract) {
          L.push("Extraction indicated (" + [g("mobile") ? "aspiration risk" : "", g("super") ? "supernumerary" : "", g("ulcer") && g("smooth") ? "persistent ulcer" : ""].filter(Boolean).join(", ") + "): paediatric dental referral" + (g("mobile") ? " — urgent" : "") + ".");
          L.push(d < 10 || !g("vitk") ? "Give vitamin K before extraction (age " + d + " days" + (g("vitk") ? "" : ", not given at birth") + ")." : "Vitamin K given and over 10 days: proceed; curette socket.");
        } else {
          L.push("Keep tooth; review mobility.");
          if (g("ulcer")) L.push("Riga-Fede: smooth or cover incisal edge first.");
        }
        if (g("feed")) L.push("Lactation support; check weight gain.");
        return L;
      });
    }
  });
})();
