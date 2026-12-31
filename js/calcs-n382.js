/* N-382 calculators: mgcalc, egecalc, ashcalc, fapcalc, sudepcalc. Sources on each page (BASHH MG 2025, EGE reviews, Asherman reviews, FAP guidance, AAN/AES SUDEP). */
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
    mgcalc(el, U) {
      build(el, U, "M. genitalium treatment", [["age", "Age (years)", "e.g. 26"]], [["sympt", "Urethritis, cervicitis or PID"], ["contact", "Sexual contact of a positive case"], ["pos", "M. genitalium NAAT positive"], ["macres", "Macrolide resistance detected"], ["macsus", "Macrolide susceptible (tested)"], ["azfail", "Failed azithromycin"], ["pid", "Pelvic inflammatory disease"], ["preg", "Pregnant"]], (v, g) => {
        const a = v("age"), L = [];
        if (!n(a) || a < 10 || a > 100) return null;
        if (!g("pos")) { L.push(g("sympt") || g("contact") ? "Test with M. genitalium NAAT (first-void urine/vaginal swab) and resistance assay if available." : "No indication to test: do not screen asymptomatic people."); return L; }
        if (g("preg")) { L.push("Pregnant: avoid doxycycline and moxifloxacin — azithromycin regimen; specialist advice."); return L; }
        L.push("Step 1: doxycycline 100 mg twice daily for 7 days.");
        if (g("macres") || g("azfail")) L.push("Step 2: moxifloxacin 400 mg once daily for " + (g("pid") ? "14" : "7") + " days (macrolide resistance/failure) — warn about tendon, QT and aortic risks.");
        else L.push("Step 2: azithromycin 1 g then 500 mg daily for 2 days" + (g("macsus") ? " (susceptible)." : " (resistance unknown — consider resistance testing; high UK resistance).") + (g("pid") ? " PID: moxifloxacin 14 days often preferred." : ""));
        L.push("No sex until patient and partners treated; partner notification and testing.");
        L.push("Test of cure only if symptoms persist or treatment not resistance-guided.");
        return L;
      });
    },
    egecalc(el, U) {
      build(el, U, "Eosinophilic GI disease check", [["eos", "Peak eosinophils per HPF on biopsy", "e.g. 45"], ["blood", "Blood eosinophils (× 10⁹/L)", "e.g. 1.2"], ["alb", "Albumin (g/L)", "e.g. 32"]], [["stomach", "Biopsy from stomach (vs duodenum)"], ["atopy", "Asthma, eczema or food allergy"], ["parasite", "Parasites/Strongyloides not yet excluded"], ["obst", "Obstructive symptoms"], ["ascites", "Eosinophilic ascites"], ["vasc", "Neuropathy, asthma and vasculitic rash (EGPA?)"]], (v, g) => {
        const e = v("eos"), b = v("blood"), al = v("alb"), L = [];
        if (!n(e) || e < 0 || e > 500 || !n(b) || b < 0 || b > 100 || !n(al) || al < 5 || al > 60) return null;
        const thr = g("stomach") ? 30 : 50;
        L.push(e >= thr ? "Biopsy eosinophils " + e + "/HPF ≥ proposed " + (g("stomach") ? "gastric" : "duodenal") + " threshold (" + thr + ")." : "Eosinophils " + e + "/HPF below proposed threshold (" + thr + ") — consider other diagnoses or more biopsies.");
        if (g("parasite")) L.push("Exclude parasites first (stool O&P, Strongyloides serology; empirical ivermectin/albendazole) before steroids.");
        if (g("vasc") || b > 1.5) L.push(b > 1.5 ? "Blood eosinophils " + b + ": screen for HES/EGPA (troponin, echo, ANCA, B12, tryptase) if persistent." : "Possible EGPA: ANCA, urine, chest imaging.");
        if (g("ascites")) L.push("Serosal subtype: steroids usually produce rapid response.");
        if (e >= thr && !g("parasite")) {
          L.push(g("obst") ? "Obstruction: IV methylprednisolone 1–2 mg/kg/day, then oral taper." : "Prednisolone 0.5–1 mg/kg/day (max 40 mg), taper over 6–8 weeks; budesonide for mild/maintenance.");
          if (g("atopy")) L.push("Atopy: dietitian-led elimination/elemental diet; allergy review.");
        }
        if (al < 30) L.push("Albumin " + al + ": protein-losing enteropathy — nutrition support.");
        return L;
      });
    },
    ashcalc(el, U) {
      build(el, U, "Intrauterine adhesion check", [["dc", "Number of previous uterine curettages", "e.g. 2"], ["flow", "Menstrual flow compared to before (% of usual)", "e.g. 20"]], [["preg", "Curettage after delivery or miscarriage"], ["inf", "Postoperative infection/endometritis"], ["tb", "Possible genital TB (contact, weight loss, past TB)"], ["pain", "Cyclic pelvic pain"], ["infert", "Infertility or recurrent miscarriage"], ["hormone", "Normal pregnancy test, FSH, prolactin, TSH"]], (v, g) => {
        const d = v("dc"), f = v("flow"), L = [];
        if (!n(d) || d < 0 || d > 20 || !n(f) || f < 0 || f > 200) return null;
        let s = 0; if (d >= 1) s++; if (d >= 2) s++; if (g("preg")) s++; if (g("inf")) s++; if (g("tb")) s++; if (f < 50) s++; if (g("pain")) s++;
        if (!g("hormone")) L.push("First: pregnancy test, FSH/LH, prolactin, TSH to exclude endocrine causes.");
        L.push(s >= 4 ? "Asherman syndrome likely — hysteroscopy (or saline sonography) to confirm." : s >= 2 ? "Possible intrauterine adhesions — saline sonography/hysteroscopy." : "Adhesions less likely; investigate other causes.");
        if (g("tb")) L.push("Genital TB: endometrial biopsy for TB (GeneXpert/culture/histology); treat before surgery.");
        if (s >= 2) L.push("Treatment: hysteroscopic adhesiolysis (cold scissors, ultrasound guidance), balloon/IUD to prevent re-adhesion, oestrogen per specialist, second-look hysteroscopy.");
        if (g("infert")) L.push("Fertility: counsel about recurrence (~30%) and pregnancy risks (accreta, preterm birth).");
        return L;
      });
    },
    fapcalc(el, U) {
      build(el, U, "FAP surveillance planner", [["age", "Age (years)", "e.g. 14"], ["polyps", "Number of colorectal adenomas (0 if unknown)", "e.g. 50"], ["spig", "Duodenal Spigelman stage (0–4; 0 if not scoped)", "e.g. 0"]], [["apc", "APC mutation confirmed (or at-risk relative untested)"], ["atten", "Attenuated FAP (< 100 adenomas)"], ["colect", "Colectomy done"], ["ipaa", "Pouch (IPAA) rather than ileorectal anastomosis"], ["hgd", "High-grade dysplasia or adenoma > 1 cm"]], (v, g) => {
        const a = v("age"), p = v("polyps"), s = v("spig"), L = [];
        if (!n(a) || a < 0 || a > 100 || !n(p) || p < 0 || p > 10000 || !n(s) || s < 0 || s > 4 || Math.round(s) !== s) return null;
        if (!g("apc") && p < 10) { L.push("No confirmed FAP: genetic counselling if family history or ≥ 10 adenomas."); return L; }
        if (!g("colect")) {
          if (g("atten")) L.push(a < 18 ? "Attenuated FAP: colonoscopy from late teens, then every 1–2 years." : "Attenuated FAP: colonoscopy every 1–2 years; colectomy if polyps not controllable.");
          else if (a < 10) L.push("Child: start lower GI endoscopy at about 10–12 years; genetic counselling for family.");
          else L.push("Classic FAP: yearly colonoscopy; plan prophylactic colectomy (usually late teens–20s).");
          if (g("hgd") || p >= 500) L.push("High-grade dysplasia, large adenomas or very many polyps: expedite colectomy.");
        } else L.push(g("ipaa") ? "Post-IPAA: pouch endoscopy yearly from 12 months after surgery." : "Post-IRA: rectal endoscopy at least every 1–2 years (6–12-monthly if polyps).");
        if (a >= 20) {
          const iv = ["about 4 years", "2–3 years", "1–3 years", "6–12 months", "surgical assessment (duodenectomy/Whipple)"];
          L.push(s === 0 && a < 25 ? "Upper GI surveillance (side-viewing duodenoscope) from about 20–25 years." : "Duodenal Spigelman stage " + s + ": next scope " + iv[s] + ".");
        } else L.push("Upper GI surveillance to start at about 20–25 years (earlier if colectomy planned).");
        L.push("Also: yearly thyroid ultrasound; watch for desmoids (especially after surgery).");
        return L;
      });
    },
    sudepcalc(el, U) {
      build(el, U, "SUDEP risk review", [["gtcs", "Generalised tonic–clonic seizures in past year", "e.g. 4"], ["drugs", "Antiseizure drugs tried (adequate trials)", "e.g. 2"]], [["noct", "Seizures in sleep"], ["alone", "Sleeps alone/unsupervised"], ["adher", "Missed doses or stopped medicines"], ["dee", "Dravet or other developmental epileptic encephalopathy"], ["alc", "Alcohol or drug misuse"], ["id", "Intellectual disability"]], (v, g) => {
        const t = v("gtcs"), d = v("drugs"), L = [];
        if (!n(t) || t < 0 || t > 1000 || !n(d) || d < 0 || d > 20) return null;
        const extra = [g("noct"), g("alone"), g("adher"), g("dee"), g("alc"), g("id")].filter(Boolean).length;
        const lvl = t >= 3 || g("dee") ? "high" : t >= 1 || extra >= 2 ? "moderate" : "lower";
        L.push("SUDEP risk " + lvl + " (" + t + " GTCS/year" + (extra ? ", " + extra + " additional factor" + (extra > 1 ? "s" : "") : "") + ").");
        L.push("Discuss SUDEP openly; seizure freedom is the most effective way to reduce risk.");
        if (g("adher")) L.push("Adherence: pill organiser, reminders, address side effects, ensure supply.");
        if (d >= 2 && t >= 1) L.push("Drug-resistant epilepsy (≥ 2 adequate drug trials): refer to epilepsy centre for surgery/VNS/other options.");
        else if (t >= 1) L.push("Review drug choice and dose for seizure type.");
        if (g("noct") && (t >= 1 || g("alone"))) L.push("Nocturnal seizures: consider supervision, seizure alarm/device, not sleeping alone where acceptable.");
        if (g("alc")) L.push("Alcohol/drugs: counselling — lowers seizure threshold and adherence.");
        L.push("Teach seizure first aid and recovery position to family.");
        return L;
      });
    }
  });
})();
