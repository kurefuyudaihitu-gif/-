/* ============================================================
   サンプル一覧：写真の一覧と拡大表示（ライトボックス）
   - タップ／クリックで拡大
   - 閉じる：×ボタン・背景クリック・Escキー
   - 前へ／次へ：左右ボタン・キーボードの←→・スマホのスワイプ
   ============================================================ */

const cards = Array.from(document.querySelectorAll(".sample-card"));
const lightbox = document.getElementById("lightbox");
const lightboxClose = document.getElementById("lightbox-close");
const lightboxPrev = document.getElementById("lightbox-prev");
const lightboxNext = document.getElementById("lightbox-next");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxTitle = document.getElementById("lightbox-title");
const lightboxDesc = document.getElementById("lightbox-desc");
const lightboxCounter = document.getElementById("lightbox-counter");

let current = 0;
let lastFocused = null;

function render(index) {
  current = (index + cards.length) % cards.length;
  const card = cards[current];
  lightboxImg.src = card.dataset.image;
  lightboxImg.alt = card.querySelector("img").alt;
  lightboxTitle.textContent = card.dataset.title || "";
  lightboxDesc.textContent = card.dataset.desc || "";
  lightboxDesc.hidden = !card.dataset.desc;
  lightboxCounter.textContent = `${current + 1} / ${cards.length}`;
}

function openLightbox(index) {
  lastFocused = document.activeElement;
  render(index);
  lightbox.hidden = false;
  document.body.classList.add("is-lightbox-open");
  lightboxClose.focus();
}

function closeLightbox() {
  lightbox.hidden = true;
  document.body.classList.remove("is-lightbox-open");
  if (lastFocused && typeof lastFocused.focus === "function") {
    lastFocused.focus();
  }
}

cards.forEach((card, index) => {
  card.addEventListener("click", () => openLightbox(index));
});

lightboxClose.addEventListener("click", closeLightbox);
lightboxPrev.addEventListener("click", () => render(current - 1));
lightboxNext.addEventListener("click", () => render(current + 1));

/* 背景（写真の外側）をクリックしたら閉じる */
lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) closeLightbox();
});

/* キーボード操作 */
document.addEventListener("keydown", (e) => {
  if (lightbox.hidden) return;
  if (e.key === "Escape") {
    closeLightbox();
  } else if (e.key === "ArrowLeft") {
    e.preventDefault();
    render(current - 1);
  } else if (e.key === "ArrowRight") {
    e.preventDefault();
    render(current + 1);
  }
});

/* スマホのスワイプで前へ／次へ */
let touchStartX = 0;
let touchStartY = 0;
lightbox.addEventListener(
  "touchstart",
  (e) => {
    const t = e.changedTouches[0];
    touchStartX = t.clientX;
    touchStartY = t.clientY;
  },
  { passive: true }
);

lightbox.addEventListener(
  "touchend",
  (e) => {
    const t = e.changedTouches[0];
    const dx = t.clientX - touchStartX;
    const dy = t.clientY - touchStartY;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) {
      render(current + (dx < 0 ? 1 : -1));
    }
  },
  { passive: true }
);
