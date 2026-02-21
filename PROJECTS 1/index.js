let div = document.querySelector('.div');
let btn = document.querySelector('.btn');

btn.addEventListener('click', function () {

    // let randomColor = '#' + Math.floor(Math.random()*16777215).toString(16);
        let randomColor = '#' + Math.floor(Math.random()*1000000);

    div.style.backgroundColor = randomColor;

});