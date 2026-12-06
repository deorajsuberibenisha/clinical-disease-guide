/* New-disease batch N-76 calculators (6 Dec 2026, session f75a768b). File: js/calcs-n76.js
   Calcs: added per page (see each method header). */
(function () {
  const sel = (k, t, o) => `<label>${t}<select data-k="${k}">${o.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>`;
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

  hfsplan(el, U) {
    el.innerHTML = `<h4>Hemifacial spasm — diagnosis check and treatment plan</h4><div class="row"><label>Age (years)<input type="number" data-k="age" min="10" max="100"></label>${sel("pref", "Patient preference", [["tox", "Repeated injections acceptable"], ["cure", "Wants a permanent cure"], ["none", "Avoid injections/surgery"]])}</div><div class="checks">${chk("uni", "One side only, synchronous twitching")}${chk("eye", "Started around the eye")}${chk("bil", "Both eyes forced shut (both sides)")}${chk("supp", "Can briefly suppress; urge before movement")}${chk("bell", "Previous Bell palsy on that side")}${chk("weak", "Facial weakness, hearing loss or other cranial nerve signs")}${chk("mri", "MRI done: vascular conflict, no tumour")}${chk("unfit", "Unfit for neurosurgery")}${chk("tfail", "Botulinum gives too short / poor benefit")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, out = U.$(".out", el), L = [];
      const pref = g("pref").value, age = parseFloat(g("age").value);
      if (c("bil")) L.push("Bilateral forced eye closure suggests <b>blepharospasm</b>, not hemifacial spasm.");
      if (c("supp")) L.push("Suppressible movements with premonitory urge suggest <b>tics</b>.");
      if (c("bell")) L.push("After Bell palsy: consider <b>synkinesis</b> (botulinum also helps).");
      if (c("uni") && !c("bil") && !c("supp")) L.push("Pattern fits <b>hemifacial spasm</b>" + (c("eye") ? " (typical eyelid onset)." : "."));
      if (c("weak")) L.push("<b>Neurological signs: urgent MRI — exclude CPA tumour or secondary cause.</b>");
      if (!c("mri")) L.push("Arrange MRI (posterior fossa, high-resolution) before definitive treatment.");
      if (pref === "cure" && !c("unfit")) L.push("Microvascular decompression: ~90% spasm-free; risks — transient facial palsy ~5.5%, permanent 0.2%, hearing loss ~2.7%, CSF leak ~2%. Audiogram first.");
      else if (pref === "none") L.push("Oral options (carbamazepine, baclofen, amitriptyline) — modest, try and review.");
      else L.push("Botulinum toxin: onset 3–6 days, lasts ~12 weeks; repeat ~3-monthly; side effects (transient) — facial weakness, diplopia, ptosis.");
      if (c("tfail") && !c("unfit")) L.push("Toxin unsatisfactory: refer for MVD.");
      if (c("unfit") || (!isNaN(age) && age >= 75)) L.push("Older/unfit: favour botulinum toxin over surgery.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  gpncrit(el, U) {
    el.innerHTML = `<h4>Glossopharyngeal neuralgia — ICHD-3 criteria</h4><div class="checks">${chk("a", "A. ≥ 3 attacks of one-sided pain")}${chk("b", "B. Located in posterior tongue, tonsillar fossa, pharynx, below jaw angle and/or ear")}${chk("c1", "C1. Paroxysms lasting seconds to 2 minutes")}${chk("c2", "C2. Severe intensity")}${chk("c3", "C3. Shooting, stabbing or sharp")}${chk("c4", "C4. Triggered by swallowing, coughing, talking or yawning")}${chk("d", "D. No clinically evident neurological deficit")}${chk("e", "E. MRI/exam: no better explanation (tumour, abscess, styloid)")}${chk("syn", "Syncope or slow pulse during attacks")}${chk("lid", "Topical lidocaine to throat abolishes pain")}${chk("v", "Pain also in face (trigeminal area)")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, out = U.$(".out", el), L = [];
      const cn = ["c1", "c2", "c3", "c4"].filter(c).length;
      L.push(`Pain characteristics: ${cn}/4 (need ≥ 3).`);
      const ok = c("a") && c("b") && cn >= 3 && c("d");
      if (ok && c("e")) L.push("<b>Meets ICHD-3 criteria for glossopharyngeal neuralgia.</b> Start carbamazepine or gabapentin; nerve block as bridge.");
      else if (ok) L.push("<b>Clinical criteria met</b> — complete MRI (tonsil, pharynx, CPA) and styloid imaging before confirming.");
      else L.push("Criteria not met — consider other causes of throat/ear pain; examine and image.");
      if (!c("d")) L.push("Neurological deficit present: <b>secondary cause likely — urgent MRI</b>.");
      if (c("lid")) L.push("Lidocaine response supports pharyngeal (IX) origin.");
      if (c("v")) L.push("Facial pain too: consider coexisting trigeminal neuralgia (~10% in one series).");
      if (c("syn")) L.push("<b>Vagal syncope: ECG/Holter, cardiology — pacemaker may be needed.</b>");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  ldsort(el, U) {
    el.innerHTML = `<h4>Strained or breaking voice — pattern sorter</h4><div class="checks">${chk("lesion", "Laryngoscopy shows lesion or immobile cord")}${chk("strain", "Strained, strangled, effortful voice")}${chk("breathy", "Sudden breathy breaks / air escape")}${chk("vowel", "Breaks start on vowels / word onsets")}${chk("specific", "Breaks tied to particular sounds (not constant)")}${chk("const", "Constant strain on all speech, neck tension")}${chk("spared", "Laughing, singing or whisper normal")}${chk("trem", "Regular rhythmic wavering of pitch")}${chk("fam", "Family history of dystonia/tremor")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, out = U.$(".out", el), L = [];
      if (c("lesion")) { L.push("<b>Structural lesion or paralysis — follow the hoarseness / vocal fold paralysis pathway.</b>"); }
      else {
        const ld = c("specific") || c("spared");
        if (c("strain") && (c("vowel") || ld) && !c("const")) L.push("Pattern suggests <b>adductor laryngeal dystonia</b> — botulinum toxin to adductors.");
        if (c("breathy") && ld) L.push("Pattern suggests <b>abductor laryngeal dystonia</b> — toxin to posterior cricoarytenoid (temporary).");
        if (c("strain") && c("breathy") && ld) L.push("Both features: <b>mixed laryngeal dystonia</b>.");
        if (c("const") && !c("specific")) L.push("Constant strain not tied to sounds: <b>muscle tension dysphonia</b> more likely — voice therapy.");
        if (c("trem")) L.push("Rhythmic wavering: consider <b>essential voice tremor</b> (may coexist).");
        if (!L.length) L.push("Pattern unclear — laryngoscopy during connected speech and speech-language pathologist assessment.");
      }
      if (c("fam")) L.push("Family history supports dystonia/tremor spectrum.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  omnpguide(el, U) {
    el.innerHTML = `<h4>Acute double vision — nerve, red flags and imaging</h4><div class="row">${sel("nerve", "Pattern", [["3", "Ptosis, eye down & out (III)"], ["4", "Vertical diplopia, worse looking down, head tilt (IV)"], ["6", "Horizontal diplopia, cannot abduct (VI)"], ["m", "More than one nerve"]])}<label>Age (years)<input type="number" data-k="age" min="0" max="110"></label></div><div class="checks">${chk("pup", "Pupil dilated / poorly reactive")}${chk("head", "Sudden severe or 'worst' headache")}${chk("gcs", "Drowsy / falling GCS")}${chk("vrf", "Diabetes or hypertension")}${chk("pap", "Papilloedema / no venous pulsation")}${chk("pain", "Orbital pain, chemosis, facial numbness")}${chk("fat", "Fatigable / variable ptosis or diplopia")}${chk("trauma", "Recent head injury")}${chk("eschar", "Diabetic with black nasal eschar / sinusitis")}${chk("fever", "Fever, neck stiffness")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, out = U.$(".out", el), L = [];
      const n = g("nerve").value, age = parseFloat(g("age").value);
      const red = [];
      if (n === "3" && c("pup")) red.push("pupil-involving III — <b>CT/CT angiography NOW</b> (posterior communicating aneurysm, herniation)");
      if (c("head")) red.push("sudden severe headache — CT; if negative CTA/LP (aneurysm/SAH)");
      if (c("gcs")) red.push("falling consciousness — transtentorial herniation; emergency imaging");
      if (c("pap")) red.push("raised ICP — urgent imaging, then LP (IIH, tumour, meningitis)");
      if (c("pain") || n === "m") red.push("cavernous sinus/orbital apex — urgent MRI (thrombosis, fistula, tumour, Tolosa–Hunt)");
      if (c("eschar")) red.push("<b>mucormycosis — emergency MRI + ENT debridement, antifungal</b>");
      if (c("fever")) red.push("meningitis (incl. TB) — LP after imaging");
      if (red.length) L.push("<b>Red flags:</b> " + red.join("; ") + ".");
      if (c("fat")) L.push("Fatigable/variable: consider <b>myasthenia</b> (pupil always normal).");
      if (c("trauma")) L.push("Post-traumatic (common for IV): CT; prisms/patch; often recovers.");
      const iso = !red.length && !c("fat") && !c("trauma");
      if (iso) {
        if (!isNaN(age) && age >= 50 && c("vrf")) L.push("Isolated, ≥ 50 with vascular risk: likely <b>microvascular</b> (~83%) — control glucose/BP, check ESR/CRP (giant cell arteritis), review at 1–3 months; MRI if not improving, new signs or headache.");
        else L.push("Isolated but < 50 or no vascular risk: <b>MRI</b> (orbit, cavernous sinus, posterior fossa); ESR, CRP, ANA, RF; LP if indicated." + (n === "6" && !isNaN(age) && age < 16 ? " Child: post-viral VI palsy possible after ICP excluded." : ""));
      }
      L.push("Symptomatic: patch one eye or prism for diplopia.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  gazeloc(el, U) {
    el.innerHTML = `<h4>Eye movement localiser</h4><div class="row">${sel("pat", "Main finding", [["add", "One eye fails to adduct on side-gaze"], ["hor", "Both eyes cannot look to one side"], ["one", "One eye frozen horizontally; other eye only abducts"], ["up", "Both eyes cannot look up"], ["down", "Both eyes cannot look down"]])}<label>Age (years)<input type="number" data-k="age" min="1" max="110"></label></div><div class="checks">${chk("conv", "Convergence normal")}${chk("ptos", "Ptosis or dilated pupil")}${chk("bil", "Both sides affected")}${chk("acute", "Sudden onset")}${chk("lnd", "Pupils react to near better than light")}${chk("lid", "Lid retraction / setting-sun")}${chk("doll", "Doll's-eye (vestibulo-ocular) movements preserved")}${chk("alc", "Alcohol use / malnutrition")}${chk("fat", "Fatigable / variable")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, out = U.$(".out", el), L = [];
      const p = g("pat").value, age = parseFloat(g("age").value);
      if (c("acute")) L.push("<b>Sudden onset: treat as stroke — stroke pathway now.</b>");
      if (p === "add") {
        if (c("ptos") || !c("conv")) L.push("Adduction also impaired on convergence / ptosis / pupil: <b>third nerve palsy</b> — see ocular motor palsies (pupil involvement = urgent CTA).");
        else L.push("Adduction lost on side-gaze, spared on convergence: <b>internuclear ophthalmoplegia (MLF)</b> on the side of the weak eye.");
        if (c("conv") && !c("ptos")) L.push(c("bil") || (!isNaN(age) && age < 45) ? "Young/bilateral: think <b>multiple sclerosis</b> — MRI brain/spine." : "Older/unilateral: think <b>brain-stem stroke</b>.");
      }
      if (p === "hor") L.push("Conjugate horizontal palsy: <b>pontine lesion</b> (PPRF/VI nucleus) on the side the eyes cannot look toward — usually stroke. (Frontal lesions push eyes toward the lesion.)");
      if (p === "one") L.push("<b>One-and-a-half syndrome</b> (PPRF + MLF same side) — MS, infarct, haemorrhage, tumour; MRI.");
      if (p === "up") L.push("Upgaze palsy: <b>dorsal midbrain</b>" + (c("lnd") || c("lid") ? " — Parinaud syndrome; MRI for pineal tumour/hydrocephalus." : "; mild upgaze limitation can be normal ageing."));
      if (p === "down") L.push("Downgaze palsy" + (c("doll") ? " with preserved doll's-eye: supranuclear — <b>progressive supranuclear palsy</b>." : ": midbrain lesion — MRI."));
      if (c("alc")) L.push("<b>Give thiamine</b> — Wernicke encephalopathy can cause INO/gaze palsies.");
      if (c("fat")) L.push("Fatigable: exclude <b>myasthenia</b> (can mimic INO).");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }

  });
})();
