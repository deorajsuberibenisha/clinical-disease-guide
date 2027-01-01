/* N-446 calculators: pthscalc, mwscalc, smscalc, sotoscalc, csscalc */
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
    pthscalc(el, U) {
      build(el, U, "Pitt-Hopkins syndrome", [["age", "Age (years)", "e.g. 5"], ["words", "Number of spoken words", "e.g. 2"]], [["awake", "Breathing episodes only while awake"], ["face", "Wide mouth with thick tented upper lip"], ["happy", "Happy sociable disposition with hand stereotypies"], ["constip", "Severe constipation"], ["tested", "MECP2 and UBE3A already normal"], ["aids", "Communication aids in use"]], (v, g) => {
        const a = v("age"), w = v("words"), L = [];
        if (!n(a) || a < 0 || a > 120 || !n(w) || w < 0 || w > 2000) return null;
        if (g("awake")) L.push("Breathing episodes ONLY while awake: this is the key observation. Deep rapid breathing followed by apnoea and cyanosis that never occurs in sleep is a brainstem and behavioural phenomenon, not a seizure or cardiac event. Stop the escalating work-up, document recovery with oximetry, and give the family a written explanation for school and the emergency department.");
        else L.push("If episodes also occur in sleep, reconsider seizures, cardiac disease and obstructive apnoea.");
        if (g("face")) L.push("A wide mouth with a thick tented upper lip, broad nasal bridge with a fleshy flared tip, deep-set eyes and cupped ears is the gestalt, which becomes clearer with age.");
        if (w <= 5) L.push("Only " + w + " spoken words: absent or near-absent speech is almost universal. " + (g("aids") ? "Communication aids in use — continue and expand them." : "INTRODUCE alternative communication NOW rather than waiting for words."));
        if (g("happy")) L.push("A happy sociable child with hand stereotypies invites a mistaken diagnosis of Rett or Angelman syndrome.");
        if (g("tested")) L.push("MECP2 and UBE3A normal: proceed to TCF4 sequencing and 18q21.2 deletion analysis, and consider a karyotype if those are normal with strong suspicion.");
        else L.push("Send TCF4 sequencing and 18q21.2 deletion analysis; there are no generally accepted clinical diagnostic criteria.");
        if (g("constip")) L.push("Severe constipation: treat long term and consider Hirschsprung disease if intractable.");
        L.push("Also manage seizures, severe myopia, scoliosis and ankle instability routinely, with physical, occupational and speech therapy.");
        return L;
      });
    },
    mwscalc(el, U) {
      build(el, U, "Mowat-Wilson syndrome", [["age", "Age (years)", "e.g. 3"]], [["ears", "Uplifted fleshy earlobes with a central depression"], ["meconium", "Delayed meconium or abdominal distension"], ["seiz", "Seizures"], ["echo", "Echocardiogram done"], ["renal", "Renal ultrasound done"], ["mri", "MRI brain done"]], (v, g) => {
        const a = v("age"), L = [];
        if (!n(a) || a < 0 || a > 120) return null;
        if (g("ears")) L.push("Uplifted fleshy earlobes with a central depression are nearly pathognomonic: with a broad prominent forehead, hypertelorism, a saddle nose with a rounded fleshy tip and a pointed chin, a photograph often makes the diagnosis before any test.");
        if (g("meconium")) L.push("URGENT: delayed meconium or abdominal distension in a newborn with this face needs investigation for Hirschsprung disease now — enterocolitis and obstruction kill these babies.");
        else L.push("Constipation is present in almost all, whether or not Hirschsprung disease is confirmed, and can cause obstruction and megacolon: plan long-term bowel management.");
        if (a >= 1 && a <= 5) L.push("Aged " + a + " years: this is the usual age of seizure onset, with febrile then afebrile focal and atypical absence seizures in about 70-75%.");
        if (g("seiz")) L.push("Seizures present: they respond reasonably well to standard drugs including valproate and levetiracetam, and the pattern often eases in later childhood.");
        L.push(g("echo") ? "Echocardiogram done: patent ductus arteriosus, pulmonary stenosis and septal defects are the usual lesions." : "ARRANGE AN ECHOCARDIOGRAM: congenital heart disease is common.");
        L.push(g("renal") ? "Renal ultrasound done." : "Arrange a renal ultrasound for genitourinary anomalies.");
        L.push(g("mri") ? "MRI done: agenesis of the corpus callosum is present in a large minority." : "Consider MRI brain; the microcephaly here is usually acquired.");
        L.push("Confirm with ZEB2 sequencing and deletion analysis. Start educational intervention and speech therapy in infancy, with alternative communication for near-absent speech.");
        return L;
      });
    },
    smscalc(el, U) {
      build(el, U, "Smith-Magenis syndrome", [["age", "Age (years)", "e.g. 7"], ["wake", "Hours awake at night", "e.g. 3"]], [["daysleep", "Sleepy in the afternoon"], ["hug", "Self-hugging when excited"], ["nails", "Pulls out own nails"], ["selfharm", "Head banging or skin picking"], ["pain", "Injuries noticed late or reduced pain response"], ["sleeptx", "Already on sleep treatment"]], (v, g) => {
        const a = v("age"), w = v("wake"), L = [];
        if (!n(a) || a < 0 || a > 120 || !n(w) || w < 0 || w > 24) return null;
        if (g("daysleep") && w > 0) L.push("Afternoon sleepiness with " + w + " hours awake at night is the SHAPE that matters: melatonin peaks in the middle of the day instead of at night in over 90% of cases, so this is a rhythm problem, not simple insomnia.");
        else L.push("Ask specifically about the shape of the sleep problem: afternoon sleepiness with night-time wakefulness is what points here.");
        if (g("hug") || g("nails")) L.push("Self-hugging or pulling out one's own nails is a remarkably specific behavioural signature, alongside inserting objects into body orifices, and recognising it is often what leads to the diagnosis.");
        if (g("selfharm")) L.push("Head banging and skin picking are common and are made worse by sleep loss — treat the sleep, not just the behaviour.");
        L.push(g("sleeptx") ? "On sleep treatment: the usual approach is evening melatonin together with a morning beta-1 adrenergic blocker such as acebutolol to suppress the daytime peak; tasimelteon has also been used. Evidence is limited." : "TREAT SLEEP FIRST: evening melatonin with a morning beta-1 blocker to suppress the daytime melatonin peak. Sleep is the lever that moves behaviour.");
        L.push("Add behavioural therapy and environmental structure; reserve psychotropic drugs for specific targets with explicit monitoring.");
        if (g("pain")) L.push("Reduced pain sensation from peripheral neuropathy hides injury: examine carefully and image readily for unexplained limp or swelling.");
        L.push("Test with chromosomal microarray for a 17p11.2 deletion, found in about nine in ten, then RAI1 sequencing.");
        L.push("Surveillance: echocardiogram, renal ultrasound, thyroid function, lipids, ophthalmology including retinal assessment, audiology and spine radiographs.");
        if (a >= 16) L.push("Aged " + a + " years: obesity and hypercholesterolaemia become prominent.");
        return L;
      });
    },
    sotoscalc(el, U) {
      build(el, U, "Sotos syndrome", [["htz", "Height Z score", "e.g. 2.5"], ["ofcz", "Head circumference Z score", "e.g. 3"], ["age", "Age (years)", "e.g. 4"]], [["face", "Long narrow face with bossed forehead"], ["learn", "Learning difficulty"], ["vent", "Ventriculomegaly on MRI"], ["shunt", "Shunt being considered"], ["nsd1", "NSD1 variant or deletion found"], ["worry", "Family worried about gigantism"]], (v, g) => {
        const h = v("htz"), o = v("ofcz"), a = v("age"), L = [];
        if (!n(h) || h < -10 || h > 10 || !n(o) || o < -10 || o > 10 || !n(a) || a < 0 || a > 120) return null;
        L.push("Height Z " + h + " with head circumference Z " + o + " at " + a + " years.");
        if (g("face") && g("learn") && h > 1.5) L.push("Characteristic facial gestalt, learning difficulty and overgrowth together make the clinical diagnosis: a long narrow face with a high bossed forehead, sparse frontotemporal hair, downslanting palpebral fissures, a long chin and flushed cheeks.");
        if (g("vent")) L.push("Ventriculomegaly on MRI is seen in most children here and is BENIGN: it is not hydrocephalus.");
        if (g("shunt")) L.push("SHUNT BEING CONSIDERED: do not shunt on imaging alone. Correlate with clinical findings — shunting benign ventriculomegaly is a real and repeated harm in this syndrome.");
        if (g("worry") || h > 2) L.push("Reassure the family: children are long and heavy at birth with advanced bone age and grow fast in early childhood, but final adult height is often within or only slightly above the normal range. The macrocephaly persists and is harmless.");
        L.push(g("nsd1") ? "NSD1 variant or deletion confirmed: over 95% are de novo, and the risk to offspring of an affected individual is 50%." : "Send NSD1 sequencing and deletion analysis; if negative, proceed to a wider overgrowth panel including EZH2, NFIX and DNMT3A. A variant of uncertain significance neither establishes nor excludes the diagnosis.");
        L.push("At diagnosis: echocardiogram and renal ultrasound. Then annual growth, spine, development and behaviour review; seizures affect about a quarter.");
        L.push("Tumour risk, of sacrococcygeal teratoma and neuroblastoma, is only slightly above background and does not justify intensive surveillance — say so clearly to families who have read otherwise.");
        if (a < 2) L.push("Under 2 years: expect jaundice, hypotonia, poor feeding and hypoglycaemia, which are common and misleading.");
        return L;
      });
    },
    csscalc(el, U) {
      build(el, U, "Coffin-Siris syndrome", [["age", "Age (years)", "e.g. 4"]], [["nail", "Hypoplastic or absent fifth fingernail"], ["coarse", "Coarse face with hypertrichosis and sparse scalp hair"], ["hypo", "Hypotonia with joint laxity"], ["feed", "Feeding difficulty, reflux or aspiration"], ["snore", "Snoring or daytime sleepiness"], ["panel", "Gene panel negative"]], (v, g) => {
        const a = v("age"), L = [];
        if (!n(a) || a < 0 || a > 120) return null;
        if (g("nail")) L.push("A hypoplastic or absent fifth fingernail, sometimes with a short terminal phalanx, is the sign that gives this syndrome its identity — easy to see and easy to overlook. Examine the fifth fingernails of every child with unexplained intellectual disability.");
        else L.push("Examine the fifth fingernails: a small or absent nail is the classic clue.");
        if (g("coarse")) L.push("Coarse face with a wide mouth, thick lips, broad nasal bridge, long lashes and thick eyebrows, with generalised hypertrichosis and sparse scalp hair, completes the picture.");
        if (g("hypo")) L.push("Marked hypotonia with joint laxity is usual.");
        if (g("feed")) L.push("Feeding difficulty with reflux and aspiration is what actually harms these children: arrange swallow assessment and early feeding support, with nutritional supplementation or gastrostomy where needed.");
        if (g("snore")) L.push("Snoring or daytime sleepiness: arrange a sleep study. Obstructive sleep apnoea is frequent and easily missed.");
        else L.push("Ask about snoring at every visit.");
        L.push(g("panel") ? "Gene panel negative: this does NOT exclude the diagnosis. Many cases have no identified genetic cause, so the clinical diagnosis stands on the phenotype. Consider exome sequencing." : "Send ARID1B sequencing, the commonest known cause, or a BAF-complex panel including ARID1A, ARID2, DPF2, PHF6, SMARCA2, SMARCA4, SMARCB1, SMARCE1 and SOX11.");
        L.push("Baseline: echocardiogram, hearing and vision assessment, MRI brain for corpus callosum and posterior fossa malformations.");
        L.push("Counsel that almost all cases are de novo, with low but non-zero recurrence risk from germline mosaicism, and that outcome depends on feeding, respiratory and developmental support.");
        if (a < 2) L.push("Under 2 years: feeding, aspiration and infection dominate care.");
        return L;
      });
    }
  });
})();
