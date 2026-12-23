/* N-242 calculators: mastcalc, dyspcalc, groincalc, eyewatercalc, abdmasscalc. Sources on each page: StatPearls mastalgia; ACOG/NAMS (recalled); HerniaSurge (recalled); MSD tearing; NICE NG12 (recalled). */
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
    mastcalc(el, U) {
      build(el, U, "Breast pain", [["age", "Age (years)", "e.g. 38"]], [["cyc", "Cyclical, bilateral, premenstrual"], ["focal", "Focal / one spot, non-cyclical"], ["lump", "Palpable lump"], ["skin", "Skin redness, peau d'orange, nipple change"], ["lact", "Breastfeeding with hot tender area/fever"], ["wall", "Pain reproduced on chest wall palpation"], ["drug", "HRT, hormonal contraception, SSRI, spironolactone"], ["risk", "Strong family history / high-risk"]], (v, g) => {
        const a = v("age"), L = [];
        if (!n(a) || a < 12 || a > 110) return null;
        if (g("skin")) L.push("Skin/nipple change: URGENT breast clinic — exclude inflammatory carcinoma (abscess if lactating).");
        if (g("lump")) L.push("Palpable lump: triple assessment (exam, imaging, biopsy) — " + (a >= 40 ? "mammography + ultrasound." : "ultrasound first."));
        if (g("lact")) L.push("Lactational mastitis/abscess: continue breastfeeding, analgesia, antibiotics (flucloxacillin/cloxacillin) if not settling in 12–24 h; ultrasound if abscess suspected.");
        if (g("wall")) L.push("Chest wall (costochondral) pain: NSAID, reassurance.");
        if (!g("lump") && !g("skin")) {
          if (g("focal")) L.push("Focal non-cyclical pain: " + (a >= 40 || g("risk") ? "mammography + targeted ultrasound." : "targeted ultrasound (or clinical review) — imaging often normal."));
          else if (g("cyc")) L.push("Cyclical mastalgia: no imaging needed — reassure, supportive bra, topical NSAID, pain diary.");
          else L.push("Examine both breasts, axillae and chest wall; classify cyclical vs focal.");
        }
        if (g("drug")) L.push("Review hormonal/causative drugs.");
        L.push("Cancer presenting as pain alone is uncommon (2–7%).");
        return L;
      });
    },
    dyspcalc(el, U) {
      build(el, U, "Dyspareunia", [["age", "Age (years)", "e.g. 54"]], [["sup", "Superficial / at entry"], ["deep", "Deep pain"], ["meno", "Postmenopausal, postpartum or breastfeeding with dryness"], ["disch", "Abnormal discharge / itch"], ["ulcer", "Vulval ulcers or blisters"], ["swab", "Pain on cotton-swab touch of vestibule"], ["spasm", "Involuntary tightening, fear, cannot tolerate exam"], ["white", "White patches, itching, scarring of vulva"], ["dysmen", "Severe dysmenorrhoea / cyclical pelvic pain"], ["cmt", "Fever, cervical motion tenderness, new partner"], ["pcb", "Postcoital bleeding"]], (v, g) => {
        const a = v("age"), L = [];
        if (!n(a) || a < 14 || a > 100) return null;
        if (g("pcb")) L.push("Postcoital bleeding: speculum exam, cervical screening status — urgent colposcopy if cervix abnormal.");
        if (g("cmt")) L.push("Possible PID: STI NAAT, treat promptly (ceftriaxone + doxycycline + metronidazole); treat partners.");
        if (g("sup") || (!g("deep"))) {
          if (g("meno")) L.push("Genitourinary syndrome of menopause/atrophy: vaginal oestrogen, moisturiser, lubricant.");
          if (g("disch")) L.push("Vaginitis: HVS/NAAT — treat candida, trichomonas, BV.");
          if (g("ulcer")) L.push("Ulcers: herpes PCR, syphilis serology — aciclovir if HSV.");
          if (g("swab")) L.push("Provoked vestibulodynia: topical lidocaine, amitriptyline, pelvic floor physiotherapy, psychosexual support.");
          if (g("spasm")) L.push("Vaginismus/penetration disorder: pelvic floor physiotherapy, graded dilators, psychosexual therapy.");
          if (g("white")) L.push("Lichen sclerosus: potent topical steroid (clobetasol), biopsy if atypical.");
        }
        if (g("deep")) {
          L.push("Deep dyspareunia: pelvic exam, transvaginal ultrasound.");
          if (g("dysmen")) L.push("Endometriosis likely: NSAIDs, hormonal suppression, gynaecology/laparoscopy if needed.");
        }
        if (L.length === 0) L.push("Take a sensitive history and chaperoned exam; classify superficial vs deep.");
        L.push("Ask privately about intimate partner violence.");
        return L;
      });
    },
    groincalc(el, U) {
      build(el, U, "Groin lump", [["age", "Age (years)", "e.g. 68"], ["size", "Size (cm)", "e.g. 3"]], [["female", "Female"], ["tender", "Tender, irreducible"], ["obst", "Vomiting, distension or no flatus"], ["cough", "Cough impulse / reducible"], ["above", "Above and medial to pubic tubercle"], ["below", "Below and lateral to pubic tubercle"], ["puls", "Pulsatile/expansile"], ["thrill", "Disappears lying down, cough thrill, varicose veins"], ["node", "Firm discrete node(s)"], ["lesion", "Leg/foot lesion, genital ulcer, anal/vulval lesion"], ["fever", "Fever, back pain, hip flexion (psoas)"], ["testis", "Empty scrotum on that side"]], (v, g) => {
        const a = v("age"), s = v("size"), L = [];
        if (!n(a) || a < 16 || a > 110 || !n(s) || s < 0.2 || s > 40) return null;
        if (g("tender") && (g("obst") || g("cough") || g("below") || g("above"))) L.push("Irreducible tender hernia" + (g("obst") ? " with obstruction" : "") + ": possible STRANGULATION — emergency surgery.");
        if (g("puls")) L.push("Pulsatile: femoral aneurysm/pseudoaneurysm — duplex ultrasound; never aspirate.");
        if (g("thrill")) L.push("Saphena varix: duplex; manage with varicose veins.");
        if (g("below") && !g("tender")) L.push("Femoral hernia likely" + (g("female") ? " (common in older women)" : "") + ": URGENT repair (high strangulation risk).");
        else if (g("cough") && g("above")) L.push("Inguinal hernia: elective mesh repair if symptomatic; watchful waiting acceptable if minimal symptoms (men).");
        if (g("node")) L.push("Lymphadenopathy: examine drainage area (legs, feet, perineum, anus, genitals)" + (g("lesion") ? " — source lesion present: biopsy/STI tests (LGV, syphilis, chancroid, HSV)." : ".") + (s >= 2 ? " Node ≥ 2 cm: FNA/biopsy if persists > 3–6 weeks or hard/fixed." : " Re-examine in 3–6 weeks."));
        if (g("fever")) L.push("Possible psoas abscess (TB spine/pyogenic): CT, drainage, antibiotics/ATT.");
        if (g("testis")) L.push("Undescended/ectopic testis: urology (malignancy and torsion risk).");
        if (L.length === 0) L.push("Examine standing and lying; relation to pubic tubercle; ultrasound if uncertain.");
        return L;
      });
    },
    eyewatercalc(el, U) {
      build(el, U, "Watery eye", [["age", "Age (years)", "e.g. 72"], ["schirmer", "Schirmer wetting (mm, optional)", "e.g. 4"]], [["spill", "Tears spill onto cheek"], ["gritty", "Gritty, burning, worse in wind/reading"], ["lids", "Red crusty lid margins (blepharitis)"], ["ectrop", "Lower lid turned out / lax"], ["entrop", "Lashes rubbing eye / lid turned in"], ["mucus", "Mucus reflux on pressing lacrimal sac"], ["swell", "Painful red swelling at medial canthus"], ["itch", "Itching, seasonal, bilateral"], ["red", "Blood-stained tears or firm mass above medial canthus"], ["vision", "Painful red eye with reduced vision"]], (v, g) => {
        const a = v("age"), sc = v("schirmer"), L = [];
        if (!n(a) || a < 16 || a > 110 || (n(sc) && (sc < 0 || sc > 40))) return null;
        if (g("vision")) L.push("Painful red eye with reduced vision: same-day ophthalmology (keratitis, uveitis, glaucoma).");
        if (g("red")) L.push("Bloody tears/medial mass: urgent ophthalmology — exclude lacrimal sac tumour.");
        if (g("swell")) L.push("Acute dacryocystitis: oral/IV antibiotics (cloxacillin/amoxicillin-clavulanate), warm compresses; DCR once settled.");
        const reflex = g("gritty") || g("lids") || g("entrop") || g("itch") || (n(sc) && (sc < 5.5 || sc > 25));
        if (reflex) {
          L.push("Reflex tearing likely:" + (g("lids") ? " blepharitis — lid hygiene, warm compresses;" : "") + (g("gritty") || (n(sc) && sc < 5.5) ? " dry eye — artificial tears;" : "") + (g("entrop") ? " entropion/trichiasis — lid surgery/epilation;" : "") + (g("itch") ? " allergic conjunctivitis — antihistamine drops/cetirizine;" : "") + " reassess in 4–6 weeks.");
        }
        if (g("ectrop")) L.push("Ectropion/lid laxity: oculoplastic lid tightening.");
        if (g("mucus") || (g("spill") && !reflex)) L.push("Drainage obstruction likely" + (g("mucus") ? " (nasolacrimal duct with mucocele)" : "") + ": lacrimal syringing; DCR for nasolacrimal duct obstruction" + (a >= 60 ? " (age-related stenosis commonest)." : "."));
        if (L.length === 0) L.push("Examine lids, puncta and surface with fluorescein; syringe if tears spill.");
        return L;
      });
    },
    abdmasscalc(el, U) {
      build(el, U, "Abdominal mass", [["age", "Age (years)", "e.g. 60"], ["hb", "Haemoglobin (g/L, optional)", "e.g. 105"]], [["ruq", "Right upper quadrant"], ["epi", "Epigastric"], ["luq", "Left upper quadrant"], ["rif", "Right iliac fossa"], ["lif", "Left iliac fossa"], ["supra", "Suprapubic / pelvic"], ["puls", "Pulsatile and expansile"], ["pain", "Severe pain or hypotension"], ["jaund", "Jaundice"], ["wt", "Weight loss"], ["fever", "Fever"], ["female", "Female of reproductive age"], ["notch", "Notch, moves with respiration, cannot get above it"]], (v, g) => {
        const a = v("age"), h = v("hb"), L = [];
        if (!n(a) || a < 16 || a > 110 || (n(h) && (h < 20 || h > 220))) return null;
        if (g("puls")) L.push(g("pain") ? "Pulsatile mass with pain/hypotension: possible RUPTURED AAA — vascular emergency." : "Pulsatile expansile mass: AAA — ultrasound/CT, vascular referral.");
        if (g("supra")) L.push("Suprapubic: exclude full bladder (catheter/bladder scan)" + (g("female") ? ", pregnancy test, pelvic ultrasound (uterus/ovary; CA-125/RMI)." : "."));
        if (g("ruq")) L.push("RUQ: liver (HCC, metastases, abscess, hydatid), gallbladder" + (g("jaund") ? " — palpable gallbladder + jaundice: pancreatic/biliary cancer (Courvoisier)." : "") + ", right kidney — ultrasound.");
        if (g("epi")) L.push("Epigastric: gastric or pancreatic cancer, pseudocyst — endoscopy, CT.");
        if (g("luq")) L.push(g("notch") ? "Splenomegaly: malaria, CML/myelofibrosis, portal hypertension, kala-azar — FBC, film, ultrasound." : "LUQ: spleen vs left kidney (ballotable, can get above) — ultrasound.");
        if (g("rif")) L.push("RIF: " + (g("fever") ? "appendix mass/abscess, " : "") + "caecal cancer, Crohn disease, ileocaecal TB" + (g("female") ? ", ovarian mass" : "") + " — CT, colonoscopy.");
        if (g("lif")) L.push("LIF: sigmoid cancer, diverticular mass, faeces — CT, colonoscopy.");
        const red = g("wt") || (n(h) && h < 110) || g("jaund") || a >= 50;
        if (red) L.push("Red flags present: urgent suspected-cancer pathway / direct CT.");
        if (L.length === 0) L.push("Confirm true mass and localise by region; ultrasound first.");
        return L;
      });
    }
  });
})();
