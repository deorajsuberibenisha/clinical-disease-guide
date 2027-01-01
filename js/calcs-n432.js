/* N-432 calculators: hficalc, ctxcalc, cancalc, rasmcalc, hamacalc */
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
    hficalc(el, U) {
      build(el, U, "Hereditary fructose intolerance", [["glu", "Blood glucose (mmol/L)", "e.g. 2.5"], ["lac", "Lactate (mmol/L)", "e.g. 4"], ["po4", "Phosphate (mmol/L)", "e.g. 0.6"]], [["wean", "Symptoms began when fruit, juice or sugar was introduced"], ["vom", "Vomiting and pallor within 30 minutes of sweet food"], ["liver", "Hepatomegaly or abnormal liver tests"], ["sweet", "Dislikes sweet foods; no dental caries"], ["sorb", "Any medicine or fluid containing sorbitol, fructose or invert sugar"], ["diet", "Fructose, sucrose and sorbitol already excluded"]], (v, g) => {
        const gl = v("glu"), l = v("lac"), p = v("po4"), L = [];
        if (!n(gl) || gl < 0 || gl > 40 || !n(l) || l < 0 || l > 30 || !n(p) || p < 0 || p > 5) return null;
        if (g("sorb")) L.push("STOP that preparation: sorbitol, fructose or invert sugar can cause acute liver failure — check the excipients of every drug and fluid.");
        if (gl < 3) L.push("Glucose " + gl + " mmol/L: treat hypoglycaemia with intravenous glucose (never fructose-containing fluid).");
        if (l > 2.5) L.push("Lactate " + l + " mmol/L is raised — consistent with fructose-1-phosphate accumulation.");
        if (p < 0.8) L.push("Phosphate " + p + " mmol/L is low: replace and recheck; it supports the diagnosis.");
        if (g("wean") || g("vom")) L.push("Symptoms tied to fructose intake: withdraw sucrose, fructose and sorbitol now and send ALDOB sequencing. Do NOT perform a fructose challenge — it can be fatal.");
        if (g("sweet")) L.push("Aversion to sweets with caries-free teeth is a classic supporting clue.");
        if (g("liver")) L.push("Liver involvement: check transaminases, bilirubin, clotting and urine for glucose, protein and amino acids.");
        L.push(g("diet") ? "On an exclusion diet: monitor liver and renal function and growth 6–12-monthly, and supplement vitamin C and water-soluble vitamins." : "Start a strict fructose, sucrose and sorbitol exclusion diet with a dietitian.");
        L.push("Test siblings — presymptomatic diagnosis prevents organ damage.");
        return L;
      });
    },
    ctxcalc(el, U) {
      build(el, U, "Cerebrotendinous xanthomatosis", [["age", "Age (years)", "e.g. 30"], ["chol", "Total cholesterol (mmol/L)", "e.g. 4.2"]], [["diar", "Chronic diarrhoea in infancy"], ["cat", "Cataract in childhood or adolescence"], ["xan", "Tendon xanthoma (Achilles or extensor tendons)"], ["neuro", "Ataxia, spasticity, neuropathy or cognitive decline"], ["mri", "Bilateral dentate nucleus change on MRI"], ["tx", "Already on chenodeoxycholic acid"]], (v, g) => {
        const a = v("age"), c = v("chol"), L = [];
        if (!n(a) || a < 0 || a > 95 || !n(c) || c < 1 || c > 20) return null;
        let s = 0; if (g("diar")) s++; if (g("cat")) s++; if (g("xan")) s++; if (g("neuro")) s++; if (g("mri")) s++;
        L.push(s + " of 5 suggestive features (infantile diarrhoea, juvenile cataract, tendon xanthoma, neurological decline, dentate MRI change).");
        if (s >= 2) L.push("Send plasma cholestanol and urinary bile alcohols, and CYP27A1 sequencing.");
        else L.push("Low suspicion on these features, but test if any unexplained young-onset neurological decline persists.");
        if (g("xan")) L.push(c < 5.5 ? "Tendon xanthoma with total cholesterol " + c + " mmol/L (not raised): this is the key discriminator from familial hypercholesterolaemia — the stored sterol is cholestanol, which lipid panels do not measure." : "Tendon xanthoma with cholesterol " + c + " mmol/L: consider familial hypercholesterolaemia as well, but still measure cholestanol.");
        if (g("neuro")) L.push("Neurological involvement: treat without delay — response is much better before dementia is established.");
        L.push(g("tx") ? "On chenodeoxycholic acid: follow cholestanol levels, liver tests and neurological status; cholic acid is an alternative if not tolerated." : "Start chenodeoxycholic acid, typically 750 mg/day, through a metabolic service.");
        if (a >= 30) L.push("Add cardiovascular risk assessment and DEXA — premature atherosclerosis and osteoporosis are part of the disease.");
        L.push("Screen and treat siblings before symptoms develop.");
        return L;
      });
    },
    cancalc(el, U) {
      build(el, U, "Canavan disease", [["age", "Age (months)", "e.g. 8"], ["ocf", "Head circumference centile", "e.g. 97"]], [["lag", "Head lag or hypotonia"], ["cross", "Head circumference crossing centiles upward"], ["naa", "Urinary N-acetylaspartate raised"], ["mrs", "Tall N-acetylaspartate peak on spectroscopy"], ["sz", "Seizures"], ["feed", "Choking, reflux or poor feeding"]], (v, g) => {
        const a = v("age"), o = v("ocf"), L = [];
        if (!n(a) || a < 0 || a > 300 || !n(o) || o < 0 || o > 100) return null;
        if (g("naa") || g("mrs")) L.push("Raised N-acetylaspartate: Canavan disease — confirm with ASPA sequencing and offer genetic counselling and carrier testing.");
        else if (g("lag") && (g("cross") || o > 90)) L.push("Floppy infant with a head circumference on the " + o + "th centile and rising: send urinary N-acetylaspartate and arrange MRI with spectroscopy.");
        else L.push("Plot head circumference at every visit and reassess — macrocephaly with hypotonia is the key combination.");
        if (a <= 12) L.push("Age " + a + " months: the classic infantile form presents between 3 and 6 months.");
        if (g("sz")) L.push("Seizures: start antiseizure treatment and review regularly.");
        if (g("feed")) L.push("Feeding difficulty or reflux: swallow assessment, reflux treatment, and discuss gastrostomy before aspiration occurs.");
        L.push("Supportive care: physiotherapy and spasticity management, vision and hearing support, communication aids, and palliative care planning with the family.");
        L.push("Explain honestly that gene therapy is still investigational.");
        return L;
      });
    },
    rasmcalc(el, U) {
      build(el, U, "Rasmussen encephalitis", [["age", "Age at onset (years)", "e.g. 6"], ["mon", "Months since seizures began", "e.g. 8"], ["meds", "Number of antiseizure medicines tried", "e.g. 3"]], [["epc", "Epilepsia partialis continua"], ["hemi", "Progressive hemiparesis"], ["atr", "Unilateral hemispheric atrophy on repeat MRI"], ["cog", "Cognitive or language decline"], ["imm", "On immunotherapy"], ["dom", "Dominant hemisphere affected"]], (v, g) => {
        const a = v("age"), m = v("mon"), md = v("meds"), L = [];
        if (!n(a) || a < 0 || a > 80 || !n(m) || m < 0 || m > 600 || !n(md) || md < 0 || md > 20) return null;
        let s = 0; if (g("epc")) s++; if (g("hemi")) s++; if (g("atr")) s++; if (g("cog")) s++;
        L.push(s + " of 4 core features (epilepsia partialis continua, progressive hemiparesis, unilateral atrophy, cognitive decline) present.");
        if (g("atr")) L.push("Progressive unilateral atrophy on repeat imaging is the strongest evidence — most patients can be diagnosed without biopsy.");
        else if (m >= 4) L.push("Repeat the MRI: a single normal or early scan does not exclude the diagnosis.");
        else L.push("Repeat MRI after about 4–6 months to look for progressive unilateral atrophy.");
        if (md >= 2) L.push(md + " antiseizure medicines tried: this is drug-resistant epilepsy — refer now for hemispherotomy assessment rather than adding more drugs.");
        L.push(g("imm") ? "On immunotherapy: it usually slows rather than halts progression, so keep the surgical plan under review." : "Immunotherapy (steroids, immunoglobulin, tacrolimus or rituximab) may be used to buy time while surgery is arranged.");
        if (g("dom")) L.push("Dominant hemisphere involved: neuropsychology and language assessment before surgery; younger children transfer language better.");
        if (s >= 3) L.push("Counsel the family that hemispherotomy stops seizures in most patients but leaves permanent weakness of the hand and a visual field defect — weighed against continuing cognitive loss.");
        if (a >= 16) L.push("Adolescent or adult onset: the course is often slower and immunotherapy is used more.");
        return L;
      });
    },
    hamacalc(el, U) {
      build(el, U, "Hypothalamic hamartoma", [["age", "Age (years)", "e.g. 4"], ["size", "Lesion size (mm; 0 if not seen)", "e.g. 12"]], [["gel", "Stereotyped laughing or crying spells"], ["pp", "Signs of precocious puberty"], ["mri", "Dedicated thin-slice hypothalamic MRI done"], ["drug", "Two or more antiseizure medicines tried"], ["beh", "Behavioural or cognitive decline"], ["pall", "Polydactyly, bifid epiglottis or imperforate anus"]], (v, g) => {
        const a = v("age"), s = v("size"), L = [];
        if (!n(a) || a < 0 || a > 90 || !n(s) || s < 0 || s > 100) return null;
        if (g("gel")) L.push("Stereotyped, mirthless laughing spells are gelastic seizures until proved otherwise — not colic, reflux or behaviour.");
        L.push(g("mri") ? (s > 0 ? "Lesion " + s + " mm at the tuber cinereum" + (s >= 20 ? " — a large lesion may need staged or repeated ablation." : ": refer for disconnection, laser ablation or radiosurgery.") : "Dedicated imaging done without a lesion seen: review the images with a neuroradiologist and reconsider the diagnosis.") : "Request MRI with thin coronal T1 and T2 sequences through the hypothalamus — routine sequences miss small hamartomas.");
        if (g("pp")) L.push("Precocious puberty: check bone age, LH, FSH and sex steroids, and start a GnRH agonist — this is treated regardless of the seizure plan.");
        if (g("drug")) L.push("Antiseizure medicines rarely control gelastic seizures because the seizures arise inside the lesion: refer to an epilepsy surgery centre instead of adding more drugs.");
        if (g("beh")) L.push("Behavioural or cognitive decline signals the progressive course — expedite surgical assessment and arrange neuropsychology.");
        if (g("pall")) L.push("Consider Pallister–Hall syndrome (GLI3): examine hands, airway and anus, and refer for genetic testing.");
        if (a < 2) L.push("Infant: a normal or generalised-looking EEG does not exclude the diagnosis.");
        return L;
      });
    }
  });
})();
