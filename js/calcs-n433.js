/* N-433 calculators: alexcalc, vwmcalc, mlccalc, pmdcal, hypercalc2 */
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
    alexcalc(el, U) {
      build(el, U, "Alexander disease", [["age", "Age (years)", "e.g. 8"]], [["ocf", "Macrocephaly"], ["sz", "Seizures"], ["bulb", "Swallowing difficulty, vomiting or slurred speech"], ["front", "Frontal-predominant white matter change on MRI"], ["tad", "Marked medullary or upper cervical cord atrophy"], ["gfap", "Pathogenic GFAP variant confirmed"]], (v, g) => {
        const a = v("age"), L = [];
        if (!n(a) || a < 0 || a > 95) return null;
        L.push(a < 2 ? "Infantile phenotype (under 2 years): expect macrocephaly, regression and refractory seizures." : a <= 12 ? "Juvenile phenotype (2–12 years): bulbar and pseudobulbar signs with relatively preserved cognition — often mistaken for brainstem tumour." : "Adult phenotype (over 12): bulbar signs, ataxia and autonomic features, often mistaken for multiple sclerosis or motor neurone disease.");
        let c = 0; if (g("ocf")) c++; if (g("front")) c++; if (g("tad")) c++; if (g("bulb")) c++;
        if (g("gfap")) L.push("GFAP variant confirmed: no biopsy is needed; most cases are de novo, so counsel accordingly.");
        else if (c >= 2) L.push(c + " supportive features: send GFAP sequencing rather than proceeding to brain biopsy.");
        else L.push("Few supportive features: review the MRI for frontal white matter change and brainstem proportions before testing.");
        if (g("tad")) L.push("Tadpole-like medullary atrophy is the distinctive adult sign.");
        if (g("sz")) L.push("Seizures: antiseizure medicines, with specialist input if refractory.");
        if (g("bulb")) L.push("Bulbar involvement: swallow assessment and early gastrostomy discussion; chest physiotherapy.");
        if (a > 12) L.push("Adults: assess for sleep apnoea and autonomic symptoms including orthostatic hypotension.");
        L.push("Supportive multidisciplinary care: physiotherapy, occupational therapy, nutrition and communication support.");
        return L;
      });
    },
    vwmcalc(el, U) {
      build(el, U, "Vanishing white matter", [["age", "Age (years)", "e.g. 5"], ["ep", "Number of deterioration episodes", "e.g. 2"], ["temp", "Current temperature (°C)", "e.g. 38.5"]], [["trig", "Last decline followed fever, infection or head trauma"], ["mri", "White matter with CSF-like signal on FLAIR"], ["sz", "Seizures"], ["sport", "Playing contact sports or cycling without a helmet"], ["ov", "Female with absent or irregular periods"], ["plan", "Family has a written fever plan"]], (v, g) => {
        const a = v("age"), e = v("ep"), t = v("temp"), L = [];
        if (!n(a) || a < 0 || a > 90 || !n(e) || e < 0 || e > 50 || !n(t) || t < 30 || t > 43) return null;
        if (t >= 38) L.push("Temperature " + t + " °C: treat the fever now with antipyretics and fluids, and look for a treatable infection — each febrile episode can cost function permanently.");
        if (g("trig") && g("mri")) L.push("Stress-triggered decline with CSF-like white matter on FLAIR: send EIF2B1–EIF2B5 sequencing.");
        else if (g("mri")) L.push("Characteristic imaging: send EIF2B1–EIF2B5 sequencing.");
        else L.push("Request MRI with FLAIR and look for white matter taking the signal of cerebrospinal fluid.");
        if (e >= 2) L.push(e + " episodes recorded: the stepwise pattern is the clinical hallmark; function lost in an episode does not fully return.");
        if (g("sport")) L.push("Stop contact sports; use a helmet for cycling — minor head trauma can trigger deterioration.");
        if (g("sz")) L.push("Seizures: antiseizure medicines; epilepsy is usually mild.");
        if (g("ov")) L.push("Ovarian failure (ovarioleukodystrophy): check gonadotrophins and discuss hormone replacement.");
        L.push(g("plan") ? "Fever plan in place — review it at every visit." : "Give the family a written plan: antipyretics at the first sign of fever, early medical review, and what to watch for after a head knock.");
        L.push("Physiotherapy, spasticity treatment and school planning.");
        return L;
      });
    },
    mlccalc(el, U) {
      build(el, U, "Megalencephalic leukoencephalopathy", [["age", "Age (years)", "e.g. 2"], ["ocf", "Head circumference centile", "e.g. 99"]], [["norm", "Early development normal"], ["cyst", "Anterior temporal cysts on MRI"], ["swell", "Diffusely swollen white matter on MRI"], ["sz", "Seizures"], ["trauma", "Deterioration or seizure after minor head injury"], ["fam", "Consanguinity or affected relative"]], (v, g) => {
        const a = v("age"), o = v("ocf"), L = [];
        if (!n(a) || a < 0 || a > 80 || !n(o) || o < 0 || o > 100) return null;
        if (o >= 97 && g("norm")) L.push("Head circumference on the " + o + "th centile in a normally developing child: this mismatch is the classic presentation — arrange MRI rather than reassuring.");
        else if (o >= 97) L.push("Head circumference on the " + o + "th centile: image to separate this from hydrocephalus and benign familial macrocephaly.");
        else L.push("Head circumference on the " + o + "th centile: marked macrocephaly is usual in this condition, so reconsider the diagnosis if it is not present.");
        if (g("cyst") && g("swell")) L.push("Swollen white matter with anterior temporal cysts: sequence MLC1 and GLIALCAM (HEPACAM); about 5% have neither.");
        if (g("sz")) L.push("Seizures: antiseizure medicines — epilepsy usually responds well.");
        if (g("trauma")) L.push("Deterioration after minor head injury: advise head protection and avoid contact sports.");
        if (g("fam")) L.push("Consanguinity or family history: carrier counselling, and distinguish the recessive classic disease from the dominant remitting form, whose outlook is much better.");
        if (a >= 10) L.push("Expect slow decline with ataxia and spasticity; walking is often retained into the teens or later.");
        L.push("No specific treatment: physiotherapy, school support and accurate counselling.");
        return L;
      });
    },
    pmdcal(el, U) {
      build(el, U, "PLP1 disorders", [["age", "Age (years)", "e.g. 3"]], [["nys", "Pendular nystagmus"], ["tit", "Head titubation"], ["sit", "Cannot sit unsupported"], ["dup", "PLP1 duplication found"], ["seq", "PLP1 sequencing normal"], ["scol", "Scoliosis or hip problems"]], (v, g) => {
        const a = v("age"), L = [];
        if (!n(a) || a < 0 || a > 90) return null;
        if (g("nys") || g("tit")) L.push("Pendular nystagmus and head titubation in infancy are the earliest signs — arrange MRI and PLP1 testing.");
        if (g("dup")) L.push("PLP1 duplication confirmed: this is the commonest cause, found in 50–70% of Pelizaeus–Merzbacher disease.");
        else if (g("seq")) L.push("Sequencing normal does NOT exclude the diagnosis: request duplication testing by MLPA or array.");
        else L.push("Order PLP1 testing that includes copy number analysis, not sequencing alone.");
        L.push(g("sit") ? "Not sitting unsupported: classic or connatal form — focus on posture, feeding, chest care and communication aids." : "Better motor function suggests the milder end of the continuum, towards spastic paraplegia type 2, which is compatible with a normal lifespan.");
        if (g("scol")) L.push("Scoliosis or hip problems: orthopaedic referral and seating assessment now.");
        if (a >= 2) L.push("Assume comprehension exceeds expression — provide communication aids.");
        L.push("Offer carrier testing to the mother and sisters; inheritance is X-linked.");
        return L;
      });
    },
    hypercalc2(el, U) {
      build(el, U, "Hyperekplexia", [["age", "Age (weeks)", "e.g. 3"], ["wt", "Weight (kg)", "e.g. 3.5"]], [["stiff", "Stiff when awake, relaxed in sleep"], ["nose", "Startle provoked by tapping the nose"], ["apn", "Apnoea or cyanosis during spasms"], ["eeg", "EEG normal during an episode"], ["cz", "On clonazepam"], ["sed", "Too sedated to feed"]], (v, g) => {
        const a = v("age"), w = v("wt"), L = [];
        if (!n(a) || a < 0 || a > 5000 || !n(w) || w <= 0 || w > 120) return null;
        if (g("apn")) L.push("Apnoeic spasms: perform the Vigevano manoeuvre at once — flex the head and legs towards the trunk — and support breathing. Teach every carer to do this before discharge.");
        let s = 0; if (g("stiff")) s++; if (g("nose")) s++; if (g("eeg")) s++;
        L.push(s >= 2 ? s + " of 3 key features present (stiffness relieved by sleep, nose-tap startle, normal EEG in an episode): this is hyperekplexia, not neonatal seizures or tetanus." : "Test the nose tap and observe the baby asleep; record an EEG during an episode before treating as epilepsy.");
        L.push(g("cz") ? "On clonazepam: it is first line and most patients respond well, although stiffness may persist." : "Start clonazepam, increasing slowly.");
        if (g("sed")) L.push("Too sedated to feed: reduce the dose; lower doses of two benzodiazepines have been used successfully instead of pushing one.");
        if (a <= 26) L.push("Under 6 months: home apnoea monitoring and resuscitation training for the family; risk of sudden death is highest now.");
        else L.push("Beyond infancy: stiffness usually improves, leaving excessive startle and falls without loss of consciousness — advise head protection.");
        L.push("Send GLRA1, GLRB and SLC6A5 testing; about 40% have no genetic finding, which does not exclude the diagnosis.");
        return L;
      });
    }
  });
})();
