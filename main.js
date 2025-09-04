/*~~~~~~~~~~~~ Toggle Navigation Menu ~~~~~~~~~~~~~~~~~~~~~~~~~~~*/

const navMenu = document.getElementById("nav-menu");
const navLinks = document.querySelectorAll(".nav-link");
const hamburger = document.getElementById("hamburger");

function toggleMenu() {
  if (window.innerWidth < 1024) {
    navMenu.classList.toggle("show-menu");
    hamburger.classList.toggle("ri-close-large-line");
    hamburger.classList.toggle("ri-menu-3-line");
  }
}

hamburger.addEventListener("click", toggleMenu);

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    if (window.innerWidth < 1024) {
      navMenu.classList.remove("show-menu");
      hamburger.classList.remove("ri-close-large-line");
      hamburger.classList.add("ri-menu-3-line");
    }
  });
});

window.addEventListener("resize", () => {
  if (window.innerWidth >= 1024) {
    navMenu.classList.remove("show-menu");
    hamburger.classList.remove("ri-close-large-line");
    hamburger.classList.add("ri-menu-3-line");
  }
});

/*~~~~~~~~ swiper css */
const swiper = new Swiper('.swiper', {
  // Optional parameters
  speed:400,
  spaceBetween:30,
  autoPlay:{
    delay: 3000,
    disableOnInteraction: false
  },

  // If we need pagination
  pagination: {
    el: '.swiper-pagination',
    clickable: true
  },
  grabCursor: true,
  breakpoints: {
    640: {
      slidesPerView: 1
    },
    768: {
      slidesPerView: 2
    },
    1124: {
      slidesPerView: 3
    },
  }
});

/*~~~~~~~~~~~~~~ Scroll Up ~~~~~~~~~~~~~~~~~~*/

const scrollUp = () => {
  const scrollUpBtn = document.getElementById("Scroll-Up")

  if(this.scrollY >=250) {
    scrollUpBtn.classList.remove("-bottom-1/2")
    scrollUpBtn.classList.add("bottom-4")
  }else {
    scrollUpBtn.classList.add("-bottom-1/2")
    scrollUpBtn.classList.remove("bottom-4")
  }
}
window.addEventListener("scroll", scrollUp)

/*~~~~~~~~~~~ change background header ~~~~~~~~~~~~*/

const scrollHeader = () => {
  const header = document.getElementById("navbar")

  if(this.scrollY >=50) {
    header.classList.add("border-b", "border-yellow-500")
  }else {
    header.classList.remove("border-b", "border-yellow-500")
  }
}
window.addEventListener("scroll", scrollHeader)

/*~~~~~~~~~~ active link ~~~~~~~~~~~~~~~~~~~~*/

const activeLink = () => {
  const sections = document.querySelectorAll('section')
  const navLinks = document.querySelectorAll('.nav-link')

  let current = "home"

  sections.forEach(section => {
    const sectionTop = section.offsetTop;

    if(this.ScrollY >= sectionTop - 60){
      current = section.getAttribute("id")
    }
  })

  navLinks.forEach(item => {
    item.classList.remove("active")

    if(item.href.includes(current)) {

      item.classList.add("active")

    }
  })
}
window.addEventListener("scroll", activeLink)

/*~~~~~~~~~~~~ scroll animation ~~~~~~~~~~~~~~~*/

const sr = ScrollReveal({
  origin: "top",
  distance: "60px",
  duration: 2500,
  delay: 300,
  reset: true
})

sr.reveal(`.home__data, .about__top, .popular__top, .review__top, .review__swiper, .footer__icon, .footer__content, .copy__right`)
sr.reveal(`.home__image`, {delay: 500, scale: 0.5})


sr.reveal(`.service__card, .popular__card`, {interval: 100 })

sr.reveal(`.about__leaf`, {delay: 1000, origin: "right" })

sr.reveal(`.about__item__1-content, .about__item__2-img`, {origin: "right" })

sr.reveal(`.about__item__2-content, .about__item__1-img`, {origin: "left" })

sr.reveal(`.review__leaf, .footer__floral`, {delay: 1000, origin: "left" })







