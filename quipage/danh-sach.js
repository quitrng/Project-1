
var roomList = document.getElementById("roomList");

function vePhongMoiDang() {
  var phong = JSON.parse(localStorage.getItem("phong") || "[]");

  for (var i = 0; i < phong.length; i++) {
    var p = phong[i];
    if (String(p.id).indexOf("p_") !== 0) {
      continue;
    }

    var card = document.createElement("a");
    card.className = "page2__box";
    card.href = "../longpage/noi-dung-phong.html?id=" + p.id;
    card.setAttribute("data-id", p.id);
    card.setAttribute("data-price", p.gia);
    card.setAttribute("data-distance", 99);
    card.setAttribute("data-ward", p.phuong);
    card.setAttribute("data-area", p.dienTich);
    card.setAttribute("data-address", p.diaChi);

    var anh = "images/phong1.jpg";
    if (p.anh && p.anh.length > 0) {
      anh = p.anh[0];
    }

    card.innerHTML =
      '<div class="page2__img"><img alt="Ảnh phòng" /></div>' +
      '<div class="page2__gap">' +
        "<h3></h3>" +
        '<div class="page2__priceRow">' +
          '<span class="page2__price"></span>' +
          '<span class="page2__area"></span>' +
        "</div>" +
        '<p class="page2__address"></p>' +
      "</div>" +
      '<div class="page2__bottom">' +
        "<span>Vừa đăng</span>" +
        '<button class="page2__heart" type="button">♡</button>' +
      "</div>";

    card.querySelector("img").src = anh;
    card.querySelector("h3").textContent = p.tenPhong;
    card.querySelector(".page2__price").textContent =
      String(p.gia).replace(".", ",") + " triệu";
    card.querySelector(".page2__area").textContent = p.dienTich + " m²";
    card.querySelector(".page2__address").textContent =
      p.diaChi + ", phường " + p.phuong;

    roomList.insertBefore(card, roomList.firstChild);
  }
}

vePhongMoiDang();

var pills = document.querySelectorAll(".page5__pill");
for (var i = 0; i < pills.length; i++) {
  pills[i].onclick = function (event) {
    event.preventDefault();

    for (var j = 0; j < pills.length; j++) {
      pills[j].classList.remove("page5__pill--active");
    }
    this.classList.add("page5__pill--active");

    var phuong = this.textContent.trim();
    var cards = document.querySelectorAll(".page2__box");
    for (var k = 0; k < cards.length; k++) {
      if (phuong === "Tất cả Gò Vấp" || cards[k].getAttribute("data-ward") === phuong) {
        cards[k].style.display = "";
      } else {
        cards[k].style.display = "none";
      }
    }
  };
}

var sortSelect = document.getElementById("sortSelect");
sortSelect.onchange = function () {
  var cards = roomList.querySelectorAll(".page2__box");
  var danhSach = [];
  for (var i = 0; i < cards.length; i++) {
    danhSach.push(cards[i]);
  }

  for (var a = 0; a < danhSach.length; a++) {
    for (var b = 0; b < danhSach.length - 1; b++) {
      var soTruoc = 0;
      var soSau = 0;
      if (sortSelect.value === "Giá tăng dần" || sortSelect.value === "Giá giảm dần") {
        soTruoc = Number(danhSach[b].getAttribute("data-price"));
        soSau = Number(danhSach[b + 1].getAttribute("data-price"));
      } else if (sortSelect.value === "Gần IUH nhất") {
        soTruoc = Number(danhSach[b].getAttribute("data-distance"));
        soSau = Number(danhSach[b + 1].getAttribute("data-distance"));
      } else {
        return;
      }

      var canDoi = false;
      if (sortSelect.value === "Giá giảm dần") {
        canDoi = soTruoc < soSau;
      } else {
        canDoi = soTruoc > soSau;
      }
      if (canDoi) {
        var tam = danhSach[b];
        danhSach[b] = danhSach[b + 1];
        danhSach[b + 1] = tam;
      }
    }
  }

  for (var c = 0; c < danhSach.length; c++) {
    roomList.appendChild(danhSach[c]);
  }
};

function kiemTraDaLuu(yeuThich, userId, phongId) {
  for (var i = 0; i < yeuThich.length; i++) {
    if (yeuThich[i].userId === userId && yeuThich[i].phongId === phongId) {
      return true;
    }
  }
  return false;
}

var nguoiDung = JSON.parse(localStorage.getItem("nguoiDung") || "null");
var userId = "khach";
if (nguoiDung !== null) {
  userId = nguoiDung.id;
}

function ganTimChoPhongMoi() {
var hearts = document.querySelectorAll(".page2__heart");
for (var h = 0; h < hearts.length; h++) {
  var cardCuaTim = hearts[h].parentNode.parentNode;
  var idPhong = cardCuaTim.getAttribute("data-id");
  if (!isNaN(Number(idPhong))) {
    idPhong = Number(idPhong);
  }
  hearts[h].setAttribute("data-phong-id", idPhong);

  var yeuThichBanDau = JSON.parse(localStorage.getItem("yeuThich") || "[]");
  if (kiemTraDaLuu(yeuThichBanDau, userId, idPhong)) {
    hearts[h].textContent = "♥";
  }

  hearts[h].onclick = function (event) {
    event.preventDefault();
    event.stopPropagation();

    var phongId = this.getAttribute("data-phong-id");
    if (!isNaN(Number(phongId))) {
      phongId = Number(phongId);
    }
    var card = this.parentNode.parentNode;
    var yeuThich = JSON.parse(localStorage.getItem("yeuThich") || "[]");

    if (kiemTraDaLuu(yeuThich, userId, phongId)) {
      var conLai = [];
      for (var i = 0; i < yeuThich.length; i++) {
        if (!(yeuThich[i].userId === userId && yeuThich[i].phongId === phongId)) {
          conLai.push(yeuThich[i]);
        }
      }
      localStorage.setItem("yeuThich", JSON.stringify(conLai));
      this.textContent = "♡";
    } else {
      var phong = JSON.parse(localStorage.getItem("phong") || "[]");
      var coPhong = false;
      for (var j = 0; j < phong.length; j++) {
        if (phong[j].id === phongId) {
          coPhong = true;
        }
      }
      if (coPhong === false) {
        phong.push({
          id: phongId,
          tenPhong: card.querySelector("h3").textContent,
          gia: Number(card.getAttribute("data-price")),
          dienTich: Number(card.getAttribute("data-area")),
          diaChi: card.getAttribute("data-address"),
          phuong: card.getAttribute("data-ward"),
          trangThai: "DaDuyet",
          anh: ["../quipage/images/phong" + phongId + ".jpg"]
        });
        localStorage.setItem("phong", JSON.stringify(phong));
      }
      yeuThich.push({ userId: userId, phongId: phongId });
      localStorage.setItem("yeuThich", JSON.stringify(yeuThich));
      this.textContent = "♥";
    }
  };
}
}

ganTimChoPhongMoi();
