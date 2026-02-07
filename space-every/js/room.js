$(function(){
  /*=================================================
  セレクトボックス生成（日付）
  ===================================================*/
  // 曜日の配列を定義
  const week = ['日', '月', '火', '水', '木', '金', '土']

  // 当日から30日後まで繰り返し処理
  for (var i = 0; i < 31; i++) {
    // 当日日付を取得
    let target_date = new Date();
    // 当日日付に0～30を順に加算することで30日後までの日付を取得
    target_date.setDate(target_date.getDate() + i);
    // 対象日付の年を取得
    let y = target_date.getFullYear();
    // 対象日付の月を取得
    let m = target_date.getMonth() + 1;
    // 対象日付の日を取得
    let d = target_date.getDate();
    // 対象日付の曜日を取得（0:日曜日～6:土曜日）
    let w = target_date.getDay();
    // 取得した日付をセレクトボックスにセット
    $('.date-list').append($('<option>').html(y+'年'+m+'月'+d+'日'+'（'+week[w]+'）').val(y+'-'+m+'-'+d));
  }

  /*=================================================
  セレクトボックス生成（開始時間）
  ===================================================*/
  for (var i = 9; i < 19; i++) {
    $('.stattime-list').append($('<option>').html(i+':00').val(i+':00'));
  }

  /*=================================================
  セレクトボックス生成（終了時間）
  ===================================================*/
  for (var i = 10; i < 20; i++) {
    $('.endtime-list').append($('<option>').html(i+':00').val(i+':00'));
  }

  /*=================================================
  プラン選択
  ===================================================*/
  $('.plan-list li:nth-child(1)').click(function() {
    $('.plan-list li').removeClass('active');
    $(this).addClass('active');
    $('.reservation-time').css('display', 'block');
  });
  $('.plan-list li:nth-child(2)').click(function() {
    $('.plan-list li').removeClass('active');
    $(this).addClass('active');
    $('.reservation-time').css('display', 'none');
  });
  $('.plan-list li:nth-child(3)').click(function() {
    $('.plan-list li').removeClass('active');
    $(this).addClass('active');
    $('.reservation-time').css('display', 'none');
  });

  /*=================================================
  オプション選択
  ===================================================*/
  $('.option-list li:nth-child(1)').click(function() {
    option_select($(this));
  });
  $('.option-list li:nth-child(2)').click(function() {
    option_select($(this));
  });
  $('.option-list li:nth-child(3)').click(function() {
    option_select($(this));
  });
  $('.option-list li:nth-child(4)').click(function() {
    option_select($(this));
  });
  $('.option-list li:nth-child(5)').click(function() {
    option_select($(this));
  });
});

/*=================================================
オプション選択（共通）
===================================================*/
function option_select(target) {
  if (target.hasClass('active')) {
    target.removeClass('active');
  } else {
    target.addClass('active');
  }
}