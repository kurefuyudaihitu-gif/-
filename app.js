const WORKS = window.KUREFUYU_WORKS;

const grid = document.getElementById("gallery-grid");
const galleryButtons = document.querySelectorAll(".gallery-btn");
const lightbox = document.getElementById("lightbox");
const lightboxClose = document.getElementById("lightbox-close");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxTag = document.getElementById("lightbox-tag");
const lightboxTitle = document.getElementById("lightbox-title");
const lightboxDesc = document.getElementById("lightbox-desc");

/* トップページの2つのボタンと、それぞれで見せるカテゴリ
   （メッセージカードのボタンでは「メッセージ」と「季節・イベント」の全作品を見せる） */
const GROUP_CATEGORIES = {
  thanks: ["thanks"],
  message: ["message", "season"]
};

/* ボタンの順番どおりに作品を集める（全4作品が2つのボタンで漏れなく見られる） */
function worksOfGroup(group) {
  const categories = GROUP_CATEGORIES[group] || [];
  return categories.flatMap((category) =>
    WORKS.filter((item) => item.category === category)
  );
}

function thumbMarkup(item) {
  return `
    <div class="work-thumb-wrap">
      <img class="work-thumb" src="${item.image}" alt="${item.title}" loading="lazy" />
    </div>
  `;
}

function tagMarkup(item) {
  const date = item.date ? `<span class="work-date">${item.date}</span>` : "";
  return `<div class="card-meta"><span class="card-tag">${item.categoryLabel}</span>${date}</div>`;
}

/* 作品カード（クリックで拡大表示） */
function createWorkCard(item) {
  const card = document.createElement("article");
  card.className = "work-card";
  card.tabIndex = 0;
  card.innerHTML = `
    ${thumbMarkup(item)}
    <div class="work-body">
      ${tagMarkup(item)}
      <h3 class="work-title">${item.title}</h3>
      <p class="work-desc">${item.description}</p>
    </div>
  `;
  card.addEventListener("click", () => openLightbox(item));
  card.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openLightbox(item);
    }
  });
  return card;
}

/* ボタンの下の「全◯作品」を実際のデータから入れる */
function setCounts() {
  galleryButtons.forEach((btn) => {
    const count = btn.querySelector(".gallery-btn-sub");
    if (!count) return;
    const n = worksOfGroup(btn.dataset.group).length;
    count.textContent = `全${n}作品`;
  });
}

let openGroup = null;

/* 同じボタンをもう一度押すと閉じ、別のボタンを押すと切り替える */
function toggleGroup(group) {
  openGroup = openGroup === group ? null : group;

  galleryButtons.forEach((btn) => {
    const isOpen = btn.dataset.group === openGroup;
    btn.classList.toggle("is-open", isOpen);
    btn.setAttribute("aria-expanded", String(isOpen));
  });

  grid.innerHTML = "";

  if (!openGroup) {
    grid.hidden = true;
    return;
  }

  worksOfGroup(openGroup).forEach((item) => grid.appendChild(createWorkCard(item)));
  grid.hidden = false;
}

function openLightbox(item) {
  lightboxImg.src = item.image;
  lightboxImg.alt = item.title;
  lightboxTag.textContent = item.categoryLabel;
  lightboxTitle.textContent = item.title;
  lightboxDesc.innerHTML = item.description;
  lightbox.hidden = false;
}

function closeLightbox() {
  lightbox.hidden = true;
}

galleryButtons.forEach((btn) => {
  btn.addEventListener("click", () => toggleGroup(btn.dataset.group));
});

lightboxClose.addEventListener("click", closeLightbox);
lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) closeLightbox();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !lightbox.hidden) closeLightbox();
});

setCounts();
