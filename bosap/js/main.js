$(function(){
  /*=================================================
  ヘッダー画像フェード切り替え
  ===================================================*/
  $('.btn-white').on('click', function() {
    $('.img-pink').css('display', 'none');
    $('.img-black').css('display', 'none');
    $('.img-white').fadeIn(1500);
  });
  $('.btn-pink').on('click', function() {
    $('.img-white').css('display', 'none');
    $('.img-black').css('display', 'none');
    $('.img-pink').fadeIn(1500);
  });
  $('.btn-black').on('click', function() {
    $('.img-white').css('display', 'none');
    $('.img-pink').css('display', 'none');
    $('.img-black').fadeIn(1500);
  });

  /*=================================================
  スクロール時にフェードイン
  ===================================================*/
  $(".inview").on("inview", function (event, isInView) {
    if (isInView) {
      $(this).stop().addClass("is-show");
    }
  });

  /*=================================================
  アコーディオン
  ===================================================*/
  $(".ac-label").on("click", function() {
    $(this).next().slideToggle();
    $(this).toggleClass("open");
    slick.slick('setPosition');
  });
  $(".ac-content-close.close1").on("click", function() {
    $(".item1").next().slideToggle();
    $(".item1").toggleClass("open");
  });
  $(".ac-content-close.close2").on("click", function() {
    $(".item2").next().slideToggle();
    $(".item2").toggleClass("open");
  });
  $(".ac-content-close.close3").on("click", function() {
    $(".item3").next().slideToggle();
    $(".item3").toggleClass("open");
  });

  /*=================================================
  アコーディオン内のスライダー
  ===================================================*/
  var slick = $('.voice-slide').slick({
    autoplay: false,          // 自動スライドをオフにする
    arrows: true,             // 左右の矢印を表示する
    dots: false,              // ドット（ページ送り）を非表示にする
    slidesToShow: 2,          // 2枚づつ表示する
    slidesToScroll: 2,        // 2枚づつスライドする
    prevArrow: '<div class="prev"></div>',
    nextArrow: '<div class="next"></div>',
    responsive: [             // レスポンシブ用ブレイクポイント
      {
        breakpoint: 769,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1
        }
      }
    ]
  });

  /*=================================================
  モーダルウィンドウ
  ===================================================*/
  // モーダルウィンドウオープン
  $('.btn-modal').on('click',function(){
    // モーダルウィンドウ内のスクロールバーだけを表示するため、
    // 外側のスクロールバーを非表示にします。
    $('body').css('overflow-y', 'hidden');
    $('.modal-container').addClass('active');
    return false;
  });

  // モーダルウィンドウクローズ
  $('.modal-close').on('click',function(){
    // モーダルウィンドウを閉じるタイミングで
    // 非表示にしたスクロールバーをもとに戻します。
    $('body').css('overflow-y', 'auto');
    $('.modal-container').removeClass('active');
  });

  /*=================================================
  ページトップに戻る
  ===================================================*/
  // トップに戻るボタンを表示
  $(window).scroll(function () {
    if ($(this).scrollTop() > 300) {
      $('#page-top').fadeIn();
    } else {
      $('#page-top').fadeOut();
    }
  });

  // トップに戻るボタン押下時
  $('#page-top').click(function () {
    $('body,html').animate({scrollTop: 0}, 500);
    return false;
  });
});