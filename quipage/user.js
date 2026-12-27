const accountType = "nguoi-thue";

const authMessage = document.getElementById("authMessage");

function countText(text) {
  let count = 0;
  for (const character of text) {
    count = count + 1;
  }
  return count;
}

function handleAuth(event, successMessage) {
  event.preventDefault();
  const phoneInput = document.getElementById("phoneInput");
  const passwordInput = document.getElementById("passwordInput");

  if (!/^0[0-9]{9}$/.test(phoneInput.value)) {
    authMessage.textContent = "Số điện thoại phải đủ 10 số và bắt đầu bằng 0.";
    return;
  }

  if (countText(passwordInput.value) < 6) {
    authMessage.textContent = "Mật khẩu phải ít nhất 6 ký tự.";
    return;
  }

  const accounts = JSON.parse(localStorage.getItem("ongTroAccounts") || "[]");
  let tenNguoiDung = "";
  if (successMessage.indexOf("Tạo tài khoản") === 0) {
    let daCo = false;
    accounts.forEach(function (account) {
      if (account.soDienThoai === phoneInput.value) {
        daCo = true;
      }
    });
    if (daCo) {
      authMessage.textContent = "Số điện thoại này đã có tài khoản.";
      return;
    }
    const nameInput = document.getElementById("nameInput");
    tenNguoiDung = nameInput ? nameInput.value.trim() : "";
    tenNguoiDung = tenNguoiDung.toLowerCase().replace(/(^|\s)\S/g, function (chu) {
      return chu.toUpperCase();
    });
    if (!/^[A-Za-zÀ-ỹ]+( [A-Za-zÀ-ỹ]+)+$/.test(tenNguoiDung)) {
      authMessage.textContent = "Họ tên chỉ gồm chữ cái, không có số hay ký tự đặc biệt.";
      return;
    }
    accounts.push({
      ten: tenNguoiDung,
      soDienThoai: phoneInput.value,
      matKhau: passwordInput.value,
      loaiTaiKhoan: accountType
    });
    localStorage.setItem("ongTroAccounts", JSON.stringify(accounts));
  } else {
    let dung = false;
    accounts.forEach(function (account) {
      if (account.soDienThoai === phoneInput.value && account.matKhau === passwordInput.value) {
        dung = true;
        tenNguoiDung = account.ten || "";
      }
    });
    if (dung === false) {
      authMessage.textContent = "Số điện thoại hoặc mật khẩu chưa đúng.";
      return;
    }
  }
  localStorage.setItem("nguoiDung", JSON.stringify({
    id: phoneInput.value,
    ten: tenNguoiDung
  }));
  authMessage.textContent = successMessage;
  window.location.href = "index.html";
}

const registerForm = document.getElementById("registerForm");
const loginForm = document.getElementById("loginForm");

if (registerForm !== null) {
  registerForm.onsubmit = function (event) {
    handleAuth(event, "Tạo tài khoản thành công, chào mừng bạn tới Ong Trọ.");
  };
}

if (loginForm !== null) {
  loginForm.onsubmit = function (event) {
    handleAuth(event, "Đăng nhập thành công, chào mừng bạn tới Ong Trọ.");
  };
}
