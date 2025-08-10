(function ($) {
    "use strict";


    var windowOn = $(window);

    windowOn.on('load', function () {
        wowAnimation();
    });
    
    windowOn.on('load', function () {
        //$("#loading").delay(2000).fadeOut(500);
        $("#loading").fadeOut(500);
    });
    


      // stiky-menu
      windowOn.on('scroll', function () {
        var scroll = windowOn.scrollTop();
        if (scroll < 100) {
          $("#tp-sticky-header").removeClass("sticky-header");
        } else {
          $("#tp-sticky-header").addClass("sticky-header");
        }
      });



      // back-to-top
   var btn = $('#button');

$(window).scroll(function() {
  if ($(window).scrollTop() > 300) {
    btn.addClass('show');
  } else {
    btn.removeClass('show');
  }
});

btn.on('click', function(e) {
  e.preventDefault();
  $('html, body').animate({scrollTop:0}, '300');
});




    // mobile menu 
    var tpMenuWrap = $('.ex-mobile-menu-active > ul').clone();
    var tpSideMenu = $('.ex-offcanvas-menu nav');
    tpSideMenu.append(tpMenuWrap);
    if ($(tpSideMenu).find('.sub-menu, .ex-mega-menu').length != 0) {
      $(tpSideMenu).find('.sub-menu, .ex-mega-menu').parent().append('<button class="ex-menu-close"><i class="fas fa-chevron-right"></i></button>');
    }

    var sideMenuList = $('.ex-offcanvas-menu nav > ul > li button.ex-menu-close, .ex-offcanvas-menu nav > ul li.has-dropdown > a');
    $(sideMenuList).on('click', function (e) {
      e.preventDefault();
      if (!($(this).parent().hasClass('active'))) {
        $(this).parent().addClass('active');
        $(this).siblings('.sub-menu, .ex-mega-menu').slideDown();
      } else {
        $(this).siblings('.sub-menu, .ex-mega-menu').slideUp();
        $(this).parent().removeClass('active');
      }
    });



    $(".ex-offcanvas-toogle").on('click', function(){
      $(".ex-offcanvas").addClass("ex-offcanvas-opened");
      $(".ex-overlay").addClass("ex-overlay-opened");
    });
    $(".ex-offcanvas-button-close,.ex-overlay").on('click', function(){
      $(".ex-offcanvas").removeClass("ex-offcanvas-opened");
      $(".ex-overlay").removeClass("ex-overlay-opened");
    });


    // data bg img 
    $("[data-background]").each(function () {
        $(this).css("background-image", "url(" + $(this).attr("data-background") + ")")
    })

    // data bg color
    $("[data-bg-color]").each(function () {
        $(this).css("background-color", $(this).attr("data-bg-color"))
    })
    $("[data-rgb-bg]").each(function () {
        $(this).css("background", $(this).attr("data-rgb-bg"))
    })

    // data bg color
    $("[data-color]").each(function () {
        $(this).css("color", $(this).attr("data-color"))
    })

    $('.popup-image').magnificPopup({
        type: 'image'
        // other options
    });
    $('.popup-video').magnificPopup({
        type: 'iframe'
        // other options
    });



            //>> Hover Active <<//
            var hoverClasses = $(".hover-active");
            hoverClasses.on("mouseenter", function() {
                    $(hoverClasses).removeClass("active");
                    $(this).addClass("active");
                }
            );

 
    // testimonial slider 
    var swiper = new Swiper(".tp-testimonial-active", {
        slidesPerView: 1,
        loop : true,
        keyboard: {
            enabled: true,
        },
        autoplay : {
          speed : 4000,
        },
        navigation: {
            nextEl: ".tp-swiper-test-button-next",
            prevEl: ".tp-swiper-test-button-prev",
        },
    });

    // brand slider 
    var swiper = new Swiper(".tp-brand-active", {
        slidesPerView: 'auto',
        spaceBetween: 44,
        freemode: true,
        centeredSlides: true,
        loop: true,
        speed: 6000,
        allowTouchMove: false,
        autoplay: {
            delay: 1,
            disableOnInteraction: true,
          },
    });
    var swiper = new Swiper(".tp-clint-brand-active", {
        slidesPerView: 'auto',
        spaceBetween: 5,
        freemode: true,
        centeredSlides: true,
        loop: true,
        speed: 2000,
        allowTouchMove: false,
        autoplay: {
            delay: 1,
            disableOnInteraction: true,
          },
    });
    var swiper = new Swiper(".tp-brand-larg-active", {
        slidesPerView: 'auto',
        spaceBetween: 30,
        freemode: true,
        centeredSlides: true,
        loop: true,
        speed: 2000,
        allowTouchMove: false,
        autoplay: {
            delay: 1,
            disableOnInteraction: true,
          },
    });





    // project slider 
    var swiper = new Swiper(".tp-brand-active-sec", {
        slidesPerView: 6,
        spaceBetween: 135,
        loop : true,
        keyboard: {
            enabled: true,
        },
        autoplay : {
          speed : 3000,
        },
        pagination: {
            el: ".swiper-pagination",
            clickable: true,
        },
        navigation: {
            nextEl: ".tp-swiper-team-button-next",
            prevEl: ".tp-swiper-team-button-prev",
        },
        breakpoints: {
            0: {
              slidesPerView: 2,
              spaceBetween: 40,
            },
            576: {
              slidesPerView: 3,
              spaceBetween: 40,
            },
            768: {
              slidesPerView: 4,
              spaceBetween: 50,
            },
            992: {
              slidesPerView: 5,
              spaceBetween: 60,

            },
            1200: {
              slidesPerView: 6,
              spaceBetween: 90,

            }
          },
    });

        //>> hero sllider  <<//
        var swiper = new Swiper(".hero-thumb-active", {
          spaceBetween: 10,
          slidesPerView: 3,
          freeMode: true,
          watchSlidesProgress: true,
        });

        var swiper2 = new Swiper(".hero-slider-active", {
          spaceBetween: 0,
          effect: "fade",
          autoplay: true,
          speed: 2000,
          autoplay: {
              delay: 4000,
              disableOnInteraction: false,
          },
          thumbs: {
            swiper: swiper,
          },
      });

      // wow js
    
    function wowAnimation() {
        var wow = new WOW({
            boxClass: 'wow',
            animateClass: 'animated',
            offset: 0,
            mobile: false,
            live: true
        });
        wow.init();
    }


      $('.counterUp').counterUp({
        delay: 10,
        time: 1000,
      });


})(jQuery);