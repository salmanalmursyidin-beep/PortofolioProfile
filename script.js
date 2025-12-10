/* ================== ACTIVE LINK SCROLL SPY & STICKY HEADER ================== */
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('header nav a');

window.onscroll = () => {
    sections.forEach(sec => {
        let top = window.scrollY;
        let offset = sec.offsetTop - 150;
        let height = sec.offsetHeight;
        let id = sec.getAttribute('id');

        if(top >= offset && top < offset + height) {
            navLinks.forEach(links => {
                links.classList.remove('active');
                // Pastikan elemen ditemukan
                const targetLink = document.querySelector('header nav a[href*=' + id + ']');
                if (targetLink) {
                    targetLink.classList.add('active');
                }
            });
        }
    });

    /* Sticky Header Effect */
    let header = document.querySelector('header');
    header.classList.toggle('sticky', window.scrollY > 100);
};

/* ================== SCROLL REVEAL ANIMATION ================== */
const sr = ScrollReveal({
    distance: '60px',
    duration: 2500,
    delay: 400,
    reset: true 
});

sr.reveal('.home-text', {delay: 200, origin: 'left'});
sr.reveal('.home-img', {delay: 400, origin: 'right'});
sr.reveal('.heading, .sub-heading', {delay: 200, origin: 'top'});
sr.reveal('.about-card', {delay: 400, origin: 'bottom'});
sr.reveal('.card-container, .contact-wrapper', {delay: 400, origin: 'bottom', interval: 200});


/* ================== ANIME.JS & INTERACTIVITY ================== */
document.addEventListener('DOMContentLoaded', () => {
    
    /* --- 1. MODAL GALLERY LOGIC --- */
    const clickableCards = document.querySelectorAll('.clickable-card');
    const closeButtons = document.querySelectorAll('.close-btn');

    // FUNGSI UNTUK MEMBUKA MODAL
    clickableCards.forEach(card => {
        card.addEventListener('click', () => {
            const modalId = card.getAttribute('data-modal');
            const modal = document.getElementById(modalId);
            
            if (modal) {
                modal.style.display = 'block';
                document.body.style.overflow = 'hidden'; // Nonaktifkan scroll
            }
        });
    });

    // FUNGSI UNTUK MENUTUP MODAL (Tombol X)
    closeButtons.forEach(btn => {
        btn.addEventListener('click', (event) => {
            event.stopPropagation(); 
            const modal = btn.closest('.modal'); 
            
            if (modal) {
                modal.style.display = 'none';
                document.body.style.overflow = 'auto'; // Aktifkan scroll
            }
        });
    });

    // FUNGSI UNTUK MENUTUP MODAL (Klik di luar Modal)
    window.addEventListener('click', (event) => {
        if (event.target.classList.contains('modal')) {
            event.target.style.display = 'none';
            document.body.style.overflow = 'auto'; 
        }
    });

    
    /* --- 2. MOBILE MENU TOGGLE LOGIC --- */
    const mobileMenuIcon = document.querySelector('.mobile-menu-icon');
    
    if (mobileMenuIcon) {
        const menuIcon = mobileMenuIcon.querySelector('i');
        const navbar = document.querySelector('.navbar');
    
        mobileMenuIcon.addEventListener('click', () => {
            navbar.classList.toggle('active');
            menuIcon.classList.toggle('fa-bars');
            menuIcon.classList.toggle('fa-times');
        });
    
        // Sembunyikan navbar saat link diklik (di mobile)
        document.querySelectorAll('.navbar a').forEach(link => {
            link.addEventListener('click', () => {
                if (window.innerWidth <= 991) { 
                    navbar.classList.remove('active');
                    menuIcon.classList.remove('fa-times');
                    menuIcon.classList.add('fa-bars');
                }
            });
        });
    }


    /* --- 3. ANIME.JS BLOB ANIMATION --- */
    
    // 1. Animasi Perubahan Bentuk (Morphing)
    anime({
        targets: '.blob-svg path',
        d: [
            { value: 'M44.7,-76.4C58.9,-69.2,71.8,-59.1,81.6,-46.6C91.4,-34.1,98.1,-19.2,95.8,-4.9C93.5,9.3,82.2,22.9,71,33.9C59.8,44.9,48.7,53.3,37,60.8C25.3,68.3,13,74.9,-0.6,75.9C-14.2,76.9,-27.1,72.3,-38.4,64.2C-49.7,56.1,-59.4,44.5,-66.3,31.7C-73.2,18.9,-77.3,4.9,-74.8,-8.2C-72.3,-21.3,-63.2,-33.5,-52.7,-43.3C-42.2,-53.1,-30.3,-60.5,-17.8,-67.2C-5.3,-73.9,7.8,-79.9,21.5,-80.4C35.2,-80.9,49.4,-75.9,44.7,-76.4Z' },
            { value: 'M41.8,-71.1C55.2,-64.8,67.6,-56.3,76.1,-44.8C84.6,-33.3,89.2,-18.8,87.3,-5.2C85.4,8.4,77,21.1,67.8,32.4C58.6,43.7,48.6,53.6,37.3,60.5C26,67.4,13.4,71.3,-0.5,72.1C-14.4,73,-28.4,70.8,-40.4,64.3C-52.4,57.8,-62.4,47,-69.8,34.8C-77.2,22.6,-82,9,-79.6,-3.4C-77.2,-15.8,-67.6,-27,-57.9,-36.8C-48.2,-46.6,-38.4,-55,-27.2,-62.5C-16,-70,-3.4,-76.6,10.2,-78.2C23.8,-79.8,42,-76.4,41.8,-71.1Z' },
            { value: 'M49.3,-73.6C62.8,-66.2,72.1,-52.4,78.6,-37.9C85.1,-23.4,88.8,-8.2,85.6,5.3C82.4,18.8,72.3,30.6,62.2,40.6C52.1,50.6,42,58.8,31,64.6C20,70.4,8.1,73.8,-4.2,75.1C-16.5,76.4,-29.2,75.6,-40.8,69.5C-52.4,63.4,-62.9,52,-70.6,39.1C-78.3,26.2,-83.2,11.8,-81.4,-1.8C-79.6,-15.4,-71.1,-28.2,-61.2,-39.3C-51.3,-50.4,-40,-59.8,-27.9,-66.8C-15.8,-73.8,-2.9,-78.4,10.7,-79.9C24.3,-81.4,42,-79.8,49.3,-73.6Z' }
        ],
        easing: 'easeInOutSine',
        duration: 5000,
        direction: 'alternate',
        loop: true
    });

    // 2. Animasi Melayang (Floating)
    anime({
        targets: '.img-box',
        translateY: [-20, 20],
        easing: 'easeInOutQuad',
        duration: 3000,
        direction: 'alternate',
        loop: true
    });
});