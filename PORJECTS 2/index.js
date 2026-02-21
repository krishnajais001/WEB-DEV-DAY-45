let incrbtn = document.querySelector(".incr-btn");
let decrbtn = document.querySelector(".decr-btn");
let text = document.querySelector(".text");
let reset = document.querySelector('.reset');



incrbtn.addEventListener("click", function () {    
    let value = text.textContent; // get value
    value++;
    text.textContent = value; // set value
})

decrbtn.addEventListener("click", function () {    
    let value = text.textContent; // get value
    value--;
    text.textContent = value; // set value
})

reset.addEventListener("click",function(){
    let value = text.textContent; // get value
    value=0;
    text.textContent = value; // set value
})
