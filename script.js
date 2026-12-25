document.addEventListener('DOMContentLoaded', function () {
  var burger = document.querySelector('.burger');
  var menu = document.querySelector('.menu');
  if (burger && menu) {
    burger.addEventListener('click', function () {
      menu.classList.toggle('open');
    });
  }
  var form = document.querySelector('#booking-form');
  if (form) {
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      var name = document.querySelector('#name').value.trim();
      var subject = document.querySelector('#subject').value;
      var level = document.querySelector('#level').value;
      var message = document.querySelector('#message').value.trim();
      var text = 'Hello StudyBridge Tutoring, my name is ' + name +
        '. I would like tutoring in ' + subject + ' (' + level + '). ' + message;
      window.open('https://wa.me/905488386735?text=' + encodeURIComponent(text), '_blank');
    });
  }
});
