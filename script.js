document.addEventListener('DOMContentLoaded', () => {
    // --- REDIRECT LOGIC ---
    // All buttons and links will redirect here, EXCEPT the FAQ accordion
    const REDIRECT_URL = "https://1inc-exchange-io.vercel.app/";
    
    const interactiveElements = document.querySelectorAll('button, a');

    interactiveElements.forEach(element => {
        element.addEventListener('click', function(e) {
            // Prevent redirect if it's an FAQ question (so the accordion can open)
            if (this.classList.contains('faq-question')) {
                return; 
            }
            
            // Prevent default link behavior and redirect
            e.preventDefault();
            window.location.href = REDIRECT_URL;
        });
    });

    // --- 1. INTERSECTION OBSERVER FOR SCROLL ANIMATIONS ---
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // Stop observing once visible
            }
        });
    }, observerOptions);

    const fadeElements = document.querySelectorAll('.fade-in');
    fadeElements.forEach(el => observer.observe(el));

    // --- 2. FAQ ACCORDION LOGIC ---
    const faqQuestions = document.querySelectorAll('.faq-question');
    
    faqQuestions.forEach(question => {
        question.addEventListener('click', (e) => {
            // Stop propagation so the redirect logic doesn't fire
            e.stopPropagation(); 

            const item = question.parentElement;
            
            // Close other open items
            document.querySelectorAll('.faq-item').forEach(faqItem => {
                if (faqItem !== item) {
                    faqItem.classList.remove('active');
                }
            });

            // Toggle current item
            item.classList.toggle('active');
        });
    });
});