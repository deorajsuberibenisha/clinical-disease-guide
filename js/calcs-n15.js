/* New-disease batch N-15 calculators (4 Dec 2026, session f75a768b). File: js/calcs-n15.js
   chikphase: WHO fact sheet + Brazil 2020 guideline (PMC7405653) phase-based joint pain plan. */
(function () {
  const sel = (k, t, o) => `<label>${t}<select data-k="${k}">${o.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>`;
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

  chikphase(el, U) {
    el.innerHTML = `<h4>Chikungunya: phase and joint-pain plan (WHO; Brazil 2020 guideline)</h4><div class="row"><label>Days since onset<input type="number" data-k="d" placeholder="e.g. 3"></label><label>Weight kg<input type="number" step="any" data-k="wt" placeholder="e.g. 60"></label></div><div class="checks" style="margin-top:8px">${chk("den", "Dengue excluded (NS1/IgM, platelets, haematocrit)")}${chk("inf", "Inflammatory: joint swelling, tenosynovitis")}${chk("many", "More than 5 joints or moderate–severe")}${chk("ci", "NSAID contraindicated (ulcer, kidney, pregnancy late)")}${chk("risk", "Newborn, elderly with comorbidity, or warning signs")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, d = U.num(g("d")), wt = U.num(g("wt")), out = U.$(".out", el);
      const L = [];
      if (c("risk")) L.push("<b>High-risk patient</b>: admit and monitor.");
      if (!(d > 0)) L.push("Enter days since onset.");
      else if (d <= 14) {
        L.push("<b>Acute phase</b>: paracetamol, fluids, rest; RT-PCR in week 1; test dengue, malaria, scrub typhus.");
        L.push(c("den") ? "Dengue excluded — NSAIDs may be considered if paracetamol fails; no steroids in the acute phase." : "<b>No NSAIDs or aspirin until dengue is ruled out.</b>");
      } else if (d <= 90) {
        if (c("inf")) { const p = wt > 0 ? Math.min(40, Math.round(wt * 0.5 / 2.5) * 2.5) : null; L.push(`<b>Post-acute inflammatory</b>: prednisolone 0.5 mg/kg/day (max 40 mg)${p ? ` = <b>${p} mg/day</b>` : ""} for 4 weeks, then reduce by a quarter of the dose every 7 days (8 weeks total); never stop abruptly.`); }
        else L.push(c("ci") ? "<b>Post-acute non-inflammatory</b>: analgesics ± weak opioid for 4 weeks." : "<b>Post-acute non-inflammatory</b>: NSAID for 10 days; continue up to 4 weeks if helpful, then taper.");
      } else {
        L.push(c("inf") ? (c("many") ? "<b>Chronic inflammatory (&gt;5 joints / severe)</b>: methotrexate; review at 8 weeks; continue 6 months if responding; rheumatology if failing." : "<b>Chronic inflammatory (milder)</b>: hydroxychloroquine; review at 8 weeks; switch to methotrexate if no response.") : "<b>Chronic non-inflammatory</b>: analgesics, physiotherapy; reconsider other causes.");
      }
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  insomniacheck(el, U) {
    el.innerHTML = `<h4>Insomnia: type, red flags and CBT-I sleep window (AASM 2017/2021; DSM-5 and sleep-restriction details standard)</h4><div class="row"><label>Nights/week affected<input type="number" data-k="n" placeholder="e.g. 5"></label><label>Duration (months)<input type="number" step="any" data-k="m" placeholder="e.g. 8"></label><label>Average actual sleep (h)<input type="number" step="any" data-k="sl" placeholder="e.g. 5.5"></label><label>Time in bed (h)<input type="number" step="any" data-k="tib" placeholder="e.g. 9"></label><label>Desired wake time (24 h, e.g. 6.5 = 6:30)<input type="number" step="any" data-k="wake" placeholder="6.5"></label></div><div class="checks" style="margin-top:8px">${chk("day", "Daytime impairment")}${chk("osa", "Loud snoring / witnessed apnoeas")}${chk("mood", "Low mood / anxiety / suicidal thoughts")}${chk("alc", "Alcohol, ara, drugs or heavy caffeine")}${chk("rls", "Urge to move legs at night")}${chk("old", "Age 65+ or falls")}${chk("bzd", "Already on nightly benzodiazepine")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, n = U.num(g("n")), m = U.num(g("m")), sl = U.num(g("sl")), tib = U.num(g("tib")), wake = U.num(g("wake")), out = U.$(".out", el);
      const L = [];
      if (n > 0 && m > 0) L.push(n >= 3 && m >= 3 && c("day") ? "<b>Chronic insomnia disorder</b> pattern (≥3 nights/week, ≥3 months, daytime impairment)." : "Short-term or sub-threshold insomnia: treat triggers; brief behavioural advice; review.");
      if (c("osa")) L.push("Possible <b>sleep apnoea</b>: avoid sedatives; refer for sleep assessment.");
      if (c("mood")) L.push("Screen and treat <b>depression/anxiety</b>; urgent assessment if suicidal thoughts.");
      if (c("alc")) L.push("Address alcohol/substances/caffeine — common perpetuating causes.");
      if (c("rls")) L.push("Restless legs: check ferritin; treat.");
      if (sl > 0 && tib > 0) {
        const eff = Math.round(sl / tib * 100), win = Math.max(5, sl);
        L.push(`Sleep efficiency ≈ <b>${eff}%</b>. Sleep restriction: time in bed ≈ <b>${win.toFixed(1)} h</b> (not &lt;5 h)` + (wake > 0 ? ` — bedtime about <b>${(()=>{const b=(((wake - win) % 24) + 24) % 24;const h=Math.floor(b),mm=Math.round((b-h)*60);return String(h).padStart(2,"0")+":"+String(mm%60).padStart(2,"0")})()}</b> with fixed wake at ${wake}` : "") + "; extend by 15–30 min when efficiency is high for a week.");
      }
      L.push("CBT-I: stimulus control (bed only for sleep, get up if awake ~20 min, fixed wake time, no naps), sleep restriction, relaxation. Sleep hygiene alone is not enough.");
      if (c("bzd")) L.push("Long-term benzodiazepine: plan a slow taper alongside CBT-I; do not stop abruptly.");
      else L.push(c("old") ? "Older/falls: avoid benzodiazepines." : "If a hypnotic is used: shortest course, lowest dose; avoid trazodone, antihistamines, melatonin for chronic insomnia (AASM).");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  adhdasd(el, U) {
    el.innerHTML = `<h4>ADHD / autism: refer and first steps (NICE NG87, CG128; sign lists standard)</h4><div class="row"><label>Age (years)<input type="number" step="any" data-k="age" placeholder="e.g. 2.5"></label></div><div class="checks" style="margin-top:8px">${chk("reg", "Loss of language, social or motor skills")}${chk("sp", "Delayed or absent speech")}${chk("name", "Not responding to name / little eye contact")}${chk("point", "No pointing, sharing or pretend play")}${chk("rep", "Repetitive movements, insistence on sameness")}${chk("hyp", "Hyperactive / impulsive")}${chk("ina", "Inattentive, distractible")}${chk("two", "Problems in 2+ settings (home, school)")}${chk("imp", "At least moderate impairment")}${chk("hear", "Hearing tested normal")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, age = U.num(g("age")), out = U.$(".out", el);
      const L = [];
      if (c("reg")) L.push(age > 0 && age < 3 ? "<b>Regression under 3</b>: refer to the autism/child development team." : "<b>Regression</b>: refer urgently — under 3 with language/social regression → autism team; language regression over 3 or any motor regression → paediatrician/neurologist.");
      const asd = ["sp", "name", "point", "rep"].filter(c).length;
      if (asd >= 1) L.push(`Autism features (${asd}): ${c("hear") ? "" : "<b>check hearing</b> and vision; "}developmental assessment; refer to the autism/child development team; start parent communication guidance now.`);
      if (c("hyp") || c("ina")) {
        if (c("two") && c("imp")) L.push("ADHD features in 2+ settings with impairment: refer for specialist diagnosis (not on rating scales alone); school adjustments now.");
        else L.push("ADHD features: gather reports from home and school (Conners/SDQ as aids); diagnosis needs ≥2 settings and at least moderate impairment.");
        if (age > 0 && age < 5) L.push("Under 5: ADHD-focused <b>parent training first</b>; no medication without a second specialist opinion.");
        else if (age >= 5) L.push("5 and over: medicine (methylphenidate first line) only via specialist if impairment persists after environmental changes.");
      }
      if (!L.length) L.push("Tick the concerns present.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  stingcheck(el, U) {
    el.innerHTML = `<h4>Sting: allergy, toxicity or local? (Merck 2025; toxicity monitoring standard)</h4><div class="row"><label>Weight kg<input type="number" step="any" data-k="wt" placeholder="e.g. 25"></label><label>Number of stings<input type="number" data-k="n" placeholder="e.g. 60"></label></div><div class="checks" style="margin-top:8px">${chk("ana", "Hives elsewhere, lip/throat swelling, wheeze, low BP, collapse")}${chk("mouth", "Sting inside mouth/throat")}${chk("dark", "Dark/cola urine, vomiting, reduced urine")}${chk("big", "Swelling spreading over the limb")}${chk("late", "Redness/pain starting 1–2 days later, fever")}${chk("hx", "Previous anaphylaxis to stings")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, wt = U.num(g("wt")), n = U.num(g("n")), out = U.$(".out", el);
      const L = [];
      if (c("ana")) L.push(`<b>Anaphylaxis</b>: IM adrenaline now${wt > 0 ? ` (0.01 mg/kg = <b>${Math.min(0.5, Math.round(wt * 0.01 * 100) / 100)} mg</b>, max 0.5 mg)` : ""}, repeat every 5 min if needed; lie flat, fluids, oxygen — see Anaphylaxis page.`);
      if (c("mouth")) L.push("Sting in mouth/throat: observe airway closely; ice, antihistamine; adrenaline if swelling progresses.");
      if (n > 0 && wt > 0) { const per = n / wt; L.push(`${n} stings = <b>${per.toFixed(1)} stings/kg</b> (unsensitised tolerance ~22/kg; ~500 stings can kill a child). Multiple stings — especially in a child — warrant admission and monitoring (CK, creatinine, K, urine), as toxicity can be delayed.`); }
      if (c("dark")) L.push("<b>Venom toxicity signs</b>: admit and observe; IV fluids for good urine output; CK, creatinine, potassium, Hb, urine blood/myoglobin, ECG; treat AKI/hyperkalaemia.");
      if (c("big")) L.push("Spreading limb swelling: large local reaction — elevate, antihistamine, analgesia; not an indication for antibiotics.");
      if (c("late")) L.push("Late redness with fever: secondary cellulitis — antibiotics.");
      if (!c("ana")) L.push("Local care: scrape out bee stingers, ice, oral antihistamine, ibuprofen or paracetamol.");
      if (c("hx") || c("ana")) L.push("Prevention: adrenaline kit if obtainable, written plan, alert bracelet, referral for venom immunotherapy.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  hearcheck(el, U) {
    el.innerHTML = `<h4>Hearing loss: how urgent? (NICE NG98)</h4><div class="row">${sel("on", "Onset", [["g", "Gradual"], ["s", "Sudden (over ≤3 days)"], ["r", "Rapidly worsening over 4–90 days"]])}<label>Days since onset<input type="number" data-k="d" placeholder="e.g. 2"></label></div><div class="checks" style="margin-top:8px">${chk("wax", "Wax / otitis externa / otitis media explains it")}${chk("uni", "Unilateral or asymmetric")}${chk("face", "Facial droop or altered sensation same side")}${chk("imm", "Immunocompromised with ear pain + discharge not settling in 72 h")}${chk("vert", "Vertigo (unresolved or recurrent)")}${chk("tin", "Tinnitus: one-sided, pulsatile or changed")}${chk("eff", "Middle-ear effusion without cold (adult)")}${chk("dem", "Dementia / cognitive impairment")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, on = g("on").value, d = U.num(g("d")), out = U.$(".out", el);
      const L = [];
      if (c("face")) L.push("<b>Immediate</b> (within 24 h): ENT — or <b>stroke pathway</b> if stroke suspected.");
      if (c("imm")) L.push("<b>Immediate</b> ENT referral (risk of necrotising otitis externa).");
      if (c("wax")) L.push("Treat wax/infection first, then reassess hearing; refer if loss persists.");
      else {
        if (on === "s") L.push(d > 0 && d <= 30 ? "<b>Sudden loss within 30 days</b>: ENT or emergency department <b>within 24 hours</b> (audiometry; steroid is commonly started early)." : d > 30 ? "Sudden loss more than 30 days ago: <b>urgent</b> ENT/audiovestibular referral (within 2 weeks)." : "Enter days since onset — if within 30 days, refer within 24 hours.");
        if (on === "r") L.push("Rapid worsening over 4–90 days: <b>urgent</b> referral (within 2 weeks).");
        if (on === "g") L.push("Gradual loss: audiology assessment; hearing aids/communication support.");
      }
      if (c("uni") || c("vert") || c("tin")) L.push("Unilateral/asymmetric loss, vertigo or concerning tinnitus: ENT/audiovestibular investigation; MRI of internal auditory meati if localising signs.");
      if (c("eff")) L.push("Adult middle-ear effusion without URTI: consider nasopharyngeal cancer — examine postnasal space/neck; suspected-cancer referral if concern.");
      if (c("dem")) L.push("Dementia/MCI: hearing assessment (every 2 years if not already diagnosed).");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }

  });
})();
