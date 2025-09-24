// variable declaration : khai báo biến
const button = document.querySelectorAll('.btn');
const submitBtn = document.querySelector('.submit');
const valueSelacted = document.querySelector('.selected p');
const rating = document.querySelector('.rating');
const thankYou = document.querySelector('.thankyou');

// value declaration : khai báo giá trị
let selected = 0;

// event listener : lắng nghe sự kiện
button.forEach((btn) => {
    btn.addEventListener('click', () => {
        selected =  btn.textContent;
        btn.style.backgroundColor = 'white';
        btn.style.color = 'black';    
        button.forEach((btn2) => {
            if (btn2 !== btn) {
                btn2.style.backgroundColor = 'hsl(213, 19%, 23%)';
                btn2.style.color = 'hsl(217, 12%, 63%)';
            }
        });
    });

});
submitBtn.addEventListener('click', () => {
    valueSelacted.textContent = 'You selected ' + selected + ' out of 5';
    rating.style.display = 'none';
    thankYou.style.display = 'grid';
});