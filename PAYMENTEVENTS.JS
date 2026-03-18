let currentStep = 0;
const steps = document.querySelectorAll(".step");
const progress = document.getElementById("progressFill");
const checkbox = document.getElementById('toggleCheckbox');
const textInput = document.getElementById('textInput');



window.onload = function(){
  steps.forEach((s,i)=>s.classList.remove("active"));
  steps[currentStep].classList.add("active");
  updateProgress();
  updateCart();
  // Add event listener for checkbox change
  checkbox.addEventListener('change', function() {
    // Use "inline-block" instead of "block" to avoid step layout issues
    textInput.style.display = this.checked ? 'inline-block' : 'none';
  });
}

function updateProgress(){
  let percent = ((currentStep + 1) / steps.length) * 100;
  progress.style.width = percent + "%";
  progress.innerText = Math.round(percent) + "%";
  const backBtn = document.querySelector(".back-btn");
  backBtn.style.visibility = currentStep===0 ? "hidden" : "visible";
}

function nextStep(){
  if(currentStep < steps.length-1){
    steps[currentStep].classList.remove("active");
    currentStep++;
    steps[currentStep].classList.add("active");
    updateProgress();
  }
}

function prevStep(){
  if(currentStep>0){
    steps[currentStep].classList.remove("active");
    currentStep--;
    steps[currentStep].classList.add("active");
    updateProgress();
  }
}

// Payment selection
function selectPayment(method){
  let options = document.querySelectorAll(".payment-option");
  options.forEach(opt=>opt.classList.remove("active"));
  event.currentTarget.classList.add("active");
}

// Ticket Cart logic
let ticketPrices = {standard:250};

function updateQuantity(type, change){
  let input = document.getElementById(type+'Qty');
  let newVal = parseInt(input.value) + change;
  if(newVal<0) newVal=0;
  input.value = newVal;
  updateCart();
}

function updateCart(){
  let standardQty = parseInt(document.getElementById('standardQty').value)||0;
//   let vipQty = parseInt(document.getElementById('vipQty').value)||0;
   let totalTickets = standardQty 
  let totalAmount = (standardQty*ticketPrices.standard) 
  document.getElementById('totalTickets').innerText = totalTickets;
  document.getElementById('totalAmount').innerText = `R${totalAmount.toFixed(2)}`;
}

