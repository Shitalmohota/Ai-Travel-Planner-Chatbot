document.addEventListener('DOMContentLoaded', () => {
    const header = document.getElementById('header');
    const reveals = document.querySelectorAll('.reveal');
    const openChatBtns = [
        document.getElementById('openChatBtn'),
        document.getElementById('openChatBtn2'),
        document.getElementById('headerChatBtn')
    ];

    // Scroll Effects
    window.addEventListener('scroll', () => {
        // Header blur effect
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        // Reveal on scroll
        reveals.forEach(reveal => {
            const windowHeight = window.innerHeight;
            const revealTop = reveal.getBoundingClientRect().top;
            const revealPoint = 150;

            if (revealTop < windowHeight - revealPoint) {
                reveal.classList.add('active');
            }
        });
    });

    // Chatbot Trigger logic
    function openChatbot() {
        const messenger = document.querySelector('df-messenger');
        if (!messenger) return;

        const tryOpen = () => {
            const shadow = messenger.shadowRoot;
            if (!shadow) return false;

            const bubble = shadow.querySelector('df-messenger-chat-bubble');
            if (bubble) {
                // Accessing the internal shadow element to trigger click
                const chatIcon = bubble.shadowRoot?.querySelector('.df-messenger-chat-bubble');
                if (chatIcon) {
                    chatIcon.click();
                } else {
                    bubble.click();
                }
                return true;
            }
            return false;
        };

        if (!tryOpen()) {
            setTimeout(tryOpen, 500);
        }
    }

    openChatBtns.forEach(btn => {
        if (btn) {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                openChatbot();
            });
        }
    });

    // Initial reveal check
    setTimeout(() => {
        reveals.forEach(reveal => {
            const windowHeight = window.innerHeight;
            const revealTop = reveal.getBoundingClientRect().top;
            if (revealTop < windowHeight) {
                reveal.classList.add('active');
            }
        });
    }, 100);

    // Active link highlighting
    const navLinks = document.querySelectorAll('.nav-links a');
    window.addEventListener('scroll', () => {
        let current = '';
        const sections = document.querySelectorAll('section');
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(a => {
            a.classList.remove('active');
            if (a.getAttribute('href').includes(current)) {
                a.classList.add('active');
            }
        });
    });
});
