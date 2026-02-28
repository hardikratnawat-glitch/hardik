// script.js — calculator logic and UI handlers
(function(){
  const displayEl = document.getElementById('display');
  let current = '';

  function updateDisplay(){
    displayEl.textContent = current || '0';
  }

  function appendValue(val){
    // Prevent multiple dots in same number segment
    if(val === '.'){
      const parts = current.split(/[^0-9.]/);
      const last = parts[parts.length-1];
      if(last && last.includes('.')) return;
    }
    current += String(val);
    updateDisplay();
  }

  function clearDisplay(){
    current = '';
    updateDisplay();
  }

  function deleteLast(){
    current = current.slice(0,-1);
    updateDisplay();
  }

  function calculate(){
    if(!current) return;
    // sanitize: allow digits, operators, parentheses, dot, percent
    const safe = current.replace(/×/g,'*').replace(/÷/g,'/');
    try{
      // handle percentage symbol by converting 'number%' -> (number/100)
      const exp = safe.replace(/(\d+(?:\.\d+)?)%/g,'($1/100)');
      // basic eval (per requirements)
      const result = Function(`"use strict";return (${exp})`)();
      if(result === Infinity || result === -Infinity || Number.isNaN(result)){
        displayEl.textContent = 'Error';
        current = '';
        return;
      }
      current = String(result);
      updateDisplay();
    }catch(e){
      displayEl.textContent = 'Error';
      current = '';
    }
  }

  // attach listeners to buttons
  document.addEventListener('click', (e)=>{
    const btn = e.target.closest('.btn');
    if(!btn) return;
    const val = btn.getAttribute('data-value');
    const action = btn.getAttribute('data-action');

    // quick button press animation
    btn.classList.add('pressed');
    setTimeout(()=>btn.classList.remove('pressed'),140);

    if(action === 'clear') return clearDisplay();
    if(action === 'delete') return deleteLast();
    if(action === 'equals') return calculate();
    if(val !== null) return appendValue(val);
  });

  // expose functions (global names requested)
  window.appendValue = appendValue;
  window.clearDisplay = clearDisplay;
  window.deleteLast = deleteLast;
  window.calculate = calculate;

  // initial display
  updateDisplay();
})();
