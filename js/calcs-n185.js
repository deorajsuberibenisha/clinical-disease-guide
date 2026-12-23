/* Calculators for batch N-185 (23 Dec 2026): gcacheck, pmrcalc, adhdcheck, asdcheck, dmdcheck.
   Sources as named on each page: BSR 2020 GCA; EULAR/ACR 2012 PMR criteria and 2015 recommendations;
   NICE NG87 ADHD; AAP 2020 ASD; DMD care considerations 2018. */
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

  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

    gcacheck(el, U) {
      build(el, U, "Suspected giant cell arteritis", [["age", "Age (years)", "e.g. 74"], ["esr", "ESR (mm/h)", "e.g. 70"], ["crp", "CRP (mg/L)", "e.g. 45"]],
        [["head", "New headache"], ["jaw", "Jaw/tongue claudication"], ["scalp", "Scalp tenderness / abnormal temporal artery"], ["vis", "Visual loss, amaurosis or diplopia"], ["pmr", "PMR symptoms"], ["sys", "Fever, weight loss, night sweats"], ["arm", "Arm claudication / bruits / BP difference"]],
        (v, g) => {
          const a = v("age"), e = v("esr"), c = v("crp"), L = [];
          if ((!isNaN(a) && (a < 10 || a > 110)) || (!isNaN(e) && (e < 0 || e > 150)) || (!isNaN(c) && (c < 0 || c > 500))) return null;
          if (!isNaN(a) && a < 50) L.push("Age &lt; 50: GCA very unlikely — consider other causes (e.g. Takayasu, other vasculitis).");
          const feats = ["head", "jaw", "scalp", "vis", "pmr", "sys", "arm"].filter(g).length;
          const infl = (!isNaN(e) && e >= 50) || (!isNaN(c) && c >= 10);
          if (g("vis")) L.push("<b>Visual symptoms: IV methylprednisolone 500–1000 mg/day × 3 then oral; same-day ophthalmology.</b>");
          if (feats >= 2 || g("jaw") || (feats >= 1 && infl)) {
            if (!g("vis")) L.push("<b>Suspected GCA: prednisolone 40–60 mg today</b> — do not wait for tests.");
            L.push("Fast-track referral within 24 h: temporal + axillary artery ultrasound or temporal artery biopsy (within 2 weeks).");
            L.push("Start bone protection; PPI if GI risk; glucose/BP monitoring.");
          } else if (feats || infl) L.push("Possible GCA: discuss urgently with rheumatology; low threshold to treat.");
          else L.push("Tick features or enter results.");
          if (!infl && (!isNaN(e) || !isNaN(c))) L.push("Normal ESR/CRP makes GCA less likely but does not exclude it.");
          if (g("arm")) L.push("Large-vessel involvement: CTA/MRA or PET-CT; aortic surveillance.");
          return L;
        });
    },

    pmrcalc(el, U) {
      build(el, U, "PMR classification (2012 EULAR/ACR, provisional)", [["age", "Age (years)", "e.g. 72"]],
        [["shoulder", "Bilateral shoulder aching"], ["crp", "Abnormal CRP and/or ESR"], ["stiff", "Morning stiffness &gt; 45 min (2)"], ["hip", "Hip pain or limited range (1)"], ["seroneg", "RF and ACPA negative (2)"], ["nojoint", "No other joint involvement (1)"], ["us", "Ultrasound: shoulder bursitis/tenosynovitis ± hip findings (+1 or +2)"], ["us2", "Ultrasound: both shoulders abnormal (+1)"], ["gca", "Headache / jaw claudication / visual symptoms"]],
        (v, g) => {
          const a = v("age"), L = [];
          if (!isNaN(a) && (a < 10 || a > 110)) return null;
          if (g("gca")) L.push("<b>GCA symptoms: high-dose steroids and urgent fast-track referral.</b>");
          if (isNaN(a) || !g("shoulder") || !g("crp")) { L.push("Entry criteria: age ≥ 50, bilateral shoulder aching and abnormal CRP/ESR — all required."); return L; }
          if (a < 50) { L.push("Age &lt; 50: does not meet PMR entry criteria."); return L; }
          let s = (g("stiff") ? 2 : 0) + (g("hip") ? 1 : 0) + (g("seroneg") ? 2 : 0) + (g("nojoint") ? 1 : 0);
          const usPts = (g("us") ? 1 : 0) + (g("us2") ? 1 : 0);
          const withUs = usPts > 0;
          const total = s + usPts;
          L.push(withUs ? `Score ${total}/8 (with ultrasound): ${total >= 5 ? "<b>classifies as PMR</b>" : "below threshold (≥ 5)"}.` : `Score ${s}/6 (clinical): ${s >= 4 ? "<b>classifies as PMR</b>" : "below threshold (≥ 4)"}.`);
          if ((withUs ? total >= 5 : s >= 4)) L.push("Exclude mimics (myeloma, RA, malignancy, hypothyroidism, myositis), then prednisolone 12.5–25 mg; taper to 10 mg in 4–8 weeks; bone protection.");
          return L;
        });
    },

    adhdcheck(el, U) {
      build(el, U, "ADHD criteria helper (DSM-5 based)", [["age", "Age (years)", "e.g. 8"], ["ina", "Inattentive symptoms present (0–9)", "e.g. 7"], ["hyp", "Hyperactive–impulsive symptoms (0–9)", "e.g. 6"]],
        [["onset", "Several symptoms before age 12"], ["two", "Present in ≥ 2 settings (home, school, work)"], ["impair", "Clear impairment of functioning"], ["mimic", "Hearing/vision problem, learning disorder, trauma or sleep apnoea not yet excluded"], ["cv", "Syncope on exertion, chest pain or family sudden cardiac death"]],
        (v, g) => {
          const a = v("age"), i = v("ina"), h = v("hyp"), L = [];
          if ((!isNaN(a) && (a < 2 || a > 100)) || (!isNaN(i) && (i < 0 || i > 9 || i % 1)) || (!isNaN(h) && (h < 0 || h > 9 || h % 1))) return null;
          if (isNaN(a) || isNaN(i) || isNaN(h)) return ["Enter age and symptom counts."];
          const need = a >= 17 ? 5 : 6;
          const iOk = i >= need, hOk = h >= need;
          const pres = iOk && hOk ? "combined" : iOk ? "predominantly inattentive" : hOk ? "predominantly hyperactive–impulsive" : "";
          if (!pres) L.push(`Symptom counts below threshold (${need} needed in a domain).`);
          else if (g("onset") && g("two") && g("impair")) L.push(`Pattern consistent with ADHD, <b>${pres}</b> presentation — <b>specialist diagnosis required</b>.`);
          else L.push(`Symptom counts meet ${pres} threshold but onset/settings/impairment criteria not all met.`);
          if (g("mimic")) L.push("Exclude mimics first: hearing/vision tests, learning assessment, sleep, trauma history.");
          L.push(a < 5 ? "Under 5: group parent training first; medication only by specialist." : "Parent training + school support; medication (methylphenidate first-line) if impairment persists.");
          if (g("cv")) L.push("<b>Cardiac history positive: ECG and cardiology review before stimulants.</b>");
          else L.push("No routine ECG needed if CV history and examination are normal; record height, weight, BP, pulse.");
          return L;
        });
    },

    asdcheck(el, U) {
      build(el, U, "Autism early-concern helper", [["age", "Age (months)", "e.g. 20"]],
        [["point", "Does not point to show/share interest"], ["name", "Inconsistent response to name"], ["eye", "Limited eye contact / social smile"], ["lang", "No words by 16 months or no 2-word phrases by 24 months"], ["regr", "Loss of previously acquired words/social skills"], ["rep", "Repetitive movements, lining up objects, rigid routines"], ["sens", "Unusual sensory responses"], ["mchat", "M-CHAT-R/F positive"]],
        (v, g) => {
          const a = v("age"), L = [];
          if (!isNaN(a) && (a < 6 || a > 216)) return null;
          if (g("regr")) L.push("<b>Any regression: urgent assessment</b> (hearing, autism, neurological causes, Rett syndrome in girls).");
          const n = ["point", "name", "eye", "lang", "rep", "sens"].filter(g).length;
          if (g("mchat") || n >= 2) L.push("<b>Refer for diagnostic assessment and start early intervention now</b> (speech/communication, caregiver strategies).");
          else if (n === 1) L.push("One concern: rescreen (M-CHAT-R/F) and review within 1–3 months.");
          else if (!g("regr")) L.push("No red flags ticked: continue surveillance; screen at 18 and 24 months.");
          if (g("lang") || g("name")) L.push("Formal hearing test.");
          if (!isNaN(a) && a >= 16 && a <= 30) L.push("Age within M-CHAT-R/F range (16–30 months).");
          return L;
        });
    },

    dmdcheck(el, U) {
      build(el, U, "Duchenne muscular dystrophy helper", [["age", "Age (years)", "e.g. 4"], ["ck", "CK (U/L)", "e.g. 12000"], ["ef", "LVEF (%) if known", "e.g. 58"], ["fvc", "FVC (% predicted) if known", "e.g. 70"]],
        [["male", "Male"], ["gow", "Gowers sign / proximal weakness"], ["alt", "Raised ALT/AST unexplained"], ["ster", "On daily corticosteroids"], ["amb", "Lost ambulation"], ["sick", "Acute illness / surgery planned"]],
        (v, g) => {
          const a = v("age"), c = v("ck"), e = v("ef"), f = v("fvc"), L = [];
          if ((!isNaN(a) && (a < 0 || a > 60)) || (!isNaN(c) && (c < 0 || c > 200000)) || (!isNaN(e) && (e < 5 || e > 85)) || (!isNaN(f) && (f < 5 || f > 150))) return null;
          if (g("alt") && isNaN(c)) L.push("Raised transaminases in a boy: <b>check CK before liver work-up</b>.");
          if (!isNaN(c)) L.push(c > 800 && g("male") ? `CK ${c}: <b>genetic testing for DMD</b> (deletion/duplication then sequencing).` : c > 800 ? `CK ${c}: muscle disease likely — neuromuscular referral.` : `CK ${c}: DMD unlikely.`);
          if (!g("ster") && !isNaN(a) && a >= 2) L.push("Discuss corticosteroids (prednisolone/deflazacort) — start before motor decline (typically by 4–6 years).");
          if (g("ster")) L.push("On steroids: monitor weight, BP, growth, bone density, vitamin D, cataracts, glucose; steroid card.");
          if (g("sick") && g("ster")) L.push("<b>Stress-dose hydrocortisone</b>; anaesthesia — avoid suxamethonium and volatile agents.");
          if (!isNaN(e)) L.push(e < 55 ? `LVEF ${e}%: cardiomyopathy — ACEi/ARB, beta-blocker, cardiology.` : "Cardiac: yearly echo/MRI; ACEi by ~10 years.");
          if (!isNaN(f)) L.push(f < 50 ? `FVC ${f}%: assisted cough; assess for nocturnal NIV (sleep study).` : `FVC ${f}%: continue spirometry monitoring.`);
          if (g("amb")) L.push("Non-ambulant: scoliosis surveillance, respiratory review every 6 months.");
          if (!L.length) L.push("Enter values or tick features.");
          return L;
        });
    }
  });
})();
