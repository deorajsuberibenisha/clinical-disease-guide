/* Calculators for batch N-144 (22 Dec 2026): ohssgrade, cxlength, afcheck, pregrash, pmbwork.
   Sources as named on each page: RCOG GTG 5 OHSS (grades; thresholds recalled from RCOG table); RCOG GTG 75 cerclage (≥ 3 losses history
   criterion; 25 mm recalled from NICE NG25); amniotic fluid reviews (SDP &lt; 2 / &gt; 8 cm, AFI &lt; 5 / ≥ 24 cm; severity bands recalled);
   pregnancy dermatoses reviews (Ambros-Rudolph classification); PMB pathways (4 mm; ACOG 2026 caveat; NICE NG12 age 55 recalled). */
(function () {
  const sel = (k, t, o) => `<label>${t}<select data-k="${k}">${o.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>`;
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  const num = (k, t, ph) => `<label>${t}<input type="number" inputmode="decimal" data-k="${k}" placeholder="${ph}"></label>`;
  const ul = L => `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
  const wire = (el, go) => { el.addEventListener("input", go); el.addEventListener("change", go); go(); };

  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

    ohssgrade(el, U) {
      el.innerHTML = `<h4>OHSS severity (RCOG)</h4>
<div class="row">${num("ov", "Largest ovary (cm)", "e.g. 9")}${num("hct", "Haematocrit (0.xx or %)", "e.g. 0.46")}${num("na", "Sodium (mmol/L)", "e.g. 134")}${num("k", "Potassium (mmol/L)", "e.g. 4.5")}${num("alb", "Albumin (g/L)", "e.g. 33")}${num("wbc", "WBC (×10⁹/L)", "e.g. 15")}</div>
<div class="checks">${chk("pain", "Bloating / abdominal pain")}${chk("nv", "Nausea or vomiting")}${chk("usasc", "Ascites on ultrasound")}${chk("clasc", "Clinical ascites")}${chk("oli", "Oliguria")}${chk("tense", "Tense ascites or large hydrothorax")}${chk("anuria", "Anuria")}${chk("vte", "Thromboembolism")}${chk("ards", "ARDS / severe breathlessness")}${chk("preg", "Pregnant (hCG positive)")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => parseFloat(U.$(`[data-k=${k}]`, el).value), g = k => U.$(`[data-k=${k}]`, el).checked;
        let ov = v("ov"), h = v("hct"), na = v("na"), k = v("k"), alb = v("alb"), w = v("wbc");
        if (!isNaN(h) && h > 1.5) h = h / 100;
        if ((!isNaN(ov) && (ov < 0 || ov > 40)) || (!isNaN(h) && (h < 0.1 || h > 0.8)) || (!isNaN(na) && (na < 100 || na > 170)) || (!isNaN(k) && (k < 1.5 || k > 9)) || (!isNaN(alb) && (alb < 5 || alb > 60)) || (!isNaN(w) && (w < 0 || w > 100))) { out.innerHTML = ul(["Check values."]); return; }
        const crit = g("tense") || g("anuria") || g("vte") || g("ards") || h > 0.55 || w > 25;
        const sev = g("clasc") || g("oli") || h > 0.45 || na < 135 || k > 5 || alb < 35 || ov > 12;
        const mod = g("usasc") || g("nv") || (ov >= 8 && ov <= 12);
        const mild = g("pain") || (!isNaN(ov) && ov < 8);
        const L = [];
        if (crit) L.push("<b>Critical OHSS</b>: HDU/ICU, multidisciplinary care, LMWH, paracentesis, treat thrombosis/ARDS.");
        else if (sev) L.push("<b>Severe OHSS</b>: admit; strict fluid balance, daily weight/girth, IV crystalloid if dry, LMWH prophylaxis, paracentesis if tense/oliguric.");
        else if (mod) L.push("<b>Moderate OHSS</b>: usually outpatient; oral fluids to thirst, paracetamol, antiemetic, review every 2–3 days.");
        else if (mild) L.push("<b>Mild OHSS</b>: outpatient, fluids to thirst, warn of worsening signs.");
        else L.push("Enter findings.");
        if (crit || sev || mod || mild) L.push("Avoid NSAIDs. Return at once if urine falls, breathless, weight gain &gt; 1 kg/day, limb or neck swelling.");
        if (g("preg") && (crit || sev || mod)) L.push("Pregnant: late OHSS may last weeks — continue LMWH and obstetric follow-up.");
        L.push("<small>Thresholds recalled from RCOG table — check local protocol.</small>");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    cxlength(el, U) {
      el.innerHTML = `<h4>Cervical insufficiency: options</h4>
<div class="row">${num("loss", "Previous preterm births / 2nd-trimester losses", "e.g. 1")}${num("cl", "Cervical length (mm)", "e.g. 22")}${num("ga", "Gestation (weeks)", "e.g. 20")}${sel("plur", "Pregnancy", [["1", "Singleton"], ["2", "Twins or more"]])}</div>
<div class="checks">${chk("exp", "Cervix dilated / membranes visible at os")}${chk("ci", "Labour, bleeding, PPROM or infection signs")}${chk("surg", "Previous cone biopsy/LLETZ or full-dilatation CS")}${chk("tvfail", "Previous failed vaginal cerclage")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => U.$(`[data-k=${k}]`, el).value, g = k => U.$(`[data-k=${k}]`, el).checked;
        const n = parseFloat(v("loss")), cl = parseFloat(v("cl")), ga = parseFloat(v("ga")), tw = v("plur") === "2", L = [];
        if ((!isNaN(n) && (n < 0 || n > 15)) || (!isNaN(cl) && (cl < 0 || cl > 70)) || (!isNaN(ga) && (ga < 4 || ga > 42))) { out.innerHTML = ul(["Check values."]); return; }
        if (g("ci")) { out.innerHTML = ul(["Labour, bleeding, PPROM or infection: <b>no cerclage</b> — manage as threatened preterm birth (steroids, magnesium if &lt; 30–32 weeks)."]); return; }
        if (g("exp")) L.push("Dilated cervix/exposed membranes: <b>rescue cerclage</b> may be considered (senior, case-by-case) if no contractions, bleeding or infection.");
        if (!isNaN(n) && n >= 3 && !tw) L.push("≥ 3 previous preterm births/losses: offer <b>history-indicated cerclage</b> at 12–14 weeks (RCOG GTG 75).");
        else if (!isNaN(n) && n >= 1) L.push("Previous loss: serial transvaginal cervical length from about 14–16 weeks to 24 weeks.");
        if (!isNaN(cl)) {
          if (cl <= 25 && (isNaN(ga) || ga < 24)) {
            if (tw) L.push("Twins with short cervix: cerclage not routinely recommended — specialist discussion.");
            else if (!isNaN(n) && n >= 1) L.push("Cervix ≤ 25 mm before 24 weeks with prior loss: offer <b>ultrasound-indicated cerclage or vaginal progesterone</b>.");
            else L.push("Short cervix (≤ 25 mm), no history: <b>vaginal progesterone</b>.");
          } else if (cl <= 25) L.push("Short cervix after 24 weeks: no cerclage; plan for preterm birth risk (steroids if symptomatic).");
          else L.push("Cervix &gt; 25 mm: continue surveillance per plan.");
        }
        if (g("tvfail")) L.push("Previous failed vaginal stitch: consider <b>transabdominal cerclage</b> (ideally before pregnancy).");
        if (g("surg")) L.push("Cervical surgery history: risk factor — cervical length surveillance.");
        L.push("Remove cerclage at 36–37 weeks or in labour. <small>25 mm threshold recalled (NICE NG25).</small>");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    afcheck(el, U) {
      el.innerHTML = `<h4>Amniotic fluid assessment</h4>
<div class="row">${sel("m", "Method", [["sdp", "Single deepest pocket (cm)"], ["afi", "Amniotic fluid index (cm)"]])}${num("x", "Measurement (cm)", "e.g. 1.8")}${num("ga", "Gestation (weeks)", "e.g. 34")}</div>
<div class="checks">${chk("rom", "Fluid leak / possible ruptured membranes")}${chk("fgr", "Small baby or abnormal Dopplers")}${chk("anom", "Fetal anomaly seen")}${chk("dm", "Diabetes")}${chk("mc", "Monochorionic twins")}${chk("sym", "Mother breathless / tense uterus")}${chk("drug", "On NSAID or ACE inhibitor/ARB")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => U.$(`[data-k=${k}]`, el).value, g = k => U.$(`[data-k=${k}]`, el).checked;
        const m = v("m"), x = parseFloat(v("x")), ga = parseFloat(v("ga")), L = [];
        if ((!isNaN(x) && (x < 0 || x > 60)) || (!isNaN(ga) && (ga < 14 || ga > 43))) { out.innerHTML = ul(["Check values."]); return; }
        if (isNaN(x)) { out.innerHTML = ul(["Enter measurement."]); return; }
        const low = m === "sdp" ? x < 2 : x < 5, high = m === "sdp" ? x > 8 : x >= 24;
        if (low) {
          L.push(`<b>Oligohydramnios</b> (${m === "sdp" ? "SDP &lt; 2 cm" : "AFI &lt; 5 cm"}).${m === "afi" ? " Confirm with SDP — AFI overdiagnoses low fluid." : ""}`);
          if (g("rom")) L.push("Speculum for ruptured membranes; if PPROM — antibiotics, steroids, PPROM plan.");
          if (g("fgr")) L.push("Growth restriction: Dopplers, manage per FGR plan.");
          if (g("drug")) L.push("Stop NSAID/ACE inhibitor/ARB.");
          L.push("Check fetal kidneys and bladder; weekly NST + SDP.");
          if (!isNaN(ga) && ga < 24) L.push("Before 24 weeks: risk of pulmonary hypoplasia — fetal medicine referral.");
          else if (!isNaN(ga) && ga >= 36 && !g("fgr") && !g("rom")) L.push("Isolated at ≥ 36 weeks: delivery 36–37+6 weeks (recalled SMFM/ACOG).");
        } else if (high) {
          let sev = "";
          if (m === "sdp") sev = x >= 16 ? "severe" : x >= 12 ? "moderate" : "mild";
          else sev = x >= 35 ? "severe" : x >= 30 ? "moderate" : "mild";
          L.push(`<b>Polyhydramnios</b>, ${sev} (bands recalled).`);
          L.push("Work-up: detailed anomaly scan, OGTT, red-cell antibodies, infection serology (CMV, toxoplasma, parvovirus, syphilis).");
          if (g("dm")) L.push("Diabetes: review glucose control.");
          if (g("mc")) L.push("Monochorionic twins: check other twin — twin-twin transfusion? Urgent fetal medicine.");
          if (g("anom")) L.push("Anomaly: fetal medicine and neonatal team; birth at a centre with neonatal surgery if needed.");
          if (g("sym") || sev === "severe") L.push("Symptomatic/severe: refer for amnioreduction; indomethacin only &lt; 32 weeks with specialist.");
          L.push("Birth in hospital: risk of unstable lie, cord prolapse, PPH. Newborn: pass NG tube (oesophageal atresia).");
        } else L.push(`Normal fluid (${m === "sdp" ? "SDP 2–8 cm" : "AFI 5–24 cm"}).`);
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    pregrash(el, U) {
      el.innerHTML = `<h4>Itchy rash in pregnancy: sorter</h4>
<div class="row">${sel("tri", "Onset", [["1", "1st trimester"], ["2", "2nd trimester"], ["3", "3rd trimester"], ["4", "Postpartum"]])}${num("ba", "Bile acids (µmol/L), if known", "e.g. 25")}</div>
<div class="checks">${chk("norash", "Itch with no primary rash (only scratch marks)")}${chk("palm", "Itch worst on palms/soles, at night")}${chk("stri", "Rash started in stretch marks")}${chk("navspare", "Navel spared")}${chk("navinv", "Rash around / involving navel")}${chk("blist", "Tense blisters")}${chk("atopy", "Eczema/atopy history; flexural eczema")}${chk("pust", "Pustules on red plaques, unwell/fever")}${chk("prim", "First pregnancy")}${chk("burrow", "Burrows / finger webs / family itchy")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => U.$(`[data-k=${k}]`, el).value, g = k => U.$(`[data-k=${k}]`, el).checked;
        const t = parseInt(v("tri"), 10), ba = parseFloat(v("ba")), L = [];
        if (!isNaN(ba) && (ba < 0 || ba > 1000)) { out.innerHTML = ul(["Check values."]); return; }
        if (g("burrow")) L.push("Consider <b>scabies</b> first — treat patient and contacts.");
        if (g("pust")) L.push("<b>Pustular psoriasis of pregnancy</b> likely: admit — FBC, calcium, albumin, cultures; systemic steroid; fetal monitoring.");
        if (g("blist") || (g("navinv") && t >= 2)) L.push("<b>Pemphigoid gestationis</b> likely: skin biopsy (DIF), BP180; potent topical steroid or prednisolone; fetal growth scans. <b>Fetal risk.</b>");
        if (g("norash") || g("palm")) {
          if (!isNaN(ba) && ba >= 19) L.push(`<b>Intrahepatic cholestasis</b> (bile acids ${ba} µmol/L)${ba >= 100 ? " — ≥ 100: highest stillbirth risk, obstetric plan for earlier birth" : ""}. <b>Fetal risk.</b>`);
          else L.push("Itch without rash: check bile acids and LFT (cholestasis); repeat if normal and itch persists.");
        }
        if (g("stri") && g("navspare") && !g("blist")) L.push("<b>Polymorphic eruption (PUPPP)</b> likely" + (g("prim") ? " (first pregnancy typical)" : "") + ": topical steroid, antihistamine. No fetal risk.");
        if (g("atopy") && t <= 2 && !g("blist")) L.push("<b>Atopic eruption of pregnancy</b> likely: emollients, topical steroid, antihistamine, UVB. No fetal risk.");
        if (!L.length) L.push("Pattern not clear — examine navel, striae, flexures, palms; check bile acids; consider dermatology review.");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    pmbwork(el, U) {
      el.innerHTML = `<h4>Postmenopausal bleeding: next step</h4>
<div class="row">${num("age", "Age (years)", "e.g. 60")}${num("et", "Endometrial thickness (mm)", "e.g. 3")}</div>
<div class="checks">${chk("notseen", "Endometrium not fully seen / irregular / fluid")}${chk("recur", "Recurrent bleeding")}${chk("rf", "Risk factors (BMI ≥ 30, diabetes, PCOS, Lynch, unopposed oestrogen)")}${chk("tam", "On tamoxifen")}${chk("hrt", "On HRT (unscheduled bleeding)")}${chk("cx", "Abnormal cervix/vulva on examination")}${chk("black", "Black ethnicity")}${chk("polyp", "Polyp seen on scan")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => parseFloat(U.$(`[data-k=${k}]`, el).value), g = k => U.$(`[data-k=${k}]`, el).checked;
        const a = v("age"), et = v("et"), L = [];
        if ((!isNaN(a) && (a < 30 || a > 110)) || (!isNaN(et) && (et < 0 || et > 60))) { out.innerHTML = ul(["Check values."]); return; }
        if (!isNaN(a)) L.push(a >= 55 ? "Age ≥ 55: urgent suspected-cancer referral (NICE NG12, recalled)." : "Age &lt; 55: still investigate promptly; consider urgent referral by local rule.");
        if (g("cx")) L.push("Visible cervical/vulval lesion: <b>biopsy / colposcopy</b> urgently.");
        if (g("tam")) L.push("Tamoxifen: thickness unreliable — <b>hysteroscopy and biopsy</b>.");
        if (isNaN(et)) L.push("Arrange transvaginal ultrasound.");
        else {
          const high = et > 4 || g("notseen") || g("polyp");
          if (high) L.push(`<b>Endometrial biopsy and/or hysteroscopy</b> (${et > 4 ? "ET &gt; 4 mm" : g("polyp") ? "polyp" : "not fully seen"}).`);
          else if (g("recur")) L.push("Thin lining but recurrent bleeding: <b>hysteroscopy and biopsy</b>.");
          else if (g("rf") || g("black")) L.push("Thin lining but risk factors" + (g("black") ? " / Black ethnicity (higher false-negative rate)" : "") + ": <b>biopsy advised</b> (ACOG 2026).");
          else if (!g("tam")) L.push("ET ≤ 4 mm, fully seen, single episode, no risk factors: low risk (&lt; 1%). UK: reassure, treat atrophy, return if recurs. ACOG 2026 allows omitting biopsy here.");
        }
        if (g("hrt")) L.push("HRT: review regimen; unscheduled or persistent bleeding after 6 months continuous combined still needs the above.");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    }
  });
})();
