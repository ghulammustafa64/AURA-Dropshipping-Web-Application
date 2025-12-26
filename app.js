document.addEventListener('DOMContentLoaded', () => {

    const header = document.getElementById('sticky-nav');
    const menuBtn = document.getElementById('menu-icon');
    const mobilePanel = document.getElementById('mobile-overlay');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 80) {
            header.classList.add('sticky');
        } else {
            header.classList.remove('sticky');
        }
    });

    menuBtn.addEventListener('click', () => {
        mobilePanel.classList.toggle('active');
        menuBtn.classList.toggle('open');
 
        if (mobilePanel.classList.contains('active')) {
            document.body.style.overflow = 'hidden';
            menuBtn.querySelectorAll('span')[0].style.transform = 'translateY(9px) rotate(45deg)';
            menuBtn.querySelectorAll('span')[1].style.transform = 'translateY(-9px) rotate(-45deg)';
        } else {
            document.body.style.overflow = 'auto';
            menuBtn.querySelectorAll('span')[0].style.transform = 'none';
            menuBtn.querySelectorAll('span')[1].style.transform = 'none';
        }
    });

    const scrollReveal = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.scroll-item').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.8s cubic-bezier(0.25, 1, 0.5, 1)';
        scrollReveal.observe(el);
    });

    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = entry.target;
                const max = parseInt(target.getAttribute('data-max'));
                let current = 0;
                const duration = 2000;
                const stepTime = Math.abs(Math.floor(duration / max));

                const timer = setInterval(() => {
                    current += 1;
                    target.textContent = current;
                    if (current == max) {
                        clearInterval(timer);
                        target.textContent = max + "+";
                    }
                }, stepTime);
                statsObserver.unobserve(target);
            }
        });
    });

    document.querySelectorAll('.unit-val').forEach(stat => statsObserver.observe(stat));

    document.querySelectorAll('button').forEach(btn => {
        btn.addEventListener('mousedown', function() {
            this.style.transform = 'scale(0.96)';
        });
        btn.addEventListener('mouseup', function() {
            this.style.transform = 'scale(1)';
        });
    });

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                mobilePanel.classList.remove('active');
                document.body.style.overflow = 'auto';
                window.scrollTo({
                    top: target.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });

});