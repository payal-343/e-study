/*slick slider*/
$(document).ready(function(){
    $('.carousel').slick({
    slidesToShow: 2,
    autoplay: true,
    dots: false,
    centerMode: true,
    responsive: [
      {
        breakpoint: 991,
        settings: {
          slidesToShow: 1,
        },
      }
    ]
    });

    $('.clientLogo').slick({
    slidesToShow: 6,
    autoplay: true,
    dots: false,
    centerMode: true,
    arrows: false,
    responsive: [
      {
        breakpoint: 991,
        settings: {
          slidesToShow: 4,
        },
      },
      {
        breakpoint: 767,
        settings: {
          slidesToShow: 2,
        },
      }
    ]
    
    });

    $('.clientSlider').slick({
      slidesToShow: 1,
      autoplay: true,
      dots: true,
      centerMode: true,
      arrows: true,
      responsive: [
        {
          breakpoint: 991,
          settings: {
            slidesToShow: 1,
          },
        },
        {
          breakpoint: 767,
          settings: {
            slidesToShow: 1,
          },
        }
      ]
      
      });
  });


/*slick slider*/


