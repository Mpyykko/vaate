let cartCount = 0;

document.querySelectorAll('.btn-add-cart').forEach(btn => {
    btn.addEventListener('click', function () {
        cartCount++;
        document.querySelector('.cart-count').textContent = cartCount;

        const original = this.textContent;
        this.textContent = '✓ Lisätty!';
        this.style.background = '#111';
        this.style.color = 'white';
        setTimeout(() => {
            this.textContent = original;
            this.style.background = '';
            this.style.color = '';
        }, 1200);
    });
});


document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        const collapse = document.getElementById('navbarContent');
        if (collapse.classList.contains('show')) {
            collapse.classList.remove('show');
        }
    });
});

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            e.preventDefault();
            const navH = document.getElementById('mainNav').offsetHeight + 16;
            window.scrollTo({
                top: target.getBoundingClientRect().top + window.scrollY - navH,
                behavior: 'smooth'
            });
        }
    });
});