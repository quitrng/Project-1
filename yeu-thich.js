
const elDem = document.getElementById("favPageCount");
const elTrong = document.getElementById("favEmpty");
const elDanhSach = document.getElementById("favList");

const nguoiDung = JSON.parse(localStorage.getItem("nguoiDung") || "null");
const userId = nguoiDung ? nguoiDung.id : "khach";

function tao(tag, lop, chu) {
  const el = document.createElement(tag);
  el.className = lop;
  if (chu) el.textContent = chu;
  return el;
}

function veThe(p) {
  const the = tao("article", "card");

  const anh = tao("div", "card__photo");
  if (p.anh && p.anh.length > 0) {
    const img = document.createElement("img");
    img.src = p.anh[0];
    img.alt = p.tenPhong;
    anh.append(img);
  }

  const than = tao("div", "card__body");
  than.append(tao("h3", "card__title", p.tenPhong));

  const gia = tao("p", "card__price");
  gia.append(tao("strong", "", String(p.gia).replace(".", ",") + " triệu"));
  gia.append(tao("span", "", p.dienTich + " m²"));
  than.append(gia);

  than.append(tao("p", "card__address", p.diaChi + ", phường " + p.phuong));

  const nut = tao("button", "card__save", "♥");
  nut.type = "button";
  nut.addEventListener("click", function () {
    boLuu(p.id);
  });
  than.append(nut);

  the.append(anh, than);
  return the;
}

function boLuu(phongId) {
  const yeuThich = JSON.parse(localStorage.getItem("yeuThich") || "[]");
  const conLai = [];
  for (let i = 0; i < yeuThich.length; i++) {
    const x = yeuThich[i];
    if (!(x.userId === userId && x.phongId === phongId)) {
      conLai.push(x);
    }
  }
  localStorage.setItem("yeuThich", JSON.stringify(conLai));
  ve();
}

function ve() {
  const phong = JSON.parse(localStorage.getItem("phong") || "[]");
  const yeuThich = JSON.parse(localStorage.getItem("yeuThich") || "[]");

  elDanhSach.textContent = "";
  let soTin = 0;

  for (let i = 0; i < yeuThich.length; i++) {
    if (yeuThich[i].userId !== userId) continue;

    let p = null;
    for (let j = 0; j < phong.length; j++) {
      if (phong[j].id === yeuThich[i].phongId) {
        p = phong[j];
      }
    }
    if (p) {
      elDanhSach.append(veThe(p));
      soTin++;
    }
  }

  elDem.textContent = soTin + " tin đã lưu";
  elTrong.hidden = soTin > 0;
  elDanhSach.hidden = soTin === 0;
}

ve();
