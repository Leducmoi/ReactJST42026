let nuttop = document.querySelector('.nuttop');
let menu = document.querySelector('.navbar');

window.addEventListener("scroll",function(){
    if (scrollY >= 200) {
        console.log('Lớn hơn 400');
        nuttop.classList.add('active');
        menu.classList.add('active-menu')
    }
    else {
        nuttop.classList.remove('active')
        menu.classList.remove('active-menu')
    }
});

nuttop.addEventListener('click',function(){
    window.scrollTo(0,0)
})