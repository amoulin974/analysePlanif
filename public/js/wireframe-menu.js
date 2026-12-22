/* Menu principal de la planif (wireframe, décidé le 22/12/2026).
   Barre horizontale de 44 px, regroupée par objet ; un enseignant voit Modules · Mon service · Maquettes,
   un responsable voit en plus Promotions, Export EDT, Services, Bilans et Administration.
   Sous-menus ouverts au clic (motif « navigation à volets » : boutons avec aria-expanded, pas de rôle menu),
   page courante repérée par aria-current, un trait et la graisse ; menu masqué en « Grille seule ».
   Relu par l'ergonome et le webdesigner (22/12/2026) : aide dans le menu personnel, année cliquable pour le responsable,
   pas d'avatar (réservé à la présence), volet fermé quand le focus quitte le menu, bouton « Menu » sous 1340 px. */
(() => {
    const N = '\u00a0';
    const nav = document.getElementById('mp');
    if (!nav) return;
    const U = JSON.parse(nav.dataset.urls), courant = nav.dataset.courant;
    const lire = (k, d) => { try { return localStorage.getItem(k) ?? d; } catch (e) { return d; } };
    const page = (id) => `${U.page}?page=${id}`;
    const esc = (x) => String(x).replace(/[&<>"]/g, (c) => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'})[c]);

    const etat = {
        acteur: lire('planif-wf-acteur', 'resp'),     // ens : enseignant ; resp : responsable (formation ou département)
        fiches: Number(lire('planif-wf-fiches', '3')),
        annee: '2026-2027', autre: false,
    };
    const NOMS = {ens: ['Bertrand Martin', 'BM'], resp: ['Dominique Leroy', 'DL']};

    const ENTREES = [
        {id: 'modules', lib: 'Modules', url: U.modules},
        {id: 'service', lib: 'Mon service', url: page('service')},
        {id: 'maquettes', lib: 'Maquettes', url: U.maquettes},
        {id: 'promotions', lib: 'Promotions', url: U.promotions, resp: true},
        {id: 'edt', lib: 'Export EDT', resp: true, sous: [['edt-hp', 'Vers Hyperplanning (fichier CSV)'], ['edt-controles', 'Contrôles à exporter']]},
        {id: 'services', lib: 'Services', resp: true, compteur: true, sous: [['services-tdb', 'Tableau de bord des services'], ['services-enseignants', 'Enseignants'], ['services-fiches', 'Fiches à revoir'], ['services-realise', 'Services réalisés'], ['services-paiement', 'Mises en paiement']]},
        {id: 'bilans', lib: 'Bilans', resp: true, sous: [['bilan-etudiants', 'Charge des étudiants'], ['bilan-enseignants', 'Charge des enseignants'], ['bilan-salles', 'Occupation des salles'], ['bilan-controles', 'Calendrier des contrôles'], ['bilan-maquette', 'Planif et maquette'], ['bilan-budget', 'Budget']]},
        {id: 'admin', lib: 'Administration', resp: true, sous: [['admin-formations', 'Formations'], ['admin-calendrier', 'Calendrier'], ['admin-droits', 'Gérer les droits'], ['admin-referentiels', 'Référentiels'], ['admin-annee', "Changer d'année"]]},
    ];
    const urlDe = (id) => (id !== 'page' && U[id]) || page(id);

    function compteur(n, petit) {
        return n ? ` <span class="mp-compteur${petit ? ' petit' : ''}" aria-hidden="true">${n}</span><span class="mp-sr">, ${n} fiche${n > 1 ? 's' : ''} à revoir</span>` : '';
    }
    // le libellé garde la largeur de sa version en gras : la barre ne bouge pas quand la page courante change
    const txt = (lib) => `<span class="mp-txt" data-t="${esc(lib)}">${esc(lib)}</span>`;
    function dessiner() {
        const resp = etat.acteur === 'resp', [nom, ini] = NOMS[etat.acteur] || NOMS.resp;
        const entrees = ENTREES.filter((e) => resp || !e.resp);
        const li = entrees.map((e) => {
            const ici = e.id === courant || (e.sous || []).some(([id]) => id === courant);
            if (!e.sous) return `<li><a class="mp-lien${ici ? ' ici' : ''}" href="${esc(e.url)}"${ici ? ' aria-current="page"' : ''}>${txt(e.lib)}</a></li>`;
            const n = e.compteur ? etat.fiches : 0;
            return `<li class="mp-volet"><button type="button" class="mp-lien${ici ? ' ici' : ''}" aria-expanded="false" aria-controls="mp-s-${e.id}">${txt(e.lib)}${compteur(n)}${ici ? '<span class="mp-sr"> (rubrique actuelle)</span>' : ''} <span class="mp-fleche" aria-hidden="true">▾</span></button>
                <ul class="mp-sous" id="mp-s-${e.id}" hidden>${e.sous.map(([id, lib]) => `<li><a href="${esc(urlDe(id))}"${id === courant ? ' aria-current="page" class="ici"' : ''}>${esc(lib)}${id === 'services-fiches' ? compteur(n, true) : ''}</a></li>`).join('')}</ul></li>`;
        }).join('');
        nav.innerHTML = `
            <a class="mp-marque" href="${esc(resp ? page('tableau') : U.modules)}" title="${resp ? 'Tableau de bord des problèmes à gérer' : 'Liste des modules'}">La planif</a>
            <button type="button" class="mp-lien mp-tout" aria-expanded="false" aria-controls="mp-liste">Menu <span class="mp-fleche" aria-hidden="true">▾</span></button>
            <ul class="mp-liste" id="mp-liste">${li}</ul>
            <div class="mp-droite">
                ${resp
                    ? `<a class="mp-annee${etat.autre ? ' autre' : ''}${courant === 'admin-annee' ? ' ici' : ''}" href="${esc(page('admin-annee'))}"${courant === 'admin-annee' ? ' aria-current="page"' : ''}>${esc(etat.annee)}${etat.autre ? ' · autre année' : ''}<span class="mp-sr">${N}: changer d'année</span></a>`
                    : `<span class="mp-annee texte${etat.autre ? ' autre' : ''}">${esc(etat.annee)}${etat.autre ? ' · autre année' : ''}</span>`}
                <div class="mp-volet mp-perso"><button type="button" class="mp-lien" aria-expanded="false" aria-controls="mp-s-perso" title="${esc(nom)}"><span class="mp-initiales" aria-hidden="true">${ini}</span><span class="mp-nom">${esc(nom)}</span> <span class="mp-fleche" aria-hidden="true">▾</span></button>
                    <ul class="mp-sous mp-droite-sous" id="mp-s-perso" hidden>
                        <li><a href="${esc(page('aide'))}"${courant === 'aide' ? ' aria-current="page" class="ici"' : ''}>Aide de la planif</a></li>
                        <li><a href="${esc(page('deconnexion'))}">Se déconnecter</a></li>
                    </ul></div>
            </div>`;
        brancher();
    }
    // un seul volet ouvert ; Échap le ferme et rend le focus au bouton ; un clic ailleurs le ferme
    function fermer(sauf) {
        nav.querySelectorAll('button[aria-expanded="true"]').forEach((b) => {
            if (b === sauf || (sauf && b.classList.contains('mp-tout') && nav.querySelector('#mp-liste').contains(sauf))) return;
            b.setAttribute('aria-expanded', 'false');
            const c = document.getElementById(b.getAttribute('aria-controls'));
            if (b.classList.contains('mp-tout')) nav.classList.remove('mp-ouvert'); else if (c) c.hidden = true;
        });
    }
    function brancher() {
        nav.querySelectorAll('button[aria-controls]').forEach((b) => b.addEventListener('click', () => {
            const ouvrir = b.getAttribute('aria-expanded') !== 'true';
            fermer(b);
            b.setAttribute('aria-expanded', String(ouvrir));
            if (b.classList.contains('mp-tout')) nav.classList.toggle('mp-ouvert', ouvrir);
            else document.getElementById(b.getAttribute('aria-controls')).hidden = !ouvrir;
        }));
    }
    nav.addEventListener('keydown', (e) => {
        if (e.key !== 'Escape') return;
        const ouvert = [...nav.querySelectorAll('button[aria-expanded="true"]')].pop();
        if (!ouvert) return;
        e.stopPropagation();
        ouvert.setAttribute('aria-expanded', 'false');
        if (ouvert.classList.contains('mp-tout')) nav.classList.remove('mp-ouvert'); else document.getElementById(ouvert.getAttribute('aria-controls')).hidden = true;
        ouvert.focus();
    });
    document.addEventListener('click', (e) => { if (!nav.contains(e.target)) fermer(null); });
    // au clavier, un volet ouvert se ferme quand le focus sort du menu (il ne recouvre pas la barre du module)
    nav.addEventListener('focusout', (e) => { if (!e.relatedTarget || !nav.contains(e.relatedTarget)) fermer(null); });
    // lien d'évitement : vers #contenu s'il existe, sinon le premier titre de la page
    const evit = nav.previousElementSibling;
    if (evit?.classList.contains('mp-evitement')) evit.addEventListener('click', (e) => {
        const cible = document.getElementById('contenu') || document.querySelector('main h1');
        if (!cible) return;
        e.preventDefault();
        if (!cible.hasAttribute('tabindex')) cible.setAttribute('tabindex', '-1');
        cible.focus();
    });
    // pour les pages : changer l'année affichée, l'acteur ou le compteur sans recharger
    window.menuPlanif = {
        annee(annee, autre) { etat.annee = annee; etat.autre = !!autre; dessiner(); },
        regler(x) {
            Object.assign(etat, x);
            try { ['acteur', 'fiches'].forEach((k) => { if (k in x) localStorage.setItem(`planif-wf-${k}`, String(x[k])); }); } catch (e) { /* stockage indisponible */ }
            dessiner();
        },
        etat: () => ({...etat}),
    };
    dessiner();
})();
