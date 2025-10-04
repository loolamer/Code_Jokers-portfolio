document.addEventListener('DOMContentLoaded', function() {

    // --- Responsive Navigation (Hamburger Menu) ---
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('nav-active');
    });

    // --- Dark Mode Toggle ---
    const themeToggle = document.getElementById('checkbox');
    const currentTheme = localStorage.getItem('theme');
    if (currentTheme) {
        document.body.setAttribute('data-theme', currentTheme);
        if (currentTheme === 'dark') {
            themeToggle.checked = true;
        }
    }
    themeToggle.addEventListener('change', function() {
        if (this.checked) {
            document.body.setAttribute('data-theme', 'dark');
            localStorage.setItem('theme', 'dark');
        } else {
            document.body.setAttribute('data-theme', 'light');
            localStorage.setItem('theme', 'light');
        }
    });

    // --- Active link highlighting on scroll ---
    const sections = document.querySelectorAll('main section');
    const navLi = document.querySelectorAll('header nav ul li a');
    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            if (pageYOffset >= sectionTop - 150) {
                current = section.getAttribute('id');
            }
        });
        navLi.forEach(a => {
            a.classList.remove('active');
            if (a.getAttribute('href').includes(current)) {
                a.classList.add('active');
            }
        });
    });

    // --- Scroll Reveal Animation ---
    function reveal() {
        const reveals = document.querySelectorAll('.reveal');
        for (let i = 0; i < reveals.length; i++) {
            const windowHeight = window.innerHeight;
            const elementTop = reveals[i].getBoundingClientRect().top;
            const elementVisible = 150;
            if (elementTop < windowHeight - elementVisible) {
                reveals[i].classList.add('active');
            }
        }
    }
    window.addEventListener('scroll', reveal);
    reveal();

    // =======================================================================
    // --- Video Modal Logic (Modified for Local Videos) ---
    // =======================================================================
    const portfolioItems = document.querySelectorAll('.portfolio-item');
    const modal = document.getElementById('video-modal');
    const closeBtn = document.querySelector('.close-btn');
    const modalVideoPlayer = document.getElementById('modal-video-player');

    portfolioItems.forEach(item => {
        item.addEventListener('click', () => {
            const videoSrc = item.getAttribute('data-video-src');
            if (videoSrc) {
                // 1. Set the video source
                modalVideoPlayer.querySelector('source').setAttribute('src', videoSrc);
                
                // 2. Load the new video source
                modalVideoPlayer.load();

                // 3. Play the video (with error handling for autoplay)
                modalVideoPlayer.play().catch(error => {
                    console.log("Autoplay was prevented by the browser:", error);
                });
                
                // 4. Display the modal
                modal.style.display = 'flex';
            }
        });
    });

    // Function to close the modal
    function closeModal() {
        // 1. Pause the video and reset its time
        modalVideoPlayer.pause();
        modalVideoPlayer.currentTime = 0;

        // 2. Hide the modal
        modal.style.display = 'none';
    }

    // Close modal when clicking the close button
    closeBtn.addEventListener('click', closeModal);

    // Close modal when clicking on the overlay (outside the video content)
    modal.addEventListener('click', (e) => {
        if (e.target === modal) { // Check if the click is on the dark background
            closeModal();
        }
    });
});