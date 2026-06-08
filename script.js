/* 
    Interactions for Shreya Prajapati's Portfolio
*/

document.addEventListener('DOMContentLoaded', () => {
    
    // --- Sticky Header ---
    const header = document.querySelector('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // --- Mobile Menu Toggle ---
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // --- Active Link on Scroll ---
    const sections = document.querySelectorAll('section');
    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(current)) {
                link.classList.add('active');
            }
        });
    });

    // --- Scroll Reveal Animation ---
    const revealElements = document.querySelectorAll('.reveal');
    
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                
                // If it's a container with staggered children
                if (entry.target.classList.contains('stagger-container')) {
                    const items = entry.target.querySelectorAll('.stagger-item');
                    items.forEach((item, index) => {
                        setTimeout(() => {
                            item.classList.add('active');
                        }, index * 100); // 100ms delay between items
                    });
                }
            }
        });
    }, {
        threshold: 0.15
    });

    revealElements.forEach(el => {
        revealObserver.observe(el);
    });

    // --- Custom Cursor Logic ---
    const cursorDot = document.querySelector('.cursor-dot');
    const cursorOutline = document.querySelector('.cursor-outline');
    
    let mouseX = 0;
    let mouseY = 0;
    let outlineX = 0;
    let outlineY = 0;

    window.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        
        // Dot follows instantly
        if (cursorDot) {
            cursorDot.style.left = mouseX + 'px';
            cursorDot.style.top = mouseY + 'px';
        }
    });

    // Smooth movement for the outline
    const animateCursor = () => {
        outlineX += (mouseX - outlineX) * 0.15; // Easing factor
        outlineY += (mouseY - outlineY) * 0.15;
        
        if (cursorOutline) {
            cursorOutline.style.left = outlineX + 'px';
            cursorOutline.style.top = outlineY + 'px';
        }
        
        requestAnimationFrame(animateCursor);
    };
    animateCursor();

    // Hover Interaction
    const hoverElements = document.querySelectorAll('a, button, .btn, .project-card, .skill-card');
    hoverElements.forEach(item => {
        item.addEventListener('mouseenter', () => {
            if (cursorOutline) cursorOutline.classList.add('cursor-hover');
            if (cursorDot) {
                cursorDot.style.transform = 'translate(-50%, -50%) scale(2.5)';
                cursorDot.style.opacity = '0.5';
            }
        });
        item.addEventListener('mouseleave', () => {
            if (cursorOutline) cursorOutline.classList.remove('cursor-hover');
            if (cursorDot) {
                cursorDot.style.transform = 'translate(-50%, -50%) scale(1)';
                cursorDot.style.opacity = '1';
            }
        });
    });

    // --- Project Expansion Logic ---
    const viewMoreBtn = document.getElementById('view-more-projects');
    const extraProjects = document.querySelectorAll('.extra-project');

    if (viewMoreBtn) {
        viewMoreBtn.addEventListener('click', () => {
            const isExpanded = viewMoreBtn.textContent.includes('Less');
            
            if (isExpanded) {
                // View Less logic
                extraProjects.forEach(project => project.classList.add('hidden'));
                viewMoreBtn.textContent = 'View More Projects';
                
                // Optional: Scroll back to the start of other projects
                const otherProjectsTitle = document.querySelector('.other-projects-section');
                if (otherProjectsTitle) {
                    otherProjectsTitle.scrollIntoView({ behavior: 'smooth' });
                }
            } else {
                // View More logic
                extraProjects.forEach(project => {
                    project.classList.remove('hidden');
                    revealObserver.observe(project);
                });
                viewMoreBtn.textContent = 'View Less Projects';
            }
        });
    }

});
