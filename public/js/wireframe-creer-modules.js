/* Wireframe « Créer les modules d'un semestre » (23/12/2026, UC-21 ; 3.2.1, 3.2.2, 3.2.3) : les éléments de la maquette du semestre deviennent des modules. Données fictives. */
(() => {
    const {$, N, esc, nb, pl, nbr, plat, opt} = WF, racine = $('ecran'), TYPES = ['CM', 'TD', 'TP'], DUREE = ['1,5 h', '1,5 h', '3 h'];
    const FORMS = {but: 'BUT Informatique', lp: 'LP Développement web'}, POLES = {but: ['Développement', 'Données et mathématiques', 'Systèmes et réseaux', 'Organisation et communication'], lp: ['Développement', 'Communication']};
    // élément : code, libellé, nature, heures, étapes concernées, types communs d'après la maquette
    const E = (code, nom, nat, h, pour, com = []) => ({code, nom, nat, h, pour, com});
    const M = (id, el, promos, plus) => ({id, el, promos, sep: false, pole: '', ...plus});
    let nid = 1, D, acteur = 'resp', annee = '2026-2027', form = 'but', sem = '3', hors = null, jumeau = null, erreur = '';
    const MONPOLE = 'Données et mathématiques'; // pôle de la personne qui n'a la modification que sur un pôle
    function donnees() {
        const s3 = [['R3.01', 'Développement web', [5, 3, 24]], ['R3.02', 'Développement efficace', [3, 6, 8]], ['R3.04', 'Qualité de développement', [11, 10, 12]], ['R3.05', 'Programmation système', [7, 8, 10]], ['R3.07', 'SQL dans un langage de programmation', [6, 10, 12]], ['R3.08', 'Probabilités', [7, 27, 0]], ['R3.10', 'Management des systèmes d\'information', [4, 16, 10]]].map(([c, n, h]) => E(c, n, 'ressource', h, ['A', 'D'], [0]));
        const s1 = [['R1.01', 'Initiation au développement', [24, 33, 40]], ['R1.02', 'Développement d\'interfaces web', [3, 2, 18]], ['R1.05', 'Introduction aux bases de données et SQL', [10, 24, 12]], ['R1.08', 'Introduction à la gestion des organisations', [6, 21, 0]]].map(([c, n, h]) => E(c, n, 'ressource', h, ['']));
        D = {
            sems: {
                'but|1': {maq: 2026, promos: [{id: '', nom: 'S1', gr: '2 TD, 4 TP'}], el: s1},
                'but|2': {maq: 2026, promos: [{id: '', nom: 'S2', gr: '2 TD, 4 TP'}], el: [E('R2.01', 'Développement orienté objets', 'ressource', [12, 18, 27], ['']), E('R2.11', 'Introduction au droit', 'ressource', [8, 12, 0], ['']), E('S2.01', 'Développement d\'une application', 'SAÉ', [0, 6, 8], [''])]},
                'but|3': {maq: 2022, promos: [{id: 'A', nom: 'S3 parcours A', gr: '1 TD, 2 TP'}, {id: 'D', nom: 'S3 parcours D', gr: '1 TD, 2 TP'}], el: [...s3, E('R3.12', 'Anglais', 'ressource', [0, 16, 6], ['A', 'D'], []), E('S3.A.01', 'Développement d\'une application', 'SAÉ', [0, 48, 33], ['A']), E('S3.D.01', 'Gestion de projet et développement logiciel', 'SAÉ', [0, 48, 33], ['D']), E('PORT3', 'Portfolio', 'portfolio', [0, 0, 3], ['A', 'D'], []), E('', 'Encadrement pédagogique (projet)', 'hors UE', [0, 50, 0], ['A']), E('', 'Encadrement pédagogique (projet)', 'hors UE', [0, 50, 0], ['D'])]},
                'but|4': {maq: 2022, promos: [], el: []},
                'but|6': {maq: null, promos: [], el: []},
                'but|5': {maq: 2022, promos: [{id: 'A-FI', nom: 'S5 parcours A initial', gr: ''}, {id: 'A-FA', nom: 'S5 parcours A alternance', gr: '1 TD, 1 TP'}], el: [E('R5.A.05', 'Programmation avancée', 'ressource', [4, 0, 24], ['A-FI', 'A-FA'], []), E('R5.A.12', 'Modélisations mathématiques', 'ressource', [2, 27, 0], ['A-FI', 'A-FA'], []), E('R5.A.14 = R5.D.12', 'Anglais', 'ressource', [2, 20, 9], ['A-FI', 'A-FA'], []), E('S5.A.01', 'Développement avancé', 'SAÉ', [9, 32, 14], ['A-FI', 'A-FA'], [])]},
                'lp|5': {maq: 2024, promos: [{id: '', nom: 'LP Web S5', gr: '1 TD, 2 TP'}], el: [E('LP.03', 'Frameworks web', 'ressource', [6, 12, 24], ['']), E('LP.05', 'Communication', 'ressource', [0, 18, 0], [''])]},
            }, mods: {}, br: {}, // br : la préparation de chaque semestre, gardée quand on en change
        };
        const cle = (k, l) => { D.mods[k] = D.sems[k].el.filter((e) => l.includes(e.code)).map((e) => M(nid++, e, [...e.pour])); };
        cle('but|1', ['R1.01', 'R1.02', 'R1.05', 'R1.08']); cle('but|3', ['R3.10', 'S3.D.01']); ['but|2', 'but|4', 'but|5', 'but|6', 'lp|5'].forEach((k) => { D.mods[k] = []; });
    }
    const cle = () => `${form}|${sem}`, S = () => D.sems[cle()] || {maq: null, promos: [], el: []}, mods = () => D.mods[cle()] || (D.mods[cle()] = []);
    const ro = () => acteur === 'lecture' || annee === '2025-2026';
    const promo = (id) => S().promos.find((p) => p.id === id);
    const nomEl = (e) => [e.code, e.nom].filter(Boolean).join(' ');
    // promotions de l'élément qui n'ont pas encore de module pour lui
    const libres = (e) => e.pour.filter((p) => promo(p) && !mods().some((m) => m.el === e && m.promos.includes(p)));
    // préparation d'un semestre : tout est coché la première fois ; ensuite les choix restent, et un élément écarté n'est pas recoché
    function preparer() {
        const a = D.br[cle()]; return (D.br[cle()] = S().el.map((e) => ({e, pour: libres(e)})).filter((x) => x.pour.length).map((x) => { const v = a?.find((y) => y.e === x.e); return {...x, pris: v ? v.pris : acteur !== 'pole', sep: v?.sep || false, pole: acteur === 'pole' ? MONPOLE : v?.pole || ''}; }));
    }
    const nbM = (x) => x.sep ? x.pour.length : 1;
    const typesDe = (e) => TYPES.map((t, i) => e.h[i] ? `${t} ${DUREE[i]}` : '').filter(Boolean).join(' · ');
    const court = (l) => { const n = l.map((p) => promo(p).nom.replace(/^S\d /, '')), c = n.map((x, i) => i ? x.replace(/^parcours /, '') : x); return c.length > 1 ? `${c.slice(0, -1).join(', ')} et ${c.at(-1)}` : c[0]; };
    // séances d'un module commun : on n'écrit que ce qui s'écarte de la règle « CM ensemble, TD et TP séparés »
    function seances(x) {
        if (x.sep) return 'une grille par promotion'; const c = [0, 1, 2].filter((i) => x.e.h[i] && (i === 0 || x.e.com.includes(i))), n = [0, 1, 2].filter((i) => x.e.h[i] && !c.includes(i));
        return !c.length ? 'aucune séance ensemble' : !n.length ? 'toutes les séances ensemble' : c.length > 1 ? `${c.map((i) => TYPES[i]).join(' et ')} ensemble` : '';
    }

    function dessin() {
        WF.annee(annee, annee === '2025-2026'); $('annee-titre').textContent = annee; WF.lecture(ro() && annee !== '2025-2026', 'il faut la modification en planification sur la formation ou sur un pôle pour créer des modules.');
        const ouvert = $('d-ex')?.open || jumeau;
        const s = S(), l = preparer(), n = l.filter((x) => x.pris), tot = n.reduce((t, x) => t + nbM(x), 0), ex = mods();
        $('actions').innerHTML = `<a class="pm-btn" href="${esc(racine.dataset.liste)}">Liste des modules</a>`;
        const sans = s.promos.filter((p) => !p.gr);
        const lien = `<a href="${esc(racine.dataset.formations)}?sel=s:${form}:${sem}">Ouvrir le semestre</a>`;
        const etat = !s.maq ? `<p><strong>Aucune maquette n'est choisie pour ce semestre.</strong></p><p>${lien} pour la choisir, puis revenez ici.</p>` : !s.promos.length ? `<p><strong>Ce semestre n'a pas encore de promotion en ${annee}.</strong></p><p>${lien} pour les créer depuis la maquette ${s.maq}, puis revenez ici.</p>` : '';
        $('contenu').innerHTML = `<div class="i3-barre"><label>Formation <select id="f-form" data-k="f-form">${opt(Object.entries(FORMS), form)}</select></label><label>Semestre <select id="f-sem" data-k="f-sem">${opt((form === 'lp' ? [5] : [1, 2, 3, 4, 5, 6]).map((x) => [x, `Semestre ${x}`]), sem)}</select></label>
            ${s.maq ? `<span>Maquette ${s.maq}</span>` : ''}${s.promos.length ? `<span class="pm-discret">${s.promos.map((p) => esc(p.nom)).join(', ')}</span>` : ''}</div>
            ${etat ? `<div class="lm-boite lm-vide">${etat}</div>` : `
            ${acteur === 'pole' ? `<p class="pm-bandeau info">ⓘ Vous créez des modules dans votre pôle, «${N}${MONPOLE}${N}», et seulement là. Cochez les éléments qui en relèvent.</p>` : ''}
            ${sans.length && l.length ? `<p class="i3-alerte">⚠ ${esc(sans.map((p) => p.nom).join(', '))}${N}: aucun groupe défini. Les modules seront créés, mais leurs TD et TP resteront bloqués tant que les groupes manquent. ${lien}</p>` : ''}
            ${l.length ? `<h2>Éléments de la maquette sans module (${l.length})</h2>${s.promos.length > 1 ? '<p class="pm-discret">Quand un module réunit des promotions, les CM se font ensemble, les TD et les TP séparément, sauf indication.</p>' : ''}${tableau(l)}
            <div class="i3-bas i3-colle"><button type="button" class="pm-btn pm-principal" data-a="creer" data-k="creer"${tot && !ro() ? '' : ' disabled'}>${tot ? `Créer ${pl(tot, 'module', 'modules')}` : 'Aucun élément coché'}</button><span>${n.length} sur ${pl(l.length, 'élément coché', 'éléments cochés')}</span>${n.length && !ro() && acteur !== 'pole' ? `<label>Pôle des éléments cochés <select id="f-pole" data-k="f-pole">${opt(POLES[form], '', 'choisir…')}</select></label>` : ''}</div><p class="pm-discret">Les modules sont créés sans enseignant, avec une grille vide. Vous pouvez relancer plus tard${N}: un élément qui a déjà son module n'est pas repris.</p>` : `<p>✓ Tous les éléments de la maquette ont leur module.</p>`}
            ${ex.length ? `<details id="d-ex"${!l.length || ouvert ? ' open' : ''}><summary>${pl(ex.length, 'module existe déjà', 'modules existent déjà')} pour ce semestre</summary>${existants(ex)}</details>` : ''}
            <h2>Hors maquette</h2>${hors ? formHors() : `<p class="pm-discret">Par exemple «${N}Événements divers${N}». Il sera signalé dans la comparaison avec la maquette. ${ro() ? '' : '<button type="button" class="pm-btn pm-petit" data-a="hors" data-k="hors">+ Module hors maquette</button>'}</p>`}`}`;
        const t = document.querySelector('[data-a="tous"]'); if (t) { t.checked = n.length === l.length; t.indeterminate = n.length > 0 && n.length < l.length; }
    }
    function tableau(l) {
        const dis = ro() ? ' disabled' : '', plus = S().promos.length > 1; let g = '';
        return `<div class="lm-boite i3-lot"><table class="lm-table en-lecture"><thead><tr><th scope="col"><input type="checkbox" data-a="tous" data-k="tous" aria-label="Tout cocher"${dis}></th><th scope="col">Élément</th><th scope="col" class="en-d">CM (h)</th><th scope="col" class="en-d">TD (h)</th><th scope="col" class="en-d">TP (h)</th><th scope="col">Types de séance</th>${plus ? '<th scope="col">Modules à créer</th>' : ''}<th scope="col">Pôle (facultatif)</th></tr></thead><tbody>
            ${l.map((x, i) => { const e = x.e, tete = e.nat !== g ? `<tr class="i3-g"><td></td><th scope="rowgroup" colspan="7">${{ressource: 'Ressources', 'SAÉ': 'SAÉ', portfolio: 'Portfolio', 'hors UE': 'Hors UE'}[g = e.nat]}</th></tr>` : ''; const r = x.pour.length > 1 ? seances(x) : '';
                return `${tete}<tr><td><input type="checkbox" data-a="pris|${i}" data-k="pris|${i}"${x.pris ? ' checked' : ''}${dis} aria-label="Créer ${esc(nomEl(e))}"></td><th scope="row">${e.code ? `<strong>${esc(e.code)}</strong> ` : ''}${esc(e.nom)}${e.nat === 'hors UE' ? '<span class="i3-petit">créé « hors présence des élèves »</span>'.replace(/« /, '«' + N).replace(/ »/, N + '»') : ''}</th>${[0, 1, 2].map((k) => `<td class="en-d">${e.h[k] ? nbr(e.h[k]) : ''}</td>`).join('')}<td class="pm-discret i3-serre">${typesDe(e)}</td>
                ${plus ? `<td class="i3-serre">${x.pour.length > 1 ? `<select data-c="sep" data-k="sep|${i}"${dis} aria-label="Modules à créer, ${esc(nomEl(e))}">${opt([['0', `1 module pour ${court(x.pour)}`], ['1', `${x.pour.length} modules jumeaux`]], x.sep ? '1' : '0')}</select>${r ? ` <span class="pm-discret">${esc(r)}</span>` : ''}` : `<span class="pm-discret">1 module pour ${esc(court(x.pour))}</span>`}</td>` : ''}
                <td><select data-c="pole" data-k="pole|${i}"${dis} aria-label="Pôle, ${esc(nomEl(e))}">${acteur === 'pole' ? opt([MONPOLE], MONPOLE) : opt(POLES[form], x.pole, 'plus tard')}</select></td></tr>`; }).join('')}</tbody></table></div>`;
    }
    const nomPromos = (m) => m.promos.map((p) => esc(promo(p)?.nom || p)).join(', ');
    const existants = (l) => `<div class="lm-boite"><table class="lm-table en-lecture"><thead><tr><th scope="col">Module</th><th scope="col">Promotions</th><th scope="col">Pôle</th><th scope="col"><span class="pm-sr">Actions</span></th></tr></thead><tbody>${l.map((m) => { const j = m.el.hm ? [] : m.el.pour.filter((p) => promo(p)); return `<tr><th scope="row"><a href="${esc(racine.dataset.module)}">${esc(nomEl(m.el))}</a>${m.el.hm ? ' <span class="pm-badge">hors maquette</span>' : ''}${m.jumeau ? ' <span class="pm-badge">jumeau</span>' : ''}</th><td>${nomPromos(m)}</td><td>${esc(m.pole) || '<span class="pm-discret">à choisir</span>'}</td><td class="en-d">${!ro() && j.length > 1 && (acteur !== 'pole' || m.pole === MONPOLE) ? `<button type="button" class="pm-btn pm-petit" data-a="jumeau|${m.id}" data-k="jumeau|${m.id}" aria-expanded="${jumeau === m.id}" aria-label="Créer un jumeau de ${esc(nomEl(m.el))}">Jumeau…</button>` : ''}</td></tr>${jumeau === m.id ? formJumeau(m) : ''}`; }).join('')}</tbody></table></div>`;
    function formJumeau(m) {
        const l = S().promos.filter((p) => m.el.pour.includes(p.id) && !mods().some((x) => x.el === m.el && x.promos.includes(p.id)));
        return `<tr class="en-sous"><td colspan="4"><div class="en-detail">${l.length ? `<label>Jumeau pour <select id="j-promo" data-k="j-promo">${opt(l.map((p) => [p.id, p.nom]))}</select></label><span class="pm-discret">Même élément, mêmes types et mêmes enseignants, grille vide.</span><button type="button" class="pm-btn pm-petit pm-principal" data-a="jumeau-ok|${m.id}">Créer le jumeau</button>` : `<span>Toutes les promotions que cet élément concerne ont déjà ce module. Pour le séparer, retirez d'abord une promotion dans l'entête du module.</span>`}<button type="button" class="pm-btn pm-petit" data-a="jumeau|${m.id}">Fermer</button></div></td></tr>`;
    }
    const formHors = () => `<form class="en-panneau" id="f-hors"><div class="en-ligne"><label>Libellé <input name="nom" style="width: 280px" value="${esc(hors.nom)}"></label>${S().promos.map((p) => `<label class="en-coche"><input type="checkbox" name="p" value="${esc(p.id)}"${hors.p.includes(p.id) ? ' checked' : ''}> ${esc(p.nom)}</label>`).join('')}<button type="submit" class="pm-btn pm-principal">Créer le module</button><button type="button" class="pm-btn" data-a="hors">Annuler</button></div>${erreur ? `<p class="en-err" role="alert">⛔ ${esc(erreur)}</p>` : ''}</form>`;
    const X = WF.ecran({racine, lire: () => ({D, nid}), remettre: (d) => { ({D, nid} = d); }, dessin, actions: {
        tous: () => { const b = D.br[cle()], v = !b.every((x) => x.pris); b.forEach((x) => { x.pris = v; }); X.dessiner(); },
        pris: (i) => { const x = D.br[cle()][i]; x.pris = !x.pris; X.dessiner(); },
        creer: () => {
            const avant = X.copie(), n = D.br[cle()].filter((x) => x.pris), k = mods(); let t = 0, sp = 0;
            n.forEach((x) => (x.sep ? x.pour.map((p) => [p]) : [x.pour]).forEach((p, i) => { k.push(M(nid++, x.e, [...p], {pole: x.pole, jumeau: x.sep && i > 0})); t++; if (!x.pole) sp++; }));
            X.noter(`✓ ${pl(t, 'module créé', 'modules créés')} pour ${FORMS[form]}, semestre ${sem}. Il reste à choisir ${t > 1 ? 'leurs' : 'ses'} enseignants${sp ? ` et le pôle de ${sp > 1 ? `${sp} modules` : 'l\'un d\'eux'.replace('l\'un d\'eux', t > 1 ? 'l\'un d\'eux' : 'ce module')}` : ''}. <a href="${esc(racine.dataset.liste)}">Voir la liste des modules</a>`, avant); X.dessiner('#titre');
        },
        hors: () => { hors = hors ? null : {nom: '', p: S().promos.length === 1 ? [S().promos[0].id] : []}; erreur = ''; X.dessiner(hors ? '#f-hors input' : '[data-a="hors"]'); },
        jumeau: (id) => { jumeau = jumeau === Number(id) ? null : Number(id); X.dessiner(jumeau ? '#j-promo, .en-detail button' : `[data-k="jumeau|${id}"]`); },
        'jumeau-ok': (id) => { const avant = X.copie(), m = mods().find((x) => x.id === Number(id)), p = $('j-promo').value; mods().push(M(nid++, m.el, [p], {pole: m.pole, jumeau: true})); jumeau = null; X.noter(`✓ Jumeau de ${esc(nomEl(m.el))} créé pour ${esc(promo(p).nom)}.`, avant); X.dessiner('#titre'); },
    }});
    racine.addEventListener('change', (ev) => {
        const t = ev.target; if (['f-form', 'f-sem'].includes(t.id)) { if (t.id === 'f-form') { form = t.value; sem = form === 'lp' ? '5' : '3'; } else sem = t.value; hors = null; jumeau = null; X.taire(); X.apres(X.dessiner); }
        if (t.id === 'f-pole' && t.value) { const avant = X.copie(), l = D.br[cle()].filter((x) => x.pris), v = t.value; l.forEach((x) => { x.pole = v; }); X.noter(`Pôle « ${esc(v)} » pour ${pl(l.length, 'élément coché', 'éléments cochés')}.`, avant); X.apres(X.dessiner); }
        if (t.dataset.c) { const x = D.br[cle()][t.dataset.k.split('|')[1]]; if (t.dataset.c === 'sep') x.sep = t.value === '1'; else x.pole = t.value; X.apres(X.dessiner); }
    });
    racine.addEventListener('input', (ev) => { const o = ev.target.closest('#f-hors'); if (o) { const d = new FormData(o); hors = {nom: d.get('nom'), p: d.getAll('p')}; } });
    racine.addEventListener('submit', (ev) => {
        ev.preventDefault(); const d = new FormData(ev.target), nom = d.get('nom').trim(), p = d.getAll('p');
        erreur = !nom ? 'Il faut un libellé.' : !p.length ? 'Cochez au moins une promotion.' : mods().some((m) => plat(m.el.nom) === plat(nom)) ? 'Un module de ce semestre porte déjà ce nom.' : '';
        if (erreur) { X.dessiner('#f-hors [name=nom]'); return; }
        const avant = X.copie(); mods().push(M(nid++, {code: '', nom, nat: 'hors maquette', h: [0, 0, 0], pour: p, com: [], hm: true}, p, {pole: acteur === 'pole' ? MONPOLE : ''})); hors = null; X.noter(`✓ ${esc(nom)} : module créé, hors maquette.`, avant); X.dessiner('#titre');
    });
    WF.simuler((id, v) => { if (id === 's-acteur') acteur = v; else annee = v; if (id === 's-acteur') D.br = {}; X.taire(); hors = null; jumeau = null; X.dessiner(); });
    const u = new URLSearchParams(location.search); donnees(); if (FORMS[u.get('formation')]) form = u.get('formation'); if (D.sems[`${form}|${u.get('semestre')}`]) sem = u.get('semestre'); X.dessiner();
})();
