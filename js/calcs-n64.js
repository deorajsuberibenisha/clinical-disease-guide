/* Calculators for batch N-64 (6 Dec 2026): gynaeplan, peyroniecheck, balanitisrx, acrocheck, toscheck.
   Rules from Merck Manual Professional (2025–2026) and MedlinePlus, as cited on each page. */
(function () {
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  const sel = (k, t, o) => `<label>${t}<select data-k="${k}">${o.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>`;
  const ul = L => `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
  const wire = (el, go) => { el.addEventListener("input", go); el.addEventListener("change", go); go(); };
  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

    gynaeplan(el, U) {
      el.innerHTML = `<h4>Male breast swelling: work-up</h4><div class="row">${sel("age", "Age group", [["p", "Puberty (10–18)"], ["a", "Adult"], ["n", "Newborn"]])}</div><div class="checks">${chk("rim", "Firm glandular rim > 0.5 cm under the nipple")}${chk("red", "Hard, eccentric, fixed lump, dimpling, nipple discharge or axillary node")}${chk("drug", "Spironolactone, antiandrogen, anabolic steroid or similar")}${chk("liver", "Alcohol use / liver disease")}${chk("kid", "Kidney disease")}${chk("thy", "Tremor, weight loss, goitre")}${chk("hypo", "Small testes, low libido, poor puberty")}${chk("test", "Testicular lump")}${chk("pain", "New painful swelling in an adult")}</div><div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      wire(el, () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked, age = U.$("[data-k=age]", el).value, L = [];
        if (g("red")) L.push("<b>Possible breast cancer</b>: mammography/ultrasound and biopsy.");
        if (g("test")) L.push("<b>Testicular mass</b>: scrotal ultrasound, hCG — urgent.");
        if (!g("rim") && !g("red")) L.push("No glandular rim: likely <b>pseudogynaecomastia</b> (fat) — weight advice.");
        if (g("drug")) L.push("Stop or change the causative medicine if possible.");
        if (g("liver")) L.push("Liver tests (cirrhosis).");
        if (g("kid")) L.push("Creatinine, electrolytes (CKD).");
        if (g("thy")) L.push("Thyroid function.");
        if (g("hypo") || g("pain")) L.push("LH, FSH, testosterone (± hCG).");
        if (age === "p" && g("rim") && !L.some(x => /<b>/.test(x))) L.push("Likely <b>physiologic pubertal</b>: reassure; usually resolves in 6 months–2 years; review.");
        if (age === "n") L.push("Newborn breast buds (± milky discharge) usually settle in weeks–months.");
        if (age === "a" && g("rim") && L.length < 2) L.push("If no cause found: idiopathic — re-examine in 6 months; surgery after 12 months if distressing.");
        out.innerHTML = ul(L);
      });
    },

    peyroniecheck(el, U) {
      el.innerHTML = `<h4>Peyronie disease: plan</h4><div class="checks">${chk("sex", "Curvature or pain prevents intercourse")}${chk("deg", "Curvature > 30° with a palpable plaque")}${chk("ed", "Erectile dysfunction")}${chk("snap", "Sudden snap, swelling and bruising during sex")}</div><div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      wire(el, () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        if (g("snap")) L.push("<b>Penile fracture</b> — emergency urology.");
        if (!g("sex")) L.push("Mild: no treatment; may improve over months; review.");
        else L.push("Refer to urology: plaque injections (verapamil or steroid), traction, plication or grafting.");
        if (g("deg")) L.push("Meets the collagenase criterion (> 30° + palpable plaque): 1–4 cycles ~6 weeks apart.");
        if (g("ed")) L.push("Treat erectile dysfunction too; prosthesis is an option if severe.");
        L.push("Oral vitamin E and oral steroids are not effective.");
        out.innerHTML = ul(L);
      });
    },

    balanitisrx(el, U) {
      el.innerHTML = `<h4>Balanitis: cause and treatment</h4><div class="checks">${chk("white", "White plaques / itchy, red glans")}${chk("glu", "Diabetes or raised glucose")}${chk("sex", "New sexual partner, discharge or ulcer")}${chk("scar", "White, scarred glans or tightening foreskin")}${chk("soap", "Harsh soaps / latex exposure")}${chk("phim", "Foreskin cannot retract after inflammation settles")}</div><div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      wire(el, () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked, L = ["Hygiene: retract and wash with water daily; rinse well; saline irrigation under the foreskin if needed."];
        L.push("Check fasting glucose and HbA1c" + (g("glu") ? " — improve diabetes control." : "."));
        if (g("white")) L.push("<b>Candida</b> likely: antifungal cream or oral fluconazole.");
        if (g("sex")) L.push("<b>STI</b> tests; treat per STI page; treat partners.");
        if (g("scar")) L.push("<b>Lichen sclerosus (BXO)</b>: potent steroid cream; urology review.");
        if (g("soap")) L.push("Irritant/contact: stop the trigger; mild steroid cream.");
        if (g("phim")) L.push("Persistent phimosis: consider circumcision.");
        out.innerHTML = ul(L);
      });
    },

    acrocheck(el, U) {
      const items = [["shoe", "Larger shoes, rings or gloves needed"], ["face", "Coarser face vs old photos"], ["sweat", "Excessive sweating"], ["ctx", "Carpal tunnel symptoms"], ["head", "Headaches"], ["teeth", "New gaps between teeth / big tongue"], ["vis", "Reduced side vision"], ["dm", "Diabetes or hypertension"]];
      el.innerHTML = `<h4>Acromegaly clue counter</h4><div class="checks">${items.map(([k, t]) => chk(k, t)).join("")}</div><div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      wire(el, () => {
        const n = items.filter(([k]) => U.$(`[data-k=${k}]`, el).checked).length, L = [`${n} of ${items.length} clues present.`];
        if (n >= 2 || U.$("[data-k=shoe]", el).checked && U.$("[data-k=face]", el).checked) L.push("<b>Check serum IGF-1</b>; if raised → GH after 75 g glucose and MRI of the sella; refer to endocrinology.");
        else L.push("Few clues; consider IGF-1 only if strong clinical suspicion.");
        if (U.$("[data-k=vis]", el).checked) L.push("Visual field loss: urgent pituitary imaging.");
        out.innerHTML = ul(L);
      });
    },

    toscheck(el, U) {
      el.innerHTML = `<h4>Arm symptoms: thoracic outlet plan</h4><div class="checks">${chk("cold", "Cold, pale or blue fingers; ulcers")}${chk("swell", "Arm swelling and dusky colour after exertion")}${chk("weak", "Hand weakness or wasting")}${chk("neck", "Pain worse with neck movement")}${chk("elbow", "Tender at the elbow, symptoms on elbow flexion")}${chk("smoke", "Smoker with weight loss or drooping eyelid")}</div><div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      wire(el, () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        if (g("cold")) L.push("<b>Arterial compression</b>: vascular referral; X-ray for cervical rib.");
        if (g("swell")) L.push("<b>Venous (effort) thrombosis</b>: urgent duplex scan.");
        if (g("smoke")) L.push("Exclude <b>Pancoast tumour</b>: chest X-ray/CT.");
        if (g("neck")) L.push("Consider cervical radiculopathy: MRI cervical spine.");
        if (g("elbow")) L.push("Consider ulnar neuropathy at the elbow.");
        L.push("Nerve conduction/EMG and MRI brachial plexus where available.");
        L.push(g("weak") ? "Objective deficit: specialist opinion on surgery if progressive." : "No deficit: physiotherapy, NSAID, low-dose amitriptyline.");
        out.innerHTML = ul(L);
      });
    }
  });
})();
