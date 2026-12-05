document.addEventListener('DOMContentLoaded', function () {
  var menuBtn = document.querySelector('.menu-btn');
  var sidebar = document.querySelector('.sidebar');

  if (menuBtn && sidebar) {
    menuBtn.addEventListener('click', function () {
      sidebar.classList.toggle('open');
    });
    sidebar.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        sidebar.classList.remove('open');
      });
    });
  }

  document.querySelectorAll('.q[data-correct]').forEach(function (q) {
    var opts = Array.prototype.slice.call(q.querySelectorAll('button[data-opt]'));
    var correct = parseInt(q.getAttribute('data-correct'), 10);
    var explain = q.querySelector('.explain');

    opts.forEach(function (btn, i) {
      btn.addEventListener('click', function () {
        if (q.hasAttribute('data-answered')) return;
        q.setAttribute('data-answered', '1');
        opts.forEach(function (b, j) {
          b.disabled = true;
          if (j === correct) b.classList.add('correct');
          else if (j === i) b.classList.add('wrong');
        });
        if (explain) explain.hidden = false;
      });
    });
  });
});
