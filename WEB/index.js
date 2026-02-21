// ACCESSING DOM ELEMENTS -> accesing html elements using js
// getElementById() -> it is used to access the element by its id attribute
// let usOfID_div = document.getElementById('div');
// console.log(usOfID_div);

// getElementsByClassName() -> it is used to access the element by its class attribute
// let usOfClass_para = document.getElementsByClassName('para');
// console.log(usOfClass_div);
// getElementsByTagName() -> it is used to access the element by its tag name
// let useOfTagName_para= document.getElementsByTagName('p');
// console.log(useOfTagName_para);

// querySelector() -> it is used to access the first element that matches the specified CSS selector
// let para = document.querySelector('.para');
// console.log(para);

// querySelectorAll() -> it is used to access all the elements that match the specified CSS selector
// let para2 = document.querySelectorAll('p');
// console.log(para2);

// update existing element
// inner html -> it is used to update the content of an element
// let para = document.getElementById("fpara") ;
// para.innerHTML = "<p>This is the updated paragraph 1</p>";

//  para.innerHTML = "This is the updated paragraph 1";

// document.getElementById("demo").innerHTML = "Hi <b>Krishna</b> <h1>Jaiswal</h1>";
// let spara = document.createElement("p");
// spara.innerHTML = "This is a new paragraph";
// document.body.appendChild(spara);

// document.getElementById("demo").outerHTML = "<h1>Replaced</h1>";






// adding 100 paragraphs to the body of the document
const t1 = performance.now();
for(let i=1; i<=100; i++){
    let para = document.createElement("p");
    para.innerHTML = "This is paragraph " + i;
    document.body.appendChild(para);
}
const t2 = performance.now();
console.log("this took "+(t2-t1) + " ms");
