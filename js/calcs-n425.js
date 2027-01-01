/* N-425 calculators: sparcalc, gwcalc, pmdcalc, lipacalc, hidrocalc */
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
    sparcalc(el, U) {
      build(el, U, "Sparganosis", [["eos", "Eosinophil count (×10⁹/L)", "e.g. 0.8"]], [["raw", "Ate raw frog/snake/wild pig or used raw-flesh poultice"], ["mig", "Migrating subcutaneous lump"], ["cns", "Seizures/focal neurological signs"], ["eye", "Periorbital swelling/eye involvement"], ["acc", "Lesion surgically accessible"], ["ser", "Positive Spirometra serology"]], (v, g) => {
        const e = v("eos"), L = [];
        if (!n(e) || e < 0 || e > 50) return null;
        if (e > 0.5) L.push("Eosinophilia (" + e + "): supports a tissue helminth.");
        let s = 0; if (g("raw")) s += 2; if (g("mig")) s += 2; if (g("ser")) s += 2; if (g("cns")) s += 1; if (g("eye")) s += 1;
        L.push(s >= 4 ? "Sparganosis likely (score " + s + "): MRI/ultrasound, serology, plan removal." : s >= 2 ? "Possible: serology, imaging; consider gnathostomiasis and cysticercosis." : "Low suspicion: broaden differential.");
        if (g("cns")) L.push("Cerebral disease: MRI (serpiginous/tunnel sign), repeat to show migration; antiepileptics if seizures.");
        if (g("eye")) L.push("Ocular involvement: urgent ophthalmic surgical review.");
        L.push(g("acc") ? "Accessible lesion: surgical removal is diagnostic and curative." : "Not accessible: long-course high-dose praziquantel under specialist care.");
        L.push("Advise against eating raw frog/snake/wild pig and raw-flesh poultices; boil drinking water.");
        return L;
      });
    },
    gwcalc(el, U) {
      build(el, U, "Guinea worm care", [["days", "Days since blister appeared", "e.g. 3"], ["cm", "Centimetres of worm extracted so far", "e.g. 10"]], [["endem", "Lived in/travelled from Chad, Ethiopia, South Sudan, Mali, Angola or Sudan"], ["worm", "Worm visible at the ulcer"], ["inf", "Surrounding cellulitis/pus"], ["tet", "Tetanus immunisation up to date"], ["joint", "Hot swollen joint nearby"], ["notif", "Case already notified"]], (v, g) => {
        const d = v("days"), c = v("cm"), L = [];
        if (!n(d) || d < 0 || d > 400 || !n(c) || c < 0 || c > 120) return null;
        if (!g("endem")) L.push("No exposure to a remaining endemic country: Guinea worm very unlikely — consider cellulitis, myiasis, cutaneous larva migrans.");
        if (g("worm")) L.push("Worm visible: wind a few centimetres daily on gauze; never pull to breaking. " + c + " cm out after " + d + " day(s).");
        if (g("inf")) L.push("Secondary infection: clean, dress, oral antibiotic cover.");
        if (g("joint")) L.push("Joint involvement: assess for septic arthritis — aspiration and IV antibiotics.");
        L.push(g("tet") ? "Tetanus cover current." : "Give tetanus vaccine ± immunoglobulin.");
        L.push("Keep the limb out of ponds and wells; give paracetamol for pain (no drug cures it).");
        if (!g("notif")) L.push("Notify the Ministry of Health/WHO immediately — every case counts for eradication.");
        return L;
      });
    },
    pmdcalc(el, U) {
      build(el, U, "Persistent Müllerian duct syndrome", [["amh", "Serum AMH (ng/mL)", "e.g. 40"], ["age", "Age (years)", "e.g. 2"]], [["xy", "46,XY karyotype confirmed"], ["mull", "Uterus/tubes seen at surgery or imaging"], ["crypt", "Undescended testis/testes"], ["tte", "Both testes on one side (transverse ectopia)"], ["intra", "Testis intra-abdominal and not placeable"]], (v, g) => {
        const a = v("amh"), y = v("age"), L = [];
        if (!n(a) || a < 0 || a > 500 || !n(y) || y < 0 || y > 90) return null;
        if (!g("xy")) L.push("Obtain karyotype first.");
        if (g("mull") && g("xy")) L.push("Müllerian structures in a 46,XY male with normal external genitalia: PMDS.");
        L.push(a < 1 ? "AMH low/undetectable (" + a + "): suggests an AMH gene defect — sequence AMH." : "AMH normal for age (" + a + "): suggests an AMH receptor (AMHR2) defect — sequence AMHR2 (about 12% have neither).");
        if (g("tte")) L.push("Transverse testicular ectopia: staged orchidopexy; argues against idiopathic PMDS.");
        if (g("crypt")) L.push("Orchidopexy preserving vas and vessels running in the Müllerian wall; avoid routine hysterectomy.");
        if (g("intra")) L.push("Unplaceable intra-abdominal testis: discuss orchidectomy (germ cell tumour risk) after counselling.");
        L.push(y >= 12 ? "Check testosterone, LH, FSH and semen analysis; teach testicular self-examination." : "Plan surgery in childhood; lifelong surveillance.");
        return L;
      });
    },
    lipacalc(el, U) {
      build(el, U, "Lipoma arborescens", [["wcc", "Synovial fluid white cells (cells/µL)", "e.g. 300"], ["mon", "Duration of swelling (months)", "e.g. 24"]], [["mri", "MRI frond-like mass following fat on all sequences"], ["enh", "Mass does not enhance with contrast"], ["blood", "Bloody/brown aspirate"], ["cryst", "Crystals seen"], ["oa", "Established osteoarthritis on X-ray"]], (v, g) => {
        const w = v("wcc"), m = v("mon"), L = [];
        if (!n(w) || w < 0 || w > 200000 || !n(m) || m < 0 || m > 600) return null;
        if (w > 2000) { L.push("Inflammatory/septic fluid (" + w + " cells/µL): treat as septic arthritis or inflammatory arthropathy first."); return L; }
        L.push("Non-inflammatory aspirate (" + w + " cells/µL) over " + m + " month(s): fits a chronic synovial proliferation.");
        if (g("blood")) L.push("Bloody/brown fluid: consider tenosynovial giant cell tumour (PVNS) instead.");
        if (g("cryst")) L.push("Crystals: gout/CPPD may coexist — treat as well.");
        L.push(g("mri") && g("enh") ? "MRI fat-signal fronds without enhancement: lipoma arborescens — arrange synovectomy (arthroscopic where possible)." : "Arrange MRI with fat-suppressed and contrast sequences to confirm.");
        if (g("oa")) L.push("Osteoarthritis present: treat both; delay in synovectomy is linked with early OA.");
        L.push("Repeated aspiration alone is not treatment.");
        return L;
      });
    },
    hidrocalc(el, U) {
      build(el, U, "Hidrocystoma", [["num", "Number of lesions", "e.g. 1"], ["mm", "Largest lesion size (mm)", "e.g. 6"]], [["trans", "Translucent/transilluminates"], ["heat", "Worse in hot humid weather"], ["lid", "On eyelid margin"], ["susp", "Pearly edge, ulceration, telangiectasia or lash loss"], ["vis", "Obstructing vision or very troublesome"], ["rec", "Recurred after needle puncture"]], (v, g) => {
        const k = v("num"), s = v("mm"), L = [];
        if (!n(k) || k < 1 || k > 500 || !n(s) || s < 0.5 || s > 60) return null;
        if (g("susp")) { L.push("Suspicious features: biopsy to exclude basal cell carcinoma or melanoma before any destructive treatment."); return L; }
        L.push(k > 3 && g("heat") ? "Multiple heat-aggravated lesions (" + k + "): eccrine hidrocystomas — heat avoidance, consider topical anticholinergic, laser or botulinum toxin." : k <= 2 && s >= 3 && g("lid") ? "Solitary translucent lid-margin cyst (" + s + " mm): apocrine hidrocystoma." : "Translucent sweat-gland cyst; confirm by transillumination.");
        if (!g("trans")) L.push("Not translucent: consider blue naevus, chalazion or epidermal cyst.");
        L.push(g("vis") || g("rec") ? "Treat: complete excision of the intact cyst (with the wall); send for histology." : "Benign — reassurance; excise only if cosmetically or visually troublesome.");
        if (g("rec")) L.push("Needle puncture recurs often; excision or cyst-wall cautery preferred.");
        if (k > 5) L.push("Many eyelid cysts: ask about palmoplantar keratoderma, hypodontia, sparse hair (Schöpf–Schulz–Passarge syndrome).");
        return L;
      });
    }
  });
})();
