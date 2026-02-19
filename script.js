const root = document.documentElement;

// Theme
const themeBtn = document.getElementById("themeBtn");
const themeBtnMobile = document.getElementById("themeBtnMobile");

function setTheme(next) {
  if (next === "light") root.classList.add("light");
  else root.classList.remove("light");

  localStorage.setItem("theme", next);

  const icon = next === "light" ? "☀️" : "🌙";
  if (themeBtn) themeBtn.textContent = `${icon} Тема`;
  if (themeBtnMobile) themeBtnMobile.textContent = `${icon} Тема`;
}

const savedTheme = localStorage.getItem("theme");
setTheme(savedTheme === "light" ? "light" : "dark");

themeBtn?.addEventListener("click", () => {
  const isLight = root.classList.contains("light");
  setTheme(isLight ? "dark" : "light");
});
themeBtnMobile?.addEventListener("click", () => {
  const isLight = root.classList.contains("light");
  setTheme(isLight ? "dark" : "light");
});

// Mobile menu
const burger = document.getElementById("burger");
const mobileMenu = document.getElementById("mobileMenu");

burger?.addEventListener("click", () => {
  const open = mobileMenu.classList.toggle("show");
  burger.setAttribute("aria-expanded", open ? "true" : "false");
  mobileMenu.setAttribute("aria-hidden", open ? "false" : "true");
});

mobileMenu?.querySelectorAll("a").forEach(a => {
  a.addEventListener("click", () => {
    mobileMenu.classList.remove("show");
    burger.setAttribute("aria-expanded", "false");
    mobileMenu.setAttribute("aria-hidden", "true");
  });
});

// Modal for gallery tiles
const modal = document.getElementById("modal");
const modalTitle = document.getElementById("modalTitle");
const modalText = document.getElementById("modalText");
const modalClose = document.getElementById("modalClose");

function openModal(title, text){
  modalTitle.textContent = title;
  modalText.textContent = text;
  modal.classList.add("show");
  modal.setAttribute("aria-hidden", "false");
}

function closeModal(){
  modal.classList.remove("show");
  modal.setAttribute("aria-hidden", "true");
}

document.querySelectorAll(".tile").forEach(tile => {
  tile.addEventListener("click", () => {
    openModal(tile.dataset.title || "Ою", tile.dataset.text || "");
  });
});

modal?.addEventListener("click", (e) => {
  if (e.target?.dataset?.close === "true") closeModal();
});
modalClose?.addEventListener("click", closeModal);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeModal();
});

// Орнамент фото в "Элементтер жинағы"
const ornTitle = document.getElementById("ornTitle");
const ornDesc = document.getElementById("ornDesc");
const ornImg = document.getElementById("ornImg");

const ORNAMENTS = {
  horn: {
    title: "Қошқар мүйіз",
    desc: "Күш, береке, молшылық символы ретінде кең таралған мотив.",
    img: "https://upload.wikimedia.org/wikipedia/commons/2/20/%D0%9A%D0%B0%D0%B7%D0%B0%D1%85%D1%81%D0%BA%D0%B8%D0%B9_%D0%B2%D0%BE%D0%B9%D0%BB%D0%BE%D1%87%D0%BD%D1%8B%D0%B9_%D0%BA%D0%BE%D0%B2%D0%B5%D1%80.jpg"
  },
  bird: {
    title: "Құс қанаты",
    desc: "Бақыт, еркіндік және қанат жайған құстың бейнесін тұспалдайды.",
    img: "https://upload.wikimedia.org/wikipedia/commons/2/24/Kazakh_ornaments.jpg"
  },
  yurt1: {
    title: "Киіз үй есігіндегі ою",
    desc: "Дәстүрлі бұйымдарда геометриялық және өсімдік тектес өрнектер көп қолданылады.",
    img: "https://upload.wikimedia.org/wikipedia/commons/8/8b/%D0%94%D0%B2%D0%B5%D1%80%D1%8C_%D1%8E%D1%80%D1%82%D1%8B_01.jpg"
  },
  yurt2: {
    title: "Ою фрагменті",
    desc: "Ұсақ деталь арқылы композиция, жиек және симметрия логикасы көрінеді.",
    img: "https://upload.wikimedia.org/wikipedia/commons/d/df/%D0%94%D0%B2%D0%B5%D1%80%D1%8C_%D1%8E%D1%80%D1%82%D1%8B_%D0%A4%D1%80%D0%B0%D0%B3%D0%BC%D0%B5%D0%BD%D1%82_02.jpg"
  }
};

function setOrnament(key){
  if (key === "clear") {
    ornTitle.textContent = "Интерактив аймақ";
    ornDesc.textContent = "Төмендегі батырмаларды басып, ою-өрнектің фотосын көр.";
    ornImg.src = ORNAMENTS.horn.img;
    ornImg.alt = "Орнамент";
    return;
  }

  const o = ORNAMENTS[key];
  if (!o) return;

  ornTitle.textContent = o.title;
  ornDesc.textContent = o.desc;
  ornImg.src = o.img;
  ornImg.alt = o.title;
}

document.querySelectorAll("[data-orn]").forEach(btn => {
  btn.addEventListener("click", () => setOrnament(btn.dataset.orn));
});

// Contact form demo
const form = document.getElementById("contactForm");
const note = document.getElementById("formNote");

form?.addEventListener("submit", (e) => {
  e.preventDefault();
  note.textContent = "✅ Демо: хабарлама қабылданды (шын жіберілмейді).";
  form.reset();
});
