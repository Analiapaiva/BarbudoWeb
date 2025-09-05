const swiper = new Swiper('.mySwiper-1', {
  // Opciones de Swiper
  loop: true, // Opcional: para que el slider sea infinito
  navigation: {
      nextEl: '.swiper-button-next',
      prevEl: '.swiper-button-prev',
  },
  pagination: {
      el: '.swiper-pagination',
      clickable: true, // Opcional: permite navegar haciendo clic en los puntos
  },
});

const swiper2 = new Swiper('.mySwiper-2', {
  slidesPerView: 3,
  spaceBetween: 20,
  loop: true, 
  loopFillGroupWithBlank: true,
  navigation: {
      nextEl: '.swiper-button-next',
      prevEl: '.swiper-button-prev',
  },
  pagination: {
      el: '.swiper-pagination',
      clickable: true, // Opcional: permite navegar haciendo clic en los puntos
  },
  breakpoints: {
    0: {
      slidesPerView: 1,
    },
    520: {
      slidesPerView: 2,
    },
    950: {
      slidesPerView: 3,   
    }
  }
});

let tabInputs = document.querySelectorAll('.tabInput');
tabInputs.forEach(function (input) {
  input.addEventListener('change', function () {
    let id = input.ariaValueMax;
    let thisSwiper = document.querySelector('swiper' + id);
    thisSwiper.swiper.update();
  })
});


