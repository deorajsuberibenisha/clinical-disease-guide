/* N-343 calculators: peronealcalc, stscalc, paiscalc, phtcalc, sljcalc. Sources on each page (peroneal tendon reviews, sinus tarsi review 2023, BJSM posterior impingement review, PHT reviews, SLJ scoping review 2024). */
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
    peronealcalc(el, U) {
      build(el, U, "Peroneal tendon tool", [["weeks", "Weeks since ankle sprain / onset", "e.g. 8"]], [["retro", "Pain/swelling behind lateral malleolus"], ["evert", "Pain/weakness on resisted eversion"], ["snap", "Snapping or visible subluxation"], ["cavus", "High-arched (cavovarus) foot"], ["fleck", "Fleck fracture lateral fibula on X-ray"]], (v, g) => {
        const w = v("weeks"), L = [];
        if (!n(w) || w < 0 || w > 520) return null;
        if (g("fleck")) { L.push("Fleck sign: superior peroneal retinaculum avulsion — early foot and ankle surgical opinion."); }
        if (g("snap")) L.push("Subluxation: dynamic ultrasound; acute — immobilise; recurrent or athlete — surgical repair.");
        if (g("retro") && g("evert")) L.push("Peroneal tendinopathy/tear likely: ultrasound or MRI.");
        else if (!g("snap") && !g("fleck")) L.push("Features not typical: also consider ATFL instability, sinus tarsi syndrome, fifth metatarsal fracture.");
        if (w >= 6) L.push("Not settled by " + w + " weeks after sprain: re-examine tendons; image.");
        if (g("cavus")) L.push("Cavovarus foot: lateral wedge orthosis; orthopaedic review (recurrence risk).");
        if (!g("snap") && !g("fleck")) L.push("Initial: brace/boot 2–4 weeks, eversion strengthening, proprioception.");
        return L;
      });
    },
    stscalc(el, U) {
      build(el, U, "Sinus tarsi tool", [["weeks", "Weeks of symptoms", "e.g. 12"], ["sprains", "Number of previous ankle sprains", "e.g. 2"]], [["tender", "Tender over sinus tarsi"], ["evert", "Pain on eversion with sinus tarsi pressure"], ["unstable", "Giving way on uneven ground"], ["rigid", "Stiff/rigid hindfoot (teen)"], ["inflam", "Morning stiffness, other joints swollen"], ["inj", "Relief after sinus tarsi injection"]], (v, g) => {
        const w = v("weeks"), s = v("sprains"), L = [];
        if (!n(w) || w < 0 || w > 520 || !n(s) || s < 0 || s > 50) return null;
        if (g("rigid")) L.push("Rigid hindfoot: exclude tarsal coalition (CT).");
        if (g("inflam")) L.push("Consider inflammatory arthritis (CRP, RF/anti-CCP, HLA-B27).");
        const likely = g("tender") && (g("evert") || s > 0);
        L.push(likely ? "Sinus tarsi syndrome likely (" + s + " prior sprain" + (s === 1 ? "" : "s") + ")." : "Sinus tarsi syndrome not clearly supported: review differential.");
        if (g("inj")) L.push("Injection relief supports diagnosis.");
        L.push(w < 6 ? "Proprioceptive and peroneal rehab, supportive footwear/orthosis." : g("inj") ? "If relapses despite rehab: subtalar arthroscopy referral." : "Over 6 weeks: diagnostic/therapeutic sinus tarsi injection.");
        if (g("unstable")) L.push("Instability: assess subtalar as well as lateral ankle instability.");
        return L;
      });
    },
    paiscalc(el, U) {
      build(el, U, "Posterior ankle impingement tool", [["weeks", "Weeks of symptoms", "e.g. 8"]], [["pf", "Pain on forced plantarflexion test"], ["os", "Os trigonum / large trigonal process on X-ray"], ["acute", "Acute onset after forced plantarflexion injury"], ["fhl", "Big toe triggering / pain on resisted hallux flexion"], ["dancer", "Dancer / high-demand athlete"], ["injfail", "Failed image-guided injection"]], (v, g) => {
        const w = v("weeks"), L = [];
        if (!n(w) || w < 0 || w > 520) return null;
        if (g("acute")) L.push("Acute injury: CT to exclude trigonal process fracture.");
        if (g("fhl")) L.push("FHL tenosynovitis may coexist: ultrasound/MRI.");
        L.push(g("pf") ? "Posterior impingement likely" + (g("os") ? " (bony — os trigonum)." : " (consider soft-tissue cause; MRI).") : "Plantarflexion test negative: consider Achilles or peroneal causes.");
        if (g("injfail") || (w > 12 && g("dancer"))) L.push("Refer for arthroscopic/endoscopic excision (low complication rate).");
        else L.push("Load modification, physiotherapy" + (w >= 6 ? ", image-guided steroid injection." : "; reassess at 6 weeks."));
        return L;
      });
    },
    phtcalc(el, U) {
      build(el, U, "Proximal hamstring tool", [["pain", "Pain with sitting/loading (0–10)", "e.g. 4"], ["weeks", "Weeks of symptoms", "e.g. 10"]], [["isch", "Tender at ischial tuberosity"], ["pop", "Sudden pop, bruising, weakness"], ["neuro", "Pain below knee, numbness or weakness"], ["sit", "Worse with prolonged sitting"], ["fail", "No better after 12 weeks of loading"]], (v, g) => {
        const p = v("pain"), w = v("weeks"), L = [];
        if (!n(p) || p < 0 || p > 10 || !n(w) || w < 0 || w > 520) return null;
        if (g("pop")) { L.push("Possible avulsion: urgent MRI and orthopaedic referral (early repair better)."); return L; }
        if (g("neuro")) L.push("Neurological features: assess for lumbar radiculopathy/sciatic involvement.");
        if (!g("isch")) L.push("Ischial tuberosity not tender: reconsider diagnosis.");
        L.push(p >= 5 ? "Stage 1: isometric hamstring holds (short length), reduce hill running and deep stretching." : "Stage 2–3: progressive loading at longer lengths + lumbopelvic control.");
        if (g("sit")) L.push("Use a cushion; break up sitting.");
        if (g("fail") || w > 26) L.push("Persistent: imaging; consider shockwave or ultrasound-guided injection; specialist.");
        return L;
      });
    },
    sljcalc(el, U) {
      build(el, U, "SLJ tool", [["age", "Age (years)", "e.g. 12"], ["pain", "Pain with activity (0–10)", "e.g. 4"]], [["inferior", "Tender at inferior pole of patella"], ["lag", "Cannot fully straighten knee / extensor lag"], ["acute", "Sudden onset with jumping"], ["tubercle", "Tender at tibial tubercle instead"], ["night", "Night pain, fever, swelling"]], (v, g) => {
        const a = v("age"), p = v("pain"), L = [];
        if (!n(a) || a < 0 || a > 25 || !n(p) || p < 0 || p > 10) return null;
        if (g("lag") || g("acute")) { L.push("Possible patellar sleeve fracture: urgent X-ray and orthopaedic review."); return L; }
        if (g("night")) L.push("Red flags: X-ray, bloods (infection, tumour).");
        if (g("tubercle")) L.push("Tibial tubercle tenderness suggests Osgood-Schlatter.");
        if (a < 9 || a > 17) L.push("Age " + a + " is outside the usual range for SLJ.");
        if (g("inferior")) L.push("SLJ likely: " + (p >= 5 ? "reduce jumping/kneeling, ice, quadriceps isometrics." : "continue sport within mild pain; stretching and isometrics.") + " Settles with growth (2–8 months).");
        if (!L.length) L.push("Not typical: review diagnosis.");
        return L;
      });
    }
  });
})();
