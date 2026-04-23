//------------- Navbar Toggle ---------------------------//

const menuToggle = document.getElementById('menu-toggle');
menuToggle.addEventListener('change', () => {
  document.body.style.overflow = menuToggle.checked ? 'hidden' : '';
});
const overlay = document.querySelector('.overlay');
overlay.addEventListener('click', () => {
  menuToggle.checked = false;
  document.body.style.overflow = '';
});

//-------------  Fullscreen Search Toggle ---------------------------//

const showSearch = document.getElementById('showSearch');
const searchOverlay = document.querySelector('.search-overlay');
const hideBtn = document.querySelector('.hideBtn');

showSearch.addEventListener('click', () => {
  searchOverlay.style.display = 'block';
  document.body.style.overflow = 'hidden';
});

hideBtn.addEventListener('click', () => {
  searchOverlay.style.display = 'none';
  document.body.style.overflow = 'visible';
});

//------------- Side Menu Toggle ---------------------------//

const sideMenu = document.getElementById('sideMenu');
const sidemenuBar = document.getElementById('sidemenuBar');
const showSideMenu = document.getElementById('showSideMenu');
const closeSide = document.getElementById('closeSide');

showSideMenu.addEventListener('click', () => {
  sideMenu.classList.add('active');
  sidemenuBar.classList.add('active');
  document.body.style.overflow = 'hidden';
});

closeSide.addEventListener('click', closeSideMenu);
sidemenuBar.addEventListener('click', closeSideMenu);

function closeSideMenu() {
  sideMenu.classList.remove('active');
  sidemenuBar.classList.remove('active');
  document.body.style.overflow = '';
}

// =============== -- Product-Section -- =============================

var swiper = new Swiper(".mySwiper-product", {
  slidesPerView: 3,
  spaceBetween: 50,
  loop: true,
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
  breakpoints: {
    0: {
      slidesPerView: 1
    },
    768: {
      slidesPerView: 3
    }
  }
});

// ===================================================  PRODUCT-SECTION ( HERAT )

const buttons = document.querySelectorAll(".best-selling-btns button"),
  cards = document.querySelectorAll(".Product-card .card"),
  box = document.querySelector(".card-emp");

buttons.forEach(btn => btn.onclick = e => {
  document.querySelector(".best-selling-btns .active")?.classList.remove("active");
  e.target.classList.add("active");
  box.innerHTML = "";
  if (btn.dataset.name === "all") {
    cards.forEach(c => box.appendChild(c.parentElement));
  } else {
    cards.forEach(c => c.dataset.name === btn.dataset.name && box.appendChild(c.parentElement));
  }
});

// ===================== heart-btn ========================== //

const hearts = document.querySelectorAll(".heart");

hearts.forEach(heart => {
  heart.addEventListener("click", () => {
    heart.classList.toggle("active");
  });
});


// ====================== review - section  =================== //

var swiper = new Swiper(".mySwiper-review", {
  slidesPerView: 1,
  spaceBetween: 30,
  loop: true,
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },
  breakpoints: {
    0: {
      slidesPerView: 1
    },
    768: {
      slidesPerView: 2
    }
  }
});

// ===================== -- Lead-Seaction -- ===================

var swiper = new Swiper(".mySwiper-lead", {
  slidesPerView: 3,
  spaceBetween: 20,
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },
});