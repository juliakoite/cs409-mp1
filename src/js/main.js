/* Your JS here. */
const carousel = document.querySelector('.carousel');
const lbutton = document.querySelector('.arrow.left');
const rbutton = document.querySelector('.arrow.right');

lbutton.addEventListener('click', () => {
    carousel.scrollBy ({
        left: -carousel.clientWidth,
        behavior: 'smooth'
    });
});


rbutton.addEventListener('click', () => {
    carousel.scrollBy ({
        left: carousel.clientWidth,
        behavior: 'smooth'
    });
});

console.log('Hello World!')
