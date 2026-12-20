const tabs = document.querySelectorAll(".page2__tab");
const cards = document.querySelectorAll(".page2__box");
const title = document.querySelector(".page2__top h2");

tabs.forEach(function (tab) {
  tab.onclick = function (event) {
    event.preventDefault();
    tabs.forEach(function (item) {
      item.classList.remove("page2__tab--active");
    });
    tab.classList.add("page2__tab--active");

    const loc = tab.dataset.loc;

    if (loc === "phong-tro") {
      title.textContent = "Phòng trọ";
    }
    if (loc === "gan-iuh") {
      title.textContent = "Phòng gần IUH";
    }
    if (loc === "dang-tin") {
      title.textContent = "Phòng Đáng tin";
    }
    if (loc === "duoi-3-trieu") {
      title.textContent = "Phòng dưới 3 triệu";
    }

    cards.forEach(function (card) {
      let show = true;
      if (loc === "gan-iuh" && Number(card.dataset.distance) > 1) {
        show = false;
      }
      if (loc === "dang-tin" && Number(card.dataset.score) < 75) {
        show = false;
      }
      if (loc === "duoi-3-trieu" && Number(card.dataset.price) >= 3) {
        show = false;
      }
      card.style.display = show ? "" : "none";
    });
  };
});
