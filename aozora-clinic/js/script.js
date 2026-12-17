const slides = document.querySelectorAll('.hero-img');
let currentIndex = 0;

if (slides.length > 1) {
  setInterval(() => {
    // 今の画像の表示を消す
    slides[currentIndex].classList.remove('is-active');

    // 次の画像の番号へ（最後まで行ったら0に戻る）
    currentIndex = (currentIndex + 1) % slides.length;

    // 次の画像を表示する
    slides[currentIndex].classList.add('is-active');
  }, 5000); // 5000ミリ秒 = 5秒ごとに切り替え
}

document.addEventListener("DOMContentLoaded", () => {
  const hamburgerBtn = document.querySelector(".hamburger-btn");
  const globalNav = document.querySelector(".global-nav");

  if (!hamburgerBtn || !globalNav) return;

  const closeMenu = () => {
    hamburgerBtn.classList.remove("is-open");
    globalNav.classList.remove("is-open");
    hamburgerBtn.setAttribute("aria-expanded", "false");
    hamburgerBtn.setAttribute("aria-label", "メニューを開く");
  };

  hamburgerBtn.addEventListener("click", () => {
    const isOpen = hamburgerBtn.classList.toggle("is-open");
    globalNav.classList.toggle("is-open", isOpen);
    hamburgerBtn.setAttribute("aria-expanded", String(isOpen));
    hamburgerBtn.setAttribute("aria-label", isOpen ? "メニューを閉じる" : "メニューを開く");
  });

  globalNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });
});