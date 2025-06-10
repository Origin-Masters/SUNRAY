document.addEventListener('DOMContentLoaded', () => {
    const container = document.querySelector('.search-container');
    const slices = document.querySelectorAll('.slice');

    // Get direct references to individual slices
    const sunPositionSlice = document.querySelector('.slice:nth-child(1)'); // First slice
    const sunEnergySlice = document.querySelector('.slice:nth-child(2)');   // Second slice
    const thirdSlice = document.querySelector('.slice:nth-child(3)');       // Third slice

    // Common function for slice hover effect
    function activateSlice(slice) {
        if (!container.classList.contains('hover-active')) {
            container.classList.add('hover-active');
        }
        slices.forEach(s => s.classList.remove('active'));
        slice.classList.add('active');
    }

    // Individual event handlers for each slice
    if (sunPositionSlice) {
        sunPositionSlice.addEventListener('mouseenter', () => activateSlice(sunPositionSlice));
        sunPositionSlice.addEventListener('click', () => {
            window.location.href = '/src/sunenergy/sunenergy.html';
        });
    }

    if (sunEnergySlice) {
        sunEnergySlice.addEventListener('mouseenter', () => activateSlice(sunEnergySlice));
        sunEnergySlice.addEventListener('click', () => {
            window.location.href = '/src/sunposition/sunposition.html';
        });
    }

    if (thirdSlice) {
        thirdSlice.addEventListener('mouseenter', () => activateSlice(thirdSlice));
        thirdSlice.addEventListener('click', () => {
            window.location.href = '/src/thirdoption/thirdoption.html';
        });
    }

    // Container mouseleave behavior
    container.addEventListener('mouseleave', () => {
        container.classList.remove('hover-active');
        slices.forEach(s => s.classList.remove('active'));
    });

    // Menu toggle functionality
    const menuToggleButton = document.getElementById('menu-toggle-button');
    const mainMenu = document.getElementById('main-menu');

    if (menuToggleButton && mainMenu) {
        menuToggleButton.addEventListener('click', () => {
            mainMenu.classList.toggle('menu-open');
            const isExpanded = mainMenu.classList.contains('menu-open');
            menuToggleButton.setAttribute('aria-expanded', isExpanded);
        });
    }
});
