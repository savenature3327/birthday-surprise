(function () {
  function add(cls, styles, text) {
    var el = document.createElement('span');
    el.className = cls;
    el.textContent = text || '';
    Object.assign(el.style, styles);
    document.body.appendChild(el);
    return el;
  }
  // twinkling stars
  for (var i = 0; i < 70; i++) {
    add('star', { left: Math.random() * 100 + 'vw', top: Math.random() * 100 + 'vh', animationDelay: Math.random() * 3 + 's' });
  }
  // confetti and sparkles
  function burst(count) {
    var icons = ['✨', '🌸', '⭐', '🎉', '●'];
    var colors = ['#ffd27d', '#ff9ec4', '#9ee7ff', '#c7a6ff'];
    for (var i = 0; i < count; i++) {
      var el = add('bit', {
        left: Math.random() * 100 + 'vw',
        color: colors[i % colors.length],
        fontSize: 12 + Math.random() * 16 + 'px',
        animationDuration: 2.5 + Math.random() * 3 + 's'
      }, icons[i % icons.length]);
      el.addEventListener('animationend', function () { this.remove(); });
    }
  }
  var buttons = document.querySelectorAll('.btn-primary');
  buttons.forEach(function (b) {
    b.addEventListener('click', function () {
      burst(b.id === 'wish_message' ? 120 : 30);
    });
  });
})();