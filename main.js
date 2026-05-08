(function() {
  window.onload = function () {
      if (typeof history.pushState === "function") {
          history.pushState("jibberish", null, null);
          window.onpopstate = function () {
              history.pushState('invisible', null, null);
              // Có thể thêm thông báo hoặc không làm gì cả
          };
      }
    };

    const userSession = localStorage.getItem('isLoggedIn'); 

    if (userSession !== 'true') {
        alert("Opps! You need to log in to enter the kitchen 🎀");
        window.location.href = "index.html"; 
    }
})();

const swiper = new Swiper('.swiper', {
  slidesPerView: 3,
  spaceBetween: 30,
  loop: true,
  autoplay: {
    delay: 3000, 
    disableOnInteraction: false, 
  },
  
  breakpoints: {
    
    320: {
      slidesPerView: 1,
      spaceBetween: 10
    },
    
    768: {
      slidesPerView: 2,
      spaceBetween: 20
    },
    
    1024: {
      slidesPerView: 3,
      spaceBetween: 30
    }
  },

  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },
  scrollbar: {
    el: '.swiper-scrollbar',
    draggable: true,
  },


  
  preventClicks: true,
  preventClicksPropagation: true,
  slideToClickedSlide: false, 

  on: {
    
    click: function (s, e) {
      const clickedSlide = s.clickedSlide;
      
      if (clickedSlide) {
        const url = clickedSlide.getAttribute('data-url');
        
        if (url) {
          window.location.href = url; 
        }
      }
    },
  },
});

const cards = document.querySelectorAll('.card');
cards.forEach(card => {
  card.addEventListener('click', () => {
    const url = card.getAttribute('data-url');
    if (url) {
      window.location.href = url;
    } else {
      console.warn('No URL found for this card.');
    } 
  });
});

let lastScrollTop = 0; 
const navbar = document.querySelector('.header');

window.addEventListener('scroll', function() {
    let scrollTop = window.pageYOffset || document.documentElement.scrollTop;

    if (scrollTop > lastScrollTop && scrollTop > 100) {
        navbar.classList.add('nav-up');
    } else {
        navbar.classList.remove('nav-up');
    }
    
    lastScrollTop = scrollTop <= 0 ? 0 : scrollTop; 
}, false);