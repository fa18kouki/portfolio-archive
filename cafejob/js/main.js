$(function(){
  /*=================================================
  Read Moreクリック処理
  ===================================================*/
  $('#case .btn1 img').on('click', function() {
    readmore(1);
  });
  $('#case .btn2 img').on('click', function() {
    readmore(2);
  });
  $('#case .btn3 img').on('click', function() {
    readmore(3);
  });

  /*=================================================
  ページトップに戻る
  ===================================================*/
  $('.page-top').click(function () {
    $('body,html').animate({scrollTop: 0}, 500);
    return false;
  });

  /*=================================================
  スクロール時にフェードイン
  ===================================================*/
  $(".inview").on("inview", function (event, isInView) {
    if (isInView) {
      $(this).stop().addClass("bound");
    }
  });
});

/*=================================================
readmoreクリック処理（共通）
===================================================*/
function readmore(no) {
  $('#case .text' + no).css({
    'height': 'auto',
    'overflow-y': 'visible'
  });
  $('#case .btn' + no).css({
    'display': 'none'
  });
}