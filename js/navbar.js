
// CARGAR NAVBAR

const navbarContainer = document.getElementById('navbar-container');

fetch('./components/navbar.html')
    .then(response => {

        if (!response.ok) {
            throw new Error('No se pudo cargar el navbar');
        }

        return response.text();

    })
    .then(data => {

        navbarContainer.innerHTML = data;

    })
    .catch(error => {

        console.error('Error cargando el navbar:', error);

    });


// ABRIR MENU LATERAL

window.ShowSidenavbar = function () {

    const sidenavbar = navbarContainer.querySelector('.sidenavbar');

    const menuButton = navbarContainer.querySelector('.menu-button');

    if (!sidenavbar || !menuButton) return;

    sidenavbar.classList.add('active');

    menuButton.classList.add('hidden');

};


// CERRAR MENU LATERAL

window.CloseSidenavbar = function () {

    const sidenavbar = navbarContainer.querySelector('.sidenavbar');

    const menuButton = navbarContainer.querySelector('.menu-button');

    if (!sidenavbar || !menuButton) return;

    sidenavbar.classList.remove('active');

    menuButton.classList.remove('hidden');

};
