(function(){
  'use strict';
  
  // Route Map Tooltip
  const mapTooltip = document.getElementById('mapTooltip');
  if(mapTooltip){
    document.querySelectorAll('.route-point').forEach(point => {
      point.addEventListener('mouseenter', e => {
        const name = point.getAttribute('data-name');
        const desc = point.getAttribute('data-desc');
        mapTooltip.innerHTML = `<strong>${name}</strong><br><small>${desc}</small>`;
        mapTooltip.classList.add('is-visible');
      });
      point.addEventListener('mousemove', e => {
        const rect = point.closest('.route-map').getBoundingClientRect();
        mapTooltip.style.left = (e.clientX - rect.left + 10) + 'px';
        mapTooltip.style.top = (e.clientY - rect.top + 10) + 'px';
      });
      point.addEventListener('mouseleave', () => {
        mapTooltip.classList.remove('is-visible');
      });
    });
  }
  
  // Savings Calculator
  const guideInput = document.getElementById('guidePrice');
  const localInput = document.getElementById('localPrice');
  const countInput = document.getElementById('tripCount');
  const spent = document.getElementById('spentAmount');
  const couldSpend = document.getElementById('couldSpend');
  const savings = document.getElementById('savingsAmount');
  
  function updateCalc(){
    if(!guideInput) return;
    const g = parseFloat(guideInput.value) || 0;
    const l = parseFloat(localInput.value) || 0;
    const c = parseInt(countInput.value) || 1;
    const spentVal = g * c;
    const couldVal = l * c;
    const savingsVal = spentVal - couldVal;
    spent.textContent = '$' + spentVal;
    couldSpend.textContent = '$' + couldVal;
    savings.textContent = '$' + savingsVal;
  }
  
  if(guideInput){
    guideInput.addEventListener('input', updateCalc);
    localInput.addEventListener('input', updateCalc);
    countInput.addEventListener('input', updateCalc);
    updateCalc();
  }
  
  // Playlist click animation
  document.querySelectorAll('.playlist__track').forEach(track => {
    track.addEventListener('click', () => {
      track.style.background = 'var(--md-sys-color-primary-container)';
      setTimeout(() => {
        track.style.background = '';
      }, 300);
    });
  });
})();
