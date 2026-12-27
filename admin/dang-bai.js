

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

    var nutXem = document.createElement("a");
    nutXem.className = "btn btn-light";
    nutXem.textContent = "Xem bài";
    nutXem.href = "../longpage/noi-dung-phong.html?id=" + bai.id;
    dong.appendChild(nutXem);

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
      document.getElementById("postElectric").value = String(bai.phiDien).replace(/[^0-9]/g, "");
      document.getElementById("postWater").value = String(bai.phiNuoc).replace(/[^0-9]/g, "");
      document.getElementById("postParking").value = String(bai.phiGiuXe).replace(/[^0-9]/g, "");
      moTa.value = bai.moTa;
      demKyTu.textContent = moTa.value.length + "/500";
      anhDaChon = bai.anh;
      veAnh();
      document.querySelector(".btn--submit").textContent = "Lưu thay đổi";
      document.getElementById("cancelEdit").hidden = false;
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

  if (giaTri("postName").length < 10) {
    alert("Tên phòng ngắn quá, ghi rõ tên phòng và đặc điểm chính.");
    return;
  }
  if (giaTri("postAddress").length < 5) {
    alert("Địa chỉ ngắn quá, ghi rõ số nhà và tên đường.");
    return;
  }
  if (moTa.value.trim().length < 20) {
    alert("Mô tả ngắn quá, viết ít nhất 20 ký tự.");
    return;
  }
  if (!/^[0-9]+$/.test(giaTri("postPrice"))) {
    alert("Giá thuê chỉ nhập số, không ghi chữ hay ký tự lạ.");
    return;
  }
  var giaThue = Number(giaTri("postPrice"));
  var dienTich = Number(giaTri("postArea"));
  if (giaThue < 100000 || giaThue > 20000000) {
    alert("Giá thuê phải từ 100.000đ đến 20.000.000đ/tháng.");
    return;
  }
  if (dienTich < 5 || dienTich > 100) {
    alert("Diện tích phải từ 5 đến 100 m².");
    return;
  }

  var cacPhi = [giaTri("postElectric"), giaTri("postWater"), giaTri("postParking")];
  for (var k = 0; k < cacPhi.length; k++) {
    if (cacPhi[k] !== "" && !/^[0-9]+$/.test(cacPhi[k])) {
      alert("Phí điện, nước, giữ xe chỉ nhập số, đơn vị đã ghi sẵn ở nhãn ô.");
      return;
    }
  }

  if (anhDaChon.length === 0) {
    hienLoi("Cần ít nhất 1 ảnh thật của phòng.");
    return;
  }

  const phiWifi = giaTri("postWifi");
  function dinhDangPhi(so, donVi) {
    if (so === "") return "";
    return Number(so).toLocaleString("vi-VN") + donVi;
  }
  const phiDien = dinhDangPhi(giaTri("postElectric"), "đ/kWh");
  const phiNuoc = dinhDangPhi(giaTri("postWater"), "đ/người");
  const phiGiuXe = dinhDangPhi(giaTri("postParking"), "đ/xe");

  const gia = Math.round(Number(giaTri("postPrice")) / 10000) / 100;

  const phong = {
    id: idDangSua !== "" ? idDangSua : "p_" + Date.now(),
    tenPhong: giaTri("postName"),
    phuong: giaTri("postWard"),
    diaChi: giaTri("postAddress"),
    gia: gia,
    dienTich: Number(giaTri("postArea")),
    anh: anhDaChon,  
    trangThai: "DaDuyet",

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

  document.getElementById("adminMessage").textContent =
    idDangSua !== "" ? "Đã lưu thay đổi. Bấm Xem bài ở danh sách dưới để kiểm tra."
                     : "Đã đăng bài. Bài hiện ở đầu trang danh sách phòng.";
  idDangSua = "";
  document.querySelector(".btn--submit").textContent = "Đăng tin";
  document.getElementById("cancelEdit").hidden = true;
  taiBaiDaDang();
});

function tenPhongTheoId(id) {
  for (var i = 0; i < rooms.length; i++) {
    if (String(rooms[i].id) === String(id)) return rooms[i].ten;
  }
  var phongDang = JSON.parse(localStorage.getItem("phong") || "[]");
  for (var j = 0; j < phongDang.length; j++) {
    if (String(phongDang[j].id) === String(id)) return phongDang[j].tenPhong;
  }
  return "Phòng trọ";
}

function taoThe(tieuDe, noiDung) {
  var the = document.createElement("div");
  the.style.border = "1px solid #fed7aa";
  the.style.borderRadius = "10px";
  the.style.padding = "12px 14px";
  the.style.marginBottom = "10px";
  the.style.background = "#fff7ed";
  var dong1 = document.createElement("p");
  dong1.style.fontWeight = "700";
  dong1.textContent = tieuDe;
  var dong2 = document.createElement("p");
  dong2.textContent = noiDung;
  the.appendChild(dong1);
  the.appendChild(dong2);
  return the;
}

function veBaoCao() {
  var hop = document.getElementById("reportList");
  var danhSach = JSON.parse(localStorage.getItem("baoTin") || "[]");
  hop.innerHTML = "";
  if (danhSach.length === 0) {
    hop.innerHTML = "<p>Chưa có báo cáo nào.</p>";
    return;
  }
  for (var i = 0; i < danhSach.length; i++) {
    var the = taoThe(
      tenPhongTheoId(danhSach[i].phongId),
      "Trạng thái: Chưa xử lý · Lý do: " + danhSach[i].lyDo + " · " +
        new Date(danhSach[i].thoiGian).toLocaleString("vi-VN")
    );
    var nutXoa = document.createElement("button");
    nutXoa.type = "button";
    nutXoa.textContent = "Đánh dấu đã xử lý";
    nutXoa.setAttribute("data-so", i);
    nutXoa.onclick = function () {
      var ds = JSON.parse(localStorage.getItem("baoTin") || "[]");
      ds.splice(Number(this.getAttribute("data-so")), 1);
      localStorage.setItem("baoTin", JSON.stringify(ds));
      veBaoCao();
    };
    the.appendChild(nutXoa);
    hop.appendChild(the);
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
    var ngay = danhSach[i].date.split("-");
    var the = taoThe(
      tenPhongTheoId(danhSach[i].phongId),
      "Xem phòng ngày " + ngay[2] + "/" + ngay[1] + "/" + ngay[0] +
        " lúc " + danhSach[i].time +
        (danhSach[i].tenNguoiDat ? " · " + danhSach[i].tenNguoiDat + " · " + danhSach[i].sdtNguoiDat : "")
    );
    var nutXoaLich = document.createElement("button");
    nutXoaLich.type = "button";
    nutXoaLich.textContent = "Xóa lịch";
    nutXoaLich.setAttribute("data-so", i);
    nutXoaLich.onclick = function () {
      var ds = JSON.parse(localStorage.getItem("booking") || "[]");
      if (!Array.isArray(ds)) ds = [ds];
      ds.splice(Number(this.getAttribute("data-so")), 1);
      localStorage.setItem("booking", JSON.stringify(ds));
      veLichXem();
    };
    the.appendChild(nutXoaLich);
    hop.appendChild(the);
  }
}

veBaoCao();
veLichXem();

document.getElementById("cancelEdit").onclick = function () {
  window.location.reload();
};
