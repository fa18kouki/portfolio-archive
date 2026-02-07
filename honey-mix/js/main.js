$(function(){
  /*=================================================
  ローディング
  ===================================================*/
  setTimeout(function(){
    $('.loading img').fadeIn(1500);
  },100);
  setTimeout(function(){
    $('.loading').fadeOut(1000);
  },2500);

  /*=================================================
  スライダー（メインビジュアル）
  ===================================================*/
  $('.slider-mv').slick({
    autoplay: true,
    autoplaySpeed: 4500,
    fade: true,
    speed: 600,
    arrows: false,
    pauseOnHover: false,
    pauseOnFocus: false,
    pauseOnDotsHover: false
  });

  /*=================================================
  スライダー（いろいろな食べ方）
  ===================================================*/
  slider_recommendation();
});

/*=================================================
スライダー（いろいろな食べ方）
===================================================*/
function slider_recommendation() {
  if (window.innerWidth <= 768) {
    $('.slider-recommendation').not('.slick-initialized').slick({
      arrows: false,
      centerMode: true,
      centerPadding: '14%',
      dots: true
    });
  } else {
    $('.slider-recommendation.slick-initialized').slick('unslick');
  }
}

/*=================================================
ウィンドウサイズ変更時
===================================================*/
$(window).resize(function(){
  slider_recommendation();
});