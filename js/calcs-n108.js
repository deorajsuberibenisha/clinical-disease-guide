/* Calculators for batch N-108 (14 Dec 2026): ribfx, shoulderdx, elbowinj, anklefx, achilltest.
   Sources as named on each page: Merck rib fracture and flail chest (older adults up to 20% mortality with multiple fractures; no strapping;
   analgesia, nerve block/epidural if cannot cough); Merck shoulder dislocations (≥ 95% anterior; posterior after seizures/electric shock;
   axillary nerve; reduction techniques; sling); Merck elbow dislocations, radial head and olecranon fractures (fat pad sign, sling and
   early motion); Merck ankle fractures (Ottawa ankle rules; ≥ 2 ring structures = unstable; boot/cast vs ORIF; Maisonneuve); Merck
   Achilles tendon tears (Thompson test 96% sensitive; splint in plantar flexion; operative vs non-operative similar outcomes). */
(function () {
  const sel = (k, t, o) => `<label>${t}<select data-k="${k}">${o.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>`;
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  const num = (k, t, ph) => `<label>${t}<input type="number" inputmode="decimal" data-k="${k}" placeholder="${ph}"></label>`;
  const ul = L => `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
  const wire = (el, go) => { el.addEventListener("input", go); el.addEventListener("change", go); go(); };

  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

    ribfx(el, U) {
      el.innerHTML = `<h4>Rib fractures: who needs admission? (Merck)</h4>
<div class="row">${num("age", "Age (years)", "e.g. 70")}${num("n", "Number of ribs fractured (clinical or X-ray)", "e.g. 3")}${num("spo2", "SpO₂ (%) on air", "e.g. 94")}</div>
<div class="checks">${chk("flail", "Paradoxical movement of a chest segment (flail)")}${chk("ptx", "Reduced breath sounds, surgical emphysema, or pneumothorax/haemothorax on X-ray")}${chk("cough", "Cannot cough or breathe deeply despite oral painkillers")}${chk("lung", "COPD, heart failure, or on anticoagulant")}${chk("low", "Lower ribs (9–12) with abdominal pain/tenderness")}${chk("high", "1st/2nd rib or scapula/sternum fracture (high-energy)")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => U.$(`[data-k=${k}]`, el).value, g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        const age = parseFloat(v("age")), n = parseFloat(v("n")), sp = parseFloat(v("spo2"));
        if ((v("age") !== "" && !(age >= 0 && age <= 110)) || (v("n") !== "" && !(n >= 0 && n <= 24)) || (v("spo2") !== "" && !(sp >= 50 && sp <= 100))) { out.innerHTML = ul(["Check values: age 0–110, ribs 0–24, SpO₂ 50–100."]); return; }
        if (g("flail")) L.push("<b>Flail chest</b> — high-flow oxygen, strong analgesia, ICU/surgical referral; ventilation may be needed; look for pulmonary contusion (Merck).");
        if (g("ptx")) L.push("Pneumothorax/haemothorax — chest drain; tension pneumothorax needs immediate decompression (see pneumothorax pages; Merck).");
        if (g("low")) L.push("Lower rib fractures with abdominal tenderness — exclude liver/spleen/kidney injury (FAST/CT) (expert).");
        if (g("high")) L.push("1st/2nd rib fractures mean high-energy trauma — look for great vessel and brachial plexus injury (expert).");
        const risk = (age >= 65 ? 1 : 0) + (n >= 3 ? 1 : 0) + (sp > 0 && sp < 92 ? 1 : 0) + (g("cough") ? 1 : 0) + (g("lung") ? 1 : 0);
        if (risk >= 1 || g("flail") || g("ptx")) L.push(`<b>Admit</b>${risk ? ` (${risk} risk factor${risk === 1 ? "" : "s"})` : ""}${age >= 65 ? "; older adults with multiple rib fractures have up to 20% mortality" : ""} — regular analgesia, incentive spirometry/deep breathing, early mobilisation; intercostal nerve block or epidural if still unable to cough (Merck).`);
        else L.push("Single/simple fracture, young, coughing well: home with regular paracetamol + NSAID ± short opioid; return if breathless, fever, or pain stops deep breathing (Merck; expert).");
        L.push("<b>Do not strap or bind the chest</b> — it causes atelectasis and pneumonia; hold a pillow to the chest to cough (Merck).");
        L.push("Pain lasts 3–6 weeks; watch for pneumonia in the first week (expert).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    shoulderdx(el, U) {
      el.innerHTML = `<h4>Shoulder dislocation: type, checks and reduction plan (Merck)</h4>
<div class="row">${num("age", "Age (years)", "e.g. 25")}${sel("mech", "Mechanism", [["abd", "Fall/blow with arm raised and turned out"], ["sz", "Seizure or electric shock"], ["fall", "Simple fall in an older person"]])}${sel("prev", "Previous dislocations", [["0", "First time"], ["1", "Recurrent"]])}</div>
<div class="checks">${chk("sq", "Squared-off shoulder, arm held out and turned out")}${chk("locked", "Arm held in, cannot turn outward")}${chk("numb", "Numb patch over deltoid / weak deltoid")}${chk("pulse", "Weak radial pulse or cold hand")}${chk("xray", "X-ray (AP + Y/axillary view) done before reduction")}${chk("fx", "Fracture of humeral neck seen")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => U.$(`[data-k=${k}]`, el).value, g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        const age = parseFloat(v("age")), m = v("mech");
        if (v("age") !== "" && !(age >= 5 && age <= 110)) { out.innerHTML = ul(["Age must be 5–110."]); return; }
        const post = m === "sz" || g("locked");
        L.push(post ? "<b>Suspect posterior dislocation</b> (seizure/shock, arm locked in internal rotation) — easily missed on AP film; a Y or axillary view is needed (Merck)." : "Likely <b>anterior dislocation</b> (≥ 95% of shoulder dislocations) (Merck).");
        if (g("pulse")) L.push("<b>Vascular compromise</b> — urgent reduction and vascular assessment (expert).");
        L.push(g("numb") ? "Axillary nerve deficit present — document before reduction; usually recovers (Merck)." : "Test and document axillary nerve (deltoid sensation) and distal pulses before and after reduction (Merck).");
        if (!g("xray") && !(v("prev") === "1" && m === "abd" && age < 40)) L.push("X-ray before reduction (AP + scapular Y) to exclude fracture (expert; recurrent atraumatic dislocations in young people may be reduced first).");
        if (g("fx")) L.push("Humeral neck fracture-dislocation — do not attempt closed reduction; orthopaedic referral (expert).");
        else if (!post) L.push("Reduce gently with analgesia/sedation: external rotation (Hennepin), FARES, Stimson (prone, weight hanging ~30 min) or traction–countertraction (Merck). Check X-ray after.");
        else if (!g("fx")) L.push("Posterior dislocation: reduction under sedation with traction and gentle external rotation; often orthopaedic help (Merck).");
        L.push("After reduction: sling (and swathe) — about 1–3 weeks; shorter in older adults to avoid stiffness; then physiotherapy (Merck; duration expert).");
        if (age >= 40) L.push("Over 40: check for rotator cuff tear at follow-up (weak abduction) — more common in older adults (Merck).");
        if (age > 0 && age < 30) L.push("Under 30: high recurrence risk — orthopaedic review for stabilisation if recurrent (Merck).");
        if (m === "sz") L.push("Treat the cause: review seizure control (see epilepsy pages).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    elbowinj(el, U) {
      el.innerHTML = `<h4>Adult elbow injury after a fall: dislocation or fracture? (Merck)</h4>
<div class="checks">${chk("deform", "Obvious deformity, elbow held flexed, olecranon prominent behind")}${chk("cantext", "Cannot fully straighten the elbow")}${chk("radhead", "Tender over radial head (outer side), pain turning the forearm")}${chk("olec", "Tender over olecranon, cannot extend against gravity")}${chk("fat", "X-ray: raised anterior 'sail' or any posterior fat pad, no fracture seen")}${chk("nv", "Numbness (little/ring fingers or thumb side) or weak/absent radial pulse")}${chk("open", "Wound over the elbow")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        if (g("nv")) L.push("<b>Neurovascular injury</b> — ulnar/median nerve or brachial artery; urgent reduction/orthopaedic and vascular referral (Merck).");
        if (g("open")) L.push("Open injury — IV antibiotics (cefazolin), tetanus, wound cover, urgent orthopaedics (Merck; expert).");
        if (g("deform")) L.push("<b>Posterior elbow dislocation likely</b> (fall on outstretched hand). X-ray, then reduce under sedation with gentle sustained traction; check stability through full flexion/extension and pronation/supination; X-ray after; splint/sling briefly then early movement (Merck).");
        if (g("radhead") || g("fat")) L.push("<b>Radial head fracture</b> likely (fat pad = effusion; fracture often not visible). Undisplaced with full passive motion: sling and early range-of-motion exercises within days (Merck).");
        if (g("olec")) L.push("<b>Olecranon fracture</b>: long-arm posterior splint and orthopaedic follow-up; displaced fractures usually need surgery (Merck).");
        if (!g("cantext") && !g("deform") && !g("radhead") && !g("olec") && !g("fat")) L.push("Able to fully extend the elbow — fracture unlikely; X-ray only if tender bony point or doubt (elbow extension test, expert).");
        else if (g("cantext") && !L.length) L.push("Cannot extend fully — X-ray (AP and lateral) (expert).");
        L.push("Avoid prolonged immobilisation (> 2–3 weeks) — elbow stiffness is the main long-term problem (expert).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    anklefx(el, U) {
      el.innerHTML = `<h4>Ankle injury: Ottawa ankle rules and stability (Merck)</h4>
<div class="row">${num("age", "Age (years)", "e.g. 40")}</div>
<div class="checks">${chk("lat", "Tender at posterior edge or tip of lateral malleolus (lower 6 cm)")}${chk("med", "Tender at posterior edge or tip of medial malleolus (lower 6 cm)")}${chk("wb", "Could not take 4 steps immediately and in clinic")}${chk("mid", "Tender at base of 5th metatarsal or navicular")}${chk("fxbi", "X-ray: both malleoli (or lateral + medial widening/talar shift)")}${chk("fxlat", "X-ray: isolated lateral malleolus, no talar shift")}${chk("prox", "Tender high up the fibula (near knee)")}${chk("nv", "Deformity, skin tenting, cold or numb foot")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => U.$(`[data-k=${k}]`, el).value, g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        const age = parseFloat(v("age"));
        if (v("age") !== "" && !(age >= 1 && age <= 110)) { out.innerHTML = ul(["Age must be 1–110."]); return; }
        if (g("nv")) L.push("<b>Fracture-dislocation with skin or neurovascular threat</b> — reduce (realign) immediately under analgesia before X-ray, splint, recheck pulses, urgent orthopaedics (expert).");
        const ottawa = g("lat") || g("med") || g("wb") || g("nv") || age > 55;
        if (!g("fxbi") && !g("fxlat")) {
          L.push(ottawa ? "<b>Ankle X-ray needed</b> (Ottawa ankle rule positive" + (age > 55 ? "; age > 55" : "") + ") (Merck)." : "Ottawa rules negative — fracture very unlikely; treat as sprain (see sprain-adult) (Merck).");
          if (g("mid")) L.push("Midfoot tenderness — foot X-ray (Ottawa foot rule) (expert).");
        }
        if (g("prox")) L.push("Tender proximal fibula — possible Maisonneuve injury (syndesmosis): needs operative fixation (Merck).");
        if (g("fxbi")) L.push("<b>Unstable fracture</b> (≥ 2 stabilising structures of the ankle ring disrupted) — backslab, elevate, orthopaedic referral for ORIF (Merck).");
        else if (g("fxlat")) L.push("Isolated lateral malleolus fracture without talar shift is usually stable — walking boot or cast for ~6 weeks, weight-bear as able (Merck; duration expert).");
        L.push("Elevate, ice, analgesia; check for compartment syndrome if pain is out of proportion (Merck).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    achilltest(el, U) {
      el.innerHTML = `<h4>Suspected Achilles tendon rupture (Merck)</h4>
<div class="row">${num("age", "Age (years)", "e.g. 42")}</div>
<div class="checks">${chk("pop", "Felt a 'kick' or pop in the back of the heel while pushing off")}${chk("thom", "Thompson test: squeezing the calf (prone) does NOT point the foot")}${chk("gap", "Palpable gap in the tendon")}${chk("matles", "Lying prone with knees bent, injured foot hangs more neutral (Matles)")}${chk("drug", "Recent fluoroquinolone (ciprofloxacin) or steroid injection/tablets")}${chk("late", "Injury more than 2 weeks ago")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => U.$(`[data-k=${k}]`, el).value, g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        const age = parseFloat(v("age"));
        if (v("age") !== "" && !(age >= 5 && age <= 110)) { out.innerHTML = ul(["Age must be 5–110."]); return; }
        const pos = ["thom", "gap", "matles"].filter(g).length;
        if (pos === 3) L.push("<b>Achilles rupture confirmed clinically</b> — all 3 tests positive (~100% sensitive) (Merck).");
        else if (g("thom")) L.push("<b>Achilles rupture likely</b> — Thompson test is 96% sensitive and 93% specific (Merck).");
        else if (pos) L.push("Partial findings — ultrasound if available; treat as rupture if doubt (expert).");
        else if (g("pop")) L.push("Pop with negative tests — consider calf (gastrocnemius) tear or partial tear; ultrasound (expert).");
        if (pos) {
          L.push("Splint in plantar flexion (equinus) now, non-weight-bearing with crutches; refer to orthopaedics promptly (Merck).");
          L.push("Non-operative (functional boot with heel wedges, progressive to neutral over ~8–10 weeks) and surgery have similar long-term outcomes; non-operative has slightly more re-rupture (Merck; timeline expert).");
          if (g("late")) L.push("Late presentation — gap may need surgical reconstruction (expert).");
          L.push("Thromboprophylaxis may be considered during immobilisation if VTE risk factors (expert).");
        }
        if (g("drug")) L.push("Fluoroquinolones and steroids are linked to spontaneous rupture — stop and avoid (Merck).");
        if (!L.length) L.push("Tick the findings.");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    }
  });
})();
