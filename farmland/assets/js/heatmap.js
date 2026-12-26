// Homepage heat map: tooltip on each field, linked to its row in the acreage table.
(function () {
  const map = document.getElementById("farmHeatmap");
  if (!map) return;
  const tip = document.getElementById("heatmapTip");
  const fields = map.querySelectorAll(".hm-field");

  function setActive(id, on) {
    document.querySelectorAll('#heatmap [data-field="' + id + '"]').forEach(function (el) {
      el.classList.toggle("is-active", on);
    });
  }

  function show(field) {
    const box = map.getBoundingClientRect();
    const f = field.querySelector("polygon").getBoundingClientRect();
    const name = document.createElement("b");
    name.textContent = field.dataset.acres + " acres";
    tip.replaceChildren(name, field.dataset.farm + ", " + field.dataset.name);
    tip.hidden = false;
    // Drop below the field when there is no room above, and stay inside the map edges.
    const below = f.top - box.top < tip.offsetHeight + 16;
    tip.classList.toggle("below", below);
    const half = tip.offsetWidth / 2 + 6;
    const x = f.left - box.left + f.width / 2;
    tip.style.left = Math.max(half, Math.min(box.width - half, x)) + "px";
    tip.style.top = (below ? f.bottom : f.top) - box.top + "px";
    setActive(field.dataset.field, true);
  }

  function hide(field) {
    tip.hidden = true;
    setActive(field.dataset.field, false);
  }

  fields.forEach(function (field) {
    field.addEventListener("mouseenter", function () { show(field); });
    field.addEventListener("mouseleave", function () { hide(field); });
    field.addEventListener("focus", function () { show(field); });
    field.addEventListener("blur", function () { hide(field); });
  });

  document.querySelectorAll("#heatmap tr[data-field]").forEach(function (row) {
    const field = map.querySelector('.hm-field[data-field="' + row.dataset.field + '"]');
    row.addEventListener("mouseenter", function () { show(field); });
    row.addEventListener("mouseleave", function () { hide(field); });
  });
})();
