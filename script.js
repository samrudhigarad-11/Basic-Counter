// console.log("javascript connected");
let count = 0;
const counterElement = document.getElementById("counter");
console.log(counterElement);

const increaseButton = document.getElementById("btn1");
console.log(increaseButton);

const decreaseButton = document.getElementById("btn3");
console.log(decreaseButton);

const refreshButton = document.getElementById("btn2");
console.log(refreshButton);


increaseButton.addEventListener("click", function(){
 
    count++;
    counterElement.textContent = count;
    console.log(count);
    
    
});

decreaseButton.addEventListener("click", function(){
    count--;
   counterElement.textContent = count;
   console.log(count);
   
});

refreshButton.addEventListener("click" , function(){
    
    count = 0; 
    counterElement.textContent = count;
    console.log(count);
  
   
    
});



