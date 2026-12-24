/* Calculators for batch N-150 (22 Dec 2026, session fac334e4): newborncheck, polycyth, hearscreen, cfcheck, neotransport.
   Sources as named on each page: Merck newborn examination and UK NIPE (eyes, heart, hips, testes by 72 h; 6–8-week check);
   Merck / NHS Scotland polycythaemia (venous Hct ≥ 65%; 65–69% treat only if symptomatic; 70–74% fluids and repeat 6 h; ≥ 75% partial
   exchange with saline; volume = blood volume × (observed − desired)/observed); JCIH 2019 (1-3-6; risk factors; follow-up by 9 months);
   WHO 2023 complementary feeding (start 6 months; animal-source foods, fruit and vegetables daily; avoid unhealthy foods/drinks);
   Bhutan IMNCI 2024 Section 8 neonatal transport. */
(function () {
  const sel = (k, t, o) => `<label>${t}<select data-k="${k}">${o.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>`;
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  const num = (k, t, ph) => `<label>${t}<input type="number" inputmode="decimal" data-k="${k}" placeholder="${ph}"></label>`;
  const ul = L => `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
  const wire = (el, go) => { el.addEventListener("input", go); el.addEventListener("change", go); go(); };

  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

    newborncheck(el, U) {
      el.innerHTML = `<h4>Newborn check — what needs action?</h4>
<div class="checks">${chk("rr", "Absent or white red reflex")}${chk("mur", "Heart murmur")}${chk("sick", "Poor feeding, breathless or blue")}${chk("fem", "Weak/absent femoral pulses")}${chk("spo2", "SpO₂ < 95% or > 3% hand–foot difference")}${chk("hip", "Hip clunk/unstable (Barlow/Ortolani)")}${chk("hiprisk", "Breech or family history of DDH")}${chk("test", "Testis not in scrotum")}${chk("cleft", "Cleft palate")}${chk("jaund", "Jaundice in first 24 h")}${chk("dimple", "Sacral dimple with hair tuft/mark")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked, U1 = [], W = [];
        if (g("fem") || g("spo2") || (g("mur") && g("sick"))) U1.push("Possible critical congenital heart disease/coarctation — <b>urgent paediatric review</b>, SpO₂ monitoring, echo; do not discharge.");
        if (g("jaund")) U1.push("Jaundice < 24 h — <b>urgent bilirubin</b> (haemolysis, sepsis).");
        if (g("rr")) U1.push("Abnormal red reflex — <b>same-week ophthalmology</b> (cataract, retinoblastoma).");
        if (g("cleft")) U1.push("Cleft palate — feeding support and cleft team referral (see cleft-child).");
        if (g("mur") && !g("sick") && !g("fem") && !g("spo2")) W.push("Isolated murmur in a well baby — SpO₂, re-examine before discharge or day 3–5; many are transitional.");
        if (g("hip")) W.push("Unstable hip — ultrasound and orthopaedics within 2 weeks.");
        else if (g("hiprisk")) W.push("Hip risk factors with normal exam — hip ultrasound at 4–6 weeks (expert).");
        if (g("test")) W.push("Undescended testis — review at 6–8 weeks; surgical referral if still undescended by ~3 months.");
        if (g("dimple")) W.push("Atypical sacral dimple — spinal imaging (see sacral-dimple).");
        const L = [...U1.map(x => "<b>Urgent:</b> " + x), ...W.map(x => "Soon: " + x)];
        if (!L.length) L.push("No abnormal finding ticked — counsel on feeding, warmth, cord care and danger signs; hearing screen; 6–8-week check.");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    polycyth(el, U) {
      el.innerHTML = `<h4>Neonatal polycythaemia</h4>
<div class="row">${num("hct", "Venous haematocrit (%)", "e.g. 72")}${num("wt", "Weight (kg)", "e.g. 2.6")}${sel("src", "Sample", [["ven", "Venous/arterial free-flowing"], ["cap", "Capillary (heel)"]])}</div>
<div class="checks">${chk("sym", "Symptoms (lethargy, jittery, seizures, distress, poor feeding)")}${chk("glu", "Hypoglycaemia")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => parseFloat(U.$(`[data-k=${k}]`, el).value), g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        const h = v("hct"), w = v("wt"), src = U.$("[data-k=src]", el).value;
        if ((!isNaN(h) && (h < 20 || h > 90)) || (!isNaN(w) && (w < 0.4 || w > 6))) { out.innerHTML = ul(["Check haematocrit and weight."]); return; }
        if (isNaN(h)) { out.innerHTML = ul(["Enter the haematocrit."]); return; }
        if (src === "cap" && h >= 65) { L.push("Capillary samples overestimate — <b>confirm with a free-flowing venous sample</b> before acting."); }
        if (g("glu")) L.push("Treat hypoglycaemia now (e.g. 10% dextrose 2 mL/kg, then infusion) and recheck.");
        if (h < 65) L.push("Hct < 65% — not polycythaemia.");
        else if (g("sym") || h >= 75) {
          L.push(`<b>Partial exchange transfusion with 0.9% saline</b> (${g("sym") ? "symptomatic" : "Hct ≥ 75%"}). Target Hct < 60%.`);
          if (!isNaN(w)) { const bv = 85 * w, vol = bv * (h - 55) / h; L.push(`Volume = blood volume (≈ 85 mL/kg × ${w} kg = ${Math.round(bv)} mL) × (${h} − 55) ÷ ${h} ≈ <b>${Math.round(vol)} mL</b> (≈ ${Math.round(vol / w)} mL/kg; guideline ~20 mL/kg).`); }
          L.push("Monitor glucose, bilirubin; watch for NEC afterwards.");
        } else if (h >= 70) L.push("70–74% and well: liberal fluids (a day ahead of usual), repeat venous Hct in 6 h.");
        else L.push("65–69% and well: do not treat; ensure adequate fluids and feeding, repeat if symptoms.");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    hearscreen(el, U) {
      el.innerHTML = `<h4>Hearing screen — next step</h4>
<div class="row">${num("wk", "Baby's age (weeks)", "e.g. 2")}${sel("r", "Screen result", [["none", "Not screened yet"], ["pass", "Passed both ears"], ["fail1", "Failed once"], ["fail2", "Failed rescreen"]])}</div>
<div class="checks">${chk("fh", "Family history of childhood hearing loss")}${chk("nicu", "NICU > 5 days")}${chk("amg", "Aminoglycoside > 5 days")}${chk("exch", "Jaundice needing exchange")}${chk("hie", "Asphyxia / HIE")}${chk("cmv", "Congenital CMV / other in-utero infection")}${chk("men", "Meningitis")}${chk("cranio", "Craniofacial anomaly / syndrome")}${chk("conc", "Parent worried about hearing")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => parseFloat(U.$(`[data-k=${k}]`, el).value), g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        const wk = v("wk"), r = U.$("[data-k=r]", el).value;
        if (!isNaN(wk) && (wk < 0 || wk > 200)) { out.innerHTML = ul(["Check age."]); return; }
        const risk = ["fh", "nicu", "amg", "exch", "hie", "cmv", "men", "cranio"].filter(g);
        if (r === "none") L.push(`Screen now (target by 1 month)${g("nicu") ? " — use <b>AABR</b> for NICU babies" : " — OAE or AABR"}.`);
        if (r === "fail1") L.push("Rescreen (both ears) before discharge or within 2 weeks.");
        if (r === "fail2") L.push(`<b>Diagnostic ABR by 3 months</b>${!isNaN(wk) && wk > 13 ? " — already past 3 months: refer urgently" : ""}; consider CMV test if < 3 weeks old.`);
        if (r === "pass" && risk.length) L.push(`Passed, but ${risk.length} risk factor(s): diagnostic audiology follow-up by 9 months${g("cmv") || g("men") ? " (CMV/meningitis: within 3 months)" : ""}.`);
        if (r === "pass" && !risk.length) L.push("Passed, no risk factors: monitor hearing and speech milestones.");
        if (g("conc")) L.push("<b>Parental concern always prompts a hearing evaluation</b>, whatever the newborn result.");
        L.push("Confirmed loss: hearing aids within a month of diagnosis and early intervention by 6 months.");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    cfcheck(el, U) {
      el.innerHTML = `<h4>Complementary feeding check (yesterday's food)</h4>
<div class="row">${num("mo", "Age (months)", "e.g. 9")}</div>
<div class="checks">${chk("bf", "Breastfed")}${chk("grain", "Grains/roots (rice, porridge, potato)")}${chk("leg", "Pulses/nuts (dal, beans)")}${chk("dairy", "Milk products (curd, cheese, milk)")}${chk("flesh", "Meat/fish/chicken")}${chk("egg", "Egg")}${chk("vita", "Vitamin-A-rich fruit/veg (pumpkin, carrot, mango, dark leaves)")}${chk("ofv", "Other fruit/vegetables")}${chk("sugar", "Sweet drinks/sweets/chips/noodles")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => parseFloat(U.$(`[data-k=${k}]`, el).value), g = k => U.$(`[data-k=${k}]`, el).checked, L = [], mo = v("mo");
        if (!isNaN(mo) && (mo < 0 || mo > 36)) { out.innerHTML = ul(["Check age."]); return; }
        if (!isNaN(mo) && mo < 6) { L.push("Under 6 months: exclusive breastfeeding — no other foods or water (see breastfeeding)."); out.innerHTML = ul(L); return; }
        const groups = ["bf", "grain", "leg", "dairy", "flesh", "egg", "vita", "ofv"].filter(g).length;
        L.push(`Food groups: <b>${groups}/8</b> — ${groups >= 5 ? "meets minimum dietary diversity (≥ 5)" : "below minimum dietary diversity (< 5) — add more groups"} (WHO indicator, expert).`);
        if (!g("bf") && !isNaN(mo) && mo < 24) L.push("Breastfeeding is recommended to 2 years or beyond (WHO 2023).");
        if (!g("flesh") && !g("egg") && !g("dairy")) L.push("No animal-source food — add egg, fish, meat or milk products every day.");
        if (!g("vita") && !g("ofv")) L.push("No fruit/vegetables — add daily (pumpkin, greens, seasonal fruit).");
        if (g("sugar")) L.push("Remove sugar-sweetened drinks, sweets, chips and instant noodles (WHO 2023).");
        L.push("Feed responsively; thicker textures with age; more food during recovery from illness.");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    neotransport(el, U) {
      el.innerHTML = `<h4>Is the baby ready to travel? (IMNCI)</h4>
<div class="row">${num("t", "Axillary temperature (°C)", "e.g. 36.6")}${num("g", "Blood glucose (mmol/L)", "e.g. 3.2")}</div>
<div class="checks">${chk("air", "Airway clear, neck slightly extended")}${chk("br", "Breathing support arranged (O₂/CPAP if needed)")}${chk("iv", "IV line secure / fluids running")}${chk("abx", "First dose ampicillin + gentamicin given (if indicated)")}${chk("note", "Referral note written")}${chk("call", "Receiving unit phoned")}${chk("esc", "Trained escort")}${chk("mum", "Mother/family accompanying")}${chk("warm", "Warmth: incubator or skin-to-skin, cap, covered")}${chk("hwb", "Hot water bag in use")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => parseFloat(U.$(`[data-k=${k}]`, el).value), g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        const t = v("t"), gl = v("g");
        if ((!isNaN(t) && (t < 25 || t > 43)) || (!isNaN(gl) && (gl < 0 || gl > 40))) { out.innerHTML = ul(["Check temperature and glucose."]); return; }
        if (!isNaN(t) && t < 36.5) L.push(`Temperature ${t} °C — <b>warm before and during transfer</b> (skin-to-skin, cap, covering).`);
        if (!isNaN(gl) && gl < 2.6) L.push(`Glucose ${gl} mmol/L — treat hypoglycaemia (10% dextrose) before leaving (threshold expert).`);
        if (g("hwb")) L.push("<b>Remove the hot water bag</b> — IMNCI: risk of burns.");
        const miss = [["air", "airway"], ["br", "breathing support"], ["iv", "IV line"], ["abx", "first antibiotic dose"], ["note", "referral note"], ["call", "phone call to receiving unit"], ["esc", "escort"], ["mum", "mother/family"], ["warm", "warm transport"]].filter(([k]) => !g(k)).map(([, l]) => l);
        L.push(miss.length ? "Still to do: " + miss.join(", ") + "." : "<b>Checklist complete</b> — en route: keep feet warm, airway open, watch breathing (stimulate soles if apnoea), feed if able, document vitals.");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    }
  });
})();
