const hamburger = document.querySelector('.hamburger-container');
const bar1 = document.querySelector('#bar1')
const bar2 = document.querySelector('#bar2');
const bar3 = document.querySelector('#bar3');

const navMobile = document.querySelector('.nav-mobile-section-container');

hamburger.addEventListener('click', () => {
    bar1.classList.toggle('moveBar1');
    bar2.classList.toggle('moveBar2');
    bar3.classList.toggle('moveBar3');
    navMobile.classList.toggle('nav-mobile-active');
});