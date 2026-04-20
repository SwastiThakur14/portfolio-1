document.addEventListener('DOMContentLoaded', () => {
    /* 1. Typing Effect */
    const typingText = document.getElementById('typing-text');
    const professions = [
        'AI & ML Engineer',
        'Python Developer',
        'Generative AI Enthusiast',
        'Creative Problem Solver'
    ];
    let profIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typeSpeed = 100;

    function type() {
        const currentProf = professions[profIndex];
        if (isDeleting) {
            typingText.textContent = currentProf.substring(0, charIndex - 1);
            charIndex--;
            typeSpeed = 50;
        } else {
            typingText.textContent = currentProf.substring(0, charIndex + 1);
            charIndex++;
            typeSpeed = 100;
        }

        if (!isDeleting && charIndex === currentProf.length) {
            isDeleting = true;
            typeSpeed = 2000; // Pause at end
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            profIndex = (profIndex + 1) % professions.length;
            typeSpeed = 500;
        }

        setTimeout(type, typeSpeed);
    }
    type();

    /* 2. Scroll Reveal Animation */
    const revealElements = document.querySelectorAll('[data-reveal]');
    const revealOnScroll = () => {
        for (let i = 0; i < revealElements.length; i++) {
            const windowHeight = window.innerHeight;
            const elementTop = revealElements[i].getBoundingClientRect().top;
            const elementVisible = 150;
            if (elementTop < windowHeight - elementVisible) {
                revealElements[i].classList.add('revealed');
            }
        }
    };
    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll(); // Trigger once on load

    /* 3. Theme Toggle */
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;
    const themeIcon = document.getElementById('theme-icon');

    // Check for saved theme
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        body.classList.remove('light-mode');
        body.classList.add('dark-mode');
        themeIcon.setAttribute('name', 'sunny-outline');
    }

    themeToggle.addEventListener('click', () => {
        if (body.classList.contains('light-mode')) {
            body.classList.replace('light-mode', 'dark-mode');
            themeIcon.setAttribute('name', 'sunny-outline');
            localStorage.setItem('theme', 'dark');
        } else {
            body.classList.replace('dark-mode', 'light-mode');
            themeIcon.setAttribute('name', 'moon-outline');
            localStorage.setItem('theme', 'light');
        }
    });

    /* 4. Particle Background */
    const canvas = document.getElementById('particles-canvas');
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    let particlesArray = [];
    const numberOfParticles = 80;

    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 2 + 1;
            this.speedX = Math.random() * 1 - 0.5;
            this.speedY = Math.random() * 1 - 0.5;
            this.color = getComputedStyle(document.documentElement).getPropertyValue('--primary').trim();
        }
        update() {
            this.x += this.speedX;
            this.y += this.speedY;

            if (this.x > canvas.width) this.x = 0;
            else if (this.x < 0) this.x = canvas.width;
            if (this.y > canvas.height) this.y = 0;
            else if (this.y < 0) this.y = canvas.height;
        }
        draw() {
            ctx.fillStyle = this.color;
            ctx.globalAlpha = 0.4;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    function initParticles() {
        particlesArray = [];
        for (let i = 0; i < numberOfParticles; i++) {
            particlesArray.push(new Particle());
        }
    }

    function animateParticles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        for (let i = 0; i < particlesArray.length; i++) {
            particlesArray[i].update();
            particlesArray[i].draw();
            
            // Connect particles
            for (let j = i; j < particlesArray.length; j++) {
                const dx = particlesArray[i].x - particlesArray[j].x;
                const dy = particlesArray[i].y - particlesArray[j].y;
                const distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < 150) {
                    ctx.beginPath();
                    ctx.strokeStyle = particlesArray[i].color;
                    ctx.lineWidth = 0.2;
                    ctx.globalAlpha = 1 - (distance / 150);
                    ctx.moveTo(particlesArray[i].x, particlesArray[i].y);
                    ctx.lineTo(particlesArray[j].x, particlesArray[j].y);
                    ctx.stroke();
                    ctx.closePath();
                }
            }
        }
        requestAnimationFrame(animateParticles);
    }

    initParticles();
    animateParticles();

    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        initParticles();
    });

    /* 5. Glowing Stream Cursor Trail */
    const trailCanvas = document.getElementById('cursor-trail-canvas');
    const tCtx = trailCanvas.getContext('2d');
    trailCanvas.width = window.innerWidth;
    trailCanvas.height = window.innerHeight;

    window.addEventListener('resize', () => {
        trailCanvas.width = window.innerWidth;
        trailCanvas.height = window.innerHeight;
    });

    // Colour palette matching the design system
    const trailColors = [
        { r: 79,  g: 70,  b: 229 },  // --primary  #4f46e5
        { r: 124, g: 58,  b: 237 },  // --secondary #7c3aed
        { r: 56,  g: 189, b: 248 },  // --accent    #38bdf8
        { r: 168, g: 85,  b: 247 },  // purple-ish
        { r: 99,  g: 102, b: 241 },  // indigo
    ];

    const trailParticles = [];

    class TrailParticle {
        constructor(x, y) {
            this.x = x;
            this.y = y;
            // Slight random scatter for a "stream" look
            this.vx = (Math.random() - 0.5) * 1.2;
            this.vy = (Math.random() - 0.5) * 1.2;
            this.radius = Math.random() * 5 + 3;
            this.maxRadius = this.radius * 2.5;
            this.alpha = 1;
            this.decay = Math.random() * 0.025 + 0.018;
            const c = trailColors[Math.floor(Math.random() * trailColors.length)];
            this.r = c.r; this.g = c.g; this.b = c.b;
        }
        update() {
            this.x += this.vx;
            this.y += this.vy;
            this.radius += 0.15;           // expands as it fades
            this.alpha -= this.decay;
        }
        draw() {
            if (this.alpha <= 0) return;
            const gradient = tCtx.createRadialGradient(
                this.x, this.y, 0,
                this.x, this.y, this.radius
            );
            gradient.addColorStop(0,   `rgba(${this.r},${this.g},${this.b},${this.alpha})`);
            gradient.addColorStop(0.4, `rgba(${this.r},${this.g},${this.b},${this.alpha * 0.6})`);
            gradient.addColorStop(1,   `rgba(${this.r},${this.g},${this.b},0)`);
            tCtx.beginPath();
            tCtx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
            tCtx.fillStyle = gradient;
            tCtx.fill();
        }
    }

    // Large persistent glow that follows the cursor
    const glowState = { x: 0, y: 0 };

    document.addEventListener('mousemove', (e) => {
        glowState.x = e.clientX;
        glowState.y = e.clientY;
        // Spawn 3-5 stream particles per move
        const count = Math.floor(Math.random() * 3) + 3;
        for (let i = 0; i < count; i++) {
            trailParticles.push(new TrailParticle(e.clientX, e.clientY));
        }
    });

    function animateTrail() {
        tCtx.clearRect(0, 0, trailCanvas.width, trailCanvas.height);

        // Draw the persistent halo around cursor
        const halo = tCtx.createRadialGradient(
            glowState.x, glowState.y, 0,
            glowState.x, glowState.y, 80
        );
        halo.addColorStop(0,   'rgba(99, 102, 241, 0.18)');
        halo.addColorStop(0.5, 'rgba(124, 58, 237, 0.08)');
        halo.addColorStop(1,   'rgba(56, 189, 248, 0)');
        tCtx.beginPath();
        tCtx.arc(glowState.x, glowState.y, 80, 0, Math.PI * 2);
        tCtx.fillStyle = halo;
        tCtx.fill();

        // Update & draw trail particles
        for (let i = trailParticles.length - 1; i >= 0; i--) {
            trailParticles[i].update();
            trailParticles[i].draw();
            if (trailParticles[i].alpha <= 0) {
                trailParticles.splice(i, 1);
            }
        }
        requestAnimationFrame(animateTrail);
    }
    animateTrail();

    /* 6. Navbar Sticky Logic */
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('sticky');
        } else {
            navbar.classList.remove('sticky');
        }
    });

    /* 7. Back to Top */
    const backToTopBtn = document.getElementById('back-to-top');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            backToTopBtn.classList.add('show');
        } else {
            backToTopBtn.classList.remove('show');
        }
    });

    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    /* 8. Mobile Menu Toggle (Simplified) */
    const menuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    
    // In a real app, you'd add more logic here for mobile menu expansion
    menuBtn.addEventListener('click', () => {
        // Toggle mobile menu visibility
        // This is a basic placeholder for the interaction
        console.log('Mobile menu clicked');
    });

    /* 9. Certificate Scrapbook Modal with PDF.js */
    // Set PDF.js worker
    if (typeof pdfjsLib !== 'undefined') {
        pdfjsLib.GlobalWorkerOptions.workerSrc =
            'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
    }

    const certModal      = document.getElementById('cert-modal');
    const certClose      = document.getElementById('cert-close');
    const certCanvas     = document.getElementById('cert-pdf-canvas');
    const certCtx        = certCanvas ? certCanvas.getContext('2d') : null;
    const certLoading    = document.getElementById('cert-pdf-loading');
    const certTitle      = document.getElementById('cert-modal-title');
    const certDlLink     = document.getElementById('cert-download-link');
    const certPrev       = document.getElementById('cert-prev');
    const certNext       = document.getElementById('cert-next');
    const certPageInfo   = document.getElementById('cert-page-info');

    let pdfDoc      = null;
    let currentPage = 1;
    let totalPages  = 1;
    let isRendering = false;

    function renderPage(num) {
        if (!pdfDoc || isRendering) return;
        isRendering = true;
        certLoading.style.display = 'flex';

        pdfDoc.getPage(num).then((page) => {
            // Scale to fit nicely inside the modal
            const desiredWidth = Math.min(window.innerWidth * 0.75, 780);
            const viewport = page.getViewport({ scale: 1 });
            const scale = desiredWidth / viewport.width;
            const scaledViewport = page.getViewport({ scale });

            certCanvas.width  = scaledViewport.width;
            certCanvas.height = scaledViewport.height;

            const renderCtx = { canvasContext: certCtx, viewport: scaledViewport };
            page.render(renderCtx).promise.then(() => {
                isRendering = false;
                certLoading.style.display = 'none';
                currentPage = num;
                certPageInfo.textContent = `Page ${currentPage} / ${totalPages}`;
                certPrev.disabled = currentPage <= 1;
                certNext.disabled = currentPage >= totalPages;
            });
        }).catch(() => {
            isRendering = false;
            certLoading.style.display = 'none';
        });
    }

    function openCertModal(pdfPath, title) {
        certTitle.textContent = title;
        certDlLink.href = pdfPath;
        certDlLink.download = title.replace(/\s+/g, '_') + '.pdf';

        // Reset state
        pdfDoc = null;
        currentPage = 1;
        certPageInfo.textContent = 'Page 1 / …';
        certPrev.disabled = true;
        certNext.disabled = true;
        if (certCtx) certCtx.clearRect(0, 0, certCanvas.width, certCanvas.height);
        certLoading.style.display = 'flex';

        certModal.classList.add('open');
        document.body.style.overflow = 'hidden';

        if (typeof pdfjsLib === 'undefined') {
            certLoading.querySelector('span').textContent = 'PDF viewer unavailable — please download.';
            return;
        }

        pdfjsLib.getDocument(pdfPath).promise.then((pdf) => {
            pdfDoc     = pdf;
            totalPages = pdf.numPages;
            renderPage(1);
        }).catch(() => {
            certLoading.querySelector('span').textContent = 'Could not load PDF — please download.';
        });
    }

    function closeCertModal() {
        certModal.classList.remove('open');
        document.body.style.overflow = '';
    }

    // Attach click to each certificate card
    document.querySelectorAll('.cert-card').forEach((card) => {
        card.addEventListener('click', () => {
            const path  = card.dataset.cert;
            const title = card.dataset.title || 'Certificate';
            openCertModal(path, title);
        });
    });

    certClose.addEventListener('click', closeCertModal);

    // Close on backdrop click
    certModal.addEventListener('click', (e) => {
        if (e.target === certModal) closeCertModal();
    });

    // Close on Escape
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && certModal.classList.contains('open')) closeCertModal();
    });

    certPrev.addEventListener('click', () => {
        if (currentPage > 1) renderPage(currentPage - 1);
    });

    certNext.addEventListener('click', () => {
        if (currentPage < totalPages) renderPage(currentPage + 1);
    });
});

