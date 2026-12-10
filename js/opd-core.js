/* Clinical Disease Guide — OPD consult: core logic (no page code, so it is unit-tested in tools/opd-tests.js).
   The screen is drawn by js/opd-ui.js; content lives in js/opd-data/*.js, one call per file:
     OPD_DATA.add("<category>", <strict JSON>);
   Categories: sources, tests, exam, allergyClasses, alerts, ddx, presentations (shapes: tools/opd-check.py).
   Everything stays on this device: OPD writes only localStorage "cdg-opd-consult" and "cdg-opd-facility". */
(() => {
  const OPD = (window.OPD = window.OPD || {});
  const CATS = ["sources", "tests", "exam", "allergyClasses", "alerts", "ddx", "presentations"];

  OPD.newRegistry = () => {
    const r = {};
    CATS.forEach(c => { r[c] = {}; });
    Object.defineProperty(r, "add", {
      enumerable: false,
      value(cat, entries) {
        if (!CATS.includes(cat)) throw new Error("OPD_DATA: unknown category " + cat);
        for (const [id, v] of Object.entries(entries)) {
          if (Object.prototype.hasOwnProperty.call(r[cat], id)) throw new Error(`OPD_DATA: duplicate ${cat}/${id}`);
          r[cat][id] = v;
        }
      }
    });
    return r;
  };

  window.OPD_DATA = OPD.newRegistry();
})();
