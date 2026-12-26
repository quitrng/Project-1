var nguoiDungDangNhap = JSON.parse(localStorage.getItem("nguoiDung") || "null");

if (nguoiDungDangNhap !== null) {
  var nutDangKy = document.querySelector('a[href$="dang-ky.html"]');
  var nutDangNhap = document.querySelector('a[href$="dang-nhap.html"]');

  if (nutDangKy !== null && nutDangNhap !== null) {
    var tenHienThi = nguoiDungDangNhap.ten;
    if (tenHienThi === "") {
      tenHienThi = nguoiDungDangNhap.id;
    }

    var chuXinChao = document.createElement("span");
    chuXinChao.textContent = "Xin chào, " + tenHienThi;
    chuXinChao.style.fontWeight = "700";
    chuXinChao.style.fontSize = "14px";
    chuXinChao.style.whiteSpace = "nowrap";

    var nutDangXuat = document.createElement("a");
    nutDangXuat.href = "#";
    nutDangXuat.className = nutDangNhap.className;
    nutDangXuat.innerHTML = "<span>Đăng xuất</span>";
    nutDangXuat.onclick = function (event) {
      event.preventDefault();
      localStorage.removeItem("nguoiDung");
      window.location.reload();
    };

    nutDangKy.parentNode.replaceChild(chuXinChao, nutDangKy);
    nutDangNhap.parentNode.replaceChild(nutDangXuat, nutDangNhap);
  }
}
