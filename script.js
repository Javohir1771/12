const swiper = new Swiper('.swiper', {
  direction: 'horizontal',
  loop: true,

  pagination: {
    el: '.swiper-pagination',
  },
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },
  scrollbar: {
    el: '.swiper-scrollbar',
  },

  on: {
    slideChange: function () {
      let colors = [
        "linear-gradient(105.54deg, #F4A764 -2.93%, #FFDEC2 72.14%)",
        "linear-gradient(105.54deg, #ADB0B0 -2.93%, #E1E1E1 72.14%)",
        "linear-gradient(105.54deg, #30A357 -2.93%, #75E39A 72.14%)",
        "linear-gradient(105.54deg, #F24F4F -2.93%, #FFA895 72.14%)"
      ];

      let realIndex = this.realIndex;
      document.body.style.background = colors[realIndex];
    }
  }
});