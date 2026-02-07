$(function(){
  /*=================================================
  ハンバーガーメニュー
  ===================================================*/
  $('.hamburger').click(function() {
    if ($('#header').hasClass('open')) {
      $('#header .navi .img-area').removeClass('img-1 img-2 img-3');
      $('#header').removeClass('open');
    } else {
      let no = Math.floor(Math.random() * 3) + 1;
      $('#header .navi .img-area').addClass('img-' + no);
      $('#header').addClass('open');
    }
  });
  $('.navi-menu a').on('click', function() {
    $('#header .navi .img-area').removeClass('img-1 img-2 img-3');
    $('#header').removeClass('open');
  });

  /*=================================================
  背景の透過切り替え
  ===================================================*/
  $(window).scroll(function() {
    // スクロール位置を取得
    let scroll = $(window).scrollTop();
    // 画面下から#conceptまでの距離を取得
    let concept_position = $('#concept').offset().top - $(window).height();
    // #conceptが表示された場合（スクロール位置が、画面下から#conceptまでの距離を超えた場合）
    if(scroll > concept_position){
      $('#video').addClass("show");
    } else {
      $('#video').removeClass("show");
    }
  });

  /*=================================================
  ニュース　オープン・クローズ
  ===================================================*/
  $('#footer .news').click(function() {
    $(this).toggleClass("open");
  });
});