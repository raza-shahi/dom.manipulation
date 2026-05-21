const countText = document.getElementById("current-count");
const errorMsg = document.getElementById('error');

const incrementBtn  = document.getElementById("incrementBtn");
const decrementBtn = document.getElementById("decrementBtn");
const clearBtn = document.getElementById("clearBtn");

let count = 1;

function updateUI(){
  countText.textContent = `Your current count is: ${count}`;
  errorMsg.style.visibility  = count === 0? "visible":"hidden";
  clearBtn.style.display = count === 0? "none":"block";
}

function increment(){
  count++;
  updateUI();
};
function decrement(){
  if(count>0){
    count--;
  }
  updateUI();
};
const clear = () => {
  count = 0;
  updateUI();
};
incrementBtn.addEventListener("click", increment);
decrementBtn.addEventListener("click", decrement);
clearBtn.addEventListener("click", clear);
updateUI();
