/* Phones: label each table cell with its column heading, so extra.css can show plain tables as one card per row. */
(function () {
  function init() {
    var tables = document.querySelectorAll(".md-typeset table:not([class])");
    Array.prototype.forEach.call(tables, function (t) {
      if (t.dataset.cards || t.closest(".key-table") || t.querySelector("img.block") || !t.tHead || !t.tBodies[0]) return;
      var heads = Array.prototype.map.call(t.tHead.rows[0].cells, function (th) { return th.textContent.trim(); });
      if (heads.length < 2) return;
      Array.prototype.forEach.call(t.tBodies[0].rows, function (tr) {
        Array.prototype.forEach.call(tr.cells, function (td, i) {
          if (heads[i]) td.setAttribute("data-label", heads[i]);
        });
      });
      t.dataset.cards = "1";
    });
  }

  if (window.document$ && typeof window.document$.subscribe === "function") {
    window.document$.subscribe(init);
  } else if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
