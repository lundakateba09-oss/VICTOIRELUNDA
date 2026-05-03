// Attendre que le contenu de la page soit chargé
document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Animation des icônes sociales au chargement
    const icons = document.querySelectorAll('.icon');
    icons.forEach((icon, index) => {
        // Apparition progressive (décalée de 100ms pour chaque icône)
        setTimeout(() => {
            icon.style.opacity = '1';
            icon.style.transform = 'translateY(0)';
        }, 100 * index);
    });

    // 2. Gestion du clic sur le bouton de contact
    const contactBtn = document.querySelector('.btn-contact');
    if (contactBtn) {
        contactBtn.addEventListener('click', (e) => {
            // Optionnel : Ajouter un effet de vibration au clic
            contactBtn.classList.add('clicked');
            setTimeout(() => contactBtn.classList.remove('clicked'), 200);
            
            console.log("Tentative de contact initiée...");
        });
    }

    // 3. Effet "Tilt" léger sur la carte (optionnel)
    const card = document.querySelector('.card');
    card.addEventListener('mousemove', (e) => {
        let xAxis = (window.innerWidth / 2 - e.pageX) / 25;
        let yAxis = (window.innerHeight / 2 - e.pageY) / 25;
        card.style.transform = `rotateY(${xAxis}deg) rotateX(${yAxis}deg)`;
    });
});