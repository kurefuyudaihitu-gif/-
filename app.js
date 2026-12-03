/* ============================================================
   トップページ：今月のカード スライドと拡大表示（ライトボックス）
   ============================================================ */

const lightbox = document.getElementById("lightbox");
const lightboxClose = document.getElementById("lightbox-close");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxTag = document.getElementById("lightbox-tag");
const lightboxTitle = document.getElementById("lightbox-title");
const lightboxDesc = document.getElementById("lightbox-desc");

/* 拡大表示（タグが空のときはタグを隠す） */
function openLightbox(item) {
  lightboxImg.src = item.image;
  lightboxImg.alt = item.title;
  lightboxTag.textContent = item.categoryLabel || "";
  lightboxTag.hidden = !item.categoryLabel;
  lightboxTitle.textContent = item.title;
  lightboxDesc.textContent = item.desc || "";
  lightboxDesc.hidden = !item.desc;
  lightbox.hidden = false;
}

function closeLightbox() {
  lightbox.hidden = true;
}

lightboxClose.addEventListener("click", closeLightbox);
lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) closeLightbox();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !lightbox.hidden) closeLightbox();
});

/* ------------------------------------------------------------
   今月のカード：横スライド（スワイプ＋左右ボタン＋ドット）
   ------------------------------------------------------------ */
const track = document.getElementById("monthly-track");
const prevBtn = document.getElementById("monthly-prev");
const nextBtn = document.getElementById("monthly-next");
const dotsWrap = document.getElementById("monthly-dots");
const slides = track ? Array.from(track.querySelectorAll(".monthly-slide")) : [];

let slideIndex = 0;

/* ドットを作る */
slides.forEach((_, i) => {
  const dot = document.createElement("button");
  dot.type = "button";
  dot.className = "monthly-dot";
  dot.setAttribute("aria-label", `${i + 1}枚目のカードへ`);
  dot.addEventListener("click", () => goToSlide(i));
  dotsWrap.appendChild(dot);
});

function markDot() {
  dotsWrap.querySelectorAll(".monthly-dot").forEach((dot, i) => {
    dot.classList.toggle("is-active", i === slideIndex);
  });
}

function goToSlide(i) {
  slideIndex = Math.max(0, Math.min(slides.length - 1, i));
  track.scrollTo({
    left: track.clientWidth * slideIndex,
    behavior: "smooth",
  });
  markDot();
}

/* スワイプ・スクロールに追従して現在位置を取る */
let scrollRaf = 0;
track.addEventListener("scroll", () => {
  cancelAnimationFrame(scrollRaf);
  scrollRaf = requestAnimationFrame(() => {
    const i = Math.round(track.scrollLeft / track.clientWidth);
    if (i !== slideIndex) {
      slideIndex = Math.max(0, Math.min(slides.length - 1, i));
      markDot();
    }
  });
});

prevBtn.addEventListener("click", () => goToSlide(slideIndex - 1));
nextBtn.addEventListener("click", () => goToSlide(slideIndex + 1));

/* キーボードの左右で動かす */
track.addEventListener("keydown", (e) => {
  if (e.key === "ArrowLeft") {
    e.preventDefault();
    goToSlide(slideIndex - 1);
  } else if (e.key === "ArrowRight") {
    e.preventDefault();
    goToSlide(slideIndex + 1);
  }
});

/* タップで拡大表示 */
track.querySelectorAll(".monthly-zoom").forEach((btn) => {
  btn.addEventListener("click", () => {
    openLightbox({
      image: btn.dataset.image,
      title: btn.dataset.title,
      categoryLabel: "今月のカード",
      desc: "",
    });
  });
});

markDot();
