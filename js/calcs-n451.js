/* N-451 calculators: templecalc, acromicalc, wmscalc, ssscalc, tacalc */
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
    templecalc(el, U) {
      build(el, U, "Temple syndrome", [["age", "Age (years)", "e.g. 7"], ["bmiz", "Body mass index Z score", "e.g. 2.2"]], [["hypo", "Hypotonia with poor feeding in infancy"], ["sga", "Small at birth with a relatively spared head"], ["pwnormal", "Prader-Willi methylation testing normal"], ["puberty", "Signs of puberty"], ["hands", "Small hands and feet with joint hypermobility"], ["tested", "14q32 methylation testing done"]], (v, g) => {
        const a = v("age"), b = v("bmiz"), L = [];
        if (!n(a) || a < 0 || a > 120 || !n(b) || b < -10 || b > 10) return null;
        if (g("hypo") && a < 3) L.push("Hypotonia with poor feeding at " + a + " years: this is the infancy picture. Feeding therapy is right now.");
        if (b > 1.5 && a >= 2) L.push("Body mass index Z " + b + " at " + a + " years: the reversal has happened. The same child who could not gain weight now gains it rapidly, with high fat mass and low lean mass. REVISE the feeding plan — continuing catch-up feeding is harmful.");
        if (g("sga")) L.push("Pre- and postnatal growth failure with head sparing is characteristic.");
        if (g("pwnormal")) L.push("PRADER-WILLI TESTING NORMAL: go on to 14q32 methylation testing. Stopping here is the commonest diagnostic error in a hypotonic infant with feeding difficulty who later becomes hyperphagic.");
        if (g("hands")) L.push("Small hands and feet with joint hypermobility, short stature with a relatively large head, and a broad forehead with a short nose complete the picture.");
        if (a >= 6) L.push("Aged " + a + " years: stage puberty at EVERY visit. Central precocious puberty is typical and often early and rapid, frequently before 8 years in girls, and a gonadotropin-releasing hormone analogue is often needed to protect adult height. Check bone age.");
        if (g("puberty") && a < 8) L.push("PUBERTAL SIGNS BEFORE 8 YEARS: bone age and endocrine referral now.");
        L.push(g("tested") ? "14q32 methylation testing done: this detects all causes, including epimutations that a microarray misses. Maternal uniparental disomy of chromosome 14 is the commonest mechanism." : "Send METHYLATION testing at the 14q32 intergenic differentially methylated region. A microarray alone will miss the epigenetic causes.");
        if (a >= 12) L.push("Aged " + a + " years: screen annually for obesity, type 2 diabetes and metabolic syndrome. Diabetes was reported in about 12.8% of those aged 9 and over in one cohort.");
        L.push("Growth hormone is for those with true growth hormone deficiency. Monitor affected women closely in pregnancy.");
        return L;
      });
    },
    acromicalc(el, U) {
      build(el, U, "Acromicric dysplasia", [["htz", "Height Z score", "e.g. -4"], ["age", "Age (years)", "e.g. 8"]], [["hands", "Very short broad hands with stiff joints"], ["xray", "Radiographs show the internal notch signs"], ["echo", "Echocardiogram normal"], ["airway", "Airway assessment normal"], ["carpal", "Hand numbness or night pain"], ["marfan", "Family has read about FBN1 and Marfan syndrome"]], (v, g) => {
        const h = v("htz"), a = v("age"), L = [];
        if (!n(h) || h < -10 || h > 10 || !n(a) || a < 0 || a > 120) return null;
        L.push("Height Z " + h + " at " + a + " years: newborns are typically normal size, and slow growth over time produces severe short stature. Intelligence and life expectancy are normal.");
        if (g("hands")) L.push("Very short broad hands and feet with progressive stiffness of hands, elbows and hips, thickened skin, and a round face with a well-defined mouth, thick lips, an upturned nose with anteverted nostrils and long eyelashes.");
        L.push(g("xray") ? "Radiographs show the internal notch of the second metacarpal and of the femoral head: these are the classic signs." : "REQUEST RADIOGRAPHS: the internal notch of the second metacarpal and of the femoral head are the classic diagnostic signs.");
        if (g("echo") && g("airway")) L.push("Echocardiogram AND airway assessment normal: this is what separates acromicric from geleophysic dysplasia, which carries progressive valve disease and tracheal stenosis. With both normal, surveillance can be much lighter — but review over time, since early separation can be difficult.");
        else L.push("ASSESS THE HEART AND AIRWAY at least once. Geleophysic dysplasia looks almost identical but has progressive valve disease and tracheal stenosis, and that difference decides whether lifelong cardiac surveillance is needed.");
        if (g("carpal")) L.push("Hand numbness or night pain: consider carpal tunnel syndrome, which is common here and often overlooked in children. Nerve conduction studies and treatment.");
        if (g("marfan")) L.push("Explain to the family that this is the OPPOSITE phenotype to Marfan syndrome from a different kind of FBN1 variant — short and stiff, not tall and long.");
        L.push("Physiotherapy for joint stiffness with surgery where function is lost. Growth hormone has been used without clear benefit, and adult height remains very short: say so honestly.");
        L.push("Counsel on autosomal dominant inheritance; a family can carry the same variant with different phenotypes across the acromelic group.");
        return L;
      });
    },
    wmscalc(el, U) {
      build(el, U, "Weill-Marchesani syndrome", [["sph", "Spherical refraction (dioptres)", "e.g. -14"], ["iop", "Intraocular pressure (mmHg)", "e.g. 34"], ["age", "Age (years)", "e.g. 12"]], [["micro", "Microspherophakia or ectopic lens"], ["shallow", "Shallow anterior chamber or closed angle"], ["short", "Short stature with stubby fingers and stiff joints"], ["shift", "Large recent refractive shift"], ["miotic", "Miotic drops given or planned"], ["thick", "Corneal thickness measured"]], (v, g) => {
        const s = v("sph"), p = v("iop"), a = v("age"), L = [];
        if (!n(s) || s < -40 || s > 40 || !n(p) || p < 0 || p > 90 || !n(a) || a < 0 || a > 120) return null;
        if (s < -6) L.push("Refraction " + s + " dioptres: high LENTICULAR myopia from a small thick round lens is characteristic, and it shifts dramatically.");
        if (g("shift")) L.push("LARGE REFRACTIVE SHIFT: assess the lens rather than simply prescribing new glasses. The lens has probably moved.");
        if (p > 21) L.push("Intraocular pressure " + p + " mmHg: treat as potential angle closure. The thick poorly supported lens moves forward, blocks the pupil and closes the angle, and untreated angle closure here blinds quickly.");
        if (g("shallow")) L.push("Shallow chamber or closed angle: urgent ophthalmic management. Laser iridotomy does NOT reliably prevent pupillary block in microspherophakia.");
        if (g("miotic")) L.push("MIOTIC DROPS: responses to miotics AND mydriatics are paradoxical here. A pilocarpine-type miotic can push the lens forward and worsen the block. Consider a cycloplegic instead, and never dilate without a plan.");
        else L.push("Avoid routine dilating drops and miotics without a plan: either can precipitate angle closure.");
        L.push(g("thick") ? "Corneal thickness measured: interpret the pressure accordingly, since thicker corneas read falsely high." : "Measure corneal thickness: it distorts pressure readings here.");
        if (g("micro")) L.push("DEFINITIVE TREATMENT IS LENS REMOVAL. Early detection and removal of the ectopic or microspherophakic lens controls pressure and prevents pupillary block; advanced glaucoma needs combined glaucoma surgery with lens extraction.");
        if (g("short")) L.push("Short thickset build with very short stubby fingers and limited joint mobility is the mirror image of Marfan syndrome. Arrange echocardiography for valve involvement.");
        L.push("Test ADAMTS10, ADAMTS17, LTBP2 and FBN1; both recessive and dominant forms occur.");
        if (a < 16) L.push("Aged " + a + " years: watch for amblyopia alongside the refractive and pressure problems.");
        return L;
      });
    },
    ssscalc(el, U) {
      build(el, U, "Stiff skin syndrome", [["age", "Age (years)", "e.g. 6"], ["fvc", "FVC (% predicted)", "e.g. 78"]], [["stony", "Stony hard segmental skin over buttocks, thighs or shoulders"], ["hair", "Overlying hypertrichosis"], ["raynaud", "Raynaud phenomenon present"], ["abs", "Autoantibodies positive"], ["contract", "Joint contractures"], ["immuno", "On long-term immunosuppression for presumed scleroderma"]], (v, g) => {
        const a = v("age"), f = v("fvc"), L = [];
        if (!n(a) || a < 0 || a > 120 || !n(f) || f < 0 || f > 200) return null;
        if (g("stony") && !g("raynaud") && !g("abs")) L.push("Stony, woody, segmental skin thickening with NO Raynaud phenomenon and NEGATIVE autoantibodies: this is stiff skin syndrome, not scleroderma. There is also no nailfold capillary abnormality, no sclerodactyly and no internal organ involvement, and onset is in infancy or early childhood.");
        else if (g("raynaud") || g("abs")) L.push("Raynaud phenomenon or positive autoantibodies point AWAY from this diagnosis and towards systemic sclerosis or another inflammatory fibrosing disorder. Reassess.");
        else L.push("Check autoantibodies and nailfold capillaroscopy, both expected to be normal here, and biopsy for thickened collagen bundles with increased fibrillin-1 microfibrils and ABSENCE of inflammation.");
        if (g("hair")) L.push("Overlying hypertrichosis, sometimes with hyperpigmentation, over the hardened areas is characteristic.");
        if (g("immuno")) L.push("ON LONG-TERM IMMUNOSUPPRESSION: review the diagnosis. This is a non-inflammatory genetic fibrosis and immunosuppression cannot work, yet children are treated for years for presumed scleroderma.");
        if (f < 80) L.push("FVC " + f + "% predicted: restrictive lung disease from limited chest expansion is the serious mechanical consequence. Respiratory review now, and annual lung function thereafter.");
        else L.push("FVC " + f + "% predicted: continue ANNUAL lung function, since chest expansion falls over time.");
        if (g("contract")) L.push("Joint contractures: physiotherapy is the intervention that actually preserves function, and it should have started at diagnosis. Watch the spine for scoliosis.");
        else L.push("START PHYSIOTHERAPY NOW, before contractures form.");
        L.push("Confirm with FBN1 sequencing; the variants sit in the integrin-binding Arg-Gly-Asp domain.");
        L.push("Be honest with the family: no treatment is established. Mycophenolate mofetil, secukinumab and losartan have helped in single case reports only, while integrin and transforming growth factor beta approaches have worked so far only in mice.");
        return L;
      });
    },
    tacalc(el, U) {
      build(el, U, "Tufted angioma", [["plt", "Platelet count (x10^9/L)", "e.g. 22"], ["fib", "Fibrinogen (g/L)", "e.g. 0.9"]], [["firm", "Firm indurated violaceous plaque"], ["hair", "Sweaty or faintly hairy surface"], ["bleed", "Active bleeding"], ["proc", "Procedure planned"], ["steroid", "Already on propranolol and prednisolone"], ["vcr", "Already had vincristine"]], (v, g) => {
        const p = v("plt"), f = v("fib"), L = [];
        if (!n(p) || p < 0 || p > 2000 || !n(f) || f < 0 || f > 20) return null;
        if (p < 100 || f < 1.5) L.push("Platelets " + p + " with fibrinogen " + f + " g/L: this is KASABACH-MERRITT PHENOMENON, a life-threatening platelet-consuming coagulopathy. It can appear suddenly in a lesion that has been stable. Urgent referral.");
        else L.push("Platelets " + p + " with fibrinogen " + f + " g/L: no coagulopathy now, but repeat the count, fibrinogen and D-dimer whenever the lesion changes.");
        if (p < 50 && !g("bleed") && !g("proc")) L.push("DO NOT TRANSFUSE PLATELETS for the number alone. Transfused platelets are consumed by the lesion and worsen the process. Give them only for active bleeding or before a procedure.");
        if (g("bleed") || g("proc")) L.push("Active bleeding or a planned procedure: platelet transfusion is appropriate here, alongside treating the lesion.");
        if (g("firm")) L.push("A firm, indurated, dusky violaceous plaque" + (g("hair") ? ", tender, sweaty and faintly hairy," : "") + " is the appearance. It is firm rather than soft and compressible, and it does NOT proliferate then involute, which separates it from an infantile haemangioma — so do not wait for regression.");
        if (!g("steroid")) L.push("First treatment: propranolol with prednisolone, which has appeared effective in reported series. Propranolol alone is less dependable here than in infantile haemangioma.");
        else if (!g("vcr")) L.push("Already on propranolol and prednisolone: add vincristine, and consider surgery where the lesion is resectable.");
        else L.push("Steroids and vincristine already given: consider SIROLIMUS as salvage. Reported responses in recalcitrant disease have been rapid and impressive.");
        L.push("Imaging defines extent; biopsy where unclear shows discrete cannonball lobules of capillaries in the dermis. The condition sits on a continuum with kaposiform haemangioendothelioma, from which most treatment evidence is extrapolated.");
        return L;
      });
    }
  });
})();
