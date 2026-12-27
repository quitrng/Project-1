const toast = document.getElementById("toast");
const photoCount = document.getElementById("photoCount");
const thumbs = document.querySelectorAll(".thumb");

function showToast(text) {
  toast.textContent = text;
  toast.classList.add("show");
  setTimeout(function () {
    toast.classList.remove("show");
  }, 2600);
}

thumbs.forEach(function (thumb) {
  thumb.addEventListener("click", function () {
    thumbs.forEach(function (item) {
      item.classList.remove("active");
    });
    thumb.classList.add("active");
  });
});


const reviewForm = document.getElementById("reviewForm");
const reviewList = document.getElementById("reviewList");

function addReview(text, rating, tenNguoiViet) {
  const article = document.createElement("article");
  article.className = "review";
  const title = document.createElement("p");
  const name = document.createElement("strong");
  name.textContent = tenNguoiViet || "Bạn";
  const stars = document.createElement("span");
  if (rating) {
    stars.className = "stars";
    stars.textContent = " " + "★".repeat(rating) + "☆".repeat(5 - rating);
  }
  title.appendChild(name);
  title.appendChild(stars);
  const content = document.createElement("p");
  content.textContent = text;
  article.appendChild(title);
  article.appendChild(content);
  reviewList.appendChild(article);
}

var idPhongHienTai = "";
if (window.location.search.indexOf("id=") !== -1) {
  idPhongHienTai = window.location.search.split("id=")[1];
}
const savedReviews = JSON.parse(localStorage.getItem("reviews") || "[]");
savedReviews.forEach(function (muc) {
  if (typeof muc !== "string" && String(muc.phongId) === String(idPhongHienTai)) {
    addReview(muc.text, null, muc.ten);
  }
});
if (reviewList.querySelector(".review") !== null) {
  document.getElementById("reviewEmpty").hidden = true;
}

reviewForm.addEventListener("submit", function (event) {
  event.preventDefault();
  const input = document.getElementById("reviewText");
  const text = input.value.trim();
  const nguoiDung = JSON.parse(localStorage.getItem("nguoiDung") || "null");
  if (nguoiDung === null) {
    showToast("Đăng nhập rồi mới viết nhận xét được");
    window.location.href = "../quipage/dang-nhap.html";
    return;
  }
  if (text.length < 5) {
    showToast("Nhận xét ngắn quá, viết rõ hơn chút nha");
    return;
  }
  addReview(text, null, nguoiDung.ten);
  savedReviews.push({ phongId: idPhongHienTai, ten: nguoiDung.ten, text: text });
  document.getElementById("reviewEmpty").hidden = true;
  localStorage.setItem("reviews", JSON.stringify(savedReviews));
  reviewForm.reset();
  showToast("Đã gửi nhận xét");
});

const bookingForm = document.getElementById("bookingForm");
var ngayMai = new Date();
ngayMai.setDate(ngayMai.getDate() + 1);
document.getElementById("bookingDate").value = ngayMai.toISOString().slice(0, 10);
document.getElementById("bookingDate").min = new Date().toISOString().slice(0, 10);
var nguoiDungDatLich = JSON.parse(localStorage.getItem("nguoiDung") || "null");
if (nguoiDungDatLich !== null) {
  document.getElementById("bookingName").value = nguoiDungDatLich.ten || "";
  document.getElementById("bookingPhone").value = nguoiDungDatLich.id || "";
}
const bookingMessage = document.getElementById("bookingMessage");

bookingForm.addEventListener("submit", function (event) {
  event.preventDefault();
  const ngayChon = document.getElementById("bookingDate").value;
  const homNay = new Date();
  homNay.setHours(0, 0, 0, 0);
  if (new Date(ngayChon) < homNay) {
    bookingMessage.textContent = "Ngày xem phòng không được ở quá khứ.";
    return;
  }
  const tenNguoiDat = document.getElementById("bookingName").value.trim();
  const sdtNguoiDat = document.getElementById("bookingPhone").value.trim();
  if (!/^[A-Za-zÀ-ỹ]+( [A-Za-zÀ-ỹ]+)+$/.test(tenNguoiDat)) {
    bookingMessage.textContent = "Họ tên chỉ gồm chữ cái, không có số hay ký tự đặc biệt.";
    return;
  }
  if (!/^0[0-9]{9}$/.test(sdtNguoiDat)) {
    bookingMessage.textContent = "Số điện thoại phải đủ 10 số và bắt đầu bằng 0.";
    return;
  }
  const booking = {
    phongId: idPhong,
    tenNguoiDat: tenNguoiDat,
    sdtNguoiDat: sdtNguoiDat,
    date: document.getElementById("bookingDate").value,
    time: document.getElementById("bookingTime").value
  };
  var danhSachLich = JSON.parse(localStorage.getItem("booking") || "[]");
  if (!Array.isArray(danhSachLich)) danhSachLich = [danhSachLich];
  danhSachLich.push(booking);
  localStorage.setItem("booking", JSON.stringify(danhSachLich));
  var phanNgay = booking.date.split("-");
  bookingMessage.textContent = "Đã lưu lịch xem phòng vào " + phanNgay[2] + "/" + phanNgay[1] + "/" + phanNgay[0] + " lúc " + booking.time + ".";
  showToast("Đặt lịch xem phòng thành công");
});

var duongDan = window.location.search;
var idPhong = "";
if (duongDan.indexOf("id=") !== -1) {
  idPhong = duongDan.split("id=")[1];
}

if (idPhong !== "") {
  var phongChon = null;

  if (idPhong.indexOf("p_") === 0) {
    var danhSachPhong = JSON.parse(localStorage.getItem("phong") || "[]");
    for (var i = 0; i < danhSachPhong.length; i++) {
      if (danhSachPhong[i].id === idPhong) {
        var p = danhSachPhong[i];
        phongChon = {
          ten: p.tenPhong,
          gia: p.gia * 1000000,
          diaChi: p.diaChi + ", phường " + p.phuong + ", Gò Vấp, TP.HCM",
          dienTich: p.dienTich,
          phiDien: p.phiDien,
          phiNuoc: p.phiNuoc,
          phiWifi: p.phiWifi,
          moTa: p.moTa,
          anh: p.anh,
          khoangCach: "Chưa đo",
          ngayDang: p.ngayDang,
          sdt: p.sdtChuNha
        };
      }
    }
  } else {
    for (var j = 0; j < rooms.length; j++) {
      if (rooms[j].id === Number(idPhong)) {
        var r = rooms[j];
        phongChon = {
          ten: r.ten,
          gia: r.giaThang,
          diaChi: r.diaChi + ", phường " + r.phuong + ", Gò Vấp, TP.HCM",
          dienTich: r.dienTich,
          phiDien: r.phiDien,
          phiNuoc: r.phiNuoc,
          phiWifi: r.phiWifi,
          moTa: "Phòng ở " + r.diaChi + ", phường " + r.phuong +
            ". Nội thất gồm " + r.noiThat.join(", ").toLowerCase() +
            ". Cách IUH khoảng " + r.khoangCachIUH +
            ", khu vực yên tĩnh, giờ giấc tự do, phù hợp sinh viên ở 1-2 người.",
          anh: ["../quipage/images/phong" + r.id + ".jpg"],
          khoangCach: r.khoangCachIUH,
          ngayDang: "",
          sdt: ""
        };
      }
    }
  }

  if (phongChon !== null) {
    document.getElementById("roomName").textContent = phongChon.ten;
    document.getElementById("roomPrice").textContent =
      phongChon.gia.toLocaleString("vi-VN") + "đ/tháng";
    document.getElementById("roomAddress").textContent =
      "Địa chỉ: " + phongChon.diaChi;
    document.getElementById("roomArea").textContent = phongChon.dienTich + "m²";
    document.getElementById("roomElectric").textContent = phongChon.phiDien;
    document.getElementById("roomWater").textContent = phongChon.phiNuoc;
    document.title = "ONG TRỌ - " + phongChon.ten;
    document.getElementById("roomWifi").textContent = phongChon.phiWifi;
    document.getElementById("roomDistance").textContent = phongChon.khoangCach;
    document.getElementById("distanceIUH").textContent = "Cách IUH " + phongChon.khoangCach;
    document.getElementById("roomDesc").textContent = phongChon.moTa;
    if (phongChon.anh && phongChon.anh.length > 0) {
      document.getElementById("roomPhoto").src = phongChon.anh[0];
      document.getElementById("photoCount").textContent =
        "▣ 1/" + phongChon.anh.length;
      if (phongChon.anh.length === 1) {
        document.querySelector(".thumbs").style.display = "none";
      }
      var cacNutAnh = document.querySelectorAll(".thumb");
      for (var m = 0; m < cacNutAnh.length; m++) {
        if (m >= phongChon.anh.length) {
          cacNutAnh[m].style.display = "none";
          continue;
        }
        cacNutAnh[m].style.backgroundImage = "url(" + phongChon.anh[m] + ")";
        cacNutAnh[m].setAttribute("data-so-anh", m);
        cacNutAnh[m].onclick = function () {
          var soAnh = Number(this.getAttribute("data-so-anh"));
          if (soAnh < phongChon.anh.length) {
            document.getElementById("roomPhoto").src = phongChon.anh[soAnh];
            document.getElementById("photoCount").textContent =
              "▣ " + (soAnh + 1) + "/" + phongChon.anh.length;
          }
        };
      }
    }
    var tienWifi = 0;
    if (phongChon.phiWifi.indexOf("100.000") !== -1) tienWifi = 100000;
    if (phongChon.phiWifi.indexOf("80.000") !== -1) tienWifi = 80000;
    document.getElementById("costRoom").textContent =
      phongChon.gia.toLocaleString("vi-VN") + "đ";
    document.getElementById("costWifi").textContent = phongChon.phiWifi;
    document.getElementById("costTotal").textContent =
      "~" + (phongChon.gia + 200000 + 75000 + tienWifi).toLocaleString("vi-VN") + "đ/tháng";
    document.getElementById("roomMap").src =
      "https://www.google.com/maps?q=" + encodeURIComponent(phongChon.diaChi) + "&output=embed";
  }
}

var reportForm = document.getElementById("reportForm");
reportForm.onsubmit = function (event) {
  event.preventDefault();
  var nguoiDung = JSON.parse(localStorage.getItem("nguoiDung") || "null");
  if (nguoiDung === null) {
    document.getElementById("reportMessage").textContent =
      "Đăng nhập rồi mới gửi báo cáo được.";
    window.location.href = "../quipage/dang-nhap.html";
    return;
  }
  var lyDo = document.getElementById("reportReason").value;
  var danhSachBao = JSON.parse(localStorage.getItem("baoTin") || "[]");
  for (var i = 0; i < danhSachBao.length; i++) {
    if (String(danhSachBao[i].phongId) === String(idPhong) &&
        danhSachBao[i].lyDo === lyDo &&
        danhSachBao[i].nguoiBao === nguoiDung.id) {
      document.getElementById("reportMessage").textContent =
        "Bạn đã báo cáo lý do này rồi, admin đang kiểm tra.";
      return;
    }
  }
  danhSachBao.push({
    phongId: idPhong,
    lyDo: lyDo,
    nguoiBao: nguoiDung.id,
    thoiGian: Date.now()
  });
  localStorage.setItem("baoTin", JSON.stringify(danhSachBao));
  document.getElementById("reportMessage").textContent =
    "Đã gửi báo cáo cho admin. Cảm ơn bạn!";
  reportForm.reset();
};
