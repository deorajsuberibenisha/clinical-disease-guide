/* New-disease batch N-19 calculators (4 Dec 2026, scheduled run). File: js/calcs-n19.js
   Calcs: added per page (see each method header). */
(function () {
  const sel = (k, t, o) => `<label>${t}<select data-k="${k}">${o.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>`;
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

  /* nsticheck: Merck NSTI (May 2026) red flags; LRINEC (Wong 2004; Hsiao 2020: glucose >10 mmol/L, creatinine >141 µmol/L, max 13, ≥6 / ≥8) */
  nsticheck(el, U) {
    el.innerHTML = `<h4>Necrotising soft-tissue infection: red flags + LRINEC (never rules out)</h4><div class="checks">${chk("pain", "Pain out of proportion / tenderness beyond the redness")}${chk("bul", "Bullae, dusky or violaceous skin, skin numbness")}${chk("cre", "Crepitus or gas on x-ray")}${chk("spr", "Rapid spread despite antibiotics")}${chk("sys", "Shock, confusion, SBP &lt;90")}${chk("per", "Perineum/scrotum involved")}</div><div class="row" style="margin-top:8px"><label>CRP mg/L<input type="number" data-k="crp" placeholder="e.g. 180"></label><label>WBC ×10⁹/L<input type="number" data-k="wbc" placeholder="e.g. 18"></label><label>Hb g/dL<input type="number" data-k="hb" step="0.1" placeholder="e.g. 12"></label><label>Sodium mmol/L<input type="number" data-k="na" placeholder="e.g. 132"></label><label>Creatinine µmol/L<input type="number" data-k="cr" placeholder="e.g. 160"></label><label>Glucose mmol/L<input type="number" data-k="glu" step="0.1" placeholder="e.g. 12"></label></div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, n = k => U.num(g(k)), out = U.$(".out", el);
      const L = [];
      const hard = c("bul") || c("cre") || c("sys");
      const flags = ["pain", "bul", "cre", "spr", "sys"].filter(c).length;
      if (hard) L.push("<b>HIGH SUSPICION — resuscitate, blood cultures, broad IV antibiotics and surgeon NOW. Do not wait for CT or LRINEC.</b>");
      else if (flags) L.push("<b>Possible NSTI</b> — urgent senior surgical review within hours; re-examine every few hours; mark and time the edge.");
      if (c("per")) L.push("Perineal/scrotal involvement = possible <b>Fournier gangrene</b>: urology/colorectal surgeon; look for perianal abscess, urethral stricture, catheter.");
      const crp = n("crp"), wbc = n("wbc"), hb = n("hb"), na = n("na"), cr = n("cr"), glu = n("glu");
      const have = [crp, wbc, hb, na, cr, glu].filter(v => v > 0).length;
      if (have === 6) {
        let s = 0;
        if (crp >= 150) s += 4;
        s += wbc > 25 ? 2 : wbc >= 15 ? 1 : 0;
        s += hb < 11 ? 2 : hb <= 13.5 ? 1 : 0;
        if (na < 135) s += 2;
        if (cr > 141) s += 2;
        if (glu > 10) s += 1;
        const band = s >= 8 ? "≥8: strongly predictive of NSTI" : s >= 6 ? "6–7: suspicious for NSTI" : "≤5: lower probability — but a low score does NOT rule out NSTI";
        L.push(`LRINEC <b>${s}/13</b> — ${band}.`);
      } else if (have) L.push(`LRINEC needs all 6 results (${have}/6 entered).`);
      if (hard || flags) L.push("Antibiotics: vancomycin + piperacillin–tazobactam or meropenem, or vancomycin + ceftriaxone + metronidazole; add clindamycin for toxin. Bhutan NEML 2025 has ceftriaxone, metronidazole, vancomycin, benzylpenicillin; not piperacillin–tazobactam, meropenem or clindamycin.");
      if (!L.length) L.push("Tick findings and/or enter all six lab values.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  /* goocheck: Merck PUD complications (Jan 2025) retention signs; Bhutan STG §12.4.5 infant NS 20 mL/kg bolus */
  goocheck(el, U) {
    el.innerHTML = `<h4>Gastric outlet obstruction: retention, electrolytes, infant bolus</h4><div class="row">${sel("who", "Patient", [["a", "Adult / older child"], ["i", "Infant (pyloric stenosis?)"]])}<label>Weight kg<input type="number" data-k="wt" step="0.1" placeholder="e.g. 3.8"></label><label>NG aspirate after fast, mL<input type="number" data-k="asp" placeholder="e.g. 350"></label></div><div class="row"><label>K mmol/L<input type="number" data-k="k" step="0.1" placeholder="e.g. 2.9"></label><label>Cl mmol/L<input type="number" data-k="cl" placeholder="e.g. 88"></label><label>HCO₃ mmol/L<input type="number" data-k="hco" placeholder="e.g. 34"></label></div><div class="checks" style="margin-top:8px">${chk("spl", "Succussion splash &gt;6 h after meal")}${chk("old", "Vomits food eaten hours earlier / late in day")}${chk("bil", "Vomit is green (bilious)")}${chk("sev", "Severe dehydration / shock")}${chk("wl", "Weight loss, age ≥55, or epigastric mass")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, n = k => U.num(g(k)), out = U.$(".out", el), inf = g("who").value === "i";
      const wt = n("wt"), asp = n("asp"), k = n("k"), cl = n("cl"), hco = n("hco");
      const L = [];
      if (c("bil")) L.push("<b>Bilious vomiting is NOT pyloric/gastric outlet obstruction</b> — think small-bowel obstruction (infant: malrotation/volvulus) — urgent surgical referral.");
      if (c("spl") || c("old") || asp > 200) L.push("Gastric retention likely (splash &gt;6 h after meal or fasting aspirate &gt;200 mL) — NG decompression, NBM, IV acid suppression; endoscopy/CT after emptying.");
      if (k > 0 && k < 3.5) L.push(`Hypokalaemia (K ${k}) — ${k < 2.5 ? "<b>severe</b>: ECG monitor, IV potassium in saline, senior review" : "add potassium to IV saline, recheck 6–12 h"}.`);
      if ((cl > 0 && cl < 98) || hco > 28) L.push("Hypochloraemic metabolic alkalosis pattern — corrects with 0.9% saline + KCl; do not operate until corrected.");
      if (inf) {
        if (c("sev") && wt > 0) L.push(`Infant severe dehydration: 0.9% saline 20 mL/kg = <b>${Math.round(wt * 20)} mL</b> bolus (STG); NG tube; refer to higher centre.`);
        else L.push("Infant 2–5 weeks with non-bilious projectile vomiting, hungry after vomiting: NG tube, rehydrate, refer (STG). Enter weight + tick severe dehydration for bolus volume.");
      } else if (c("sev") && wt > 0) L.push("Severe dehydration/shock: crystalloid boluses per the shock protocol, reassess after each; monitor urine output.");
      if (!inf && c("wl")) L.push("Cancer risk (NICE NG12) — urgent endoscopy with biopsy.");
      if (!L.length) L.push("Enter findings. Classic GOO: late large vomits of old food + splash + low K/Cl, high HCO₃.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  /* pilonidalplan: Merck Pilonidal disease (Jan 2025) */
  pilonidalplan(el, U) {
    el.innerHTML = `<h4>Pilonidal disease: what to do now</h4><div class="checks">${chk("pit", "Midline pits in natal cleft")}${chk("abs", "Painful fluctuant swelling (abscess)")}${chk("dis", "Recurrent discharge / chronic sinus")}${chk("cel", "Spreading redness, fever or immunosuppression")}${chk("rec", "Recurrence after previous surgery")}${chk("big", "Large cavity or many tracts")}${chk("anal", "Opening near the anus / track toward anal canal")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const c = k => U.$(`[data-k=${k}]`, el).checked, out = U.$(".out", el), L = [];
      if (c("anal")) L.push("<b>Opening near the anus</b> — think perianal abscess/fistula, not pilonidal disease: see Perianal abscess.");
      if (c("abs")) L.push("<b>Acute abscess</b> — incision and drainage (local anaesthetic), remove hair/debris; analgesia.");
      if (c("cel")) L.push("Cellulitis/systemic signs or immunosuppression — add antibiotics (case by case); check glucose.");
      if (c("dis") || c("rec") || c("big")) L.push(`<b>Chronic/complex sinus</b> — elective excision of all tracts${c("big") || c("rec") ? "; large or recurrent disease: refer for rotation flap / off-midline closure" : " with primary closure or open technique"}.`);
      if (c("pit") && !c("abs") && !c("dis") && !c("rec")) L.push("Pits only, no symptoms — no surgery; keep cleft clean and dry, hair control.");
      if (!L.length) L.push("Tick findings.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  /* lumpcheck: Merck Lipomas (May 2026), Cutaneous cysts (Aug 2025); NICE NG12 §1.11.4–1.11.6 */
  lumpcheck(el, U) {
    el.innerHTML = `<h4>Lump triage: lipoma, cyst or needs imaging?</h4><div class="row"><label>Age years<input type="number" data-k="age" placeholder="e.g. 45"></label><label>Size cm<input type="number" data-k="sz" step="0.5" placeholder="e.g. 4"></label></div><div class="checks" style="margin-top:8px">${chk("grow", "Increasing in size")}${chk("soft", "Soft, mobile, normal skin over it")}${chk("punc", "Central punctum / attached to skin")}${chk("infl", "Red, painful, swollen (inflamed)")}${chk("hard", "Hard, fixed or deep to muscle")}${chk("sys", "Weight loss, night sweats or enlarged nodes")}${chk("both", "Bothersome / cosmetic concern")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, age = U.num(g("age")), sz = U.num(g("sz")), out = U.$(".out", el), L = [];
      const child = age > 0 && age < 25;
      if (c("grow") || c("hard")) L.push(`<b>${child ? "Very urgent" : "Urgent"} ultrasound</b> to assess for soft-tissue sarcoma (NICE NG12); suspected-cancer referral if suggestive or uncertain. Do not excise locally first.`);
      if (sz > 5 && !c("grow") && !c("hard")) L.push("Large (&gt;5 cm) — many surgeons image before excision (common teaching, not in NICE/Merck).");
      if (c("sys")) L.push("Systemic symptoms or nodes — assess for lymphoma/cancer (see Lymph nodes, Cancer warning signs).");
      if (!c("grow") && !c("hard")) {
        if (c("punc")) L.push(`<b>Epidermoid cyst</b> likely${c("infl") ? " — inflamed/ruptured: incise and drain; intralesional steroid if not infected; excise the whole wall later" : " — excise with whole wall if bothersome"}.`);
        else if (c("soft")) L.push(`<b>Lipoma</b> likely — no treatment needed${c("both") ? "; complete excision if bothersome (curative)" : ""}; return if it grows.`);
      }
      if (!L.length) L.push("Tick findings. Growing lump = ultrasound; soft mobile = lipoma; punctum = cyst.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  /* achillescheck: Merck Achilles tendinopathy (Oct 2025), Ganglia (May 2025) */
  achillescheck(el, U) {
    el.innerHTML = `<h4>Achilles: tendinopathy or rupture? · Ganglion plan</h4>${sel("site", "Problem", [["a", "Back of heel / Achilles"], ["g", "Wrist / hand lump"]])}<div class="row" style="margin-top:8px"><label>Weeks of symptoms<input type="number" data-k="wk" placeholder="e.g. 14"></label></div><div class="checks" style="margin-top:8px">${chk("pop", "Sudden pop / 'kicked in the calf'")}${chk("gap", "Palpable gap or cannot push off / tiptoe")}${chk("thom", "Thompson test positive (no plantarflexion)")}${chk("fq", "Taking or recently took a fluoroquinolone")}${chk("tl", "Lump transilluminates (ganglion)")}${chk("solid", "Lump solid / moves with tendons")}${chk("sx", "Painful or bothersome")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, wk = U.num(g("wk")), out = U.$(".out", el), L = [];
      if (g("site").value === "a") {
        if (c("thom") || (c("pop") && c("gap"))) L.push("<b>Complete Achilles rupture likely</b> — immobilise in plantarflexion (equinus splint/boot), crutches, analgesia; orthopaedic review for surgical vs functional treatment (similar long-term results).");
        else if (c("pop") || c("gap")) L.push("Possible rupture — do the Thompson test; if unsure, splint in equinus and arrange ultrasound/orthopaedic review.");
        else {
          L.push("Achilles tendinopathy: ice, gentle calf stretching, short NSAID course, temporary heel lift; avoid hill running; cross-train.");
          if (wk > 12) L.push(`Symptoms ${wk} weeks (&gt;3 months): start a structured eccentric/resistance calf-loading programme for about 3 months (physiotherapy).`);
        }
        if (c("fq")) L.push("<b>Stop the fluoroquinolone</b> and switch antibiotic — tendinopathy and rupture risk.");
      } else {
        if (c("solid")) L.push("Solid or moving with tendons — not a simple ganglion: consider rheumatoid tenosynovitis or tumour; ultrasound/referral.");
        else if (c("tl")) L.push(`Ganglion — ${c("sx") ? "single large-bore aspiration (~50% success); excision if it recurs (recurrence 5–15%)" : "no treatment needed; many regress"}. Never hit it with a hard object.`);
        else L.push("Check transillumination: ganglia transilluminate.");
      }
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }

  });
})();
