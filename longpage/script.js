const toast = document.getElementById("toast");
const photoCount = document.getElementById("photoCount");
const thumbs = document.querySelectorAll(".thumb");
const roomPhoto = document.getElementById("roomPhoto");
roomPhoto.addEventListener("error", function () {
  if (roomPhoto.dataset.duPhong && roomPhoto.src !== roomPhoto.dataset.duPhong) {
    roomPhoto.src = roomPhoto.dataset.duPhong;
  }
});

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
    if (thumb.dataset.src) {
      roomPhoto.src = thumb.dataset.src;
    }
    if (thumb.dataset.count) {
      photoCount.textContent = thumb.dataset.count;
    }
  });
});

const showPhoneBtn = document.getElementById("showPhoneBtn");
const phoneText = document.getElementById("phoneText");

showPhoneBtn.addEventListener("click", function () {
  const ok = confirm("Không chuyển cọc trước khi xem phòng trực tiếp. Bạn vẫn muốn xem số chủ nhà?");
  if (ok) {
    phoneText.textContent = "0901 234 567";
    showToast("Đã hiện số chủ nhà");
  }
});

const reviewForm = document.getElementById("reviewForm");
const reviewList = document.getElementById("reviewList");
const toggleReviews = document.getElementById("toggleReviews");
let moRongNhanXet = false;

function capNhatNhanXet() {
  const danhSach = reviewList.querySelectorAll(".review");
  danhSach.forEach(function (item, index) {
    item.classList.toggle("hidden", !moRongNhanXet && index >= 2);
  });
  toggleReviews.hidden = danhSach.length <= 2;
  toggleReviews.textContent = moRongNhanXet
    ? "▲ Thu gọn nhận xét"
    : "▼ Xem thêm " + (danhSach.length - 2) + " nhận xét";
}

toggleReviews.addEventListener("click", function () {
  moRongNhanXet = !moRongNhanXet;
  capNhatNhanXet();
});

function addReview(text, rating) {
  const article = document.createElement("article");
  article.className = "review";
  const title = document.createElement("p");
  const name = document.createElement("strong");
  name.textContent = "Bạn";
  const stars = document.createElement("span");
  if (rating) {
    stars.className = "stars";
    stars.textContent = " " + "★".repeat(rating) + "☆".repeat(5 - rating);
  } else {
    stars.className = "stars unverified";
    stars.textContent = " Chưa kiểm chứng";
  }
  title.appendChild(name);
  title.appendChild(stars);
  const content = document.createElement("p");
  content.textContent = text;
  article.appendChild(title);
  article.appendChild(content);
  reviewList.appendChild(article);
}

const savedReviews = JSON.parse(localStorage.getItem("reviews") || "[]");
savedReviews.forEach(function (text) {
  addReview(typeof text === "string" ? text : text.text);
});
capNhatNhanXet();

reviewForm.addEventListener("submit", function (event) {
  event.preventDefault();
  const input = document.getElementById("reviewText");
  const text = input.value.trim();
  if (text === "") {
    return;
  }
  addReview(text);
  moRongNhanXet = true;
  capNhatNhanXet();
  savedReviews.push(text);
  localStorage.setItem("reviews", JSON.stringify(savedReviews));
  reviewForm.reset();
  showToast("Đã gửi nhận xét");
});

const bookingForm = document.getElementById("bookingForm");
const bookingDate = document.getElementById("bookingDate");
bookingDate.min = new Date().toISOString().slice(0, 10);
bookingDate.value = bookingDate.min;
const bookingMessage = document.getElementById("bookingMessage");

bookingForm.addEventListener("submit", function (event) {
  event.preventDefault();
  const booking = {
    phongId: idPhong,
    date: document.getElementById("bookingDate").value,
    time: document.getElementById("bookingTime").value
  };
  var danhSachLich = JSON.parse(localStorage.getItem("booking") || "[]");
  if (!Array.isArray(danhSachLich)) danhSachLich = [danhSachLich];
  danhSachLich.push(booking);
  localStorage.setItem("booking", JSON.stringify(danhSachLich));
  bookingMessage.textContent = "Đã lưu lịch xem phòng vào " + booking.date + " lúc " + booking.time + ".";
  showToast("Đặt lịch xem phòng thành công");
});

var duongDan = window.location.search; // ví dụ: "?id=2"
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
    document.getElementById("roomDesc").textContent = phongChon.moTa;
    document.getElementById("roomArea").textContent = phongChon.dienTich + "m²";
    document.getElementById("roomElectric").textContent = phongChon.phiDien;
    document.getElementById("roomWater").textContent = phongChon.phiNuoc;
    document.title = "ONG TRỌ - " + phongChon.ten;
    
    
    
    if (phongChon.anh && phongChon.anh.length > 0) {
      document.getElementById("roomPhoto").src = phongChon.anh[0];
      document.getElementById("photoCount").textContent =
        "▣ 1/" + phongChon.anh.length;
      var cacNutAnh = document.querySelectorAll(".thumb");
      for (var m = 0; m < cacNutAnh.length; m++) {
        if (m >= phongChon.anh.length) {
          cacNutAnh[m].style.display = "none";
          continue;
        }
        cacNutAnh[m].style.backgroundImage = "url(" + phongChon.anh[m] + ")";
        cacNutAnh[m].setAttribute("data-so-anh", m);
        cacNutAnh[m].dataset.src = phongChon.anh[m];
        cacNutAnh[m].dataset.count = "▣ " + (m + 1) + "/" + phongChon.anh.length;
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
    if (phongChon.ngayDang) {
      document.getElementById("roomPostedDate").textContent =
        "Đăng ngày " + new Date(phongChon.ngayDang).toLocaleDateString("vi-VN");
    }
    document.getElementById("roomMap").src =
      "https://www.google.com/maps?q=" + encodeURIComponent(phongChon.diaChi) + "&output=embed";

    if (phongChon.sdt !== "") {
      showPhoneBtn.onclick = function () {
        var dongY = confirm("Không chuyển cọc trước khi xem phòng trực tiếp. Bạn vẫn muốn xem số chủ nhà?");
        if (dongY) {
          phoneText.textContent = phongChon.sdt;
        }
      };
    }
  }
}

