// --- Supabase Configuration ---
// REPLACE THESE WITH YOUR ACTUAL SUPABASE URL AND ANON KEY
const SUPABASE_URL = 'https://nxazvsovnlelthgdrptj.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im54YXp2c292bmxlbHRoZ2RycHRqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzc5MDMxOTMsImV4cCI6MjA5MzQ3OTE5M30.yQrx0BApVrpAGkqOmgpMZgvi9LsbQdJiuzZ5IW2NSy0';

// Initialize Supabase Client
let supabase = null;
if (typeof window.supabase !== 'undefined' && SUPABASE_URL !== 'YOUR_SUPABASE_URL') {
    supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
}

document.addEventListener('DOMContentLoaded', () => {
    // --- Navbar Scroll Effect ---
    const navbar = document.getElementById('navbar');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // --- Mobile Menu Toggle ---
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const mobileMenu = document.querySelector('.mobile-menu');
    const mobileLinks = document.querySelectorAll('.mobile-menu a');

    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('active');
            const icon = mobileMenuBtn.querySelector('i');
            if (mobileMenu.classList.contains('active')) {
                icon.classList.replace('ph-list', 'ph-x');
            } else {
                icon.classList.replace('ph-x', 'ph-list');
            }
        });

        // Close menu when clicking a link
        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.remove('active');
                mobileMenuBtn.querySelector('i').classList.replace('ph-x', 'ph-list');
            });
        });
    }

    // --- FAQ Accordion ---
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        const answer = item.querySelector('.faq-answer');

        question.addEventListener('click', () => {
            const isActive = item.classList.contains('active');

            // Close all other items
            faqItems.forEach(otherItem => {
                otherItem.classList.remove('active');
                otherItem.querySelector('.faq-answer').style.maxHeight = null;
            });

            // Toggle current item
            if (!isActive) {
                item.classList.add('active');
                answer.style.maxHeight = answer.scrollHeight + "px";
            }
        });
    });

    // Add JS enabled class for fallback CSS
    document.body.classList.add('js-enabled');

    // --- Scroll Animations ---
    const observerOptions = {
        root: null,
        rootMargin: '100px',
        threshold: 0
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    const animatedElements = document.querySelectorAll('.fade-in-up, .fade-in');
    animatedElements.forEach(el => {
        observer.observe(el);
    });

    // Trigger initial animations for elements above the fold
    setTimeout(() => {
        const heroElements = document.querySelectorAll('.hero .fade-in-up, .hero .fade-in');
        heroElements.forEach(el => el.classList.add('visible'));
    }, 100);

    // Failsafe: Ensure everything becomes visible eventually if scroll fails
    setTimeout(() => {
        document.querySelectorAll('.fade-in-up, .fade-in').forEach(el => el.classList.add('visible'));
    }, 1500);

    // --- Moments Carousel Mouse Drag ---
    const carousel = document.querySelector('.moments-carousel');
    if (carousel) {
        let isDown = false;
        let startX;
        let scrollLeft;

        carousel.addEventListener('mousedown', (e) => {
            isDown = true;
            carousel.style.cursor = 'grabbing';
            carousel.style.scrollSnapType = 'none'; // Disable snap while dragging
            startX = e.pageX - carousel.offsetLeft;
            scrollLeft = carousel.scrollLeft;
        });

        carousel.addEventListener('mouseleave', () => {
            if (!isDown) return;
            isDown = false;
            carousel.style.cursor = 'grab';
            carousel.style.scrollSnapType = 'x mandatory';
        });

        carousel.addEventListener('mouseup', () => {
            isDown = false;
            carousel.style.cursor = 'grab';
            carousel.style.scrollSnapType = 'x mandatory';
        });

        carousel.addEventListener('mousemove', (e) => {
            if (!isDown) return;
            e.preventDefault();
            const x = e.pageX - carousel.offsetLeft;
            const walk = (x - startX) * 2; // Scroll-fast
            carousel.scrollLeft = scrollLeft - walk;
        });
    }

    // --- Cinematic Sports Scroll & Parallax Effect ---
    const sportsSection = document.getElementById('sports-experience');
    if (sportsSection) {
        const frames = sportsSection.querySelectorAll('.sport-frame');

        window.addEventListener('scroll', () => {
            const sectionTop = sportsSection.offsetTop;
            const sectionHeight = sportsSection.offsetHeight;
            const scrollY = window.scrollY;

            // Calculate progress through the section (0 to 1)
            let progress = (scrollY - sectionTop) / (sectionHeight - window.innerHeight);

            if (progress >= 0 && progress <= 1) {
                const totalFrames = frames.length;
                const rawIndex = progress * totalFrames;
                const activeIndex = Math.min(Math.floor(rawIndex), totalFrames - 1);
                const frameProgress = rawIndex - activeIndex; // 0 to 1 progress within the current frame

                frames.forEach((frame, index) => {
                    const bg = frame.querySelector('.cinematic-bg');
                    const content = frame.querySelector('.frame-content');

                    if (index === activeIndex) {
                        frame.classList.add('active');
                        frame.classList.remove('exit');

                        // Apply Parallax to active frame (bg moves down slightly, content moves up slightly based on scroll)
                        if (bg) {
                            // Sub-pixel parallax
                            bg.style.transform = `translateY(${frameProgress * 15}%)`;
                        }
                        if (content) {
                            content.style.transform = `translateY(${frameProgress * -30}px)`;
                        }

                    } else if (index < activeIndex) {
                        frame.classList.remove('active');
                        frame.classList.add('exit');
                        if (bg) bg.style.transform = `translateY(15%)`;
                        if (content) content.style.transform = `translateY(-30px)`;
                    } else {
                        frame.classList.remove('active', 'exit');
                        if (bg) bg.style.transform = `translateY(0)`;
                        if (content) content.style.transform = `translateY(0)`;
                    }
                });
            }
        });
    }

    // --- Modal Logic ---
    const modalTriggers = document.querySelectorAll('.open-modal');
    const modalCloses = document.querySelectorAll('.modal-close, .modal-close-btn');
    const modalOverlays = document.querySelectorAll('.modal-overlay');

    modalTriggers.forEach(trigger => {
        trigger.addEventListener('click', (e) => {
            e.preventDefault();
            const modalId = trigger.getAttribute('data-modal');
            const modal = document.getElementById(modalId);
            if (modal) {
                modal.classList.add('active');
                document.body.style.overflow = 'hidden'; // Prevent background scrolling
            }
        });
    });

    modalCloses.forEach(close => {
        close.addEventListener('click', () => {
            const modal = close.closest('.modal-overlay');
            if (modal) {
                modal.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    });

    modalOverlays.forEach(overlay => {
        overlay.addEventListener('click', (e) => {
            // Close if clicking exactly on the overlay (not its children)
            if (e.target === overlay) {
                overlay.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    });

    // --- Smooth Scrolling for Anchor Links ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            if (this.classList.contains('open-modal')) return; // Ignore modal links

            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetEl = document.querySelector(targetId);
            if (targetEl) {
                // If mobile menu is open, it gets closed by previous logic, just ensure smooth scroll
                targetEl.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // Handle .scroll-top
    document.querySelectorAll('.scroll-top').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    });

    // --- Scroll Spy for Navbar Active State ---
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');

    window.addEventListener('scroll', () => {
        let current = '';
        const scrollY = window.pageYOffset;

        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 100; // Offset for navbar
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });

    // --- Form Submissions to Supabase ---
    const handleFormSubmit = async (formId, msgId, submitLogic) => {
        const form = document.getElementById(formId);
        const msgDiv = document.getElementById(msgId);
        if (!form) return;

        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            const submitBtn = form.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;

            // UI Loading state
            submitBtn.textContent = 'Submitting...';
            submitBtn.disabled = true;
            msgDiv.classList.add('hidden');
            msgDiv.textContent = '';
            msgDiv.style.color = ''; // reset to default (neon green)

            try {
                if (!supabase) {
                    throw new Error("Supabase is not configured. Please set your URL and Key in script.js.");
                }

                await submitLogic();

                // Success
                form.reset();
                msgDiv.textContent = "You're in! We'll reach out soon 🚀";
                msgDiv.classList.remove('hidden');

                setTimeout(() => {
                    msgDiv.classList.add('hidden');
                }, 5000);

            } catch (error) {
                console.error('Submission error:', error);
                msgDiv.textContent = error.message || "Something went wrong. Please try again.";
                msgDiv.style.color = '#ff4d4d'; // Error color
                msgDiv.classList.remove('hidden');
            } finally {
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
            }
        });
    };

    // 1. Early Access (Start Saving Modal)
    handleFormSubmit('early-access-form', 'early-msg', async () => {
        const name = document.getElementById('early-name').value.trim();
        const email = document.getElementById('early-email').value.trim();

        const { error } = await supabase
            .from('early_access_users')
            .insert([{ name: name, email_or_phone: email }]);

        if (error) throw error;
    });

    // 2. Waitlist (Download Modal)
    handleFormSubmit('waitlist-form', 'waitlist-msg', async () => {
        const email = document.getElementById('waitlist-email').value.trim();

        const { error } = await supabase
            .from('early_access_users')
            .insert([{ name: 'App Waitlist User', email_or_phone: email }]);

        if (error) throw error;
    });

    // 3. Contact Form
    handleFormSubmit('contact-form', 'contact-msg', async () => {
        const name = document.getElementById('contact-name').value.trim();
        const email = document.getElementById('contact-email').value.trim();
        const message = document.getElementById('contact-message').value.trim();

        const { error } = await supabase
            .from('contact_messages')
            .insert([{ name: name, email: email, message: message }]);

        if (error) throw error;
    });

    // 4. Vendor Application
    handleFormSubmit('vendor-form', 'vendor-msg', async () => {
        const name = document.getElementById('vendor-name').value.trim();
        const venue = document.getElementById('vendor-venue').value.trim();
        const location = document.getElementById('vendor-location').value.trim();
        const phone = document.getElementById('vendor-phone').value.trim();

        // You'll need to create this table in Supabase
        const { error } = await supabase
            .from('vendor_applications')
            .insert([{ name: name, venue_name: venue, location: location, contact_number: phone }]);

        if (error) throw error;
    });
});
