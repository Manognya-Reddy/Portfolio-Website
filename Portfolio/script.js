const popupBtn = document.getElementById("popup-btn");
const popup = document.getElementById("pop-up");
const homepage = document.getElementById("homepage");

popupBtn.addEventListener("click", () => {
  popup.style.display = "none";
  homepage.classList.remove("hidden");
});

new Swiper(".mySwiper", {
  loop: true,
  pagination: {
    el: ".swiper-pagination",
    clickable: true
  },
  autoplay: {
    delay: 2500
  }
});
