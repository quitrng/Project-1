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

const searchForm = document.getElementById("searchForm");
const searchInput = document.getElementById("searchInput");
const wardSelect = document.getElementById("wardSelect");
const priceSelect = document.getElementById("priceSelect");
const areaSelect = document.getElementById("areaSelect");
searchForm.onsubmit = function (event) {
  event.preventDefault();
  const keyword = searchInput.value.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d");
  let found = 0;
  cards.forEach(function (card) {
    let show = true;
    if (keyword !== "" && card.dataset.search.includes(keyword) === false && card.textContent.toLowerCase().includes(searchInput.value.toLowerCase()) === false) {
      show = false;
    }
    if (wardSelect.value !== "" && card.dataset.ward !== wardSelect.value) {
      show = false;
    }
    if (priceSelect.value === "duoi-3" && Number(card.dataset.price) >= 3) {
      show = false;
    }
    if (priceSelect.value === "3-4" && (Number(card.dataset.price) < 3 || Number(card.dataset.price) > 4)) {
      show = false;
    }
    if (priceSelect.value === "tren-4" && Number(card.dataset.price) <= 4) {
      show = false;
    }
    if (areaSelect.value === "duoi-20" && Number(card.dataset.area) >= 20) {
      show = false;
    }
    if (areaSelect.value === "20-30" && (Number(card.dataset.area) < 20 || Number(card.dataset.area) > 30)) {
      show = false;
    }
    if (areaSelect.value === "tren-30" && Number(card.dataset.area) <= 30) {
      show = false;
    }
    card.style.display = show ? "" : "none";
    if (show) {
      found = found + 1;
    }
  });
  document.getElementById("emptyMessage").style.display = found === 0 ? "" : "none";
  title.textContent = "Kết quả tìm kiếm";
  document.querySelector(".page2").scrollIntoView({ behavior: "smooth" });
};

const hearts = document.querySelectorAll(".page2__heart");
hearts.forEach(function (heart, index) {
  heart.onclick = function (event) {
    event.preventDefault();
    event.stopPropagation();
    const card = heart.closest(".page2__box");
    const phong = JSON.parse(localStorage.getItem("phong") || "[]");
    const yeuThich = JSON.parse(localStorage.getItem("yeuThich") || "[]");
    const nguoiDung = JSON.parse(localStorage.getItem("nguoiDung") || "null");
    const userId = nguoiDung ? nguoiDung.id : "khach";
    const phongId = index + 1;
    let daLuu = false;
    yeuThich.forEach(function (item) {
      if (item.userId === userId && item.phongId === phongId) {
        daLuu = true;
      }
    });
    if (daLuu) {
      const conLai = yeuThich.filter(function (item) {
        return !(item.userId === userId && item.phongId === phongId);
      });
      localStorage.setItem("yeuThich", JSON.stringify(conLai));
      heart.textContent = "♡";
    } else {
      let coPhong = false;
      phong.forEach(function (item) {
        if (item.id === phongId) {
          coPhong = true;
        }
      });
      phong.forEach(function (item) {
        if (item.id === phongId) {
          item.anh = ["../quipage/images/phong" + (index + 1) + ".png"];
          item.diaChi = ["Hẻm 12 đường Quang Trung", "Hẻm 27 đường Lê Văn Thọ", "Hẻm 60 đường Thống Nhất", "Hẻm 45 đường Nguyễn Oanh"][index];
        }
      });
      localStorage.setItem("phong", JSON.stringify(phong));
      if (coPhong === false) {
        phong.push({
          id: phongId,
          tenPhong: card.querySelector("h3").textContent,
          gia: Number(card.dataset.price),
          dienTich: Number(card.dataset.area),
          diaChi: ["Hẻm 12 đường Quang Trung", "Hẻm 27 đường Lê Văn Thọ", "Hẻm 60 đường Thống Nhất", "Hẻm 45 đường Nguyễn Oanh"][index],
          phuong: card.dataset.ward,
          diemTinCay: Number(card.dataset.score),
          trangThai: "DaDuyet",
          anh: ["../quipage/images/phong" + (index + 1) + ".png"]
        });
        localStorage.setItem("phong", JSON.stringify(phong));
      }
      yeuThich.push({ userId: userId, phongId: phongId });
      localStorage.setItem("yeuThich", JSON.stringify(yeuThich));
      heart.textContent = "♥";
    }
  };
});
