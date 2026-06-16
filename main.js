 const menuBtn = document.getElementById('menu-btn');
        const mobileMenu = document.getElementById('mobile-menu');
        const menuIcon = document.getElementById('menu-icon');
        const body = document.body;

        function openMenu() {
            mobileMenu.classList.remove('hidden');
            mobileMenu.classList.add('flex');
            menuIcon.className = 'fas fa-times text-xl';
            body.style.overflow = 'hidden';
        }

        function closeMenu() {
            mobileMenu.classList.add('hidden');
            mobileMenu.classList.remove('flex');
            menuIcon.className = 'fas fa-bars text-xl';
            body.style.overflow = '';
        }

        menuBtn.addEventListener('click', () => {
            if (mobileMenu.classList.contains('hidden')) {
                openMenu();
            } else {
                closeMenu();
            }
        });

        mobileMenu.addEventListener('click', (e) => {
            if (e.target === mobileMenu) closeMenu();
        });

        document.querySelectorAll('[data-close]').forEach(link => {
            link.addEventListener('click', closeMenu);
        });