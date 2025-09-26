document.addEventListener('DOMContentLoaded', function() {
    // Preloader
    const preloader = document.querySelector('.preloader');
    window.addEventListener('load', function() {
        preloader.classList.add('fade-out');
        setTimeout(() => {
            preloader.style.display = 'none';
        }, 500);
    });

    // Header Scroll Effect
    const header = document.querySelector('.header');
    window.addEventListener('scroll', function() {
        header.classList.toggle('sticky', window.scrollY > 100);
    });

    // Mobile Menu Toggle
    const menuIcon = document.querySelector('#menu-icon');
    const navbar = document.querySelector('.navbar');
    
    menuIcon.addEventListener('click', function() {
        menuIcon.classList.toggle('bx-x');
        navbar.classList.toggle('active');
    });

    // Close menu when clicking on a link
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            menuIcon.classList.remove('bx-x');
            navbar.classList.remove('active');
        });
    });

    // Language Tabs
    const tabBtns = document.querySelectorAll('.tab-btn');
    const contents = document.querySelectorAll('.content');
    
    tabBtns.forEach((btn, index) => {
        btn.addEventListener('click', () => {
            // Remove active class from all buttons and contents
            tabBtns.forEach(btn => btn.classList.remove('active'));
            contents.forEach(content => content.classList.remove('active'));
            
            // Add active class to clicked button and corresponding content
            btn.classList.add('active');
            contents[index].classList.add('active');
        });
    });

    // Testimonial Slider
    const testimonialSlides = document.querySelectorAll('.testimonial-slide');
    const dots = document.querySelectorAll('.dot');
    let currentSlide = 0;

    function showSlide(index) {
        testimonialSlides.forEach(slide => slide.classList.remove('active'));
        dots.forEach(dot => dot.classList.remove('active'));
        
        testimonialSlides[index].classList.add('active');
        dots[index].classList.add('active');
        currentSlide = index;
    }

    document.querySelector('.testimonial-next').addEventListener('click', () => {
        currentSlide = (currentSlide + 1) % testimonialSlides.length;
        showSlide(currentSlide);
    });

    document.querySelector('.testimonial-prev').addEventListener('click', () => {
        currentSlide = (currentSlide - 1 + testimonialSlides.length) % testimonialSlides.length;
        showSlide(currentSlide);
    });

    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            showSlide(index);
        });
    });

    // Auto slide change every 5 seconds
    setInterval(() => {
        currentSlide = (currentSlide + 1) % testimonialSlides.length;
        showSlide(currentSlide);
    }, 5000);

    // Scroll Reveal Animation
    ScrollReveal({
        reset: true,
        distance: '80px',
        duration: 2000,
        delay: 200
    });

    ScrollReveal().reveal('.animate__animated', { 
        origin: 'bottom',
        interval: 200
    });

    // Add this to your script.js
document.addEventListener('DOMContentLoaded', function() {
    const audio = document.getElementById('quranAudio');
    let audioAllowed = false;
    
    // Function to request audio permission
    function requestAudioPermission() {
        // Create a silent audio context to trigger permission prompt
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        const audioContext = new AudioContext();
        
        // Create an empty audio node
        const oscillator = audioContext.createOscillator();
        oscillator.connect(audioContext.destination);
        
        // This will prompt user for permission in some browsers
        audioContext.resume().then(() => {
            audioAllowed = true;
            console.log('Audio playback allowed');
            // Now we can play our actual audio
            audio.play().catch(e => console.log('Audio play error:', e));
        }).catch(e => {
            console.log('Audio permission denied:', e);
            // Show a message to the user
            alert('Please enable audio to hear Quran recitation');
        });
    }
    
    // Try to play audio when user first interacts
    document.body.addEventListener('click', function initAudio() {
        if (!audioAllowed) {
            audio.play()
                .then(() => {
                    audioAllowed = true;
                    console.log('Audio playback started');
                })
                .catch(e => {
                    console.log('Autoplay blocked, requesting permission:', e);
                    requestAudioPermission();
                });
        }
        // Remove this listener after first interaction
        document.body.removeEventListener('click', initAudio);
    }, { once: true });
    
    // Handle scrolling between sections
    window.addEventListener('scroll', function() {
        const homeSection = document.getElementById('home');
        const homeRect = homeSection.getBoundingClientRect();
        
        if (homeRect.top >= -100 && homeRect.bottom <= window.innerHeight + 100) {
            if (audioAllowed) {
                audio.play().catch(e => console.log('Audio play error:', e));
            }
        } else {
            audio.pause();
        }
    });
});


    
    // Initialize audio with user interaction
    document.body.addEventListener('click', function initAudio() {
        audio.play().catch(e => console.log('Audio play prevented:', e));
        document.body.removeEventListener('click', initAudio);
    }, { once: true });

    // Smooth Scrolling for all links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 70,
                    behavior: 'smooth'
                });
            }
        });
    });
});