// 1. Loading Screen
window.addEventListener('load', () => {
    const loadingScreen = document.getElementById('loading-screen');
    setTimeout(() => {
        loadingScreen.style.opacity = '0';
        setTimeout(() => {
            loadingScreen.style.visibility = 'hidden';
        }, 800);
    }, 1500); // Tahan sedikit agar animasi loading terlihat
});

// 2. Header Berubah Mengecil Saat Di-scroll (Sticky Header Effect)
window.addEventListener('scroll', () => {
    const header = document.getElementById('header');
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// 3. Scroll Reveal Animation (Animasi Muncul Saat Scroll)
const revealElements = document.querySelectorAll('.reveal');

const revealCallback = (entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            // Opsional: Unobserve setelah elemen muncul agar animasi hanya terjadi 1x
            // observer.unobserve(entry.target); 
        }
    });
};

const revealOptions = {
    threshold: 0.15, // Elemen akan ter-trigger saat 15% bagiannya masuk viewport
    rootMargin: "0px 0px -50px 0px" 
};

const revealObserver = new IntersectionObserver(revealCallback, revealOptions);

revealElements.forEach(el => {
    revealObserver.observe(el);
});

// 4. Hamburger Menu Logic untuk Mobile
const mobileMenu = document.getElementById('mobile-menu');
const navMenu = document.getElementById('nav-menu');
const navLinks = document.querySelectorAll('#nav-menu li a');

// Toggle menu saat hamburger icon diklik
mobileMenu.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    
    // Ubah icon hamburger jadi 'X' atau sebaliknya (opsional)
    const icon = mobileMenu.querySelector('i');
    if(navMenu.classList.contains('active')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-xmark');
    } else {
        icon.classList.remove('fa-xmark');
        icon.classList.add('fa-bars');
    }
});

// Tutup menu otomatis setelah klik salah satu link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        const icon = mobileMenu.querySelector('i');
        icon.classList.remove('fa-xmark');
        icon.classList.add('fa-bars');
    });
});