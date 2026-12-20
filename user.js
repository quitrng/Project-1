const studentButton = document.getElementById("studentButton");
const landlordButton = document.getElementById("landlordButton");
let accountType = "sinh-vien";
if (landlordButton.className === "page4__type--active") {
  accountType = "chu-nha";
}

function chooseStudent() {
  studentButton.className = "page4__type--active";
  landlordButton.className = "";
  accountType = "sinh-vien";
}

function chooseLandlord() {
  landlordButton.className = "page4__type--active";
  studentButton.className = "";
  accountType = "chu-nha";
}

studentButton.onclick = chooseStudent;
landlordButton.onclick = chooseLandlord;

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

  if (countText(phoneInput.value) !== 10 || phoneInput.value[0] !== "0") {
    authMessage.textContent = "Số điện thoại phải đủ 10 số và bắt đầu bằng 0.";
    return;
  }

  if (countText(passwordInput.value) < 6) {
    authMessage.textContent = "Mật khẩu phải ít nhất 6 ký tự.";
    return;
  }

  localStorage.setItem("ongTroAccountType", accountType);
  authMessage.textContent = successMessage;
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
