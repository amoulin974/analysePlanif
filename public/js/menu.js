// Menu du site : menus déroulants (bouton qui montre ou cache une liste de liens).
// Un seul menu ouvert à la fois ; Échap ou un clic ailleurs le ferme ; flèches haut et bas pour parcourir les liens.
(function () {
    const boutons = Array.from(document.querySelectorAll('.menu-bouton'));
    const liste = (b) => document.getElementById(b.getAttribute('aria-controls'));

    function fermer(b, rendreFocus) {
        if (b.getAttribute('aria-expanded') !== 'true') return;
        b.setAttribute('aria-expanded', 'false');
        liste(b).hidden = true;
        if (rendreFocus) b.focus();
    }
    function ouvrir(b) {
        boutons.forEach((autre) => autre !== b && fermer(autre, false));
        b.setAttribute('aria-expanded', 'true');
        liste(b).hidden = false;
    }

    boutons.forEach((b) => {
        b.addEventListener('click', () => (b.getAttribute('aria-expanded') === 'true' ? fermer(b, false) : ouvrir(b)));
        b.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowDown') {
                e.preventDefault();
                ouvrir(b);
                liste(b).querySelector('a').focus();
            }
        });
        liste(b).addEventListener('keydown', (e) => {
            const liens = Array.from(liste(b).querySelectorAll('a'));
            const i = liens.indexOf(document.activeElement);
            if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
                e.preventDefault();
                const pas = e.key === 'ArrowDown' ? 1 : -1;
                liens[(i + pas + liens.length) % liens.length].focus();
            }
        });
        // le focus sort du menu (Tab) : il se ferme
        b.parentElement.addEventListener('focusout', (e) => {
            if (!b.parentElement.contains(e.relatedTarget)) fermer(b, false);
        });
    });

    document.addEventListener('keydown', (e) => {
        if (e.key !== 'Escape') return;
        const ouvert = boutons.find((b) => b.getAttribute('aria-expanded') === 'true');
        if (ouvert) {
            e.stopPropagation();
            fermer(ouvert, true);
        }
    }, true);
    document.addEventListener('click', (e) => {
        boutons.forEach((b) => !b.parentElement.contains(e.target) && fermer(b, false));
    });
})();
