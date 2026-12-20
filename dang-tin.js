// Trang Đăng tin: lưu phòng vào localStorage (khóa "phong", theo bảng dữ liệu của Qúi)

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

// Tính điểm tin cậy (/100) theo bộ tiêu chí kiểm chứng của nhóm.
// Lúc đăng tin chỉ tính được 2 tiêu chí tự động (tối đa 25 điểm):
//  - Giá thuê sát mặt bằng khu vực Gò Vấp: +10 (2,8–5 triệu/phòng riêng hoặc 1,4–1,8 triệu/KTX)
//  - Công khai phụ phí: mỗi khoản (điện, nước, wifi, giữ xe) 3 điểm, đủ 4 khoản cộng thêm 3 (tối đa 15)
// Các tiêu chí còn lại (chủ nhà, địa chỉ và ảnh, đánh giá, an toàn khu vực, điều khoản cọc)
// do bước duyệt chấm.
// Nhãn tin cậy tính theo Figma: từ 75 là Đáng tin, 50–74 là Cần kiểm tra, dưới 50 là Nguy hiểm
//Tin mới chưa duyệt chỉ có tối đa 25 điểm nên tạm để
// "Cần kiểm tra" và trang hiển thị "Cập nhật sau" cho tới khi duyệt xong.
function tinhDiem(gia, cacKhoanPhi) {
  let diem = 0;
  if ((gia >= 2.8 && gia <= 5) || (gia >= 1.4 && gia <= 1.8)) {
    diem += 10;
  }
  let soKhoan = 0;
  for (let i = 0; i < cacKhoanPhi.length; i++) {
    if (cacKhoanPhi[i]) soKhoan++;
  }
  diem += soKhoan * 3;
  if (soKhoan === 4) diem += 3;
  return diem;
}


form.addEventListener("submit", function (e) {
  e.preventDefault();

  // Kiểm tra số điện thoại: 10 số, bắt đầu bằng 0
  const sdt = inputSdt.value.replace(/ /g, "");
  if (!/^0[0-9]{9}$/.test(sdt)) {
    alert("Số điện thoại gồm 10 số, bắt đầu bằng 0.");
    return;
  }

  // Phải có ít nhất 1 ảnh
  if (anhDaChon.length === 0) {
    hienLoi("Cần ít nhất 1 ảnh thật của phòng.");
    return;
  }

  const phiWifi = giaTri("postWifi");
  const phiDien = giaTri("postElectric");
  const phiNuoc = giaTri("postWater");
  const phiGiuXe = giaTri("postParking");

  const gia = Math.round(Number(giaTri("postPrice")) / 10000) / 100;   // triệu/tháng
  const diem = tinhDiem(gia, [phiWifi, phiDien, phiNuoc, phiGiuXe]);

  const phong = {
    id: "p_" + Date.now(),
    tenPhong: giaTri("postName"),
    phuong: giaTri("postWard"),
    diaChi: giaTri("postAddress"),
    gia: gia,
    dienTich: Number(giaTri("postArea")),
    anh: anhDaChon,
    diemTinCay: diem,
    nhanTinCay: "Cần kiểm tra",  
    trangThai: "ChoDuyet",
    coDo: false,

    sdtChuNha: sdt,
    phiWifi: phiWifi,
    phiDien: phiDien,
    phiNuoc: phiNuoc,
    phiGiuXe: phiGiuXe,
    moTa: moTa.value.trim(),
    ngayDang: Date.now()
  };
  const danhSach = JSON.parse(localStorage.getItem("phong") || "[]");
  danhSach.unshift(phong);

  try {
    localStorage.setItem("phong", JSON.stringify(danhSach));
  } catch (loi) {
    hienLoi("Bộ nhớ trình duyệt đã đầy, hãy bớt ảnh rồi thử lại.");
    return;
  }

  window.location.href = "danh-sach-phong.html";
});
