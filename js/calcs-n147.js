/* Calculators for batch N-147 (22 Dec 2026): paracetamolcalc, naloxonecalc, doacplan, contrastrx, crbsiplan.
   Sources as named on each page: NHS Scotland SNAP protocol (staggered/late → treat; SNAP 100 mg/kg/2 h + 200 mg/kg/10 h recalled; UK line
   100 mg/L at 4 h, US 150 recalled, half-life decay line); UK CGO opiate toxicity (400 then 800 micrograms; observe ≥ 4 h/≥ 6 h; infusion
   two-thirds rule recalled); DOAC reversal reviews (idarucizumab, andexanet, PCC 50 IU/kg; PAUSE timings recalled); ACR-derived contrast
   premedication (13-7-1 h prednisone 50 mg; IV hydrocortisone 200 mg 5 h/1 h); IDSA 2009 CRBSI (removal and durations recalled). */
(function () {
  const sel = (k, t, o) => `<label>${t}<select data-k="${k}">${o.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>`;
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  const num = (k, t, ph) => `<label>${t}<input type="number" inputmode="decimal" data-k="${k}" placeholder="${ph}"></label>`;
  const ul = L => `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
  const wire = (el, go) => { el.addEventListener("input", go); el.addEventListener("change", go); go(); };

  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

    paracetamolcalc(el, U) {
      el.innerHTML = `<h4>Paracetamol overdose: NAC decision</h4>
<div class="row">${num("wt", "Weight (kg)", "e.g. 60")}${num("mg", "Amount taken (mg)", "e.g. 12000")}${num("h", "Hours since ingestion", "e.g. 4")}${num("lvl", "Paracetamol level (mg/L)", "e.g. 120")}${sel("line", "Treatment line", [["100", "UK (100 mg/L at 4 h)"], ["150", "Rumack-Matthew (150 mg/L at 4 h)"]])}</div>
<div class="checks">${chk("stag", "Staggered overdose (over &gt; 1 h)")}${chk("unk", "Time of ingestion unknown")}${chk("alt", "ALT raised or INR &gt; 1.3")}${chk("ill", "Encephalopathy, acidosis or jaundice")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => U.$(`[data-k=${k}]`, el).value, g = k => U.$(`[data-k=${k}]`, el).checked;
        const w = parseFloat(v("wt")), mg = parseFloat(v("mg")), h = parseFloat(v("h")), l = parseFloat(v("lvl")), line = parseFloat(v("line")), L = [];
        if ((!isNaN(w) && (w < 2 || w > 300)) || (!isNaN(mg) && (mg < 0 || mg > 200000)) || (!isNaN(h) && (h < 0 || h > 200)) || (!isNaN(l) && (l < 0 || l > 2000))) { out.innerHTML = ul(["Check values."]); return; }
        const cw = isNaN(w) ? NaN : Math.min(w, 110);
        let start = false;
        if (!isNaN(w) && !isNaN(mg)) { const pk = mg / w; L.push(`Ingested ${Math.round(pk)} mg/kg${pk >= 150 ? " — <b>potentially toxic</b> (≥ 150 mg/kg)" : ""}.`); if (!isNaN(h) && h > 8 && pk >= 150) start = true; }
        if (g("stag") || g("unk")) { L.push("Staggered or unknown time: <b>start acetylcysteine now</b>; do not use the nomogram."); start = true; }
        if (g("alt") || g("ill")) { L.push("Abnormal ALT/INR or illness: <b>start acetylcysteine</b>."); start = true; }
        if (!g("stag") && !g("unk") && !isNaN(h) && !isNaN(l)) {
          if (h < 4) L.push("Level before 4 h cannot be interpreted — repeat at 4 h.");
          else if (h <= 15) {
            const thr = line * Math.pow(0.5, (h - 4) / 4);
            const above = l >= thr;
            L.push(`Line at ${h} h ≈ ${Math.round(thr)} mg/L (4-h half-life decay): level ${l} is <b>${above ? "on/above line — treat" : "below line"}</b>.`);
            if (above) start = true;
          } else L.push("&gt; 15 h: nomogram unreliable — treat if toxic dose or any detectable level/abnormal bloods.");
        }
        if (!start && !isNaN(h) && h >= 4 && h <= 8 && isNaN(l)) L.push("4–8 h: take level now; start NAC if result will not be back by 8 h.");
        if (start && !isNaN(cw)) {
          L.push(`<b>SNAP</b>: ${Math.round(cw * 100)} mg over 2 h, then ${Math.round(cw * 200)} mg over 10 h (weight capped at 110 kg; recalled — check local protocol).`);
          L.push(`Older 3-bag: ${Math.round(cw * 150)} mg/1 h, ${Math.round(cw * 50)} mg/4 h, ${Math.round(cw * 100)} mg/16 h.`);
          L.push("Near end: repeat ALT, INR, creatinine, paracetamol; continue if INR &gt; 1.3 or ALT rising.");
        }
        if (g("ill")) L.push("Check King's College criteria (pH &lt; 7.30; INR &gt; 6.5 + Cr &gt; 300 + grade 3–4 encephalopathy) — liver unit.");
        if (!L.length) L.push("Enter details.");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    naloxonecalc(el, U) {
      el.innerHTML = `<h4>Naloxone dosing</h4>
<div class="row">${sel("pt", "Patient", [["a", "Adult"], ["c", "Child"]])}${num("wt", "Weight (kg, child)", "e.g. 20")}${num("eff", "Total bolus dose that restored breathing (micrograms)", "e.g. 800")}${num("rr", "Respiratory rate", "e.g. 6")}</div>
<div class="checks">${chk("dep", "Known opioid dependence")}${chk("long", "Methadone / slow-release / long-acting opioid")}${chk("resed", "Re-sedated after initial response")}${chk("pall", "Palliative patient on regular opioids")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => U.$(`[data-k=${k}]`, el).value, g = k => U.$(`[data-k=${k}]`, el).checked;
        const w = parseFloat(v("wt")), e = parseFloat(v("eff")), rr = parseFloat(v("rr")), child = v("pt") === "c", L = [];
        if ((!isNaN(w) && (w < 1 || w > 150)) || (!isNaN(e) && (e < 0 || e > 20000)) || (!isNaN(rr) && (rr < 0 || rr > 60))) { out.innerHTML = ul(["Check values."]); return; }
        L.push("First: airway, bag-valve-mask ventilation with oxygen.");
        if (!isNaN(rr)) L.push(rr < 10 ? `RR ${rr}: give naloxone, titrate to RR &gt; 10 and good oxygenation.` : `RR ${rr}: observe; naloxone only if breathing falls or hypoxic.`);
        if (child) L.push(isNaN(w) ? "Child: enter weight." : `Child: 10 micrograms/kg = ${Math.round(w * 10)} micrograms IV/IM; repeat; up to 100 micrograms/kg (${Math.min(2000, Math.round(w * 100))} micrograms) in severe cases (recalled).`);
        else if (g("pall")) L.push("Palliative: 20–40 microgram IV increments to restore breathing only — preserve analgesia.");
        else if (g("dep")) L.push("Dependent user: 40–100 microgram IV increments every 2 min to avoid precipitated withdrawal.");
        else L.push("Adult: 400 micrograms IV (or IM/IN), then 800 micrograms if no response after 60 s; repeat up to ~2–4 mg (CGO).");
        if (!isNaN(e) && e > 0 && (g("resed") || g("long"))) L.push(`Infusion: two-thirds of effective dose per hour ≈ <b>${Math.round(e * 2 / 3)} micrograms/h</b> (recalled); titrate.`);
        L.push(g("long") ? "Long-acting opioid: observe at least 12–24 h; infusion likely." : "Observe ≥ 4 h after last dose (or infusion stop) and ≥ 6 h after opioid use.");
        L.push("Check paracetamol level if combination product; offer take-home naloxone and drug services.");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    doacplan(el, U) {
      el.innerHTML = `<h4>DOAC: procedure or bleeding plan</h4>
<div class="row">${sel("d", "Drug", [["api", "Apixaban"], ["riv", "Rivaroxaban"], ["edo", "Edoxaban"], ["dab", "Dabigatran"]])}${sel("sit", "Situation", [["low", "Procedure — low/moderate bleed risk"], ["high", "Procedure — high bleed risk / neuraxial"], ["bleed", "Major bleeding"]])}${num("age", "Age", "e.g. 78")}${num("wt", "Weight (kg)", "e.g. 65")}${num("cr", "Creatinine (µmol/L)", "e.g. 110")}${sel("sex", "Sex", [["m", "Male"], ["f", "Female"]])}${num("last", "Hours since last dose (bleeding)", "e.g. 6")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => U.$(`[data-k=${k}]`, el).value, d = v("d"), s = v("sit");
        const a = parseFloat(v("age")), w = parseFloat(v("wt")), cr = parseFloat(v("cr")), last = parseFloat(v("last")), L = [];
        if ((!isNaN(a) && (a < 18 || a > 110)) || (!isNaN(w) && (w < 25 || w > 300)) || (!isNaN(cr) && (cr < 20 || cr > 2000)) || (!isNaN(last) && (last < 0 || last > 240))) { out.innerHTML = ul(["Check values."]); return; }
        let crcl = NaN;
        if (!isNaN(a) && !isNaN(w) && !isNaN(cr)) { crcl = (140 - a) * w * (v("sex") === "f" ? 1.04 : 1.23) / cr; L.push(`CrCl (Cockcroft-Gault) ≈ <b>${Math.round(crcl)} mL/min</b>.`); }
        if (d === "api" && !isNaN(a) && !isNaN(w) && !isNaN(cr)) { const n = (a >= 80) + (w <= 60) + (cr >= 133); L.push(`Apixaban AF dose: ${n >= 2 ? "<b>2.5 mg twice daily</b> (1 × 2.5 mg tablet each dose)" : "5 mg twice daily (2 × 2.5 mg tablets each dose)"} (${n} of 3 reduction criteria).`); }
        if (d === "riv" && !isNaN(crcl)) L.push(`Rivaroxaban AF dose: ${crcl < 15 ? "avoid" : crcl < 50 ? "<b>15 mg daily</b>" : "20 mg daily"} with food.`);
        if (d === "edo" && !isNaN(crcl)) L.push(`Edoxaban: ${crcl < 15 ? "avoid" : (crcl <= 50 || w <= 60) ? "<b>30 mg daily</b>" : "60 mg daily"}.`);
        if (d === "dab" && !isNaN(crcl)) L.push(`Dabigatran: ${crcl < 30 ? "<b>avoid</b>" : (a >= 80) ? "110 mg twice daily" : "150 mg twice daily (110 mg if high bleed risk)"}.`);
        if (s === "bleed") {
          L.push("Stop DOAC; resuscitate; transfuse; tranexamic acid; local/endoscopic control.");
          if (!isNaN(last) && last <= 4) L.push("Last dose ≤ 4 h ago: activated charcoal if airway safe.");
          L.push(d === "dab" ? "Dabigatran: <b>idarucizumab 5 g IV</b>; or haemodialysis; PCC if neither." : "Xa inhibitor: <b>andexanet alfa</b> if available, else <b>4F-PCC 50 IU/kg</b>" + (!isNaN(w) ? ` (≈ ${Math.round(w * 50)} IU)` : "") + ".");
        } else {
          let days;
          if (d === "dab") { if (isNaN(crcl)) days = "enter kidney function"; else if (crcl >= 50) days = s === "low" ? 1 : 2; else if (crcl >= 30) days = s === "low" ? 2 : 4; else days = "specialist (CrCl &lt; 30)"; }
          else days = s === "low" ? 1 : 2;
          L.push(typeof days === "number" ? `Last dose <b>${days === 1 ? "2 days" : days + 1 + " days"} before</b> the procedure day (omit ${days} full day${days > 1 ? "s" : ""}) — PAUSE-based, recalled.` : `Interruption: ${days}.`);
          L.push(s === "low" ? "Resume 24 h after if haemostasis secure." : "Resume 48–72 h after (prophylactic LMWH meanwhile if VTE risk high).");
          L.push("No heparin bridging.");
        }
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    contrastrx(el, U) {
      el.innerHTML = `<h4>Contrast reaction: grade and treat / premedicate</h4>
<div class="row">${sel("mode", "Use", [["now", "Reaction happening now"], ["pre", "Planning scan — previous reaction"]])}${sel("prior", "Previous reaction severity", [["0", "None"], ["1", "Mild"], ["2", "Moderate"], ["3", "Severe"]])}${sel("urg", "Scan urgency", [["e", "Elective (≥ 13 h)"], ["u", "Urgent (4–5 h)"], ["x", "Emergency (&lt; 4 h)"]])}${num("wt", "Weight (kg, child)", "e.g. 25")}</div>
<div class="checks">${chk("hives", "Few hives / itch")}${chk("diff", "Diffuse urticaria or facial swelling")}${chk("wheeze", "Wheeze")}${chk("hypox", "SpO₂ &lt; 92% / stridor / hoarse voice")}${chk("bp", "Hypotension")}${chk("brady", "Bradycardia with hypotension (vasovagal)")}${chk("nv", "Nausea/vomiting, warmth")}${chk("child", "Child")}${chk("bb", "On beta-blocker")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => U.$(`[data-k=${k}]`, el).value, g = k => U.$(`[data-k=${k}]`, el).checked;
        const w = parseFloat(v("wt")), L = [];
        if (!isNaN(w) && (w < 2 || w > 200)) { out.innerHTML = ul(["Check values."]); return; }
        if (v("mode") === "now") {
          L.push("Stop injection, call for help, ABC, IV access, monitor.");
          const ad = g("child") ? (isNaN(w) ? "0.01 mg/kg (max 0.5 mg)" : `${Math.min(0.5, Math.round(w * 0.01 * 100) / 100)} mg`) : "0.5 mg";
          if (g("hypox") || (g("bp") && !g("brady"))) L.push(`<b>Severe</b>: adrenaline IM ${ad} (1 mg/mL), repeat every 5 min; oxygen; fluids 1–2 L (20 mL/kg child); salbutamol for wheeze.${g("bb") ? " On beta-blocker: glucagon if refractory." : ""}`);
          else if (g("brady")) L.push("Vasovagal: legs up, oxygen, IV fluids, atropine 0.6–1 mg IV (0.02 mg/kg child).");
          else if (g("diff") || g("wheeze")) L.push(`<b>Moderate</b>: antihistamine IV; salbutamol for wheeze; adrenaline IM ${ad} if progressing; observe ≥ 1–2 h.`);
          else if (g("hives") || g("nv")) L.push("<b>Mild</b>: observe 20–30 min; oral antihistamine if itchy; antiemetic for nausea.");
          else L.push("Tick features to grade the reaction.");
          L.push("Document agent and severity; label allergy.");
        } else {
          const p = parseInt(v("prior"), 10), u = v("urg");
          if (p === 0) L.push("No prior reaction: no premedication. Shellfish/iodine allergy is not an indication.");
          else if (p === 1) L.push("Prior mild reaction: usually no premedication — change agent; consider premedication per local policy.");
          else {
            L.push("Prior " + (p === 3 ? "<b>severe</b>" : "moderate") + " reaction: use a <b>different contrast agent</b>; consider alternative imaging" + (p === 3 ? "; senior/radiologist decision" : "") + ".");
            if (u === "e") L.push("Oral: prednisone/prednisolone 50 mg at 13, 7 and 1 h before + antihistamine 1 h before (or methylprednisolone 32 mg at 12 and 2 h).");
            else if (u === "u") L.push("Urgent: IV hydrocortisone 200 mg (or methylprednisolone 40 mg) at 5 h and 1 h before + IV antihistamine 1 h before.");
            else L.push("Emergency &lt; 4 h: steroids not shown effective; give IV antihistamine, proceed with resuscitation ready if benefit outweighs risk.");
            L.push("Breakthrough reactions are usually similar in severity to the original (~81%).");
          }
        }
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    crbsiplan(el, U) {
      el.innerHTML = `<h4>Central line infection: removal and duration</h4>
<div class="row">${sel("org", "Organism", [["", "Not yet known"], ["sa", "Staphylococcus aureus"], ["cons", "Coagulase-negative staph"], ["ent", "Enterococcus"], ["gn", "Gram-negative (not Pseudomonas)"], ["ps", "Pseudomonas"], ["can", "Candida"], ["myc", "Mycobacteria"]])}${num("dtp", "Line culture positive how many hours before peripheral", "e.g. 3")}${num("days", "Days of bacteraemia on therapy", "e.g. 1")}</div>
<div class="checks">${chk("tun", "Tunnel / port-pocket infection or exit-site pus")}${chk("shock", "Septic shock")}${chk("endo", "Endocarditis, septic thrombosis or metastatic infection")}${chk("long", "Long-term line hard to replace (dialysis, TPN)")}${chk("neut", "Neutropenic")}${chk("fem", "Femoral line / TPN")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => U.$(`[data-k=${k}]`, el).value, g = k => U.$(`[data-k=${k}]`, el).checked;
        const o = v("org"), dtp = parseFloat(v("dtp")), d = parseFloat(v("days")), L = [];
        if ((!isNaN(dtp) && (dtp < -48 || dtp > 48)) || (!isNaN(d) && (d < 0 || d > 60))) { out.innerHTML = ul(["Check values."]); return; }
        if (!isNaN(dtp)) L.push(dtp >= 2 ? `DTP ${dtp} h (≥ 2 h): supports the <b>line as source</b>.` : `DTP ${dtp} h (&lt; 2 h): line less likely the source — look elsewhere.`);
        if (!o) L.push("Empirical: vancomycin" + (g("neut") || g("shock") || g("fem") ? " + gram-negative cover (piperacillin-tazobactam/cefepime/meropenem)" : "") + (g("fem") ? "; consider echinocandin (femoral/TPN)" : "") + ".");
        const mustRemove = ["sa", "ps", "can", "myc"].includes(o) || g("tun") || g("shock") || g("endo") || (!isNaN(d) && d > 3);
        L.push(mustRemove ? "<b>Remove the line</b>" + (g("long") ? " (replace at a new site once cultures clear)" : "") + "." : (g("long") ? "Salvage possible: systemic therapy + antibiotic lock; remove if not clearing by 72 h." : "Remove short-term line if feasible; salvage only if hard to replace."));
        const dur = { sa: g("endo") ? "4–6 weeks" : "≥ 14 days from first negative culture (after echo)", cons: mustRemove ? "10–14 days" : "5–7 days if removed; 10–14 days with lock if retained", ent: "7–14 days", gn: "7–14 days", ps: "7–14 days", can: "14 days after first negative culture; eye examination", myc: "specialist" }[o];
        if (dur) L.push(`Duration: <b>${dur}</b> (IDSA 2009, recalled).`);
        if (o === "sa") L.push("S. aureus: echocardiography, repeat cultures at 48–72 h; MSSA → cloxacillin/cefazolin.");
        if (o === "can") L.push("Candida: echinocandin, step down to fluconazole if susceptible; see invasive candidiasis.");
        if (g("endo")) L.push("Complicated: 4–6 weeks, ID input.");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    }
  });
})();
