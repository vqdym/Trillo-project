const navItems = document.querySelectorAll(".side-nav__item");
const htmlElement = document.documentElement;

navItems.forEach((item) => {
  item.addEventListener("click", function () {
    navItems.forEach((el) => el.classList.remove("side-nav__item--active"));
    item.classList.add("side-nav__item--active");
  });
});

const galleryPrevBtn = document.querySelector(".gallery__btn--prev");
const galleryNextBtn = document.querySelector(".gallery__btn--next");

const images = document.querySelectorAll(".gallery__item");

const popupButtonPrev = document.querySelector(".popup__container__btn--left");
const popupButtonNext = document.querySelector(".popup__container__btn--right");
const popupButtonClose = document.querySelector(
  ".popup__container__btn--close"
);

let currentIndex = 0;

function loadShow() {
  images.forEach((item, index) => {
    item.style.transform = "translateX(-50%, -50%)";
  });

  images[currentIndex].style.transform = "translate(-150%, -50%)";

  for (let i = currentIndex + 1, stt = 1; i < images.length; i++, stt++) {
    images[i].style.transform = `translate(${-150 + 100 * stt}%, -50%)`;
  }

  for (let i = currentIndex - 1, stt = 1; i > -1; i--, stt++) {
    images[i].style.transform = `translate(${-150 - 100 * stt}%, -50%)`;
  }

  galleryPrevBtn.style.display = currentIndex === 0 ? "none" : "inline-block";
  galleryNextBtn.style.display =
    currentIndex === images.length - 3 ? "none" : "inline-block";
}

galleryNextBtn.addEventListener("click", () => {
  if (currentIndex < images.length - 3) {
    currentIndex++;
    loadShow();
  }
});

galleryPrevBtn.addEventListener("click", () => {
  if (currentIndex > 0) {
    currentIndex--;
    loadShow();
  }
});
loadShow();

/////POPUP WINDOW/////
//////////////////////

const popup = document.querySelector(".popup");
const popupBtnPrev = document.querySelector(".popup__container__btn--left");
const popupBtnNext = document.querySelector(".popup__container__btn--right");
const popupImgEl = document.querySelector(".popup__container__img");
const galleryImages = document.querySelectorAll(".gallery__photo");
const popupNumberFirstNum = document.querySelector(
  ".popup__container__number-of-img--first-num"
);
const popupNumberSecondNum = document.querySelector(
  ".popup__container__number-of-img--second-num"
);

let currentIndex2 = 0;

function updatePopup(currentIndex) {
  let imageSrc = galleryImages[currentIndex].getAttribute("src");
  let imageAlt = galleryImages[currentIndex].getAttribute("alt");
  popupImgEl.setAttribute("src", imageSrc);
  popupImgEl.setAttribute("alt", imageAlt);

  if (currentIndex <= 0) {
    popupBtnPrev.style.opacity = 0;
    popupBtnPrev.style.pointerEvents = "none";
  } else {
    popupBtnPrev.style.opacity = 1;
    popupBtnPrev.style.pointerEvents = "all";
  }
  if (currentIndex >= galleryImages.length - 1) {
    popupBtnNext.style.opacity = 0;
    popupBtnNext.style.pointerEvents = "none";
  } else {
    popupBtnNext.style.opacity = 1;
    popupBtnNext.style.pointerEvents = "all";
  }

  popupNumberSecondNum.textContent = galleryImages.length;
  popupNumberFirstNum.textContent = currentIndex + 1;
}

galleryImages.forEach((img, index) => {
  img.addEventListener("click", function () {
    currentIndex2 = index;
    updatePopup(currentIndex2);
    popup.classList.add("popup--active");
    htmlElement.classList.add("no-scroll");
  });
});

popupBtnNext.addEventListener("click", function () {
  currentIndex2++;
  updatePopup(currentIndex2);
});
popupBtnPrev.addEventListener("click", function () {
  currentIndex2--;
  updatePopup(currentIndex2);
});

popupButtonClose.addEventListener("click", function () {
  popup.classList.remove("popup--active");
  htmlElement.classList.remove("no-scroll");
});

document.addEventListener("keydown", function (e) {
  if (e.key === "Escape" && popup.classList.contains("popup--active")) {
    popup.classList.remove("popup--active");
    htmlElement.classList.remove("no-scroll");
  } else if (e.key === "ArrowRight") {
    currentIndex2++;
    updatePopup(currentIndex2);
  } else if (e.key === "ArrowLeft") {
    currentIndex2--;
    updatePopup(currentIndex2);
  }
});

popup.addEventListener("click", function (e) {
  if (e.target === popup && popup.classList.contains("popup--active")) {
    popup.classList.remove("popup--active");
    htmlElement.classList.remove("no-scroll");
  }
});

/////////////////////////
// POPUP-PROFILE

const popupProfile = document.querySelector(".popup-profile-container");
const profileEl = document.querySelector(".user-nav__user");
const popupProfileBtn = document.querySelector(".popup-profile__item");

profileEl.addEventListener("click", function (e) {
  e.stopPropagation();
  popupProfile.classList.toggle("popup-profile-container--active");
});

document.addEventListener("click", function (e) {
  if (
    !popupProfile.contains(e.target) &&
    popupProfile.classList.contains("popup-profile-container--active")
  ) {
    popupProfile.classList.toggle("popup-profile-container--active");
  }
});
