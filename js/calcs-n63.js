/* Calculators for batch N-63 (6 Dec 2026): pfibplan, hammerplan, shincheck, stressfx, hamstringplan.
   Rules from Merck Manual Professional (Oct–Nov 2025) and MedlinePlus, as cited on each page. */
(function () {
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  const sel = (k, t, o) => `<label>${t}<select data-k="${k}">${o.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>`;
  const ul = L => `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
  const wire = (el, go) => { el.addEventListener("input", go); el.addEventListener("change", go); go(); };
  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

    pfibplan(el, U) {
      el.innerHTML = `<h4>Arch nodule: plan</h4><div class="checks">${chk("pain", "Painful on weight bearing")}${chk("grow", "Growing quickly, large or deep")}${chk("toes", "Toes cannot straighten")}${chk("inj", "Insole tried for 3 months without relief")}</div><div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      wire(el, () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        if (g("grow")) L.push("<b>Atypical lump</b>: ultrasound/MRI and referral to exclude a soft-tissue tumour.");
        if (!g("pain")) L.push("Painless: reassure and observe — no treatment needed.");
        else if (!g("inj")) L.push("Orthosis/cushioned insole that offloads the nodule.");
        else L.push("Consider a glucocorticoid injection into the nodule.");
        if (g("toes")) L.push("Toe contracture: orthopaedic opinion — surgery has high recurrence and scarring.");
        out.innerHTML = ul(L);
      });
    },

    hammerplan(el, U) {
      el.innerHTML = `<h4>Hammer toe: plan</h4><div class="row">${sel("flex", "Deformity", [["f", "Flexible (straightens by hand)"], ["r", "Rigid"]])}</div><div class="checks">${chk("corn", "Painful corn or callus")}${chk("meta", "Pain under the ball of the foot")}${chk("dm", "Diabetes or reduced foot sensation")}${chk("ulc", "Ulcer or infection")}${chk("multi", "Several toes / other joints involved")}${chk("fail", "Shoes and pads tried without relief")}</div><div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      wire(el, () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        if (g("ulc")) L.push("<b>Ulcer/infection</b>: urgent foot care (see Diabetic foot).");
        L.push("Wide, deep toe box; toe pads; avoid high heels.");
        if (U.$("[data-k=flex]", el).value === "f") L.push("Tape or splint the toe in plantarflexion.");
        if (g("meta")) L.push("Orthotic with metatarsal pad and cushioning.");
        if (g("corn")) L.push("Pad the corn; pare by a trained person (not if diabetic without podiatry).");
        if (g("dm")) L.push("Diabetes/neuropathy: daily foot checks; podiatry.");
        if (g("multi")) L.push("Look for rheumatoid arthritis or a neuropathy (e.g. Charcot-Marie-Tooth).");
        if (g("fail")) L.push("Refer for surgical correction.");
        out.innerHTML = ul(L);
      });
    },

    shincheck(el, U) {
      el.innerHTML = `<h4>Exertional shin pain: sorter</h4><div class="checks">${chk("rest", "Pain at rest or at night")}${chk("focal", "One focal point of bony tenderness")}${chk("tight", "Tight, building ache in the leg muscles with numbness, settles after stopping")}${chk("sev", "Severe pain with swelling or discoloured foot")}${chk("eases", "Pain at the start of running that eases as running continues")}</div><div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      wire(el, () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        if (g("sev")) L.push("<b>Emergency</b>: possible acute compartment syndrome — urgent surgical review.");
        if (g("rest") || g("focal")) L.push("<b>Stress fracture</b> likely: stop impact; X-ray, MRI or bone scan if X-ray normal.");
        if (g("tight")) L.push("<b>Exertional compartment syndrome</b>: refer for compartment pressure testing.");
        if (!L.length) L.push(g("eases") ? "Fits <b>shin splints</b>: stop running until pain-free (2–4 weeks), ice, NSAID, calf stretches, swim; gradual return; good shoes, soft surfaces." : "Tick the features present.");
        out.innerHTML = ul(L);
      });
    },

    stressfx(el, U) {
      el.innerHTML = `<h4>Suspected stress fracture: plan</h4><div class="row">${sel("site", "Site", [["m", "Metatarsal (forefoot)"], ["t", "Tibia (shin)"], ["h", "Hip / groin / thigh"], ["p", "Pelvis"]])}</div><div class="checks">${chk("f", "Female with missed periods or low weight")}${chk("old", "Older adult / known osteoporosis")}${chk("xr", "X-ray normal")}</div><div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      wire(el, () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked, s = U.$("[data-k=site]", el).value, L = [];
        if (s === "h") L.push("<b>Femoral neck stress fracture risk</b>: non-weight-bearing on crutches, urgent MRI, orthopaedic referral.");
        else L.push("Stop the loading activity; supportive shoe or boot (preferred to cast); crutches if walking hurts; about 6 weeks (heals 4–12).");
        if (g("xr")) L.push("Normal X-ray does not exclude it: MRI/bone scan, or repeat X-ray after 2–3 weeks.");
        if (g("f")) L.push("Assess the <b>female athlete triad</b> (menses, energy intake, bone density).");
        if (g("old") || (g("f") && (s === "h" || s === "p"))) L.push("DXA scan for osteoporosis.");
        out.innerHTML = ul(L);
      });
    },

    hamstringplan(el, U) {
      el.innerHTML = `<h4>Hamstring strain: grade and plan</h4><div class="row">${sel("gr", "Findings", [["1", "Tender, mild swelling, can walk"], ["2", "Bruising, swelling, painful weakness"], ["3", "Severe weakness, palpable gap"]])}</div><div class="checks">${chk("site", "Injury near the buttock crease or knee with large bruise")}</div><div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      wire(el, () => {
        const gr = U.$("[data-k=gr]", el).value, L = [];
        if (U.$("[data-k=site]", el).checked || gr === "3") L.push("<b>Possible tendon avulsion / complete tear</b>: ultrasound or MRI and orthopaedic referral.");
        L.push("Ice ~20 min 2–3×/day, compression sleeve, NSAID or paracetamol" + (gr !== "1" ? ", crutches while walking hurts" : "") + ".");
        L.push("Stretch gently once pain eases; strengthen quadriceps and hamstrings once pain-free; run only with full strength.");
        L.push(gr === "1" ? "Expected recovery: days." : "Expected recovery: weeks to a month or more.");
        out.innerHTML = ul(L);
      });
    }
  });
})();
