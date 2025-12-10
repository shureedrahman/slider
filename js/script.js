$('.sliders').slick({
  slidesToShow: 2,
  slidesToScroll: 1,
  autoplay: true,
  autoplaySpeed: 2000,
  prevArrow:'<i class="fa-solid fa-circle-left prev"></i>',
  nextArrow:'<i class="fa-solid fa-circle-right next"></i>',
  dots: true,
   responsive: [
    {
      breakpoint: 576,
      settings: {
        slidesToShow: 2,
        slidesToScroll: 1,
        infinite: true,
        dots: true,
      }
    },
    {
      breakpoint: 768,
      settings: {
        slidesToShow: 3,
        slidesToScroll: 1,
        infinite: true,
        dots: true,
      }
    },
    
  ]
});


// / / ==== Back-to-top button  
$(window).on( 'scroll', function(event) {
if($(this).scrollTop() > 600){
$('.back-to-top').fadeIn(200)
}else{
$('.back-to-top').fadeOut(200)
}
});

// ==== Animate the scroll to top
$('.back-to-top').on('click', function(event) {
event.preventDefault();

$('html, body').animate({
scrollTop: 0,
}, 1000);

});

