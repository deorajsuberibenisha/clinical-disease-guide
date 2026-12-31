/* N-378 calculators: bcicalc, diacalc, splcalc, rbhcalc, flexcalc. Sources on each page (EAST BCI, diaphragm series, WSES spleen, orbital compartment guidance, flexor tendon reviews). */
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
    bcicalc(el, U) {
      build(el, U, "Blunt cardiac injury disposition", [["sbp", "Systolic BP (mmHg)", "e.g. 120"], ["hr", "Heart rate (/min)", "e.g. 95"]], [["ecg", "New ECG abnormality (arrhythmia, ST change, new BBB)"], ["trop", "Troponin raised"], ["persist", "Arrhythmia persisting"], ["jvp", "Raised JVP or muffled heart sounds"], ["sternal", "Sternal fracture"], ["murmur", "New murmur"]], (v, g) => {
        const s = v("sbp"), h = v("hr"), L = [];
        if (!n(s) || s < 30 || s > 260 || !n(h) || h < 20 || h > 250) return null;
        const unstable = s < 90 || g("jvp");
        if (unstable) L.push("Haemodynamic instability: FAST (pericardial view) and urgent echo; consider tamponade (pericardiocentesis/thoracotomy) and other bleeding sources.");
        if (g("murmur")) L.push("New murmur: echo for valve/septal rupture — cardiothoracic surgery.");
        if (!g("ecg") && !g("trop")) L.push("ECG and troponin both normal: significant BCI excluded" + (g("sternal") ? " — sternal fracture alone needs no cardiac monitoring." : "."));
        else {
          L.push("Abnormal " + [g("ecg") ? "ECG" : "", g("trop") ? "troponin" : ""].filter(Boolean).join(" and ") + ": admit for continuous ECG monitoring (≈ 24 h) with serial troponin.");
          if (g("persist")) L.push("Persisting new arrhythmia: echocardiogram; treat per ACLS, correct K and Mg.");
          if (h > 120 && !unstable) L.push("Unexplained tachycardia: look for hypovolaemia and arrhythmia.");
          L.push("Consider acute MI as the cause of the crash (cardiac CT/MRI or angiography if uncertain).");
        }
        return L;
      });
    },
    diacalc(el, U) {
      build(el, U, "Diaphragmatic injury work-up", [["sbp", "Systolic BP (mmHg)", "e.g. 110"]], [["pen", "Penetrating wound"], ["left", "Left thoracoabdominal zone (nipple/scapula tip to costal margin)"], ["blunt", "High-energy blunt trauma"], ["cxr", "CXR: raised/obscured hemidiaphragm or viscera/NG tube in chest"], ["ct", "CT: diaphragm defect or collar sign"], ["perit", "Peritonitis"], ["late", "Presents late with obstruction/breathlessness"]], (v, g) => {
        const s = v("sbp"), L = [];
        if (!n(s) || s < 30 || s > 260) return null;
        if (s < 90 || g("perit")) { L.push("Unstable or peritonitis: laparotomy — inspect and repair both hemidiaphragms."); return L; }
        if (g("late")) { L.push("Late presentation: chronic traumatic diaphragmatic hernia — CT; urgent surgery if obstructed/strangulated."); return L; }
        if (g("cxr") || g("ct")) L.push("Imaging suggests diaphragm injury: NG tube to decompress, avoid blind chest drain; repair (laparoscopic/open; mesh if large).");
        else if (g("pen") && g("left")) L.push("Stable penetrating left thoracoabdominal wound: diagnostic laparoscopy (CT may miss ≈ 1 in 5); repair any defect.");
        else if (g("pen")) L.push("Stable penetrating wound: CT; laparoscopy if wound in thoracoabdominal zone or CT equivocal.");
        else if (g("blunt")) L.push("High-energy blunt trauma: CT with multiplanar views; repeat CXR; low threshold for laparoscopy if associated spleen/liver injury.");
        else L.push("Low suspicion: clinical review and repeat imaging if symptoms.");
        L.push("All penetrating diaphragm injuries need repair to prevent late herniation.");
        return L;
      });
    },
    splcalc(el, U) {
      build(el, U, "Splenic injury pathway", [["sbp", "Systolic BP (mmHg)", "e.g. 105"], ["grade", "AAST CT grade (1–5; 0 if no CT yet)", "e.g. 3"], ["age", "Age (years)", "e.g. 30"]], [["fast", "Free fluid on FAST"], ["resp", "Transient/no response to fluids/blood"], ["blush", "Contrast blush or pseudoaneurysm on CT"], ["perit", "Peritonitis or other laparotomy indication"], ["hbdrop", "Hb falling or ongoing transfusion on NOM"], ["noae", "Angioembolisation not available"], ["anticoag", "Anticoagulated"]], (v, g) => {
        const s = v("sbp"), gr = v("grade"), a = v("age"), L = [];
        if (!n(s) || s < 30 || s > 260 || !n(gr) || gr < 0 || gr > 5 || !n(a) || a < 0 || a > 110) return null;
        const unstable = s < 90 || g("resp");
        if (unstable && g("fast")) L.push("Unstable with positive FAST: laparotomy (splenectomy or splenorrhaphy); balanced transfusion, tranexamic acid.");
        else if (unstable) L.push("Unstable: resuscitate, FAST/look for other sources; theatre if abdominal source.");
        else if (g("perit")) L.push("Peritonitis/laparotomy indication: operative management.");
        else if (gr === 0) L.push("Stable: contrast CT to grade injury.");
        else {
          L.push("Stable grade " + gr + ": non-operative management — monitored bed, serial examination and Hb, theatre available.");
          if (g("blush") || (gr >= 4 && a >= 16)) L.push(g("noae") ? "Angioembolisation not available: very close monitoring; low threshold for splenectomy or transfer." : "Consider angioembolisation (blush/pseudoaneurysm or high grade).");
          if (a < 16) L.push("Child: NOM in almost all; blush alone not an indication for surgery.");
          if (g("anticoag")) L.push("Anticoagulated: reverse; higher NOM failure risk.");
        }
        if (g("hbdrop")) L.push("NOM failing: repeat CT/angioembolisation if stable, splenectomy if unstable.");
        L.push("After splenectomy/total embolisation: vaccines (pneumococcal, meningococcal ACWY + B, Hib) from day 14; antibiotic prophylaxis; asplenia card.");
        return L;
      });
    },
    rbhcalc(el, U) {
      build(el, U, "Orbital compartment syndrome", [["iop", "Intraocular pressure (mmHg; 0 if not measured)", "e.g. 45"], ["hrs", "Hours since onset", "e.g. 1"]], [["prop", "Proptosis/tense orbit"], ["vis", "Reduced visual acuity"], ["rapd", "Relative afferent pupillary defect"], ["mov", "Restricted eye movements"], ["pain", "Severe pain/vomiting"], ["rupt", "Possible globe rupture"], ["anticoag", "Anticoagulated"]], (v, g) => {
        const p = v("iop"), h = v("hrs"), L = [];
        if (!n(p) || p < 0 || p > 100 || !n(h) || h < 0 || h > 240) return null;
        if (g("rupt")) { L.push("Possible globe rupture: do not press or measure IOP; rigid shield, urgent ophthalmology (canthotomy only by experienced clinician if OCS clear)."); return L; }
        const threat = g("vis") || g("rapd");
        if (g("prop") && (threat || p > 40)) {
          L.push("Orbital compartment syndrome: immediate lateral canthotomy and cantholysis — do not wait for CT" + (h > 2 ? " (still worthwhile at " + h + " h)." : "."));
          L.push("Adjuncts: acetazolamide 500 mg IV, consider mannitol, head up, analgesia, antiemetic."); L.push("After decompression: recheck vision and IOP; if still high, extend cantholysis (superior crus).");
        } else if (g("prop") || p > 30 || g("mov")) L.push("Orbital haematoma without visual threat: hourly acuity, pupils and IOP; CT orbits; urgent ophthalmology.");
        else L.push("No features of orbital compartment syndrome; routine assessment of injury.");
        if (g("anticoag")) L.push("Reverse anticoagulation.");
        return L;
      });
    },
    flexcalc(el, U) {
      build(el, U, "Flexor tendon injury", [["days", "Days since injury", "e.g. 1"], ["age", "Age (years)", "e.g. 25"]], [["fdp", "Cannot flex DIP (PIP held)"], ["fds", "Cannot flex PIP (other fingers held straight)"], ["casc", "Finger extended at rest (lost cascade)"], ["z2", "Wound between distal palmar crease and middle phalanx (zone II)"], ["nerve", "Numbness of finger side"], ["perf", "Pale/cold finger"], ["bite", "Bite or heavily contaminated wound"], ["avul", "Ring finger DIP can't flex after grabbing jersey (no wound)"]], (v, g) => {
        const d = v("days"), a = v("age"), L = [];
        if (!n(d) || d < 0 || d > 365 || !n(a) || a < 0 || a > 110) return null;
        if (g("perf")) L.push("Poor perfusion: digital artery injury — immediate hand surgery.");
        if (g("avul")) L.push("Jersey finger (FDP avulsion): X-ray; urgent repair (ideally within 7–10 days).");
        const div = g("fdp") || g("fds") || g("casc");
        if (div) {
          L.push("Divided " + (g("fdp") && g("fds") ? "FDP and FDS" : g("fdp") ? "FDP" : g("fds") ? "FDS" : "flexor tendon(s)") + (g("z2") ? " in zone II (no man's land)." : "."));
          L.push(d <= 14 ? "Primary repair: refer to hand surgeon now (best within days; delayed primary up to 2–3 weeks)." : d <= 28 ? "Late: repair may still be possible but harder — urgent hand surgery." : "Beyond 4 weeks: tendon retraction likely — secondary reconstruction/grafting.");
          L.push("Wash out, close skin, dorsal blocking splint (wrist 20–30° flexed, MCPs 70–90° flexed, IPs straight).");
        } else if (!g("avul")) L.push("No tendon deficit: check for partial injury (pain on resisted flexion) — explore if doubt.");
        if (g("nerve")) L.push("Digital nerve injury: repair at same operation.");
        if (g("bite")) L.push("Bite/contaminated: co-amoxiclav, formal washout.");
        L.push("Tetanus status; hand therapy ≈ 12 weeks after repair.");
        return L;
      });
    }
  });
})();
