/* N-442 calculators: chicalc, tndmcalc, ssadhcalc, eecalc, mcccalc */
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
    chicalc(el, U) {
      build(el, U, "Congenital hyperinsulinism", [["glu", "Blood glucose (mmol/L)", "e.g. 2.2"], ["bohb", "Beta-hydroxybutyrate (mmol/L)", "e.g. 0.1"], ["gir", "Glucose infusion rate (mg/kg/min)", "e.g. 12"]], [["ffa", "Free fatty acids also low"], ["glucagon", "Glucose rose >1.7 mmol/L after glucagon"], ["syndrome", "Syndromic features"], ["late", "Onset after 2 years"], ["diaz", "On diazoxide"], ["central", "Central venous access in place"]], (v, g) => {
        const gl = v("glu"), b = v("bohb"), gir = v("gir"), L = [];
        if (!n(gl) || gl < 0 || gl > 60 || !n(b) || b < 0 || b > 20 || !n(gir) || gir < 0 || gir > 60) return null;
        if (gl < 3.5) L.push("Glucose " + gl + " mmol/L is below the 3.5 mmol/L target used in hyperinsulinism — without ketones the brain has no alternative fuel, so this is not an acceptable level even in a baby who looks well.");
        else L.push("Glucose " + gl + " mmol/L: at or above the 3.5 mmol/L target.");
        if (gl < 3.0 && b < 2) L.push("Beta-hydroxybutyrate " + b + " mmol/L is inappropriately low for this glucose: this suppressed-ketone pattern is the signature of hyperinsulinism.");
        else if (b >= 2) L.push("Beta-hydroxybutyrate " + b + " mmol/L: a ketotic response argues against hyperinsulinism — consider ketotic hypoglycaemia and hormone deficiencies.");
        if (g("ffa")) L.push("Low free fatty acids alongside low ketones complete the picture of insulin action.");
        if (g("glucagon")) L.push("A glucose rise of more than 1.7 mmol/L after glucagon supports the diagnosis at the bedside.");
        if (gir > 8) L.push("Glucose infusion rate " + gir + " mg/kg/min is above the 8 mg/kg/min that strongly suggests hyperinsulinism in a newborn.");
        else L.push("Glucose infusion rate " + gir + " mg/kg/min: record the rate needed to hold glucose above 3.5 mmol/L, as it is a practical marker.");
        if (!g("central")) L.push("Secure central venous access if high glucose concentrations are needed.");
        L.push(g("diaz") ? "On diazoxide: assess responsiveness early, since ABCC8 and KCNJ11 disease is usually unresponsive while GLUD1, HNF4A and HADH disease usually responds." : "Start diazoxide with chlorothiazide and assess the response; octreotide or a long-acting somatostatin analogue is second line, with a glucagon infusion as a bridge.");
        L.push("Send genetics urgently and consider 18F-DOPA PET: focal disease is curable by removing a small lesion.");
        if (g("syndrome")) L.push("Evaluate for multi-system syndromes such as Beckwith-Wiedemann.");
        if (g("late")) L.push("Onset after 2 years: screen for insulinoma.");
        return L;
      });
    },
    tndmcalc(el, U) {
      build(el, U, "Transient neonatal diabetes", [["age", "Age (days, or years x365)", "e.g. 5"], ["glu", "Blood glucose (mmol/L)", "e.g. 22"], ["bwcent", "Birth weight centile", "e.g. 2"]], [["ketoacid", "Ketoacidosis present"], ["macro", "Macroglossia or umbilical hernia"], ["genetics", "Genetic testing sent"], ["remit", "Insulin requirement falling"], ["puberty", "Now adolescent or adult"], ["neohx", "Neonatal diabetes in the history"]], (v, g) => {
        const a = v("age"), gl = v("glu"), bw = v("bwcent"), L = [];
        if (!n(a) || a < 0 || a > 40000 || !n(gl) || gl < 0 || gl > 80 || !n(bw) || bw < 0 || bw > 100) return null;
        if (a <= 180) L.push("Diagnosed at " + a + " days of age: every child diagnosed with diabetes under six months must have genetic testing, however typical type 1 diabetes looks.");
        if (bw < 10) L.push("Birth weight on the " + bw + "th centile: marked growth restriction fits 6q24-related disease.");
        if (!g("ketoacid")) L.push("Glucose " + gl + " mmol/L without ketoacidosis: a clue against type 1 diabetes.");
        else L.push("Ketoacidosis present: treat it first, then pursue the genetic diagnosis.");
        if (g("macro")) L.push("Macroglossia or umbilical hernia supports the 6q24 group.");
        L.push(g("genetics") ? "Genetics sent: look for 6q24 methylation defects, ZFP57, KCNJ11 and ABCC8. A potassium channel mutation means transfer from insulin to a sulfonylurea." : "Send genetic testing now — 6q24 methylation, ZFP57, KCNJ11 and ABCC8.");
        L.push("Treat with insulin meanwhile, usually by continuous subcutaneous infusion because the doses are tiny.");
        if (g("remit")) L.push("Insulin requirement falling: wean carefully. Remission usually comes by about 3 to 18 months, but do NOT discharge from follow-up.");
        L.push("Arrange lifelong annual glucose or HbA1c screening and give the family a written warning about relapse around puberty — about half to four-fifths relapse, at a median age of about 14 years.");
        if (g("puberty") && g("neohx")) L.push("Adolescent or adult with a neonatal diabetes history: this is relapsed disease, not new type 1 diabetes. A sulfonylurea trial is worthwhile, though some patients need additional oral agents.");
        return L;
      });
    },
    ssadhcalc(el, U) {
      build(el, U, "SSADH deficiency", [["age", "Age (years)", "e.g. 6"]], [["lang", "Expressive language far behind comprehension"], ["ataxia", "Hypotonia or mild ataxia"], ["behav", "Obsessive behaviour, anxiety or inattention"], ["seiz", "Seizures"], ["urine", "Urine organic acids sent"], ["mri", "MRI shows pallidal or dentate T2 change"]], (v, g) => {
        const a = v("age"), L = [];
        if (!n(a) || a < 0 || a > 90) return null;
        if (g("lang")) L.push("Expressive language far behind comprehension is the most characteristic feature and makes speech and language therapy the priority intervention.");
        if (g("ataxia")) L.push("Hypotonia with mild ataxia alongside language delay should prompt urine organic acids rather than a developmental label alone.");
        if (g("mri")) L.push("Symmetrical T2 change in the globus pallidi and cerebellar dentate nuclei is a strong prompt for this diagnosis.");
        L.push(g("urine") ? "Urine organic acids sent: make sure 4-hydroxybutyric acid was specifically requested — it is volatile and often not reported unless named." : "Send urine organic acids and NAME 4-hydroxybutyric acid on the request; then sequence ALDH5A1, with deletion and duplication analysis if needed.");
        if (g("behav") || a >= 10) L.push("Behavioural and psychiatric features become more prominent with age: obsessive behaviour, anxiety, inattention and aggression need active behavioural and psychiatric support.");
        if (g("seiz")) L.push("Treat seizures actively — epilepsy affects about half, is commoner in adults, and sudden unexplained death has been reported. Vigabatrin has given inconsistent results despite the theoretical rationale.");
        else if (a >= 10) L.push("Epilepsy often appears later; ask about seizures at every review.");
        L.push("Management is symptomatic: speech, physical and occupational therapy, sensory integration and feeding support. No disease-specific therapy is established; enzyme replacement and gene therapy remain experimental.");
        L.push("Explain to the family that the course is slowly progressive but usually not fatal.");
        return L;
      });
    },
    eecalc(el, U) {
      build(el, U, "Ethylmalonic encephalopathy", [["age", "Age (months)", "e.g. 8"], ["c4", "C4 butyrylcarnitine (micromol/L)", "e.g. 4"], ["plt", "Platelet count (x10^9/L)", "e.g. 280"]], [["pet", "Relapsing petechiae"], ["acro", "Orthostatic acrocyanosis"], ["diarr", "Chronic watery diarrhoea"], ["regress", "Developmental regression"], ["tx", "On metronidazole and N-acetylcysteine"], ["diet", "Sulfur-restricted diet started"]], (v, g) => {
        const a = v("age"), c4 = v("c4"), p = v("plt"), L = [];
        if (!n(a) || a < 0 || a > 900 || !n(c4) || c4 < 0 || c4 > 200 || !n(p) || p < 0 || p > 2000) return null;
        const triad = (g("pet") ? 1 : 0) + (g("acro") ? 1 : 0) + (g("diarr") ? 1 : 0);
        if (triad >= 2) L.push(triad + " of the three features — petechiae, acrocyanosis and chronic diarrhoea — are present. With encephalopathy this combination is unique among the mitochondrial diseases and is explained by hydrogen sulfide damage to endothelium and colonic mucosa.");
        if (g("pet") && p >= 150) L.push("Petechiae with a platelet count of " + p + " x10^9/L: normal platelets should redirect the work-up from haematology to metabolic testing.");
        if (c4 > 1) L.push("C4 butyrylcarnitine " + c4 + " micromol/L is raised: send urine organic acids for ethylmalonic and methylsuccinic acid and sequence ETHE1.");
        else L.push("C4 " + c4 + " micromol/L: if the clinical picture fits, repeat acylcarnitines and send urine organic acids anyway.");
        if (g("regress")) L.push("Developmental regression with lactic acidosis and symmetrical basal ganglia necrosis on MRI completes the picture.");
        L.push(g("tx") ? "On metronidazole and N-acetylcysteine: the combination is additive and clearly helps, although it does not cure. Watch for abdominal pain, which has been reported." : "Start metronidazole to reduce colonic hydrogen sulfide production and N-acetylcysteine to supply cysteine for detoxification — the two are additive.");
        L.push(g("diet") ? "Sulfur-restricted diet in place: continue under dietetic supervision." : "Add a sulfur-restricted diet under dietetic supervision.");
        if (a > 12 || g("regress")) L.push("Discuss liver transplantation in a specialist centre for selected children; plasma C4 fell by 20-38% after transplantation with combination therapy in a reported series.");
        return L;
      });
    },
    mcccalc(el, U) {
      build(el, U, "3-MCC deficiency", [["age", "Age (months)", "e.g. 2"], ["carn", "Free carnitine (micromol/L)", "e.g. 18"]], [["screen", "Found on newborn screening"], ["infantnorm", "Infant's own testing normal"], ["sympt", "Vomiting, acidosis or hypoglycaemia during illness"], ["delay", "Developmental delay"], ["diet", "Protein restriction being considered"], ["plan", "Emergency regimen in place"]], (v, g) => {
        const a = v("age"), c = v("carn"), L = [];
        if (!n(a) || a < 0 || a > 900 || !n(c) || c < 0 || c > 200) return null;
        if (g("screen")) L.push("Found on newborn screening: more than 90% of cases detected this way remain asymptomatic, so the family deserves clear reassurance. C5-hydroxycarnitine is not specific, so confirm with urine organic acids and MCCC1/MCCC2 sequencing.");
        if (g("infantnorm")) L.push("The infant's own testing is normal: TEST THE MOTHER. Maternal 3-MCC deficiency, usually entirely asymptomatic, is detected through the baby's screen and she should be told.");
        if (c < 20) L.push("Free carnitine " + c + " micromol/L is low: secondary carnitine deficiency is common and is the one routine supplement worth giving.");
        else L.push("Free carnitine " + c + " micromol/L: supplement only if deficiency is documented.");
        if (g("sympt")) L.push("Symptomatic episode with vomiting, acidosis or hypoglycaemia: treat with high-energy carbohydrate and intravenous glucose; this presentation is typical of the first two years and is preventable.");
        L.push(g("plan") ? "Emergency regimen in place: this is the single useful intervention — high-energy carbohydrate feeds and early medical review during illness." : "Give a written emergency regimen for illness: high-energy carbohydrate feeds and early medical review.");
        if (g("diet")) L.push("Do NOT impose routine protein or leucine restriction in an asymptomatic child: it brings growth risk and family anxiety with no benefit.");
        if (g("delay")) L.push("Developmental delay: look for another cause. Outcome does not track residual enzyme activity and no biochemical marker predicts it.");
        if (a <= 24) L.push("Aged " + a + " months: review more often through the first two years, then annually with carnitine and development.");
        else L.push("Aged " + a + " months: annual review with carnitine level and development is enough.");
        return L;
      });
    }
  });
})();
