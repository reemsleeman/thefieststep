
let menu=document.querySelector('#menu-icon');
let navbar=document.querySelector('.navbar');
menu.onclick =()=>{
    menu.classList.toggle('bx-x');
    navbar.classList.toggle('active');
    
}
window.onscroll=()=>{
    menu.classList.remove('bx-x');
    navbar.classList.remove('active');

}
const typed = new Typed('.multiple', {
    strings: ['Be Stronger', 'Fitness', 'Fat lose','Wight lefiting','Strength training'],
    typeSpeed: 50,
    backSpeed:60,
    backDelay:1000,
    loop:true,
  });

 
 
;
    
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e){
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});





const faders = document.querySelectorAll('.fade-in');

const appearOptions = {
  threshold: 0,
  rootMargin: "0px 0px -100px 0px"
};

const appearOnScroll = new IntersectionObserver(function(entries, appearOnScroll){
  entries.forEach(entry => {
    if(!entry.isIntersecting) return;
    entry.target.classList.add('visible');
    appearOnScroll.unobserve(entry.target);
  });
}, appearOptions);

faders.forEach(fader => {
  appearOnScroll.observe(fader);
});


const images = document.querySelectorAll('.row img');

images.forEach(img => {
  img.addEventListener('mousemove', e => {
    const rect = img.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    img.style.boxShadow = `${x / 10}px ${y / 10}px 15px rgba(255, 107, 53, 0.7)`;
  });

  img.addEventListener('mouseleave', () => {
    img.style.boxShadow = '';
  });
});




// زر التمرير إلى الأعلى
const scrollToTopBtn = document.createElement('button');
scrollToTopBtn.innerHTML = '↑';
scrollToTopBtn.id = 'scrollToTopBtn';
document.body.appendChild(scrollToTopBtn);

// إظهار/إخفاء الزر عند التمرير
window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
        scrollToTopBtn.style.opacity = '1';
        scrollToTopBtn.style.visibility = 'visible';
    } else {
        scrollToTopBtn.style.opacity = '0';
        scrollToTopBtn.style.visibility = 'hidden';
    }
});

// التمرير السلس عند النقر
scrollToTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});