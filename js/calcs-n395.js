/* N-395 calculators: wnvcalc, rhsclcalc, onchcalc, loacalc, tspkcalc */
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
    wnvcalc(el, U) {
      build(el, U, "West Nile / arboviral neuro syndrome", [["age", "Age (years)", "e.g. 65"], ["cells", "CSF white cells (/µL; 0 if not done)", "e.g. 120"], ["vc", "Vital capacity (% predicted; 0 if not measured)", "e.g. 80"]], [["fever", "Fever"], ["menin", "Headache, neck stiffness"], ["enceph", "Confusion, tremor, seizures"], ["afp", "Sudden flaccid limb weakness"], ["sens", "Sensory loss / ascending symmetric pattern"], ["immuno", "Immunosuppressed"]], (v, g) => {
        const a = v("age"), c = v("cells"), vc = v("vc"), L = [];
        if (!n(a) || a < 0 || a > 110 || !n(c) || c < 0 || c > 50000 || !n(vc) || vc < 0 || vc > 150) return null;
        const syn = g("afp") ? "acute flaccid paralysis" : g("enceph") ? "encephalitis" : g("menin") ? "meningitis" : g("fever") ? "fever only" : "";
        if (!syn) { L.push("Select the features present."); return L; }
        L.push("Syndrome: " + syn + ". Send serum + CSF IgM for WNV, JE and dengue; HSV PCR" + (g("enceph") ? " and start aciclovir until negative." : "."));
        if (g("afp")) {
          if (g("sens")) L.push("Sensory loss/ascending symmetric weakness: Guillain–Barré more likely — nerve conduction.");
          else if (c > 5) L.push("Asymmetric weakness with CSF pleocytosis (" + c + "/µL): anterior horn (polio-like) — arboviral AFP; report AFP.");
          if (vc > 0 && vc < 60) L.push("Vital capacity " + vc + "%: ICU review, prepare for ventilation.");
          else if (vc === 0) L.push("Measure vital capacity/single breath count every 4–6 h.");
        }
        if (a >= 60 || g("immuno")) L.push("High-risk host: severe disease and death more likely — close monitoring.");
        return L;
      });
    },
    rhsclcalc(el, U) {
      build(el, U, "Rhinoscleroma", [["wt", "Weight (kg)", "e.g. 55"], ["mon", "Months of treatment so far", "e.g. 0"]], [["crust", "Foul discharge and crusting"], ["nod", "Nasal nodules / deformity"], ["stenosis", "Hoarseness, stridor or airway narrowing"], ["mik", "Biopsy shows Mikulicz cells"], ["neg", "Two negative cultures/biopsies"], ["preg", "Pregnant or under 18"]], (v, g) => {
        const w = v("wt"), m = v("mon"), L = [];
        if (!n(w) || w < 3 || w > 200 || !n(m) || m < 0 || m > 120) return null;
        const stage = g("stenosis") ? "sclerotic" : g("nod") ? "granulomatous" : g("crust") ? "catarrhal" : "";
        if (stage) L.push("Stage: " + stage + ".");
        if (!g("mik")) { L.push(stage ? "Deep biopsy and culture before treatment (exclude leprosy, TB, GPA, lymphoma)." : "Select the features present."); return L; }
        if (g("stenosis")) L.push("Airway involvement: ENT airway assessment urgently; surgery/dilatation may be needed.");
        if (g("neg") && m >= 2) L.push("Negative cultures/biopsies after " + m + " months: stop and follow up for relapse.");
        else L.push((g("preg") ? "Pregnant/under 18: specialist choice (e.g. co-trimoxazole or rifampicin-based) — avoid fluoroquinolone where possible." : "Ciprofloxacin " + (w < 50 ? "500" : "750") + " mg twice daily") + "; continue at least " + Math.max(0, 3 - m) + " more month(s) and until two negative cultures/biopsies.");
        return L;
      });
    },
    onchcalc(el, U) {
      build(el, U, "Onchocerciasis treatment", [["wt", "Weight (kg)", "e.g. 60"], ["age", "Age (years)", "e.g. 30"], ["loa", "Loa loa microfilariae/mL (0 if none on midday film)", "e.g. 0"]], [["loaarea", "Lived in Central/West African Loa area"], ["filmdone", "Midday Loa film done"], ["eye", "Eye involvement"], ["preg", "Pregnant or breastfeeding (< 1 week postpartum)"]], (v, g) => {
        const w = v("wt"), a = v("age"), lo = v("loa"), L = [];
        if (!n(w) || w < 3 || w > 200 || !n(a) || a < 0 || a > 110 || !n(lo) || lo < 0 || lo > 1000000) return null;
        if (g("loaarea") && !g("filmdone")) { L.push("Do a midday quantitative Loa loa blood film BEFORE ivermectin."); return L; }
        if (lo >= 8000) { L.push("Loa " + lo + "/mL (≥ 8,000): do NOT give ivermectin — loiasis expert; reduce load first."); return L; }
        if (lo > 0) L.push("Loa " + lo + "/mL: expert advice before treating onchocerciasis.");
        if (w < 15 || a < 5 || g("preg")) L.push("Ivermectin not given (weight < 15 kg, age < 5 or pregnancy) — specialist advice.");
        else L.push("Ivermectin 150 µg/kg = " + Math.round(w * 0.15 * 10) / 10 + " mg (round to 3 mg tablets: " + Math.max(1, Math.round(w * 0.15 / 3)) + " tablet(s)) once; repeat every 3–6 months while symptomatic.");
        if (a >= 8 && !g("preg")) L.push("Then doxycycline 200 mg daily for 6 weeks (start 1 week after ivermectin).");
        if (g("eye")) L.push("Eye involvement: ophthalmology; steroid cover for inflammation.");
        L.push("Never give diethylcarbamazine (Mazzotti reaction, eye damage).");
        return L;
      });
    },
    loacalc(el, U) {
      build(el, U, "Loiasis treatment safety", [["wt", "Weight (kg)", "e.g. 60"], ["mf", "Microfilariae/mL (midday film)", "e.g. 2000"]], [["symp", "Symptomatic (eye worm, Calabar swelling)"], ["oncho", "Possible onchocerciasis (skin snips/serology)"], ["preg", "Pregnant"]], (v, g) => {
        const w = v("wt"), m = v("mf"), L = [];
        if (!n(w) || w < 3 || w > 200 || !n(m) || m < 0 || m > 1000000) return null;
        if (g("preg")) { L.push("Pregnant: defer DEC until after delivery; specialist advice."); return L; }
        if (m === 0) { L.push("No microfilariae on midday film: filarial serology; amicrofilaraemic loiasis (eye worm/Calabar) can be treated with DEC under specialist advice."); return L; }
        if (m >= 8000) {
          L.push(m + " mf/mL (≥ 8,000): high encephalopathy risk — expert centre; albendazole 200 mg twice daily for 21 days or apheresis to lower load, then recount.");
          L.push("Do not give DEC or ivermectin now.");
        } else {
          const d = Math.round(w * 9);
          L.push(m + " mf/mL: DEC about " + d + " mg/day (8–10 mg/kg/day) in 3 divided doses for 21 days" + (g("symp") ? "" : " (if symptomatic; asymptomatic low counts — specialist decision)") + ".");
          L.push("Expect brief worsening of itch/Calabar swellings; antihistamine cover.");
        }
        if (g("oncho")) L.push("Onchocerciasis possible: expert sequencing (DEC causes severe reactions in onchocerciasis).");
        return L;
      });
    },
    tspkcalc(el, U) {
      build(el, U, "Thygeson SPK plan", [["iop", "Intraocular pressure (mmHg)", "e.g. 15"], ["flares", "Flares in last 12 months", "e.g. 3"]], [["bilat", "Both eyes, white eye"], ["stellate", "Central grey stellate epithelial lesions"], ["red", "Red eye, discharge or enlarged nodes"], ["dendrite", "Dendritic ulcer or reduced corneal sensation"], ["cl", "Contact lens wearer with infiltrate"]], (v, g) => {
        const p = v("iop"), f = v("flares"), L = [];
        if (!n(p) || p < 3 || p > 70 || !n(f) || f < 0 || f > 52) return null;
        if (g("dendrite")) { L.push("Dendrite/reduced sensation: herpes simplex — no steroid; antiviral treatment."); return L; }
        if (g("cl")) { L.push("Contact lens with infiltrate: microbial keratitis until proven otherwise — scrape, antibiotics, no steroid."); return L; }
        if (g("red")) L.push("Red eye with discharge/nodes: adenoviral keratoconjunctivitis more likely.");
        else if (g("bilat") && g("stellate")) L.push("Consistent with Thygeson SPK: low-dose steroid (e.g. loteprednol/fluorometholone, or prednisolone 1% ≤ twice daily) and slow taper.");
        else L.push("Select the slit-lamp features.");
        if (p > 21) L.push("IOP " + p + " mmHg: raised — avoid stronger steroids, consider steroid-sparing agent, pressure-lowering drops.");
        if (f >= 3 && g("stellate")) L.push(f + " flares/year: consider topical ciclosporin or tacrolimus.");
        return L;
      });
    }
  });
})();
