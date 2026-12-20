const params = new URLSearchParams(window.location.search);
const loc = params.get("loc");

document.querySelectorAll(".page2__box").forEach(function (card) {
  let show = true;
  if (loc === "gan-iuh" && Number(card.dataset.distance) > 1) {
    show = false;
  }
  if (loc === "dang-tin" && Number(card.dataset.score) < 75) {
    show = false;
  }
  if (loc === "duoi-3-trieu" && Number(card.dataset.price) >= 3) {
    show = false;
  }ƯƯ
  card.style.display = show ? "" : "none";
});
