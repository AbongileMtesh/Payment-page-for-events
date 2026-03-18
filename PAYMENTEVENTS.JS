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

// GLOBAL TICKET SETTINGS
let MAX_TICKETS = 50;   // total available
let MAX_PER_USER = 3;   // per person limit

let ticketsRemaining = MAX_TICKETS;

let ticketPrices = {standard:250};


// UPDATE QUANTITY BUTTONS
function updateQuantity(type, change){

  let input = document.getElementById(type+'Qty');
  let currentVal = parseInt(input.value);

  let newVal = currentVal + change;

  let errorMsg = document.getElementById("errorMsg");

  // ❌ Rule 1: Cannot go below 1
  if(newVal < 1){
    newVal = 1;
  }

  // ❌ Rule 2: Max per user = 3
  if(newVal > MAX_PER_USER){
    errorMsg.innerText = "You can only purchase up to 3 tickets.";
    return;
  }

  // ❌ Rule 3: Cannot exceed remaining tickets
  if(newVal > ticketsRemaining){
    errorMsg.innerText = "System issue: tickets sold out";
    return;
  }

  // ✅ Clear error if valid
  errorMsg.innerText = "";

  input.value = newVal;

  updateCart();
}


// UPDATE CART TOTALS
function updateCart(){

  let qty = parseInt(document.getElementById('standardQty').value) || 0;

  let totalAmount = qty * ticketPrices.standard;

  document.getElementById('totalTickets').innerText = qty;
  document.getElementById('totalAmount').innerText = `R${totalAmount.toFixed(2)}`;
}


// 🔥 HANDLE PURCHASE (IMPORTANT)
function nextStep(){

  // IF ON TICKET STEP → reduce stock
  if(currentStep === 1){

    let qty = parseInt(document.getElementById('standardQty').value);

    let errorMsg = document.getElementById("errorMsg");

    // ❌ SOLD OUT CHECK
    if(ticketsRemaining <= 0){
      errorMsg.innerText = "System issue: tickets sold out";
      return;
    }

    // ❌ Not enough tickets left
    if(qty > ticketsRemaining){
      errorMsg.innerText = "System issue: tickets sold out";
      return;
    }

    // ✅ Reduce tickets
    ticketsRemaining -= qty;

    // Update display
    document.getElementById("ticketsLeft").innerText = ticketsRemaining + " tickets left";

    // Clear error
    errorMsg.innerText = "";
  }

  // NORMAL STEP FLOW
  if(currentStep < steps.length-1){
    steps[currentStep].classList.remove("active");
    currentStep++;
    steps[currentStep].classList.add("active");
    updateProgress();
  }
}