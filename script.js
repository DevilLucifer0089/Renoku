document.addEventListener('DOMContentLoaded', () => {
    // Set profile button text from stored username, if available
    try {
        const username = localStorage.getItem('username');
        const profileTextEl = document.getElementById('profile-button-text');
        if (username && profileTextEl) {
            profileTextEl.textContent = username;
        }
        // Clear username on logout click
        const logoutLink = document.getElementById('logout-link');
        if (logoutLink) {
            logoutLink.addEventListener('click', () => {
                try { localStorage.removeItem('username'); } catch (e) {}
            });
        }
    } catch (e) {}
    // Get all section headers
    const sectionHeaders = document.querySelectorAll('.section-header');

    // Add click event listener to each header
    sectionHeaders.forEach(header => {
        header.addEventListener('click', () => {
            // Toggle the active class on the parent nav-section
            const section = header.parentElement;
            section.classList.toggle('active');
        });
    });
    
    // Add smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId !== '#') {
                const target = document.querySelector(targetId);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
    // Create the backToTop button
    const backToTop = document.createElement('button');
    backToTop.id = 'backToTop';
    backToTop.textContent = 'Back to Top';
    backToTop.style.display = 'none';
    backToTop.style.position = 'fixed';
    backToTop.style.bottom = '20px';
    backToTop.style.right = '20px';
    backToTop.style.zIndex = '1000';

    backToTop.addEventListener('click', function() {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            backToTop.style.display = 'block';
        } else {
            backToTop.style.display = 'none';
        }
    });

    document.body.appendChild(backToTop);

    console.log('ChaiCode Documentation page loaded successfully!');
});
