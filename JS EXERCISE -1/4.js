// Write a function that takes two numbers as arguments and returns the larger number.

function max(a,b){
    if(a>b){
        return a;
    }else{
        return b;
    }
}

let max1 = max(10,8);
let max2 = max(10,18);

console.log(`Max1 ${max1}`);
console.log(`Max2 ${max2}`);
