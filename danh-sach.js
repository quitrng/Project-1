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
