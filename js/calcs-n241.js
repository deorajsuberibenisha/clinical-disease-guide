/* N-241 calculators: monoarthcalc, polyarthcalc, prbcalc, otalgcalc, legswellcalc. Sources on each page: AFP/CMAJ monoarthritis; EULAR (recalled); NICE DG56 FIT; ENT references (recalled); NICE NG158 Wells. */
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
    monoarthcalc(el, U) {
      build(el, U, "Hot swollen joint", [["wcc", "Synovial WCC (/µL, optional)", "e.g. 60000"], ["temp", "Temperature (°C)", "e.g. 38.2"], ["crp", "CRP (mg/L, optional)", "e.g. 120"]], [["gram", "Organisms on Gram stain"], ["urate", "Needle-shaped negatively birefringent crystals"], ["cppd", "Rhomboid positively birefringent crystals / chondrocalcinosis"], ["pros", "Prosthetic joint or recent joint surgery/injection"], ["risk", "Diabetes, RA, age > 80, CKD, immunosuppression, skin infection"], ["young", "Young, sexually active, tenosynovitis or pustular rash"], ["shock", "Septic shock / sepsis"], ["anticoag", "Anticoagulated / trauma"]], (v, g) => {
        const w = v("wcc"), t = v("temp"), c = v("crp"), L = [];
        if (!n(t) || t < 30 || t > 43 || (n(w) && (w < 0 || w > 500000)) || (n(c) && (c < 0 || c > 700))) return null;
        if (g("shock")) L.push("Sepsis: blood cultures and IV antibiotics NOW; aspirate as soon as possible.");
        const septic = g("gram") || (n(w) && w > 50000) || g("pros");
        if (g("gram")) L.push("Organisms seen: SEPTIC ARTHRITIS — IV antibiotics, urgent washout.");
        else if (n(w) && w > 50000) L.push("WCC " + w + "/µL: septic arthritis likely — treat as septic pending culture" + (g("urate") || g("cppd") ? " (crystals do not exclude infection)." : "."));
        else if (n(w)) L.push("WCC " + w + "/µL: lower count does not exclude infection — await culture.");
        else L.push("Aspirate the joint before antibiotics: WCC, Gram stain, culture, crystals.");
        if (g("pros")) L.push("Prosthetic joint: urgent orthopaedic aspiration/management — do not start antibiotics before samples unless septic.");
        if (g("risk") && !septic) L.push("Septic risk factors present: low threshold to treat empirically after aspiration.");
        if (g("young")) L.push("Possible gonococcal arthritis: ceftriaxone; NAAT from genital/throat sites; treat partners.");
        if (g("urate") && !septic) L.push("Gout: NSAID, low-dose colchicine or prednisolone; continue allopurinol if already taking.");
        if (g("cppd") && !septic) L.push("CPPD (pseudogout): NSAID/colchicine or intra-articular steroid once infection excluded.");
        if (g("anticoag")) L.push("Consider haemarthrosis: check INR/coagulation, X-ray.");
        if (t >= 38 && !septic) L.push("Fever: does not distinguish gout from sepsis — rely on fluid results.");
        return L;
      });
    },
    polyarthcalc(el, U) {
      build(el, U, "Polyarthritis pattern", [["weeks", "Duration (weeks)", "e.g. 10"], ["stiff", "Morning stiffness (minutes)", "e.g. 60"], ["age", "Age (years)", "e.g. 45"]], [["small", "Symmetric small joints (MCP, PIP, wrists, MTP)"], ["swell", "Visible joint swelling"], ["rf", "RF or anti-CCP positive"], ["psor", "Psoriasis, nail pits, DIP involvement or dactylitis"], ["back", "Inflammatory back pain / enthesitis / uveitis"], ["ctd", "Rash, mouth ulcers, alopecia, cytopenias, serositis"], ["fever", "Fever with rash / outbreak (chikungunya, dengue)"], ["infect", "Diarrhoea or urethritis 1–4 weeks before"], ["girdle", "Shoulder/hip girdle pain, age > 50"], ["bony", "Bony swelling, worse with use (DIP/CMC/knees)"]], (v, g) => {
        const w = v("weeks"), s = v("stiff"), a = v("age"), L = [];
        if (!n(w) || w < 0 || w > 2000 || !n(s) || s < 0 || s > 1440 || !n(a) || a < 16 || a > 110) return null;
        const infl = s >= 30 || g("swell");
        L.push(infl ? "Inflammatory pattern (stiffness " + s + " min" + (g("swell") ? ", swelling" : "") + ")." : "Non-inflammatory pattern: consider OA, fibromyalgia, hypermobility.");
        if (g("bony") && !infl) L.push("Osteoarthritis likely: exercise, weight, paracetamol/topical NSAID.");
        if (w < 6) {
          if (g("fever")) L.push("Fever + rash/outbreak: chikungunya or dengue — serology; paracetamol, avoid NSAIDs until dengue excluded.");
          if (g("infect")) L.push("Reactive arthritis: NSAIDs; STI screen if urethritis.");
          L.push("Under 6 weeks: viral serology (parvovirus, HBV, HCV, chikungunya); review at 6 weeks — refer sooner if RA features.");
        }
        if (infl && (g("small") || g("rf"))) L.push("Possible rheumatoid arthritis: RF, anti-CCP, CRP, hand/foot X-rays — refer rheumatology EARLY for methotrexate (treat-to-target).");
        if (g("psor")) L.push("Psoriatic arthritis pattern: rheumatology; methotrexate; screen for skin/nail disease.");
        if (g("back")) L.push("Spondyloarthritis features: HLA-B27, sacroiliac MRI; NSAIDs, rheumatology.");
        if (g("ctd")) L.push("Connective tissue features: ANA, dsDNA, complement, urinalysis — SLE work-up.");
        if (g("girdle") && a > 50) L.push("Polymyalgia rheumatica possible: ESR/CRP; ask about GCA symptoms; prednisolone 15 mg.");
        return L;
      });
    },
    prbcalc(el, U) {
      build(el, U, "Rectal bleeding", [["age", "Age (years)", "e.g. 56"], ["fit", "FIT result (µg Hb/g, optional)", "e.g. 14"], ["hb", "Haemoglobin (g/L, optional)", "e.g. 118"]], [["paper", "Bright red on paper/pan, separate from stool"], ["pain", "Sharp pain on defecation"], ["mixed", "Blood mixed in stool or dark blood"], ["habit", "Change in bowel habit / looser stools"], ["wt", "Unexplained weight loss or abdominal pain"], ["mass", "Rectal or anal mass / anal ulceration"], ["diarr", "Bloody diarrhoea"], ["fh", "Family history of colorectal cancer"], ["unstable", "Large bleed, tachycardia or hypotension"]], (v, g) => {
        const a = v("age"), f = v("fit"), h = v("hb"), L = [];
        if (!n(a) || a < 10 || a > 110 || (n(f) && (f < 0 || f > 10000)) || (n(h) && (h < 20 || h > 220))) return null;
        if (g("unstable")) { L.push("Haemodynamically significant bleed: manage as acute LGIB — resuscitate, admit, urgent endoscopy/CTA."); return L; }
        if (g("mass")) { L.push("Rectal/anal mass or ulceration: urgent suspected-cancer referral (no FIT needed)."); return L; }
        if (g("diarr")) L.push("Bloody diarrhoea: stool culture, ova/parasites (amoebiasis), C. difficile, CRP, calprotectin — IBD vs infective colitis.");
        const fitIndicated = (a >= 50) || (g("wt"));
        const anaemia = n(h) && h < 120;
        if (n(f)) L.push(f >= 10 ? "FIT " + f + " ≥ 10 µg Hb/g: urgent suspected colorectal cancer referral (colonoscopy)." : "FIT " + f + " < 10: cancer less likely — still refer if strong clinical concern, anaemia or persistent symptoms.");
        else if (fitIndicated || g("mixed") || g("habit")) L.push("Offer quantitative FIT to guide referral (or direct colonoscopy where FIT unavailable).");
        if (anaemia) L.push("Anaemia (Hb " + h + "): check ferritin — iron deficiency needs lower and upper GI investigation.");
        if (g("fh")) L.push("Family history: lower threshold for colonoscopy.");
        if (g("paper") && !g("mixed") && !g("habit") && !g("wt") && !anaemia && a < 50) L.push(g("pain") ? "Likely anal fissure: confirm on examination; fibre, fluids, topical diltiazem/GTN; review in 6–8 weeks." : "Likely haemorrhoids: confirm with proctoscopy; fibre, fluids, topical treatment, banding if persistent.");
        L.push("Always perform DRE and proctoscopy.");
        return L;
      });
    },
    otalgcalc(el, U) {
      build(el, U, "Ear pain", [["age", "Age (years)", "e.g. 58"], ["weeks", "Duration (weeks)", "e.g. 4"]], [["abn", "Abnormal ear on otoscopy"], ["bulge", "Red bulging drum"], ["canal", "Tragal tenderness, swollen canal, discharge"], ["diab", "Diabetes or immunosuppression with severe pain/granulation"], ["ves", "Vesicles on ear ± facial weakness"], ["mast", "Post-auricular swelling, ear pushed forward"], ["tmj", "Jaw clicking / pain on chewing"], ["dental", "Dental pain or caries"], ["throat", "Sore throat, trismus or tonsillar swelling"], ["smoke", "Smoker, heavy alcohol or betel/areca nut"], ["red", "Hoarseness, dysphagia, neck lump or weight loss"]], (v, g) => {
        const a = v("age"), w = v("weeks"), L = [];
        if (!n(a) || a < 16 || a > 110 || !n(w) || w < 0 || w > 1000) return null;
        if (g("diab") && (g("canal") || g("abn"))) L.push("Possible MALIGNANT OTITIS EXTERNA: emergency — IV antipseudomonal antibiotics, CT, ENT.");
        if (g("mast")) L.push("Mastoiditis: admit, IV antibiotics, CT, ENT.");
        if (g("ves")) L.push("Herpes zoster oticus (Ramsay Hunt): aciclovir + prednisolone, eye protection if facial palsy.");
        if (g("bulge")) L.push("Acute otitis media: analgesia; amoxicillin if severe or not improving in 2–3 days.");
        if (g("canal") && !g("diab")) L.push("Otitis externa: aural toilet, topical antibiotic/steroid drops, wick if canal closed.");
        if (!g("abn") && !g("bulge") && !g("canal") && !g("ves") && !g("mast")) {
          L.push("Normal ear: referred otalgia.");
          if (g("tmj")) L.push("TMJ disorder: soft diet, NSAIDs, jaw rest, splint.");
          if (g("dental")) L.push("Dental cause: dental review.");
          if (g("throat")) L.push("Pharyngeal source: tonsillitis/quinsy — examine; drainage if quinsy.");
          if ((g("smoke") && a >= 45 && w >= 3) || g("red")) L.push("RED FLAGS: possible head and neck cancer — urgent ENT referral for nasendoscopy.");
        }
        return L;
      });
    },
    legswellcalc(el, U) {
      build(el, U, "Unilateral leg swelling (2-level Wells)", [["calf", "Calf circumference difference (cm)", "e.g. 3.5"], ["temp", "Temperature (°C)", "e.g. 37.2"]], [["cancer", "Active cancer"], ["paral", "Paralysis, paresis or recent plaster"], ["bed", "Bedridden > 3 days or major surgery within 12 weeks"], ["tender", "Tenderness along deep veins"], ["whole", "Entire leg swollen"], ["pitting", "Pitting oedema confined to symptomatic leg"], ["coll", "Collateral superficial (non-varicose) veins"], ["prev", "Previous DVT"], ["alt", "Alternative diagnosis at least as likely"], ["red", "Spreading redness, warmth, fever (cellulitis)"], ["baker", "Knee arthritis, sudden calf pain, ankle bruising"], ["trauma", "Trauma with pain out of proportion / tense compartment"], ["dd", "D-dimer positive (if done)"], ["us", "Ultrasound negative (if done)"]], (v, g) => {
        const c = v("calf"), t = v("temp"), L = [];
        if (!n(c) || c < 0 || c > 40 || !n(t) || t < 30 || t > 43) return null;
        if (g("trauma")) L.push("Possible COMPARTMENT SYNDROME: emergency orthopaedic review, measure pressures, fasciotomy.");
        let s = 0; ["cancer", "paral", "bed", "tender", "whole", "pitting", "coll", "prev"].forEach(k => { if (g(k)) s++; });
        if (c >= 3) s++;
        if (g("alt")) s -= 2;
        L.push("Two-level Wells score " + s + ": DVT " + (s >= 2 ? "LIKELY." : "unlikely."));
        if (s >= 2) {
          if (g("us") && g("dd")) L.push("Scan negative but D-dimer positive: stop interim anticoagulation, repeat proximal ultrasound in 6–8 days.");
          else if (g("us")) L.push("Proximal ultrasound negative and D-dimer negative/not done: DVT excluded if D-dimer negative; consider alternatives.");
          else L.push("Proximal leg vein ultrasound within 4 h; if not possible, D-dimer + interim therapeutic anticoagulation.");
        } else {
          if (g("dd") && g("us")) L.push("D-dimer positive, scan negative: DVT excluded; consider alternatives.");
          else if (g("dd")) L.push("D-dimer positive: proximal ultrasound within 4 h (interim anticoagulation if delayed).");
          else L.push("D-dimer (result within 4 h); if negative, DVT excluded.");
        }
        if (g("red") || t >= 38) L.push("Cellulitis features: antibiotics per local guide; mark margins; still exclude DVT if Wells likely.");
        if (g("baker")) L.push("Possible ruptured Baker cyst: ultrasound also excludes DVT; NSAIDs, rest.");
        return L;
      });
    }
  });
})();
