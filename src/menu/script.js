document.addEventListener('DOMContentLoaded', () => {
    const slices = document.querySelectorAll('.slice');
    const container = document.querySelector('.search-container');

    slices.forEach(slice => {
        slice.addEventListener('mouseenter', () => {
            if (!container.classList.contains('hover-active')) {
                container.classList.add('hover-active');
            }
            // Remove 'active' from all slices before adding to the current one
            slices.forEach(s => s.classList.remove('active'));
            slice.classList.add('active');
        });

        // Add click event listener for redirection
        slice.addEventListener('click', () => {
            // Use an absolute path for redirection
            window.location.href = '/src/sunposition/sunposition.html';
        });
    });

    container.addEventListener('mouseleave', () => {
        // Only remove classes if the mouse truly left the container
        // (and not just moved between slices quickly)
        container.classList.remove('hover-active');
        slices.forEach(s => s.classList.remove('active'));
    });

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
