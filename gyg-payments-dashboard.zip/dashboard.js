/* ─── Chargeback modal ───────────────────────────────────────────── */

function openModal() {
  document.getElementById('modal-overlay').style.display = 'flex';
  document.body.style.overflow = 'hidden';
}
function closeModal() {
  document.getElementById('modal-overlay').style.display = 'none';
  document.body.style.overflow = '';
}
function selectOpt(idx) {
  [0,1,2,3].forEach(function(i) {
    document.getElementById('so-'+i).classList.remove('selected');
    document.getElementById('rd-'+i).classList.remove('selected');
  });
  document.getElementById('so-'+idx).classList.add('selected');
  document.getElementById('rd-'+idx).classList.add('selected');
}

/* ─── Education overlay ──────────────────────────────────────────── */

var eduMode = 'franchisee';
var eduSlide = 0;
var quizAnswered = false;
var checkStates = [false, false, false, false];

function openEdu(mode) {
  eduMode = mode;
  eduSlide = 0;
  quizAnswered = false;
  checkStates = [false, false, false, false];
  document.getElementById('edu-overlay').style.display = 'flex';
  document.body.style.overflow = 'hidden';
  renderEdu();
}
function closeEdu() {
  document.getElementById('edu-overlay').style.display = 'none';
  document.body.style.overflow = '';
}
function nextEduSlide() {
  var total = EDU[eduMode].slides.length;
  if (eduSlide < total - 1) { eduSlide++; renderEdu(); }
  else closeEdu();
}
function prevEduSlide() {
  if (eduSlide > 0) { eduSlide--; renderEdu(); }
}
function renderEdu() {
  /* implementation in education.js */
}

/* ─── Chart initialisation ───────────────────────────────────────── */

document.addEventListener('DOMContentLoaded', function() {
  var canvas = document.getElementById('network-chart');
  if (!canvas) return;
  new Chart(canvas, {
    type: 'bar',
    data: {
      labels: ['Bondi Jct','Surry Hills','Southbank','Fort. Valley','Parramatta','Chermside','Docklands'],
      datasets: [
        { label: 'Gross sales', data: [148000,139000,127000,118000,104000,96000,87000], backgroundColor: '#E8002D', borderRadius: 3 },
        { label: 'Royalty',     data: [8880,8340,7620,7080,6240,5760,5220],            backgroundColor: '#d1d1d1', borderRadius: 3 }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        x: { ticks: { font: { size: 10 } }, grid: { display: false } },
        y: { ticks: { callback: function(v) { return '$' + Math.round(v/1000) + 'K'; }, font: { size: 10 } }, grid: { color: '#ebebeb' } }
      }
    }
  });
});
