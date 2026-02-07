$(function(){
  /*=================================================
  ハンバーガーメニュー
  ===================================================*/
  $('.hamburger').click(function() {
    if ($('#header').hasClass('open')) {
      $('#header').removeClass('open');
    } else {
      $('#header').addClass('open');
    }
  });

  /*=================================================
  マップ（ピンの動きを制御）
  ===================================================*/
  $('.room-a').hover(function() {pin_hover("a", "on");}, function() {pin_hover("a", "off");});
  $('.pop-room-a').hover(function() {pin_hover("a", "on");}, function() {pin_hover("a", "off");});

  $('.room-b').hover(function() {pin_hover("b", "on");}, function() {pin_hover("b", "off");});
  $('.pop-room-b').hover(function() {pin_hover("b", "on");}, function() {pin_hover("b", "off");});

  $('.room-c').hover(function() {pin_hover("c", "on");}, function() {pin_hover("c", "off");});
  $('.pop-room-c').hover(function() {pin_hover("c", "on");}, function() {pin_hover("c", "off");});

  $('.room-d').hover(function() {pin_hover("d", "on");}, function() {pin_hover("d", "off");});
  $('.pop-room-d').hover(function() {pin_hover("d", "on");}, function() {pin_hover("d", "off");});

  $('.room-e').hover(function() {pin_hover("e", "on");}, function() {pin_hover("e", "off");});
  $('.pop-room-e').hover(function() {pin_hover("e", "on");}, function() {pin_hover("e", "off");});
});

function pin_hover(no, state) {
  if(window.innerWidth > 768) {
    if("on" == state) {
      $('.room-' + no).css('animation-play-state', 'paused');
    } else {
      $('.room-' + no).css('animation-play-state', 'running');
    }
  }
}