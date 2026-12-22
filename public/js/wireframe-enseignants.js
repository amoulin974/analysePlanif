/* Wireframe « Enseignants d'une formation » (23/12/2026, UC-17) : liste modifiable, recherche avant ajout, création contrôlée,
   reprise de l'année précédente, retrait. Données fictives, rien n'est enregistré. */
(() => {
    const $ = (id) => document.getElementById(id), N = '\u00a0';
    const esc = (t) => String(t ?? '').replace(/[&<>"]/g, (c) => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
    const nb = (t) => t.replace(/ ([:;?!»])/g, N + '$1').replace(/« /g, '«' + N);
    const pl = (n, un, des) => `${n} ${n > 1 ? des : un}`;
    const plat = (t) => String(t).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[-' ]+/g, ' ').trim();
    const nbr = (x) => String(x).replace('.', ',');

    // ---------- données fictives ----------
    const FORMS = {but: 'BUT Informatique', lp: 'LP Développement web'}, AUTRES = {gea: 'BUT GEA'};
    const STATUTS = ['Enseignant-chercheur', 'Enseignant du second degré', 'ATER', 'Vacataire'];
    const RATT = ['Département Informatique', 'Département GEA', 'Département GIM', 'Autre formation de l\'établissement', 'Extérieur à l\'établissement'];
    const ICI = RATT[0]; // département des deux formations
    // m : modules et heures prévues par formation, dans l'année ; avant : formations de l'année précédente
    const P = (login, prenom, nom, statut, ratt, hp, m, plus) => ({id: login || plus.rh, login, rh: '', prenom, nom, statut, ratt, hp, dech: null, tel: '', motif: '', mail: login ? `${login}@exemple.fr` : '', m, ...plus});
    const mod = (h, ...n) => ({h, n});
    const base = () => [
        P('lbernard', 'Lucas', 'Bernard', 'Vacataire', RATT[4], '', {but: mod(0)}),
        P('adurand', 'Alex', 'Durand', STATUTS[0], ICI, 'DURAND A', {but: mod(142, 'R1.01', 'R2.01', 'R3.02')}, {dech: 64, motif: 'direction des études'}),
        P('hfournier', 'Hugo', 'Fournier', STATUTS[1], ICI, 'FOURNIER H', {but: mod(210, 'R1.08', 'R3.10', 'S3.D.01'), lp: mod(24, 'LP.12')}),
        P('fgarnier', 'Fabien', 'Garnier', STATUTS[0], ICI, 'GARNIER F', {but: mod(118, 'R1.05', 'R3.07')}, {dech: 96}),
        P('dleroy', 'Dominique', 'Leroy', STATUTS[1], ICI, 'LEROY D', {but: mod(176, 'R1.02', 'S1.04'), lp: mod(40, 'LP.03')}, {dech: 90, motif: 'responsabilité du département'}),
        P('bmartin', 'Bruno', 'Martin', STATUTS[2], ICI, 'MARTIN B', {but: mod(150, 'R1.01', 'R2.02', 'R3.01'), lp: mod(30, 'LP.05')}),
        P('cmartin', 'Camille', 'Martin', STATUTS[1], ICI, 'MARTIN C', {but: mod(198, 'R1.08', 'R2.10', 'R3.10')}),
        P('emoreau', 'Élise', 'Moreau', STATUTS[1], RATT[1], 'MOREAU E', {but: mod(54, 'R1.11'), gea: mod(210, 'GEA.1', 'GEA.2')}),
        P('cpetit', 'Chloé', 'Petit', '', '', 'PETIT C', {but: mod(36, 'R3.07'), lp: mod(48, 'LP.07')}),
        P('', 'Pierre', 'Sallaberry', 'Vacataire', RATT[4], 'SALLABERRY P', {lp: mod(32, 'LP.09')}, {rh: 'RH-20417', mail: 'p.sallaberry@exemple.fr'}),
        P('groux', 'Gaëlle', 'Roux', STATUTS[0], RATT[1], 'ROUX G', {gea: mod(180, 'GEA.4')}),
        P('mpetit2', 'Morgan', 'Petit', STATUTS[1], RATT[1], 'PETIT M', {gea: mod(220, 'GEA.3')}),
        P('jnoel', 'Jeanne', 'Noël', 'Vacataire', RATT[4], 'NOEL J', {}, {avant: ['but']}),
        P('yetchart', 'Yves', 'Etchart', '', '', 'ETCHART Y', {}, {ancienne: '2024-2025'}),
        P('nlarre', 'Nadia', 'Larre', '', '', '', {}, {ancienne: '2023-2024'}),
    ];
    // année en préparation : personne n'est encore dans les formations ; statut et rattachement ne sont pas repris
    const preparation = () => base().filter((p) => !p.ancienne).map((p) => ({...p, avant: Object.keys(p.m).filter((k) => FORMS[k]), pre: {statut: p.statut, ratt: p.ratt, dech: p.dech, motif: p.motif}, m: p.m.gea ? {gea: p.m.gea} : {}, statut: '', ratt: '', dech: null, motif: ''})).concat(base().filter((p) => p.ancienne));

    let gens = base(), acteur = 'dept', annee = '2026-2027', defait = null, panneau = null, retrait = null;
    let f = {form: 'but', texte: '', statut: '', inc: false};
    let garde = null, fiche = null;
    let q = '', anciennes = false, msg = '';
    const parId = (id) => gens.find((p) => p.id === id);
    const ro = () => acteur === 'lecture' || annee === '2025-2026' || f.form === 'toutes';
    const formsDe = () => f.form === 'toutes' ? Object.keys(FORMS) : [f.form];
    const dedans = (p, l = formsDe()) => l.some((k) => p.m[k]);
    const manques = (p) => [!p.statut && 'statut', !p.ratt && 'rattachement', p.dech > 0 && !p.motif && 'motif de la décharge', !p.hp && 'code Hyperplanning'].filter(Boolean);
    // même règle pour « Ajouter » et « Reprendre » : l'année précédente remplit ce qui n'est pas saisi
    const reprendre = (p) => { const a = p.pre; if (!a) return; ['statut', 'ratt'].forEach((c) => { p[c] = p[c] || a[c]; }); if (p.dech === null) { p.dech = a.dech; p.motif = a.motif; } };
    // départements à prévenir : ceux de rattachement, avant et après, sauf le sien
    const dept = (x) => x && x.startsWith('Département') && x !== ICI ? x.replace('Département ', '') : '';
    const nomP = (p) => `${p.prenom} ${p.nom}`;
    const absents = () => gens.filter((p) => p.avant?.includes(f.form) && !dedans(p));
    const PREC = {'2026-2027': '2025-2026', '2027-2028': '2026-2027'};

    // ---------- liste ----------
    const opts = (l, v, vide) => `<option value="">${vide}</option>` + l.map((x) => `<option${x === v ? ' selected' : ''}>${esc(x)}</option>`).join('');
    const mots = (p) => { const n = formsDe().flatMap((k) => p.m[k]?.n || []); return [n, formsDe().reduce((t, k) => t + (p.m[k]?.h || 0), 0)]; };
    function ligne(p) {
        const [n, h] = mots(p), r = ro(), k = (c) => `data-k="${c}|${p.id}"`, qui = nomP(p), alerte = (x) => x ? ' en-manque' : '';
        const vide = (x) => x ? esc(x) : '<span class="pm-pastille attention"><span aria-hidden="true">⚠</span> à compléter</span>';
        const modules = n.length ? `<a ${k('m')} href="${esc($('en').dataset.modules)}" title="${esc(n.join(', '))}">${pl(n.length, 'module', 'modules')}</a>` : '<span class="pm-discret">aucun</span>';
        const cells = r ? `<td>${vide(p.statut)}</td><td>${p.dech ? `${nbr(p.dech)} h, ${p.motif ? esc(p.motif) : vide('')}` : '<span class="pm-discret">aucune</span>'}</td><td>${vide(p.ratt)}</td><td>${vide(p.hp)}</td>`
            : `<td><select ${k('statut')} class="${alerte(!p.statut)}" aria-label="Statut, ${esc(qui)}">${opts(STATUTS, p.statut, 'à choisir')}</select></td>
            <td><input ${k('dech')} class="en-h" inputmode="decimal" value="${p.dech === null ? '' : nbr(p.dech)}" aria-label="Heures de décharge, ${esc(qui)}"> h <input ${k('motif')} class="en-motif${alerte(p.dech && !p.motif)}" value="${esc(p.motif)}" title="${esc(p.motif)}" placeholder="motif à saisir" aria-label="Motif de la décharge, ${esc(qui)}"${p.dech ? '' : ' hidden'}></td>
            <td><select ${k('ratt')} class="${alerte(!p.ratt)}" aria-label="Rattachement, ${esc(qui)}">${opts(RATT, p.ratt, 'à choisir')}</select></td>
            <td><input ${k('hp')} class="en-hp${alerte(!p.hp)}" value="${esc(p.hp)}" placeholder="à saisir" aria-label="Code Hyperplanning, ${esc(qui)}"></td>`;
        const forms = f.form === 'toutes' ? `<td>${Object.keys(FORMS).filter((x) => p.m[x]).map((x) => esc(FORMS[x])).join(', ')}</td>` : '';
        const autres = !r && dept(p.ratt) ? `<span class="en-autre">${esc(dept(p.ratt))} sera prévenu d'un changement</span>` : '';
        const nom = `<strong>${esc(p.nom)} ${esc(p.prenom)}</strong>`;
        return `<tr data-p="${p.id}"><th scope="row">${r ? nom : `<button type="button" class="en-nom" data-fiche="${p.id}" data-k="f|${p.id}" title="Modifier la fiche" aria-label="Modifier la fiche de ${esc(qui)}">${nom}</button>`} <code>${esc(p.id)}</code>${p.login ? '' : ' <span class="pm-badge" title="Se connecte seulement si un compte local lui est ouvert">sans compte CAS</span>'}${autres}</th>${forms}${cells}<td class="en-d">${modules}</td><td class="en-d">${h ? `${nbr(h)} h` : ''}</td>
            ${r ? '' : `<td><button type="button" class="pm-btn pm-petit pm-leger" data-x="${p.id}" data-k="x|${p.id}" aria-expanded="${retrait === p.id}" aria-label="Retirer ${esc(qui)} de la formation" title="Retirer de la formation">×</button></td>`}</tr>${retrait === p.id ? `<tr><td colspan="8"><div class="en-detail" role="alert"><span>⛔ ${esc(nomP(p))} enseigne dans ${pl(n.length, 'module', 'modules')} de ${esc(FORMS[f.form])}${N}: ${n.map((x) => `<a href="${esc($('en').dataset.modules)}">${esc(x)}</a>`).join(', ')}. Il faut d'abord y choisir quelqu'un d'autre.</span><button type="button" class="pm-btn pm-petit" data-a="fermer-retrait">Fermer</button></div></td></tr>` : ''}`;
    }
    function dessiner(focus) {
        const actif = focus || document.activeElement?.dataset?.k, r = ro(), boite = $('boite'), haut = boite.scrollTop;
        if (acteur === 'but' && f.form !== 'but') f.form = 'but';
        $('f-form').innerHTML = Object.entries(FORMS).filter(([k]) => acteur !== 'but' || k === 'but').map(([k, v]) => `<option value="${k}">${v}</option>`).join('') + (acteur === 'but' ? '' : '<option value="toutes">Toutes mes formations (lecture seule)</option>');
        $('f-form').value = f.form; $('f-inc').checked = f.inc; if ($('f-texte').value !== f.texte) $('f-texte').value = f.texte;
        $('f-statut').innerHTML = opts(STATUTS, f.statut, 'Tous');
        $('annee-titre').textContent = annee; window.menuPlanif?.annee(annee, annee !== '2026-2027');
        $('b-annee').hidden = annee === '2026-2027'; $('b-annee').textContent = annee === '2025-2026' ? `Année close${N}: lecture seule.` : 'Vous travaillez sur 2027-2028, pas sur l\'année en cours (2026-2027).';
        $('b-ro').hidden = acteur !== 'lecture' && f.form !== 'toutes'; $('b-ro').textContent = acteur === 'lecture' ? `ⓘ Lecture seule${N}: vous n'avez pas la modification sur cette formation.` : `ⓘ Lecture seule${N}: choisissez une formation pour modifier.`;
        $('etat').hidden = r;
        const tous = gens.filter((p) => dedans(p)), t = plat(f.texte);
        if (!f.inc) garde = null; else if (!garde) garde = new Set(tous.filter((p) => manques(p).length).map((p) => p.id));
        const l = tous.filter((p) => (!t || plat(`${nomP(p)} ${p.nom} ${p.prenom} ${p.id}`).includes(t)) && (!f.statut || p.statut === f.statut) && (!f.inc || manques(p).length || garde?.has(p.id))).sort((a, b) => plat(a.nom + ' ' + a.prenom) > plat(b.nom + ' ' + b.prenom) ? 1 : -1);
        const na = r ? 0 : absents().length;
        $('actions').innerHTML = r ? '' : `${na && tous.length ? `<button type="button" class="pm-btn" data-a="reprendre">Reprendre de ${PREC[annee]}… (${na})</button>` : ''}<button type="button" class="pm-btn${panneau || (na && !tous.length) ? '' : ' pm-principal'}" data-a="ajouter" aria-expanded="${panneau === 'ajout'}">+ Ajouter un enseignant</button>`;
        $('compte').textContent = l.length === tous.length ? pl(tous.length, 'enseignant', 'enseignants') : `${l.length} sur ${tous.length}`;
        $('filtres').hidden = $('barre').hidden = !!panneau; boite.hidden = !!panneau && !tous.length;
        compterManques();
        boite.innerHTML = !tous.length ? `<div class="lm-vide"><p><strong>Aucun enseignant dans ${esc(f.form === 'toutes' ? 'vos formations' : FORMS[f.form])} pour ${annee}.</strong></p>${r ? '' : `${na ? `<p><button type="button" class="pm-btn pm-principal" data-a="reprendre">Reprendre les enseignants de ${PREC[annee]}…</button></p>` : ''}<p><button type="button" class="pm-btn" data-a="ajouter">+ Ajouter un enseignant</button></p>`}</div>`
            : !l.length ? '<div class="lm-vide"><p><strong>Aucun enseignant ne correspond aux filtres.</strong></p><button type="button" class="pm-btn" data-a="effacer">Effacer les filtres</button></div>'
            : `<table class="lm-table${r ? ' en-lecture' : ''}"><caption class="pm-sr">Enseignants, ${esc(f.form === 'toutes' ? 'toutes mes formations' : FORMS[f.form])}, ${annee}</caption><thead><tr><th scope="col">Enseignant</th>${f.form === 'toutes' ? '<th scope="col">Formations</th>' : ''}<th scope="col">Statut</th><th scope="col">Décharge et motif</th><th scope="col">Rattachement</th><th scope="col">Code Hyperplanning</th><th scope="col" class="en-d">Modules</th><th scope="col" class="en-d" title="Heures prévues dans la formation">Heures</th>${r ? '' : '<th scope="col"><span class="pm-sr">Retirer</span></th>'}</tr></thead><tbody>${l.map(ligne).join('')}</tbody></table>`;
        boite.scrollTop = haut;
        dessinerPanneau();
        $('message').hidden = !msg; $('message').innerHTML = msg ? `${msg}${defait ? ' <button type="button" class="pm-btn pm-petit" data-a="defaire">Annuler</button>' : ''}` : '';
        if (actif) document.querySelector(`[data-k="${CSS.escape(actif)}"]`)?.focus();
    }

    // ce qui manque, en détail
    function compterManques() {
        const n = {}; gens.filter((p) => dedans(p)).forEach((p) => manques(p).forEach((m) => { n[m] = (n[m] || 0) + 1; }));
        const noms = {statut: ['statut', 'statuts'], rattachement: ['rattachement', 'rattachements'], 'motif de la décharge': ['motif de décharge', 'motifs de décharge'], 'code Hyperplanning': ['code Hyperplanning', 'codes Hyperplanning']};
        const t = Object.keys(noms).filter((k) => n[k]).map((k) => pl(n[k], ...noms[k])).join(', ');
        $('note').innerHTML = t && !f.inc ? `<button type="button" class="pm-pastille attention en-compteur" data-a="voir-inc"><span aria-hidden="true">⚠</span> À compléter${N}: ${t}</button>` : t ? `Reste à compléter${N}: ${t}` : f.inc ? '✓ Tout est complet' : '';
    }
    // après une saisie, seule la ligne change, sans être redessinée : ni le curseur ni un clic en cours ne se perdent
    function majLigne(p) {
        const c = (k) => document.querySelector(`[data-k="${CSS.escape(`${k}|${p.id}`)}"]`), manque = (e, x) => e?.classList.toggle('en-manque', !!x);
        manque(c('statut'), !p.statut); manque(c('ratt'), !p.ratt); manque(c('hp'), !p.hp); manque(c('motif'), p.dech && !p.motif);
        c('dech').value = c('dech').defaultValue = p.dech === null ? '' : nbr(p.dech); c('hp').value = c('hp').defaultValue = p.hp;
        c('motif').hidden = !p.dech; c('motif').value = c('motif').defaultValue = c('motif').title = p.motif;
        compterManques();
    }
    // un clic en cours : attendre qu'il soit fini avant de faire bouger la page, sinon il se perd
    let enfonce = false; document.addEventListener('pointerdown', () => { enfonce = true; }, true); document.addEventListener('pointerup', () => { enfonce = false; }, true);
    const apresClic = (fn) => { if (enfonce) document.addEventListener('pointerup', () => setTimeout(fn, 0), {once: true}); else fn(); };
    // message sous la ligne : erreur de saisie, ou département prévenu, avec « Annuler » s'il y a de quoi revenir
    function sousLigne(id, t, erreurDe) { apresClic(() => poser(id, t, erreurDe)); }
    function poser(id, t, erreurDe) {
        const tr = document.querySelector(`tr[data-p="${CSS.escape(id)}"]`); if (!tr) return;
        if (tr.nextElementSibling?.classList.contains('en-sous')) tr.nextElementSibling.remove();
        tr.querySelectorAll('[aria-invalid]').forEach((x) => { x.removeAttribute('aria-invalid'); x.removeAttribute('aria-describedby'); });
        if (!t) return;
        if (erreurDe) { erreurDe.setAttribute('aria-invalid', 'true'); erreurDe.setAttribute('aria-describedby', `s-${id}`); }
        tr.insertAdjacentHTML('afterend', `<tr class="en-sous"><td colspan="8"><div class="en-detail${erreurDe ? ' en-err' : ''}" id="s-${esc(id)}" role="${erreurDe ? 'alert' : 'status'}"><span>${nb(t)}</span>${defait && !erreurDe ? '<button type="button" class="pm-btn pm-petit" data-a="defaire">Annuler</button>' : ''}</div></td></tr>`);
    }

    // ---------- ajouter : chercher d'abord, créer ensuite ----------
    const infos = (p) => [p.statut, p.ratt, Object.keys(p.m).map((k) => FORMS[k] || AUTRES[k]).join(', ')].filter(Boolean).map(esc).join(' · ') || (p.ancienne ? `ancienne personne, dernière année ${p.ancienne}` : `n'intervient pas en ${annee}`);
    const puce = (p, lib = 'Ajouter') => `<li><span><strong>${esc(p.nom)} ${esc(p.prenom)}</strong> <code>${esc(p.id)}</code></span><span class="pm-discret">${infos(p)}</span>${p.m[f.form] ? `<span class="pm-discret">✓ déjà dans la formation</span><button type="button" class="pm-btn pm-petit" data-voir="${p.id}" aria-label="${lib === 'Ajouter' ? 'Voir' : lib} ${esc(nomP(p))}">${lib === 'Ajouter' ? 'Voir' : lib}</button>` : `<button type="button" class="pm-btn pm-petit" data-ajout="${p.id}" aria-label="${lib} ${esc(nomP(p))}">${lib}</button>`}</li>`;
    function resultats() {
        const t = plat(q); if (t.length < 2) return '<p class="pm-discret">Tapez au moins deux lettres. La recherche porte sur toutes les personnes connues, de toutes les formations.</p>';
        const tout = gens.filter((p) => plat(`${nomP(p)} ${p.nom} ${p.prenom} ${p.id}`).includes(t)), l = tout.filter((p) => anciennes || !p.ancienne), na = tout.length - l.length;
        return `${l.length ? `<ul class="en-res">${l.map((p) => puce(p)).join('')}</ul>` : `<p>Personne d'actif ne correspond à «${N}${esc(q)}${N}».</p>`}
            ${na ? `<p>${pl(na, 'ancienne personne correspond', 'anciennes personnes correspondent')}. <button type="button" class="lm-lien" data-a="anciennes">${na > 1 ? 'Les afficher' : 'L\'afficher'}</button></p>` : `<p>La personne cherchée n'est pas dans la liste${N}? <button type="button" class="pm-btn pm-petit" data-a="creer">Créer une personne…</button></p>`}`;
    }
    let min; const chercher = () => { $('p-res').innerHTML = resultats(); clearTimeout(min); min = setTimeout(() => { if ($('p-nb')) $('p-nb').textContent = plat(q).length < 2 ? '' : pl($('p-res').querySelectorAll('li').length, 'résultat', 'résultats'); }, 600); };
    const tete = (t) => `<div class="en-tete"><h2>${t}</h2><button type="button" class="pm-btn pm-petit pm-leger" data-a="fermer" aria-label="Fermer">×</button></div>`;
    let montre = null; // panneau déjà dessiné : on ne redessine pas un formulaire en cours de saisie
    function dessinerPanneau(force) {
        if (ro()) panneau = null;
        const cle = panneau && `${panneau}|${f.form}|${annee}|${fiche || ''}`; if (cle === montre && !force) { if (panneau === 'ajout') chercher(); return; }
        montre = cle; const o = $('panneau');
        if (!panneau) o.innerHTML = '';
        if (panneau === 'ajout') o.innerHTML = `<section class="en-panneau" aria-label="Ajouter un enseignant">${tete(`Ajouter à ${esc(FORMS[f.form])}, ${annee}`)}<div class="en-ligne en-cherche"><label>Nom ou identifiant <input type="search" id="p-q" value="${esc(q)}" autocomplete="off"></label><label class="en-coche"><input type="checkbox" id="p-anc"${anciennes ? ' checked' : ''}> Inclure les anciennes personnes</label></div><p class="pm-sr" id="p-nb" role="status"></p><div id="p-res">${resultats()}</div></section>`;
        if (panneau === 'reprise') { const l = absents(); o.innerHTML = `<form class="en-panneau" id="f-reprise">${tete(`Reprendre les enseignants de ${PREC[annee]}`)}<p class="pm-discret">Statut, décharge et rattachement sont repris s'ils ne sont pas déjà saisis pour ${annee}. Vous pourrez les ajuster.</p><label class="en-coche"><input type="checkbox" id="p-tous" checked> <strong>Tous</strong> <span class="pm-discret" id="p-coches">${l.length} sur ${l.length} cochés</span></label><ul class="en-res en-reprise">${l.map((p) => { const a = p.pre || p, plus = a.dech && !a.motif ? ' · motif manquant' : ''; return `<li><label class="en-coche"><input type="checkbox" name="p" value="${p.id}" checked> ${esc(p.nom)} ${esc(p.prenom)}</label><span class="pm-discret">${[a.statut, a.dech && `décharge ${nbr(a.dech)} h`, a.ratt].filter(Boolean).map(esc).join(' · ')}${plus}</span></li>`; }).join('')}</ul><div class="en-ligne"><button type="submit" class="pm-btn pm-principal" id="p-ok">Reprendre ${pl(l.length, 'enseignant', 'enseignants')}</button><button type="button" class="pm-btn" data-a="fermer">Annuler</button></div></form>`; }
        if (panneau === 'creer' || panneau === 'fiche') {
            const x = panneau === 'fiche' ? parId(fiche) : null, m = q.trim().split(/\s+/), [prenom, nom] = x ? [x.prenom, x.nom] : m.length > 1 ? [m[0], m.slice(1).join(' ')] : ['', m[0] || ''], maj = (t) => x ? t : t.replace(/(^|[ -])\p{L}/gu, (c) => c.toUpperCase());
            const ch = (n, lib, v, aide = '', plus = '') => `<label>${lib}<input name="${n}" value="${esc(v)}"${plus}>${aide && `<span class="en-aide">${aide}</span>`}</label>`;
            o.innerHTML = `<form class="en-panneau" id="f-creer" novalidate>${tete(x ? `Fiche de ${esc(nomP(x))}` : 'Créer une personne')}<div class="en-champs">${ch('nom', 'Nom', maj(nom))}${ch('prenom', 'Prénom', maj(prenom))}${ch('login', 'Identifiant CAS', x?.login || '', x?.login ? 'ne se modifie pas' : 'ou l\'identifiant RH à droite', x?.login ? ' readonly' : '')}${ch('rh', 'Identifiant RH', x?.rh || '', 'pour un vacataire sans compte CAS')}${ch('mail', 'Mail professionnel', x?.mail || '', '', ' type="email"')}${ch('tel', 'Téléphone (facultatif)', x?.tel || '')}
                ${x ? '' : `<label>Statut en ${annee}<select name="statut">${opts(STATUTS, '', 'à choisir')}</select></label><label>Rattachement en ${annee}<select name="ratt">${opts(RATT, '', 'à choisir')}</select></label>${ch('hp', 'Code Hyperplanning', '', 'peut être complété plus tard')}`}</div>
                ${x ? '<p class="pm-discret">Ces informations valent pour toutes les années et toutes les formations. Chaque modification est tracée.</p>' : ''}<div id="p-err" role="alert"></div><div class="en-ligne" id="p-btns"><button type="submit" class="pm-btn pm-principal">${x ? 'Enregistrer' : 'Créer et ajouter'}</button><button type="button" class="pm-btn" data-a="${x ? 'fermer' : 'ajouter'}">${x ? 'Annuler' : '← Revenir à la recherche'}</button></div></form>`;
        }
    }
    // distance d'édition, pour les noms proches
    function dist(a, b) { let d = [...Array(b.length + 1).keys()]; for (let i = 1; i <= a.length; i++) { const e = [i]; for (let j = 1; j <= b.length; j++) e[j] = Math.min(d[j] + 1, e[j - 1] + 1, d[j - 1] + (a[i - 1] !== b[j - 1])); d = e; } return d[b.length]; }
    const proches = (nom, prenom) => gens.filter((p) => [[p.nom, p.prenom], [p.prenom, p.nom]].some(([a, b]) => dist(plat(`${a} ${b}`), plat(`${nom} ${prenom}`)) <= 2));

    function noter(t, avant) { msg = nb(t); defait = avant || null; $('etat').innerHTML = '<span class="pm-point ok"></span>Enregistré à l\'instant'; }
    const copie = () => structuredClone(gens);
    function ajouter(id, avantCree) {
        const avant = avantCree || copie(), p = parId(id); p.m[f.form] = mod(0); delete p.ancienne; reprendre(p); const m = manques(p);
        noter(`${esc(nomP(p))} : dans la liste${m.length ? `, à compléter : ${m.join(', ')}` : ''}.${m.length ? ` <button type="button" class="pm-btn pm-petit" data-voir="${p.id}">Compléter</button>` : ''}`, avant);
        if (panneau === 'creer') panneau = 'ajout'; q = ''; f = {...f, texte: '', statut: '', inc: false}; montre = null; dessiner(); $('p-q')?.focus();
    }
    // ouvre la liste sur une personne, à sa première case vide
    function voir(id) { panneau = null; f = {...f, texte: '', statut: '', inc: false}; dessiner(); const tr = document.querySelector(`tr[data-p="${CSS.escape(id)}"]`); (tr.querySelector('.en-manque') || tr.querySelector('select')).focus(); }
    function valider(forcer) { const o = $('f-creer'); creer(Object.fromEntries([...new FormData(o)].map(([k, x]) => [k, x.trim()])), o, forcer); }
    const ACTIONS = {
        forcer: () => valider(true),
        ajouter: () => { panneau = 'ajout'; msg = ''; dessiner(); $('p-q').focus(); $('p-q').select(); },
        reprendre: () => { panneau = 'reprise'; msg = ''; dessiner(); $('p-tous').focus(); },
        creer: () => { panneau = 'creer'; dessiner(); document.querySelector('#f-creer [name=nom]').focus(); },
        fermer: () => { const k = panneau === 'fiche' && `f|${fiche}`; panneau = null; fiche = null; dessiner(); (k ? document.querySelector(`[data-k="${CSS.escape(k)}"]`) : document.querySelector('[data-a="ajouter"]') || $('titre')).focus(); },
        anciennes: () => { anciennes = true; dessinerPanneau(true); $('p-anc').focus(); },
        defaire: () => { gens = defait; defait = null; msg = ''; montre = null; dessiner(); $('titre').focus(); },
        'voir-inc': () => { f.inc = true; dessiner(); $('f-inc').focus(); },
        effacer: () => { f = {...f, texte: '', statut: '', inc: false}; dessiner(); $('f-texte').focus(); },
        'fermer-retrait': () => { const id = retrait; retrait = null; dessiner(`x|${id}`); },
    };
    document.addEventListener('click', (ev) => {
        const b = ev.target.closest('button'); if (!b || !$('en').contains(b)) return; const d = b.dataset;
        if (d.a) ACTIONS[d.a]?.();
        else if (d.ajout) ajouter(d.ajout);
        else if (d.voir) voir(d.voir);
        else if (d.fiche) { fiche = d.fiche; panneau = 'fiche'; msg = ''; dessiner(); document.querySelector('#f-creer [name=nom]').focus(); }
        else if (d.x) {
            const p = parId(d.x); if (retrait === p.id) return ACTIONS['fermer-retrait']();
            if (p.m[f.form].n.length) { retrait = p.id; msg = ''; return dessiner(`x|${p.id}`); }
            const avant = copie(); delete p.m[f.form]; retrait = null; noter(`${esc(nomP(p))} : retrait de ${FORMS[f.form]} fait. Sa fiche est gardée.`, avant); dessiner(); $('message').querySelector('button').focus();
        }
    });
    // saisie dans la ligne, enregistrée case par case ; les départements de rattachement sont prévenus d'un changement fait d'ailleurs
    $('boite').addEventListener('change', (ev) => {
        const t = ev.target, k = t.dataset.k; if (!k) return; const [c, id] = k.split('|'), p = parId(id), v = t.value.trim(), avant = copie(), ratt = p.ratt, motif = p.motif;
        if (c === 'dech' && !/^(\d+([.,]\d+)?)?$/.test(v)) { sousLigne(id, `⛔ « ${esc(v)} » n'est pas un nombre d'heures. Pas enregistré ; Échap remet la valeur précédente.`, t); return; }
        const pris = c === 'hp' && v && gens.find((x) => x !== p && plat(x.hp) === plat(v)); if (pris) { sousLigne(id, `⛔ Code « ${esc(v)} » déjà pris par ${esc(nomP(pris))}. Pas enregistré ; Échap remet la valeur précédente.`, t); return; }
        p[c] = c === 'dech' ? (v === '' ? null : parseFloat(v.replace(',', '.'))) : v; if (c === 'dech' && !p.dech) p.motif = '';
        const qui = ['statut', 'dech', 'motif'].includes(c) ? [dept(ratt)] : c === 'ratt' ? [dept(ratt), dept(p.ratt)] : [], l = [...new Set(qui.filter(Boolean))], efface = c === 'dech' && motif && !p.motif;
        const noms = {statut: 'statut', dech: 'décharge', motif: 'motif de la décharge', ratt: 'rattachement'}, dits = [efface && `Décharge effacée, avec son motif « ${esc(motif)} ».`, l.length && `ⓘ Changement de ${noms[c]} : ${l.length > 1 ? `les départements ${l.map(esc).join(' et ')} seront prévenus` : `le département ${esc(l[0])} sera prévenu`}.`].filter(Boolean);
        noter('', dits.length ? avant : null); apresClic(() => { $('message').hidden = !msg; }); majLigne(p); sousLigne(id, dits.join(' '));
        if (c === 'dech' && p.dech && !p.motif) document.querySelector(`[data-k="${CSS.escape(`motif|${id}`)}"]`).focus();
    });
    document.addEventListener('submit', (ev) => {
        ev.preventDefault(); const d = new FormData(ev.target);
        if (ev.target.id === 'f-reprise') {
            const l = d.getAll('p'), avant = copie(); if (!l.length) return;
            l.forEach((id) => { const p = parId(id); p.m[f.form] = mod(0); reprendre(p); });
            panneau = null; noter(`${pl(l.length, 'enseignant repris', 'enseignants repris')} de ${PREC[annee]}.`, avant); dessiner(); $('titre').focus();
        }
        if (ev.target.id === 'f-creer') valider(false);
    });
    function creer(v, o, forcer) {
        const x = panneau === 'fiche' ? parId(fiche) : null, moi = (p) => p !== x, err = (t, l = [], doute = false) => { $('p-err').innerHTML = `<div class="${doute ? 'en-doute' : 'en-err'}"><p>${nb(t)}</p>${l.length ? `<ul class="en-res">${l.map((p) => puce(p, doute || !x ? 'C\'est elle' : 'Ajouter')).join('')}</ul>` : ''}${doute ? '<p><button type="button" class="pm-btn" data-a="forcer">Créer une autre personne</button></p>' : ''}</div>`; $('p-btns').hidden = doute; if (doute) $('p-err').querySelector('button').focus(); };
        const manque = [['nom', 'le nom'], ['prenom', 'le prénom'], ['mail', 'le mail']].filter(([k]) => !v[k]).map(([, t]) => t); if (!v.login && !v.rh) manque.push('un identifiant, CAS ou RH');
        if (manque.length) { err(`Il manque ${manque.join(', ')}.`); o.elements[!v.nom ? 'nom' : !v.prenom ? 'prenom' : !v.mail ? 'mail' : 'login'].focus(); return; }
        if (!/^\S+@\S+\.\S+$/.test(v.mail)) { err('Le mail n\'est pas une adresse valide.'); o.elements.mail.focus(); return; }
        const egal = (a, b) => a && b && plat(a) === plat(b), pris = gens.filter(moi).filter((p) => egal(p.login, v.login) || egal(p.rh, v.rh) || egal(p.mail, v.mail)); if (pris.length) return err('Identifiant ou mail déjà utilisé par cette personne.', pris);
        const code = gens.filter(moi).find((p) => egal(p.hp, v.hp)); if (code) { err(`Code Hyperplanning déjà pris par ${esc(nomP(code))}.`); o.elements.hp.focus(); return; }
        if (x) { const avant = copie(); Object.assign(x, v); panneau = null; noter(`Fiche de ${esc(nomP(x))} enregistrée.`, avant); dessiner(`f|${fiche}`); fiche = null; return; }
        const pr = proches(v.nom, v.prenom); if (pr.length && !forcer) return err('⚠ Une personne a un nom proche. Est-ce elle ?', pr, true);
        const avant = copie(); gens.push(P(v.login, v.prenom, v.nom, v.statut, v.ratt, v.hp, {}, {rh: v.rh, mail: v.mail, tel: v.tel})); ajouter(v.login || v.rh, avant);
    }
    // l'alerte « nom proche » tombe dès qu'on change la fiche : le contrôle sera refait
    document.addEventListener('input', (ev) => { if (ev.target.closest('#f-creer') && $('p-err').innerHTML) { $('p-btns').hidden = false; $('p-err').innerHTML = ''; } });
    document.addEventListener('input', (ev) => { if (ev.target.id === 'p-q') { q = ev.target.value; chercher(); } if (ev.target.id === 'f-texte') { f.texte = ev.target.value; dessiner(); } });
    document.addEventListener('change', (ev) => {
        const t = ev.target;
        if (t.id === 'p-anc') { anciennes = t.checked; chercher(); }
        if (t.closest('#f-reprise')) { const c = [...document.querySelectorAll('#f-reprise [name=p]')]; if (t.id === 'p-tous') c.forEach((x) => { x.checked = t.checked; }); const n = c.filter((x) => x.checked).length; $('p-tous').checked = n === c.length; $('p-tous').indeterminate = n > 0 && n < c.length; $('p-ok').disabled = !n; $('p-coches').textContent = `${n} sur ${c.length} ${n > 1 ? 'cochés' : 'coché'}`; $('p-ok').textContent = `Reprendre ${pl(n, 'enseignant', 'enseignants')}`; }
        if (t.id === 'f-form') { f.form = t.value; msg = ''; defait = null; retrait = null; dessiner(); }
        if (t.id === 'f-statut') { f.statut = t.value; dessiner(); } if (t.id === 'f-inc') { f.inc = t.checked; dessiner(); }
    });
    document.addEventListener('keydown', (ev) => { if (ev.key === 'Escape' && panneau && ev.target.closest('#panneau')) ACTIONS.fermer(); const t = ev.target;
        if (ev.key === 'Escape' && t.matches('#boite input')) { t.value = t.defaultValue; sousLigne(t.dataset.k.split('|')[1], ''); t.select(); }
        if (ev.key === 'Enter' && t.id === 'p-q') { const l = document.querySelectorAll('#p-res [data-ajout]'); if (l.length === 1) ajouter(l[0].dataset.ajout); }
        // Entrée, flèches haut et bas : même colonne, ligne suivante ou précédente
        if (t.matches('#boite input') && ['Enter', 'ArrowDown', 'ArrowUp'].includes(ev.key)) { ev.preventDefault(); const c = t.dataset.k.split('|')[0], l = [...document.querySelectorAll(`#boite input[data-k^="${c}|"]:not([hidden])`)], n = l[l.indexOf(t) + (ev.key === 'ArrowUp' ? -1 : 1)]; if (n) n.focus(); else { t.blur(); t.focus(); } }
        });
    $('boite').addEventListener('focusin', (ev) => { if (ev.target.matches('input')) ev.target.select(); });
    // ---------- simuler ----------
    const simu = (o) => { $('simu').hidden = !o; $('simu-btn').setAttribute('aria-expanded', o); };
    $('simu-btn').addEventListener('click', () => { simu($('simu').hidden); if (!$('simu').hidden) $('s-acteur').focus(); });
    $('simu-fermer').addEventListener('click', () => { simu(false); $('simu-btn').focus(); });
    $('s-acteur').addEventListener('change', (e) => { acteur = e.target.value; msg = ''; panneau = null; dessiner(); });
    $('s-annee').addEventListener('change', (e) => { annee = e.target.value; gens = annee === '2027-2028' ? preparation() : base(); msg = ''; defait = null; panneau = null; retrait = null; dessiner(); });
    dessiner();
})();
