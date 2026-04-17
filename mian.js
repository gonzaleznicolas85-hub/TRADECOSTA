// main.js

// 1. Objeto Central de Navegación
// Añade o quita páginas aquí y el menú se actualizará en toda la web.
const links = [
    { name: 'Inicio', url: 'index.html' },
    { name: 'On Premise', url: 'on-premise.html' },
    { name: 'Off Premise', url: 'off-premise.html' },
    { name: 'SMK', url: 'smk.html' }
];

// 2. Función para renderizar el menú dinámico
function buildNavigation() {
    const navContainer = document.getElementById('dynamic-nav');
    
    // Validamos que el contenedor exista en la página actual
    if (!navContainer) return; 

    const ul = document.createElement('ul');
    ul.className = 'nav-list';

    links.forEach(link => {
        const li = document.createElement('li');
        const a = document.createElement('a');
        
        a.href = link.url;
        a.textContent = link.name;
        a.className = 'nav-link';
        
        // Resaltar la página actual
        if(window.location.pathname.includes(link.url) || 
          (window.location.pathname.endsWith('/') && link.url === 'index.html')) {
            a.classList.add('active');
        }

        li.appendChild(a);
        ul.appendChild(li);
    });

    navContainer.appendChild(ul);
}

// 3. Inicializar cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    buildNavigation();
});
