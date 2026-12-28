

const form = document.getElementById("postForm");
const moTa = document.getElementById("postDesc");
const demKyTu = document.getElementById("descCount");
const nutChonAnh = document.getElementById("pickPhotos");
const inputAnh = document.getElementById("postPhotos");
const dsAnh = document.getElementById("photoList");
const loiAnh = document.getElementById("photoError");
const inputSdt = document.getElementById("postPhone");

const TOI_DA_ANH = 6;
const TOI_DA_KB = 300;      
let anhDaChon = [];        

moTa.addEventListener("input", function () {
  demKyTu.textContent = moTa.value.length + "/500";
});

nutChonAnh.addEventListener("click", function () {
  inputAnh.click();
});

inputAnh.addEventListener("change", function () {
  hienLoi("");
  const conLai = TOI_DA_ANH - anhDaChon.length;

  for (let i = 0; i < inputAnh.files.length; i++) {
    if (i >= conLai) {
      hienLoi("Chỉ được chọn tối đa " + TOI_DA_ANH + " ảnh.");
      break;
    }
    const file = inputAnh.files[i];
    if (file.size > TOI_DA_KB * 1024) {
      hienLoi("Ảnh " + file.name + " quá lớn, hãy chọn ảnh dưới " + TOI_DA_KB + "KB.");
    } else {
      docAnh(file);
    }
  }
  inputAnh.value = "";
});

function docAnh(file) {
  const reader = new FileReader();
  reader.onload = function () {
    anhDaChon.push(reader.result);
    veAnh();
  };
  reader.readAsDataURL(file);
}

function veAnh() {
  dsAnh.textContent = "";
  for (let i = 0; i < anhDaChon.length; i++) {
    const o = document.createElement("div");
    o.className = "upload__item";

    const img = document.createElement("img");
    img.src = anhDaChon[i];
    img.alt = "Ảnh phòng " + (i + 1);

    const nutXoa = document.createElement("button");
    nutXoa.type = "button";
    nutXoa.className = "upload__remove";
    nutXoa.textContent = "×";
    nutXoa.addEventListener("click", function () {
      anhDaChon.splice(i, 1);
      veAnh();
    });

    o.append(img, nutXoa);
    dsAnh.append(o);
  }
  dsAnh.hidden = anhDaChon.length === 0;
}

function hienLoi(noiDung) {
  loiAnh.textContent = noiDung;
  loiAnh.hidden = noiDung === "";
}

function giaTri(id) {
  return document.getElementById(id).value.trim();
}

var anhMau = [
  "../quipage/images/phong1.jpg",
  "../quipage/images/phong2.jpg",
  "../quipage/images/phong3.jpg"
];
anhDaChon = anhMau;
veAnh();
demKyTu.textContent = moTa.value.length + "/500";

var idDangSua = ""; 

var danhSachBaiAdmin = [];

function taiBaiDaDang() {
  danhSachBaiAdmin = JSON.parse(localStorage.getItem("phong") || "[]");
  veBaiDaDang();
}

function veBaiDaDang() {
  var khung = document.getElementById("postedList");
  var danhSach = danhSachBaiAdmin;
  khung.innerHTML = "";
  var soBai = 0;

  for (var i = 0; i < danhSach.length; i++) {
    var bai = danhSach[i];
    if (String(bai.id).indexOf("p_") !== 0) {
      continue;
    }
    soBai++;

    var dong = document.createElement("div");
    dong.style.display = "flex";
    dong.style.justifyContent = "space-between";
    dong.style.alignItems = "center";
    dong.style.gap = "12px";
    dong.style.padding = "12px 0";
    dong.style.borderBottom = "1px solid #e5e7eb";

    var ten = document.createElement("span");
    ten.textContent = bai.tenPhong + " — " + String(bai.gia).replace(".", ",") + " triệu";
    dong.appendChild(ten);

    var nutSua = document.createElement("button");
    nutSua.type = "button";
    nutSua.className = "btn";
    nutSua.textContent = "Sửa";
    nutSua.setAttribute("data-id", bai.id);
    nutSua.onclick = function () {
      suaBai(this.getAttribute("data-id"));
    };
    dong.appendChild(nutSua);

    var nutXoa = document.createElement("button");
    nutXoa.type = "button";
    nutXoa.className = "btn btn-light";
    nutXoa.textContent = "Xóa";
    nutXoa.setAttribute("data-id", bai.id);
    nutXoa.onclick = function () {
      xoaBai(this.getAttribute("data-id"));
    };
    dong.appendChild(nutXoa);

    khung.appendChild(dong);
  }

  if (soBai === 0) {
    khung.innerHTML = "<p>Chưa có bài nào được đăng.</p>";
  }
}

function suaBai(id) {
  var danhSach = danhSachBaiAdmin;
  for (var i = 0; i < danhSach.length; i++) {
    if (danhSach[i].id === id) {
      var bai = danhSach[i];
      idDangSua = id;
      document.getElementById("postName").value = bai.tenPhong;
      document.getElementById("postWard").value = bai.phuong;
      document.getElementById("postAddress").value = bai.diaChi;
      document.getElementById("postPrice").value = bai.gia * 1000000;
      document.getElementById("postArea").value = bai.dienTich;
      document.getElementById("postPhone").value = bai.sdtChuNha;
      document.getElementById("postWifi").value = bai.phiWifi;
      document.getElementById("postElectric").value = bai.phiDien;
      document.getElementById("postWater").value = bai.phiNuoc;
      document.getElementById("postParking").value = bai.phiGiuXe;
      moTa.value = bai.moTa;
      demKyTu.textContent = moTa.value.length + "/500";
      anhDaChon = bai.anh;
      veAnh();
      document.querySelector(".btn--submit").textContent = "Lưu thay đổi";
      window.scrollTo(0, 0);
    }
  }
}

function xoaBai(id) {
  var dongY = confirm("Xóa bài này khỏi web?");
  if (!dongY) {
    return;
  }
  var danhSach = JSON.parse(localStorage.getItem("phong") || "[]");
  var conLai = [];
  for (var i = 0; i < danhSach.length; i++) {
    if (danhSach[i].id !== id) {
      conLai.push(danhSach[i]);
    }
  }
  localStorage.setItem("phong", JSON.stringify(conLai));
  taiBaiDaDang();
}

taiBaiDaDang();

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const sdt = inputSdt.value.replace(/ /g, "");
  if (!/^0[0-9]{9}$/.test(sdt)) {
    alert("Số điện thoại gồm 10 số, bắt đầu bằng 0.");
    return;
  }

  if (anhDaChon.length === 0) {
    hienLoi("Cần ít nhất 1 ảnh thật của phòng.");
    return;
  }

  const phiWifi = giaTri("postWifi");
  const phiDien = giaTri("postElectric");
  const phiNuoc = giaTri("postWater");
  const phiGiuXe = giaTri("postParking");

  const gia = Math.round(Number(giaTri("postPrice")) / 10000) / 100;

  const phong = {
    id: idDangSua !== "" ? idDangSua : "p_" + Date.now(),
    tenPhong: giaTri("postName"),
    phuong: giaTri("postWard"),
    diaChi: giaTri("postAddress"),
    gia: gia,
    dienTich: Number(giaTri("postArea")),
    anh: anhDaChon,  
    trangThai: "DaDuyet", // admin đăng sau khi ký hợp đồng kiểm chứng với chủ trọ

    sdtChuNha: sdt,
    phiWifi: phiWifi,
    phiDien: phiDien,
    phiNuoc: phiNuoc,
    phiGiuXe: phiGiuXe,
    moTa: moTa.value.trim(),
    ngayDang: Date.now()
  };

  const danhSach = JSON.parse(localStorage.getItem("phong") || "[]");
  if (idDangSua !== "") {
    for (let i = 0; i < danhSach.length; i++) {
      if (danhSach[i].id === idDangSua) {
        danhSach[i] = phong;
      }
    }
  } else {
    danhSach.unshift(phong);
  }

  try {
    localStorage.setItem("phong", JSON.stringify(danhSach));
  } catch (loi) {
    hienLoi("Bộ nhớ trình duyệt đã đầy, hãy bớt ảnh rồi thử lại.");
    return;
  }

  window.location.href = "../quipage/danh-sach.html";
});

function veBaoCao() {
  var hop = document.getElementById("reportList");
  var danhSach = JSON.parse(localStorage.getItem("baoTin") || "[]");
  hop.innerHTML = "";
  if (danhSach.length === 0) {
    hop.innerHTML = "<p>Chưa có báo cáo nào.</p>";
    return;
  }
  for (var i = 0; i < danhSach.length; i++) {
    var dong = document.createElement("p");
    dong.textContent =
      "Phòng " + danhSach[i].phongId + ": " + danhSach[i].lyDo +
      " (" + new Date(danhSach[i].thoiGian).toLocaleString("vi-VN") + ") ";
    var nutXoa = document.createElement("button");
    nutXoa.type = "button";
    nutXoa.textContent = "Đã xử lý";
    nutXoa.setAttribute("data-so", i);
    nutXoa.onclick = function () {
      var ds = JSON.parse(localStorage.getItem("baoTin") || "[]");
      ds.splice(Number(this.getAttribute("data-so")), 1);
      localStorage.setItem("baoTin", JSON.stringify(ds));
      veBaoCao();
    };
    dong.appendChild(nutXoa);
    hop.appendChild(dong);
  }
}

function veLichXem() {
  var hop = document.getElementById("bookingList");
  var danhSach = JSON.parse(localStorage.getItem("booking") || "[]");
  if (!Array.isArray(danhSach)) danhSach = [danhSach];
  hop.innerHTML = "";
  if (danhSach.length === 0) {
    hop.innerHTML = "<p>Chưa có lịch đặt xem nào.</p>";
    return;
  }
  for (var i = 0; i < danhSach.length; i++) {
    var dong = document.createElement("p");
    dong.textContent =
      "Phòng " + (danhSach[i].phongId || "") + ": xem ngày " +
      danhSach[i].date + " lúc " + danhSach[i].time;
    hop.appendChild(dong);
  }
}

veBaoCao();
veLichXem();
