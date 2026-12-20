const toast = document.getElementById("toast");
const mainPhotoTitle = document.getElementById("mainPhotoTitle");
const mainPhotoSub = document.getElementById("mainPhotoSub");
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
    mainPhotoTitle.textContent = thumb.dataset.title;
    mainPhotoSub.textContent = "Ảnh minh họa — dữ liệu mẫu";
    photoCount.textContent = thumb.dataset.count;
  });
});

const showPhoneBtn = document.getElementById("showPhoneBtn");
const phoneText = document.getElementById("phoneText");

showPhoneBtn.addEventListener("click", function () {
  const ok = confirm("Không chuyển cọc trước khi xem phòng trực tiếp. Bạn vẫn muốn xem số chủ nhà?");
  if (ok) {
    phoneText.textContent = "0900 000 000";
    showToast("Đã hiện số chủ nhà mẫu");
  }
});

const reviewForm = document.getElementById("reviewForm");
const reviewList = document.getElementById("reviewList");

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
  addReview(text);
});

reviewForm.addEventListener("submit", function (event) {
  event.preventDefault();
  const input = document.getElementById("reviewText");
  const text = input.value.trim();
  if (text === "") {
    return;
  }
  addReview(text);
  savedReviews.push(text);
  localStorage.setItem("reviews", JSON.stringify(savedReviews));
  reviewForm.reset();
  showToast("Đã gửi nhận xét");
});

const bookingForm = document.getElementById("bookingForm");
const bookingMessage = document.getElementById("bookingMessage");

bookingForm.addEventListener("submit", function (event) {
  event.preventDefault();
  const booking = {
    date: document.getElementById("bookingDate").value,
    time: document.getElementById("bookingTime").value
  };
  localStorage.setItem("booking", JSON.stringify(booking));
  bookingMessage.textContent = "Đã lưu lịch xem phòng vào " + booking.date + " lúc " + booking.time + ".";
  showToast("Đặt lịch xem phòng thành công");
});
