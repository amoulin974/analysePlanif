/* Wireframe « Formations et promotions » (23/12/2026, UC-13, UC-14, UC-15), version 2 : arbre composante › département › formation › semestre,
   détail à côté (colonnes de largeur réglable), promotions créées depuis les maquettes ; vue de toutes les promotions. Données fictives. */
(() => {
    const $ = (id) => document.getElementById(id), N = '\u00a0', racine = $('fo');
    const esc = (t) => String(t ?? '').replace(/[&<>"]/g, (c) => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
    const nb = (t) => t.replace(/ ([:;?!»])/g, N + '$1').replace(/« /g, '«' + N);
    const pl = (n, un, des) => `${n} ${n > 1 ? des : un}`;
    const plat = (t) => String(t ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
    const mots = (q, ...t) => { const x = plat(t.join(' ')); return plat(q).split(/\s+/).every((m) => x.includes(m)); };
    const TYPES = ['BUT', 'Licence professionnelle', 'DU', 'Autre'];
    const opt = (l, v, vide) => (vide !== undefined ? `<option value="">${vide}</option>` : '') + l.map(([k, t]) => `<option value="${esc(k)}"${String(k) === String(v) ? ' selected' : ''}>${esc(t)}</option>`).join('');

    // ---------- données fictives ----------
    let nid = 1, D, annee = '2026-2027', acteur = 'dept';
    // étape d'une maquette : nom, année d'étude, parcours, modalité ('' : initiaux et alternants ensemble), semestres, effectif, groupes CM TD TP
    const et = (nom, an, parcours, modalite, sems, eff, g) => ({nom, an, parcours, modalite, sems, eff, g});
    const libelle = (f, e, s) => [f.court, `S${s}`, e.parcours && `parcours ${e.parcours}`, e.modalite].filter(Boolean).join(' ');
    const publicDe = (e) => [e.parcours && `parcours ${e.parcours}`, e.modalite || 'initial et alternance'].filter(Boolean).join(', ');
    const publicCourt = (e) => [e.parcours, {initial: 'FI', alternance: 'FA'}[e.modalite] || 'FI + FA'].filter(Boolean).join(', ');
    const promo = (f, m, e, s, plus) => ({id: nid++, f: f.id, m: m.id, s, parcours: e.parcours, modalite: e.modalite, nom: libelle(f, e, s), eff: e.eff, hp: '', g: [...e.g], sansId: e.g.reduce((a, b) => a + b, 0), etat: 'ouverte', le: '', modules: [], ...plus});
    function donnees() {
        nid = 1;
        const F = (id, nom, court, type, dept, apo, hp) => ({id, nom, court, type, dept, apo, hp});
        const but = F('but', 'BUT Informatique', 'BUT Info', 'BUT', 'info', 'MXBINF', 'BUTINFO'), lp = F('lp', 'LP Développement web', 'LP Web', TYPES[1], 'info', 'MXLWEB', 'LPWEB'), du = F('du', 'DU Cybersécurité', 'DU Cyber', 'DU', 'info', 'MXDCYB', ''), gea = F('gea-but', 'BUT GEA', 'BUT GEA', 'BUT', 'gea', 'MXBGEA', 'BUTGEA'), dae = F('dae', 'DAEU', 'DAEU', 'Autre', 'iut', 'MXDAEU', 'DAEU');
        const b12 = [et('BUT 1', 1, '', '', [1, 2], 60, [1, 2, 4]), et('BUT 2', 2, 'A', '', [3, 4], 26, [1, 1, 2]), et('BUT 2', 2, 'D', '', [3, 4], 26, [1, 1, 2])], b3 = (p, m) => et('BUT 3', 3, p, m, [5, 6], 14, [1, 1, 1]);
        const m26 = {id: 'm26', f: 'but', nom: 'BUT Informatique 2026', an: 2026, etapes: [...b12, b3('A', 'initial'), b3('A', 'alternance'), b3('D', 'initial'), b3('D', 'alternance')]}, m22 = {id: 'm22', f: 'but', nom: 'BUT Informatique 2022', an: 2022, etapes: [...b12, b3('A', 'initial'), b3('A', 'alternance'), et('BUT 3', 3, 'D', '', [5, 6], 28, [1, 1, 2])]};
        const mlp = {id: 'mlp', f: 'lp', nom: 'LP Développement web 2024', an: 2024, etapes: [et('LP', 1, '', 'alternance', [5, 6], 24, [1, 1, 2])]}, mg = {id: 'mg', f: 'gea-but', nom: 'BUT GEA 2022', an: 2022, etapes: [et('BUT 1', 1, '', '', [1, 2], 90, [1, 3, 6])]};
        D = {comps: [{id: 'iut', nom: 'IUT de Bayonne Pays Basque', depts: [{id: 'info', nom: 'Département Informatique', pers: 21}, {id: 'gea', nom: 'Département GEA', pers: 18}, {id: 'gim', nom: 'Département GIM', pers: 0}]}], forms: [but, lp, du, gea, dae], maqs: [m26, m22, mlp, mg], promos: []};
        const choixS = {but: {1: 'm26', 2: 'm26', 3: 'm22', 4: 'm22', 5: 'm22', 6: 'm22'}, lp: {5: 'mlp', 6: 'mlp'}, 'gea-but': {1: 'mg', 2: 'mg'}};
        D.forms.forEach((f) => { const c = choixS[f.id] || {}; f.sm = annee === '2027-2028' ? {} : {...c}; f.avant = annee === '2027-2028' ? c : {}; });
        if (annee === '2027-2028') return;
        const e = m26.etapes, o = m22.etapes, ok = (hp, n) => ({hp, sansId: 0, modules: ['R1.01', 'R1.05', 'R1.08', 'S1.01', 'R3.01', 'R3.10'].slice(0, n)});
        D.promos = [promo(but, m26, e[0], 1, ok('S1', 5)), promo(but, m26, e[0], 2, ok('S2', 4)), promo(but, m22, o[1], 3, {...ok('S3A', 6), sansId: 2}), promo(but, m22, o[2], 3, ok('S3D', 6)), promo(but, m22, o[3], 5, {...ok('S5A-FI', 3), etat: 'fermée', le: '14/12'}), promo(but, m22, o[4], 5, {}), promo(lp, mlp, mlp.etapes[0], 5, ok('LPW5', 4)), promo(lp, mlp, mlp.etapes[0], 6, ok('LPW6', 2)), promo(gea, mg, mg.etapes[0], 1, ok('GEA1', 3))];
    }
    const debut = () => Number(annee.slice(0, 4));

    // ---------- organisation et droits ----------
    const close = () => annee === '2025-2026';
    const form = (id) => D.forms.find((f) => f.id === id), maq = (id) => D.maqs.find((m) => m.id === id), pro = (id) => D.promos.find((p) => p.id === Number(id));
    const depts = () => D.comps.flatMap((c) => c.depts), dept = (id) => depts().find((d) => d.id === id), comp = (id) => D.comps.find((c) => c.id === id), lieu = (id) => dept(id) || comp(id);
    const droitLieu = (id) => !close() && (acteur === 'admin' || (acteur === 'dept' && id === 'info'));
    const droitForm = (f) => droitLieu(f.dept) || (!close() && acteur === 'but' && f.id === 'but');
    const visible = (f) => acteur === 'admin' || (acteur === 'but' ? f.id === 'but' : f.dept === 'info');
    const maqsDe = (f) => D.maqs.filter((m) => m.f === f.id).sort((a, b) => b.an - a.an), promosDe = (f) => D.promos.filter((p) => p.f === f.id), formsDe = (id) => D.forms.filter((f) => f.dept === id);
    const semsDe = (f) => [...new Set([...maqsDe(f).flatMap((m) => m.etapes.flatMap((e) => e.sems)), ...promosDe(f).map((p) => p.s)])].sort();
    const manques = (p) => [!p.hp && 'code Hyperplanning', !p.eff && 'effectif', p.sansId && `${pl(p.sansId, 'groupe', 'groupes')} sans identifiant`].filter(Boolean);
    const aFaire = (l) => l.filter((p) => manques(p).length).length;
    // maquette d'un semestre : choisie, jamais déduite ; les promotions du semestre en héritent, sauf exception
    const maqSem = (f, s) => maq(f.sm[s]), possibles = (f, s) => maqsDe(f).filter((m) => m.etapes.some((e) => e.sems.includes(s)));

    // ---------- état de l'écran ----------
    const general = racine.dataset.vue === 'promotions';
    let sel = null, ouverts = new Set(), panneau = null, sale = false, attente = null, msg = '', defait = null, menu = null, choix = new Set(), archives = false, cherche = '';
    let filtre = {texte: '', form: '', sem: '', inc: false}, brouillon = null, chg = null;
    const depart = () => ({admin: 'c:iut', dept: 'd:info', but: 'f:but', lecture: 'd:info'})[acteur];
    const existeN = (n) => { const [t, id, s] = (n || '').split(':'); return t === 'c' ? comp(id) && acteur === 'admin' : t === 'd' ? dept(id) && (acteur === 'admin' || (acteur !== 'but' && id === 'info')) : form(id) && visible(form(id)) && (t === 'f' || semsDe(form(id)).includes(Number(s))); };
    const copie = () => structuredClone(D);
    function noter(t, avant) { msg = t ? nb(t) : ''; defait = avant || null; $('etat').innerHTML = '<span class="pm-point ok"></span>Enregistré à l\'instant'; }
    const parents = (n) => { const [t, id] = n.split(':'); if (t === 'c') return []; if (t === 'd') return [`c:${D.comps.find((c) => c.depts.some((d) => d.id === id)).id}`]; const f = form(id), l = dept(f.dept) ? [...parents(`d:${f.dept}`), `d:${f.dept}`] : [`c:${f.dept}`]; return t === 's' ? [...l, `f:${id}`] : l; };
    const nomN = (n) => { const [t, id, s] = n.split(':'); return t === 's' ? `${form(id).nom}, semestre ${s}` : (t === 'f' ? form(id) : lieu(id)).nom; };
    function choisir(n, {pousse = true, focus} = {}) {
        if (sale) { attente = n; msg = ''; $('quitter').hidden = false; $('quitter').querySelector('button').focus(); return; }
        sel = n; parents(n).forEach((x) => ouverts.add(x)); panneau = null; brouillon = null; menu = null; chg = null; msg = ''; defait = null; choix.clear();
        if (pousse) try { const u = new URL(location); u.searchParams.set('sel', n); history.pushState({n}, '', u); } catch (e) { /* page isolée */ }
        dessiner(focus || `[data-n="${n}"]`); $('annonce').textContent = `${nomN(n)} affiché à droite`;
    }

    // ---------- arbre ----------
    function arbre() {
        const q = cherche.trim(), alerte = (n) => n ? `<span class="fo-alerte"><span aria-hidden="true">⚠ ${n}</span><span class="pm-sr">, ${pl(n, 'promotion', 'promotions')} à compléter</span></span>` : '';
        const noeud = (n, nom, enfants, infos, arch) => { const o = ouverts.has(n) || q; return `<li><div class="fo-n${sel === n ? ' actif' : ''}">${enfants ? `<button type="button" class="fo-plie" data-plie="${n}" aria-expanded="${!!o}" aria-label="${o ? 'Replier' : 'Déplier'} ${esc(nom)}"><span aria-hidden="true">${o ? '▾' : '▸'}</span></button>` : '<span class="fo-plie"></span>'}<button type="button" class="fo-nom" data-n="${n}"${sel === n ? ' aria-current="true"' : ''}><span>${esc(nom)}${arch ? ' <span class="pm-discret">(archivé)</span>' : ''}</span>${infos}</button></div>${enfants && o ? `<ul>${enfants}</ul>` : ''}</li>`; };
        const F = (f) => { if (!visible(f) || (q && !mots(q, f.nom, f.apo, f.hp))) return ''; const p = promosDe(f); return noeud(`f:${f.id}`, f.nom, semsDe(f).map((s) => { const l = p.filter((x) => x.s === s), sans = maqsDe(f).length && !maqSem(f, s); return noeud(`s:${f.id}:${s}`, `Semestre ${s}`, '', `<span class="fo-nb">${l.length || 'aucune'}</span>${sans ? '<span class="fo-alerte" title="Maquette à choisir"><span aria-hidden="true">⚠</span><span class="pm-sr">, maquette à choisir</span></span>' : alerte(aFaire(l))}`); }).join(''), `<span class="fo-nb">${p.length || 'aucune'}<span class="pm-sr"> promotion${p.length > 1 ? 's' : ''}</span></span>${alerte(aFaire(p))}`); };
        const Dp = (d) => { if ((d.arch && !archives) || (acteur !== 'admin' && d.id !== 'info')) return ''; const e = formsDe(d.id).map(F).join(''); if (q && !e && !mots(q, d.nom)) return ''; return noeud(`d:${d.id}`, d.nom, e, ouverts.has(`d:${d.id}`) ? '' : alerte(aFaire(formsDe(d.id).flatMap(promosDe))), d.arch); };
        const t = acteur === 'but' ? D.forms.map(F).join('') : D.comps.map((c) => { if (c.arch && !archives) return ''; const e = c.depts.map(Dp).join('') + formsDe(c.id).map(F).join(''); return acteur === 'admin' ? (q && !e ? '' : noeud(`c:${c.id}`, c.nom, e, '', c.arch)) : e; }).join('');
        $('arbre').innerHTML = `<ul class="fo-arbre">${t}</ul>${t ? '' : '<p class="pm-discret">Rien ne correspond.</p>'}`;
        const na = [...D.comps, ...depts()].filter((x) => x.arch).length;
        $('pied').innerHTML = acteur === 'admin' ? `${na ? `<label class="en-coche"><input type="checkbox" data-a="archives"${archives ? ' checked' : ''}> Montrer les archivés (${na})</label>` : ''}${close() ? '' : '<button type="button" class="pm-btn pm-petit" data-a="comp">+ Ajouter une composante</button>'}` : '';
    }

    // ---------- tableau des promotions, rangé par semestre (ou par formation dans la vue générale) ----------
    function tablePromos(l, groupes) {
        const mod = l.some((p) => droitForm(form(p.f))), nbCol = general ? 10 : 9;
        const ligne = (p) => {
            const d = droitForm(form(p.f)), m = manques(p), c = (k, v, lib, cl) => d ? `<input class="${cl}" data-p="${k}|${p.id}" value="${esc(v)}" aria-label="${lib}, ${esc(p.nom)}"${k === 'eff' ? ' inputmode="numeric"' : ''}>` : esc(v);
            return `<tr class="${choix.has(p.id) ? 'fo-choisie' : ''}">${mod ? `<td>${d ? `<input type="checkbox" class="fo-coche" data-choix="${p.id}"${choix.has(p.id) ? ' checked' : ''} aria-label="Choisir ${esc(p.nom)}">` : ''}</td>` : ''}<th scope="row"><a href="${esc(racine.dataset.promotion)}">${esc(p.nom)}</a></th>${general ? `<td>S${p.s}</td>` : ''}<td title="${esc(publicDe(p))}">${esc(general ? publicDe(p) : publicCourt(p))}${general ? '' : `<span class="pm-sr"> (${esc(publicDe(p))})</span>`}</td><td title="${esc(maq(p.m).nom)}">${maq(p.m).an}${p.exc ? ' <span class="pm-badge" title="Différente de celle du semestre">exception</span>' : ''}</td><td class="en-d">${c('eff', p.eff || '', 'Effectif', 'fo-eff')}</td><td>${c('hp', p.hp, 'Code Hyperplanning', `fo-hp${p.hp ? '' : ' en-manque'}`)}</td><td class="en-d">${p.modules.length || '<span class="pm-discret">0</span>'}</td>
                <td>${p.etat === 'ouverte' ? '<span class="pm-discret">ouverte</span>' : `<span class="pm-pastille neutre">ⓘ fermée</span>`}${p.le ? ` <span class="pm-discret">le ${p.le}</span>` : ''}</td><td class="fo-manque" data-manque="${p.id}" title="${esc(manques(p).join(', '))}">${texteManque(p)}</td>
                ${mod ? `<td>${d ? `<button type="button" class="pm-btn pm-petit pm-leger" data-menu="${p.id}" aria-expanded="${menu === p.id}" aria-label="Autres actions, ${esc(p.nom)}">…</button>` : ''}</td>` : ''}</tr>
                ${menu === p.id ? `<tr class="en-sous"><td colspan="${nbCol + 1}"><div class="en-detail"><label>Maquette suivie <select data-exc="${p.id}">${opt([['', `celle du semestre (${maqSem(form(p.f), p.s)?.an || 'à choisir'})`], ...possibles(form(p.f), p.s).filter((m) => m.id !== form(p.f).sm[p.s]).map((m) => [m.id, `${m.an}, par exception`])], p.exc ? p.m : '')}</select></label></div><div class="en-detail"><button type="button" class="pm-btn pm-petit pm-danger" data-x="${p.id}"${p.modules.length ? ` disabled aria-describedby="r-${p.id}"` : ''}>Supprimer la promotion</button><span id="r-${p.id}">${p.modules.length ? nb(`Impossible : ${pl(p.modules.length, 'module rattaché', 'modules rattachés')} (${esc(p.modules.join(', '))}). Elle reste dans son année ; il suffira de ne pas la reconduire.`) : 'Elle est vide : aucun module, aucune séance réalisée.'.replace(' :', N + ':')}</span><button type="button" class="pm-btn pm-petit" data-a="fermer-menu">Fermer</button></div></td></tr>` : ''}`;
        };
        const tC = l.filter((p) => droitForm(form(p.f))), n = tC.filter((p) => choix.has(p.id)).length;
        return `<div class="fo-barre${n ? ' actif' : ''}">${n ? `<strong>${pl(n, 'promotion choisie', 'promotions choisies')}</strong><button type="button" class="pm-btn pm-petit" data-etat="ouverte">Ouvrir à la modification</button><button type="button" class="pm-btn pm-petit" data-etat="fermée">Fermer à la modification</button><button type="button" class="lm-lien" data-a="aucun">Tout décocher</button>` : `<span class="pm-discret">${pl(l.length, 'promotion', 'promotions')}${mod ? '. Cochez-en, ou cochez un semestre entier, pour les ouvrir ou les fermer ensemble.'.replace('un semestre entier', general ? 'une formation entière' : 'un semestre entier') : ''}</span>`}</div>
            <div class="lm-boite"><table class="lm-table en-lecture"><caption class="pm-sr">Promotions, ${annee}</caption><thead><tr>${mod ? `<th scope="col"><input type="checkbox" class="fo-coche" data-lot="${tC.map((p) => p.id).join(',')}" aria-label="Tout choisir"></th>` : ''}<th scope="col">Promotion</th>${general ? '<th scope="col">Semestre</th>' : ''}<th scope="col">Public</th><th scope="col">Maquette</th><th scope="col" class="en-d">Effectif</th><th scope="col">Code Hyperpl.</th><th scope="col" class="en-d">Modules</th><th scope="col">Modification</th><th scope="col">À compléter</th>${mod ? '<th scope="col"><span class="pm-sr">Autres actions</span></th>' : ''}</tr></thead>
            ${groupes.map((g) => { const ids = g.l.filter((p) => droitForm(form(p.f))).map((p) => p.id); return `<tbody><tr class="fo-dept">${mod ? `<td>${ids.length ? `<input type="checkbox" class="fo-coche" data-lot="${ids.join(',')}" aria-label="Choisir tout, ${esc(g.nom)}">` : ''}</td>` : ''}<th scope="rowgroup" colspan="${nbCol}">${esc(g.nom)} <span class="pm-discret">${g.l.length ? `${g.l.length > 1 ? `${pl(g.l.length, 'promotion', 'promotions')}, ` : ''}${g.l.reduce((t, p) => t + p.eff, 0)} étudiants` : 'aucune promotion'}</span>${g.maq !== undefined ? ` <span class="${g.maq ? 'pm-discret' : 'fo-alerte'}">${g.maq ? `· maquette ${g.maq.an}` : '⚠ maquette à choisir'}</span>` : ''}${!g.l.length && g.creer ? ` <button type="button" class="pm-btn pm-petit" data-creer="${g.creer}">Créer…</button>` : ''}</th></tr>${g.l.map(ligne).join('')}</tbody>`; }).join('')}</table></div>`;
    }
    const texteManque = (p) => { const m = manques(p); return m.length ? `<span class="fo-alerte">⚠ ${esc(general ? m.join(', ') : m.join(', ').replace('code Hyperplanning', 'code').replace(' sans identifiant', ''))}</span>` : '<span class="pm-discret">✓ complète</span>'; };
    const tri = (l) => [...l].sort((a, b) => a.s - b.s || plat(a.nom).localeCompare(plat(b.nom)));

    // ---------- détail : composante, département, formation, semestre ----------
    const tete = (t, droite = '') => `<div class="fo-tete"><h2 id="d-titre" tabindex="-1">${t}</h2><span class="fo-fin">${droite}</span></div>`;
    const champNom = (x, lib, ok) => `<div class="fo-champs"><label>${lib}<input data-o="${x.id}" value="${esc(x.nom)}"${ok ? '' : ' disabled'}><span class="en-aide">Le nouveau nom s'affiche partout${N}; l'historique garde l'ancien.</span></label></div><div id="e-id" role="alert"></div>`;
    const saisieNom = (id, lib, bouton) => `<form class="en-panneau" id="${id}" autocomplete="off"><div class="en-ligne"><label>${lib} <input name="nom" style="width: 300px"></label><button type="submit" class="pm-btn pm-principal">${bouton}</button><button type="button" class="pm-btn" data-a="fermer">Annuler</button></div><div id="p-err" role="alert"></div></form>`;
    const lienN = (n, t) => `<a href="#" data-n="${n}">${esc(t)}</a>`;
    function archivage(x, genre) {
        const fs = genre === 'c' ? D.forms.filter((f) => f.dept === x.id || x.depts.some((d) => d.id === f.dept)) : formsDe(x.id), ds = genre === 'c' ? x.depts.filter((d) => !d.arch) : [], pers = genre === 'd' ? x.pers || 0 : 0;
        if (menu !== `a:${x.id}`) return '';
        const non = fs.length || ds.length || pers, l = [ds.length && pl(ds.length, 'département', 'départements'), fs.length && fs.map((f) => esc(f.nom)).join(', '), pers && pl(pers, 'personne rattachée', 'personnes rattachées')].filter(Boolean).join(' ; ');
        return `<div class="en-detail"><button type="button" class="pm-btn pm-petit pm-danger" data-arch="${x.id}"${non ? ' disabled aria-describedby="r-arch"' : ''}>Archiver</button><span id="r-arch">${nb(non ? `Impossible tant qu'il reste, pour une année non close : ${l}. Rattachez-les d'abord ailleurs.` : 'Rien n\'y est rattaché. On archive, on ne supprime pas ; on peut désarchiver.')}</span><button type="button" class="pm-btn pm-petit" data-a="fermer-menu">Fermer</button></div>`;
    }
    const plus = (id) => `<button type="button" class="pm-btn pm-leger" data-menu="a:${id}" aria-expanded="${menu === `a:${id}`}" aria-label="Autres actions">…</button>`;
    const tableForms = (l) => l.length ? `<div class="lm-boite"><table class="lm-table en-lecture"><thead><tr><th scope="col">Formation</th><th scope="col">Type</th><th scope="col">Code diplôme</th><th scope="col">Code Hyperplanning</th><th scope="col" class="en-d">Promotions</th><th scope="col">À compléter</th></tr></thead><tbody>${l.map((f) => { const p = promosDe(f), n = aFaire(p); return `<tr><th scope="row">${lienN(`f:${f.id}`, f.nom)}</th><td>${esc(f.type)}</td><td>${esc(f.apo)}</td><td>${esc(f.hp) || '<span class="fo-alerte">⚠ à saisir</span>'}</td><td class="en-d">${p.length || 'aucune'}</td><td>${n ? `<span class="fo-alerte">⚠ ${pl(n, 'promotion', 'promotions')}</span>` : p.length ? '<span class="pm-discret">✓ complètes</span>' : ''}</td></tr>`; }).join('')}</tbody></table></div>` : '<p class="pm-discret">Aucune formation.</p>';
    function detail() {
        const [t, id, s] = sel.split(':');
        if (t === 'c' || t === 'd') {
            const x = lieu(id), ok = droitLieu(id) && acteur === 'admin' && !x.arch, cr = droitLieu(id) && !x.arch;
            if (x.arch) return `${tete(esc(x.nom), close() ? '' : `<button type="button" class="pm-btn" data-desarch="${id}">Désarchiver</button>`)}<p>Archivé${N}: ses années passées restent consultables.</p>`;
            const b = [t === 'c' && ok && '<button type="button" class="pm-btn" data-a="dep">+ Ajouter un département</button>', cr && `<button type="button" class="pm-btn${panneau || t === 'c' ? '' : ' pm-principal'}" data-a="creer">+ Créer une formation</button>`, ok && plus(id)].filter(Boolean).join('');
            return `${tete(esc(x.nom), b)}${archivage(x, t)}${panneau === 'dep' ? saisieNom('f-dep', 'Nom du département', 'Ajouter') : panneau === 'creer' ? panFormation(id) : ''}
                <section class="fo-bloc">${champNom(x, t === 'c' ? 'Nom de la composante' : 'Nom du département', ok)}</section>
                ${t === 'c' ? `<h3>Départements</h3>${x.depts.filter((d) => !d.arch).length ? `<ul class="fo-liste">${x.depts.filter((d) => !d.arch).map((d) => `<li>${lienN(`d:${d.id}`, d.nom)} <span class="pm-discret">${pl(formsDe(d.id).length, 'formation', 'formations')}</span></li>`).join('')}</ul>` : '<p class="pm-discret">Aucun département : les formations se rattachent à la composante.</p>'.replace(' :', N + ':')}${formsDe(id).length ? `<h3>Formations rattachées directement</h3>${tableForms(formsDe(id))}` : ''}` : `<h3>Formations</h3>${tableForms(formsDe(id))}`}`;
        }
        const f = form(id), d = droitForm(f), r = droitLieu(f.dept), ms = maqsDe(f), sm = s ? Number(s) : null, ps = tri(promosDe(f).filter((p) => !sm || p.s === sm)), dis = (x) => x ? '' : ' disabled';
        const boutons = d && ms.length && !panneau ? `<button type="button" class="pm-btn" data-a="une">+ Une promotion</button><button type="button" class="pm-btn pm-principal" data-a="depuis">Créer depuis la maquette…</button>` : '';
        const corps = panneau === 'depuis' ? panDepuis(f, sm) : panneau === 'une' ? panUne(f, sm) : !ms.length && !ps.length ? '<p class="pm-discret">Il faut une maquette pour créer des promotions.</p>' : tablePromos(ps, (sm ? [sm] : semsDe(f)).map((x) => ({nom: `Semestre ${x}`, l: ps.filter((p) => p.s === x), maq: ms.length ? maqSem(f, x) || null : undefined, creer: d && maqSem(f, x) ? x : null})));
        if (sm) return `${tete(`${esc(f.nom)}, semestre ${sm}`, boutons)}<p class="pm-discret">Toutes les promotions de ce semestre en ${annee}. ${lienN(`f:${f.id}`, 'Voir toute la formation')}${d && ps.length ? ` · <a href="${esc(racine.dataset.creer)}?formation=${f.id}&amp;semestre=${sm}">Créer ses modules depuis la maquette</a>` : ''}</p>${ms.length ? choixMaq(f, [sm], d) : ''}${corps}`;
        return `${tete(esc(f.nom))}<section class="fo-bloc"><div class="fo-champs">
            <label>Libellé<input data-id="nom" value="${esc(f.nom)}"${dis(d)}></label><label>Type<select data-id="type"${dis(d)}>${opt(TYPES.map((x) => [x, x]), f.type)}</select></label><label>Rattachement<select data-id="dept"${dis(r)}>${opt(lieux(f.dept), f.dept)}</select>${d && !r ? '<span class="en-aide">par un responsable du département</span>' : ''}</label>
            <label>Code diplôme (Apogée)<input data-id="apo" value="${esc(f.apo)}"${dis(d)}></label><label>Code Hyperplanning<input data-id="hp" value="${esc(f.hp)}"${dis(d)}></label></div><div id="e-id" role="alert"></div>
            <p class="fo-maqs"><strong>Maquettes</strong> ${ms.length ? ms.map((m) => `<a href="${esc(racine.dataset.maquette)}">${esc(m.nom)}</a>`).join(' · ') : `aucune. <a href="${esc(racine.dataset.maquette)}">Remplir une maquette</a>`}</p>
            ${ms.length ? choixMaq(f, semsDe(f), d) : ''}</section>
            <div class="fo-tete"><h3>Promotions ${annee}</h3><span class="fo-fin">${boutons}</span></div>${corps}`;
    }
    // une maquette par semestre, pour l'année
    function choixMaq(f, l, d) {
        const vides = l.filter((x) => !maqSem(f, x)), rep = d && l.length > 1 && vides.length && vides.some((x) => f.avant[x]);
        const conf = chg && l.includes(chg.s) ? (() => { const ps = promosDe(f).filter((p) => p.s === chg.s && !p.exc), n = ps.reduce((t, p) => t + p.modules.length, 0); return `<div class="en-detail fo-doute" role="alertdialog" aria-label="Changer la maquette du semestre ${chg.s}"><span>${nb(`Semestre ${chg.s} : ${pl(ps.length, 'promotion passera', 'promotions passeront')} de ${maqSem(f, chg.s).an} à ${maq(chg.m).an}.${n ? ` ${pl(n, 'module sera rattaché', 'modules seront rattachés')} aux éléments correspondants de la nouvelle maquette ; ceux sans correspondance seront listés.` : ''}`)}</span><button type="button" class="pm-btn pm-petit pm-principal" data-a="chg-oui">Changer</button><button type="button" class="pm-btn pm-petit" data-a="chg-non">Annuler</button></div>`; })() : '';
        return `<fieldset class="fo-sm"><legend>${l.length > 1 ? `Maquette appliquée à chaque semestre en ${annee}` : `Maquette appliquée en ${annee}`}</legend>${l.map((x) => { const v = chg?.s === x ? chg.m : f.sm[x]; return `<label>${l.length > 1 ? `Semestre ${x}` : '<span class="pm-sr">Maquette</span>'} <select data-sm="${x}" class="${v ? '' : 'en-manque'}"${d ? '' : ' disabled'}>${opt(possibles(f, x).map((m) => [m.id, l.length > 1 ? m.an : m.nom]), v, 'à choisir')}</select></label>`; }).join('')}${rep ? `<button type="button" class="pm-btn pm-petit" data-a="comme">Reprendre les choix de ${debut() - 1}-${debut()}</button>` : ''}</fieldset>${conf}`;
    }
    const lieux = (garde) => [...D.comps.filter((c) => !c.arch).flatMap((c) => [[c.id, c.nom], ...c.depts.filter((d) => !d.arch).map((d) => [d.id, d.nom])])].filter(([id]) => id === garde || droitLieu(id));

    // ---------- créer ----------
    const croise = (a, b) => a.s === b.s && a.parcours === b.parcours && a.modalite !== b.modalite && (!a.modalite || !b.modalite);
    const txtG = (g) => ['CM', 'TD', 'TP'].map((t, i) => g[i] ? `${t} ${g[i]}` : '').filter(Boolean).join(' · ');
    // les étapes de la maquette choisie pour chaque semestre ; un semestre sans maquette ne propose rien
    function publics(f, sm) {
        const r = semsDe(f).filter((s) => (!sm || s === sm) && maqSem(f, s)).flatMap((s) => { const m = maqSem(f, s); return m.etapes.filter((e) => e.sems.includes(s)).map((e) => ({k: `${s}|${e.parcours}|${e.modalite}`, s, parcours: e.parcours, modalite: e.modalite, m: m.id, e})); });
        r.forEach((x) => { x.existe = promosDe(f).find((p) => p.s === x.s && p.parcours === x.parcours && p.modalite === x.modalite); const q = promosDe(f).find((p) => croise(p, x)); x.alerte = q ? `recouvre ${q.nom}, qui existe déjà` : ''; x.pris = !x.existe && !q; x.nom = libelle(f, x, x.s); x.eff = x.e.eff; x.hp = ''; });
        return r;
    }
    function panDepuis(f, sm) {
        brouillon = brouillon || publics(f, sm); const l = brouillon.filter((x) => !x.existe), ex = brouillon.filter((x) => x.existe); let s0 = 0;
        const ligne = (x) => { const i = brouillon.indexOf(x), n = esc(x.nom); return `${x.s !== s0 ? `<tr class="fo-dept"><th scope="rowgroup" colspan="7">Semestre ${s0 = x.s} <span class="pm-discret">· maquette ${maq(x.m).an}</span></th></tr>` : ''}<tr data-l="${i}"><td><input type="checkbox" class="fo-coche" data-b="pris|${i}"${x.pris ? ' checked' : ''} aria-label="Créer ${n}"></td><td><input class="fo-lib" data-b="nom|${i}" value="${n}" aria-label="Nom, ${n}">${x.alerte ? `<span class="fo-alerte fo-bas">⚠ ${esc(x.alerte)}</span>` : ''}</td><td title="${esc(publicDe(x))}">${esc(publicCourt(x))}<span class="pm-sr"> (${esc(publicDe(x))})</span></td><td class="en-d"><input class="fo-eff" data-b="eff|${i}" inputmode="numeric" value="${x.eff}" aria-label="Effectif, ${n}"></td><td><input class="fo-hp" data-b="hp|${i}" value="${esc(x.hp)}" aria-label="Code Hyperplanning, ${n}"></td><td data-g="${i}">${txtG(x.e.g)}</td></tr>`; }, sans = (sm ? [sm] : semsDe(f)).filter((x) => !maqSem(f, x));
        return `<div class="en-panneau" id="f-depuis" role="group" aria-label="Créer les promotions"><div class="en-tete"><h3>Créer les promotions ${annee}${sm ? ` du semestre ${sm}` : ''}</h3></div>
            <p class="pm-discret">Une promotion par étape de la maquette appliquée à chaque semestre. Les groupes sont créés avec les nombres de la maquette${N}; leurs identifiants Hyperplanning se saisissent dans chaque promotion.</p>
            ${sans.length ? `<p class="fo-alerte">⚠ Rien n'est proposé pour ${sans.length > 1 ? `les semestres ${sans.join(', ')}` : `le semestre ${sans[0]}`}${N}: choisissez d'abord ${sans.length > 1 ? 'leur' : 'sa'} maquette, juste au-dessus.</p>` : ''}
            ${l.length ? `<div class="lm-boite"><table class="lm-table en-lecture"><thead><tr><th scope="col"><span class="pm-sr">Créer</span></th><th scope="col">Nom de la promotion</th><th scope="col">Public</th><th scope="col" class="en-d">Effectif</th><th scope="col">Code Hyperpl.</th><th scope="col">Groupes créés</th></tr></thead><tbody>${l.map(ligne).join('')}</tbody></table></div>` : ex.length ? '<p>✓ Toutes les promotions existent déjà.</p>' : ''}
            ${ex.length ? `<details class="fo-existe"><summary>${pl(ex.length, 'promotion existe déjà', 'promotions existent déjà')}</summary><ul class="fo-liste">${ex.map((x) => `<li>${esc(x.existe.nom)} <span class="pm-discret">maquette ${maq(x.existe.m).an}</span></li>`).join('')}</ul></details>` : ''}
            <div class="en-ligne fo-bas">${l.length ? '<button type="button" class="pm-btn pm-principal" data-a="lot"></button>' : ''}<button type="button" class="pm-btn" data-a="fermer">${l.length ? 'Annuler' : 'Fermer'}</button><span class="pm-discret" id="p-resume" role="status"></span></div></div>`;
    }
    function resume() {
        const b = document.querySelector('[data-a="lot"]'); if (!b) return; const l = brouillon.filter((x) => x.pris && !x.existe);
        b.disabled = !l.length; b.textContent = l.length ? `Créer ${pl(l.length, 'promotion', 'promotions')}` : 'Aucune promotion cochée'; 
    }
    function erreurLigne(i, champ, t) { const tr = document.querySelector(`tr[data-l="${i}"]`), c = document.querySelector(`[data-b="${champ}|${i}"]`); document.querySelectorAll('.fo-err').forEach((x) => x.remove()); document.querySelectorAll('#f-depuis [aria-invalid]').forEach((x) => { x.removeAttribute('aria-invalid'); x.removeAttribute('aria-describedby'); }); if (!t) return; c.setAttribute('aria-invalid', 'true'); c.setAttribute('aria-describedby', 'err-l'); tr.insertAdjacentHTML('afterend', `<tr class="fo-err"><td></td><td colspan="5"><span class="en-err" id="err-l" role="alert">⛔ ${nb(t)}</span></td></tr>`); c.focus(); }
    function creerLot() {
        const l = brouillon.filter((x) => x.pris && !x.existe), f = form(sel.split(':')[1]);
        for (const x of l) { const i = brouillon.indexOf(x); if (!x.nom.trim()) return erreurLigne(i, 'nom', 'Il faut un nom.'); if (!/^\d+$/.test(String(x.eff).trim())) return erreurLigne(i, 'eff', 'L\'effectif doit être un nombre entier.'); if (promosDe(f).some((p) => plat(p.nom) === plat(x.nom)) || l.some((y) => y !== x && plat(y.nom) === plat(x.nom))) return erreurLigne(i, 'nom', 'Ce nom est déjà pris.'); }
        const avant = copie(); l.forEach((x) => D.promos.push(promo(f, maq(x.m), x.e, x.s, {nom: x.nom.trim(), eff: Number(x.eff), hp: x.hp.trim()})));
        panneau = null; brouillon = null; sale = false; noter(l.length > 1 ? `${l.length} promotions créées avec leurs groupes, ouvertes à la modification.` : `${esc(l[0].nom)} : créée avec ses groupes, ouverte à la modification.`, avant); dessiner('#d-titre');
    }
    function panUne(f, sm) {
        const l = brouillon = brouillon || publics(f, sm); if (!l.length) return `<div class="en-panneau"><p class="fo-alerte">⚠ Choisissez d'abord la maquette ${sm ? 'du semestre' : 'd\'au moins un semestre'}, juste au-dessus.</p><button type="button" class="pm-btn" data-a="fermer">Fermer</button></div>`;
        const x = l.find((y) => !y.existe) || l[0];
        return `<form class="en-panneau" id="f-une"><div class="en-tete"><h3>Créer une promotion ${annee}</h3></div><div class="en-champs"><label>Semestre et public<select name="k">${opt(l.map((y) => [y.k, `S${y.s}, ${publicDe(y)}${y.existe ? ' (existe)' : ''}`]), x.k)}</select></label><label>Nom<input name="nom" value="${esc(x.nom)}"></label><label>Effectif<input name="eff" inputmode="numeric" value="${x.eff}"></label><label>Code Hyperplanning<input name="hp"><span class="en-aide">peut être complété plus tard</span></label></div><p class="pm-discret" id="u-g">Maquette ${maq(x.m).an}. Groupes créés${N}: ${txtG(x.e.g)}</p><div id="p-err" role="alert"></div><div class="en-ligne"><button type="submit" class="pm-btn pm-principal">Créer la promotion</button><button type="button" class="pm-btn" data-a="fermer">Annuler</button></div></form>`;
    }
    const panFormation = (id) => `<form class="en-panneau" id="f-form" novalidate><div class="en-tete"><h3>Créer une formation</h3></div><div class="fo-champs"><label>Libellé<input name="nom"></label><label>Type<select name="type">${opt(TYPES.map((x) => [x, x]), 'BUT')}</select></label><label>Rattachement<select name="dept">${opt(lieux(), id)}</select></label><label>Code diplôme (Apogée)<input name="apo"></label><label>Code Hyperplanning<input name="hp"><span class="en-aide">peut être complété plus tard</span></label></div><div id="p-err" role="alert"></div><div class="en-ligne fo-bas"><button type="submit" class="pm-btn pm-principal">Créer la formation</button><button type="button" class="pm-btn" data-a="fermer">Annuler</button></div></form>`;

    // ---------- vue générale ----------
    function vueGenerale() {
        const fs = D.forms.filter(visible), tot = D.promos.filter((p) => visible(form(p.f))), l = tri(tot.filter((p) => (!filtre.form || p.f === filtre.form) && (!filtre.sem || p.s === Number(filtre.sem)) && (!filtre.inc || manques(p).length) && mots(filtre.texte, p.nom, p.hp, `semestre ${p.s}`, publicDe(p)))), cr = fs.filter((f) => droitForm(f) && maqsDe(f).length);
        const g = fs.map((f) => ({nom: f.nom, l: l.filter((p) => p.f === f.id)})).filter((x) => x.l.length);
        $('g-liste').innerHTML = l.length ? tablePromos(l, g) : `<div class="lm-boite lm-vide"><p><strong>${tot.length ? 'Aucune promotion ne correspond aux filtres.' : `Aucune promotion en ${annee}.`}</strong></p>${tot.length ? '<button type="button" class="pm-btn" data-a="effacer">Effacer les filtres</button>' : ''}</div>`;
        $('g-creer').innerHTML = cr.length ? `Créer des promotions${N}: ${cr.map((f) => `<a href="${esc(racine.dataset.formations)}?sel=f:${f.id}">${esc(f.nom)}</a>`).join(', ')}` : '';
    }

    // ---------- dessin ----------
    function dessiner(focus) {
        const actif = focus || (document.activeElement?.dataset?.p && `[data-p="${document.activeElement.dataset.p}"]`), boite = document.querySelector('.lm-boite'), haut = boite?.scrollTop, x = scrollY;
        if (!general && !existeN(sel)) { sel = depart(); parents(sel).forEach((y) => ouverts.add(y)); ouverts.add(sel); }
        $('annee-titre').textContent = annee; window.menuPlanif?.annee(annee, annee !== '2026-2027');
        $('b-annee').hidden = annee === '2026-2027'; $('b-annee').textContent = close() ? `Année close${N}: lecture seule.` : 'Vous travaillez sur 2027-2028, pas sur l\'année en cours (2026-2027).';
        const ro = acteur === 'lecture'; $('b-ro').hidden = !ro; $('b-ro').textContent = `ⓘ Lecture seule${N}: vous n'avez la modification sur aucune formation.`; $('etat').hidden = ro || close();
        $('quitter').hidden = true;
        if (general) vueGenerale(); else { arbre(); $('detail').innerHTML = detail(); resume(); }
        $('message').hidden = !msg; $('message').innerHTML = msg ? `${msg}${defait ? ' <button type="button" class="pm-btn pm-petit" data-a="defaire">Annuler</button>' : ''}` : '';
        document.querySelectorAll('[data-lot]').forEach((c) => { const l = c.dataset.lot.split(',').filter(Boolean).map(Number), n = l.filter((i) => choix.has(i)).length; c.checked = n > 0 && n === l.length; c.indeterminate = n > 0 && n < l.length; });
        const b2 = document.querySelector('.lm-boite'); if (b2 && haut) b2.scrollTop = haut; scrollTo(0, x);
        if (actif) document.querySelector(actif)?.focus({preventScroll: true});
    }
    const err = (t, suite = '', ou = 'p-err') => { $(ou).innerHTML = `<p class="en-err">⛔ ${nb(esc(t))}${suite}</p>`; };
    const nomPris = (v, sauf) => [...D.comps, ...depts()].some((x) => x.id !== sauf && plat(x.nom) === plat(v));
    const ouvrir = (p, f) => { panneau = p; msg = ''; defait = null; menu = null; brouillon = null; dessiner(); document.querySelector(f)?.focus(); };
    const ACTIONS = {
        depuis: () => ouvrir('depuis', '#f-depuis [data-b]'), une: () => ouvrir('une', '#f-une [name=k]'), creer: () => ouvrir('creer', '#f-form [name=nom]'), dep: () => ouvrir('dep', '#f-dep [name=nom]'), lot: creerLot,
        comp: () => { $('pied').innerHTML = saisieNom('f-comp', 'Nom de la composante', 'Ajouter'); document.querySelector('#f-comp input').focus(); }, archives: () => { archives = !archives; dessiner('[data-a="archives"]'); },
        fermer: () => { const p = panneau; panneau = null; brouillon = null; sale = false; dessiner(p ? `[data-a="${p}"]` : '[data-a="comp"]'); }, 'fermer-menu': () => { const m = menu; menu = null; dessiner(`[data-menu="${m}"]`); }, aucun: () => { choix.clear(); dessiner('[data-lot]'); },
        'chg-non': () => { const x = chg.s; chg = null; dessiner(`[data-sm="${x}"]`); },
        'chg-oui': () => { const f = form(sel.split(':')[1]), avant = copie(), {s: x, m} = chg; f.sm[x] = m; promosDe(f).filter((p) => p.s === x && !p.exc).forEach((p) => { p.m = m; }); chg = null; noter(`Semestre ${x} : maquette ${maq(m).an}, pour ses promotions aussi.`, avant); dessiner(`[data-sm="${x}"]`); },
        comme: () => { const f = form(sel.split(':')[1]), avant = copie(); Object.entries(f.avant).forEach(([x, m]) => { f.sm[x] = f.sm[x] || m; }); brouillon = null; noter(`Choix de ${debut() - 1}-${debut()} repris. Changez les semestres où une autre maquette s'applique.`, avant); dessiner('[data-sm]'); },
        rester: () => { attente = null; $('quitter').hidden = true; document.querySelector('.en-panneau input, .en-panneau select')?.focus(); }, partir: () => { sale = false; $('quitter').hidden = true; choisir(attente); },
        defaire: () => { if (!defait) return; D = defait; defait = null; msg = ''; choix.clear(); dessiner(general ? '#titre' : '#d-titre'); $('annonce').textContent = 'Annulé'; }, effacer: () => { filtre = {texte: '', form: '', sem: '', inc: false}; document.querySelectorAll('[data-f]').forEach((c) => { if (c.type === 'checkbox') c.checked = false; else c.value = ''; }); dessiner('[data-f]'); },
    };
    racine.addEventListener('click', (ev) => {
        const b = ev.target.closest('button, a[href="#"], input[data-a], [data-choix], [data-lot]'); if (!b) return; const d = b.dataset; if (b.matches('a[href="#"]')) ev.preventDefault();
        if (d.a) ACTIONS[d.a]?.();
        else if (d.n) choisir(d.n, b.closest('#arbre') ? {} : {focus: '#d-titre'});
        else if (d.plie) { ouverts.has(d.plie) ? ouverts.delete(d.plie) : ouverts.add(d.plie); arbre(); document.querySelector(`[data-plie="${d.plie}"]`).focus(); }
        else if (d.choix) { const id = Number(d.choix); choix.has(id) ? choix.delete(id) : choix.add(id); dessiner(`[data-choix="${id}"]`); }
        else if (d.lot !== undefined) { const l = d.lot.split(',').filter(Boolean).map(Number), n = l.every((i) => choix.has(i)); l.forEach((i) => n ? choix.delete(i) : choix.add(i)); dessiner(`[data-lot="${d.lot}"]`); }
        else if (d.creer) { const [, id] = sel.split(':'); sel = `s:${id}:${d.creer}`; parents(sel).forEach((x) => ouverts.add(x)); ouvrir('depuis', '#f-depuis [data-b]'); }
        else if (d.menu) { const m = d.menu.startsWith('a:') ? d.menu : Number(d.menu); menu = menu === m ? null : m; dessiner(`[data-menu="${d.menu}"]`); }
        else if (d.etat) { const avant = copie(), l = D.promos.filter((p) => choix.has(p.id)), ch = l.filter((p) => p.etat !== d.etat), deja = l.length - ch.length; ch.forEach((p) => { p.etat = d.etat; p.le = '23/12'; }); choix.clear(); noter(`${ch.length ? `${pl(ch.length, 'promotion', 'promotions')} ${d.etat}${ch.length > 1 ? 's' : ''} à la modification` : 'Rien à changer'}${deja ? `, ${deja} l'${deja > 1 ? 'étaient' : 'était'} déjà` : ''}.${d.etat === 'fermée' ? ' Les enseignants n\'y modifient plus leurs modules ; vous, si.' : ''}`, ch.length ? avant : null); dessiner('[data-lot]'); }
        else if (d.x) { const p = pro(d.x), avant = copie(); D.promos = D.promos.filter((y) => y !== p); choix.delete(p.id); menu = null; noter(`${esc(p.nom)} : supprimée, avec ses groupes.`, avant); dessiner(general ? '#titre' : '#d-titre'); }
        else if (d.arch) { const avant = copie(), x = lieu(d.arch); x.arch = true; menu = null; noter(`${esc(x.nom)} : archivé.`, avant); sel = comp(d.arch) ? depart() : `c:${D.comps.find((c) => c.depts.includes(x)).id}`; if (!existeN(sel) || lieu(sel.split(':')[1]).arch) archives = true; dessiner('#d-titre'); }
        else if (d.desarch) { lieu(d.desarch).arch = false; noter(`${esc(lieu(d.desarch).nom)} : désarchivé.`); dessiner('#d-titre'); }
    });
    racine.addEventListener('change', (ev) => {
        const t = ev.target, d = t.dataset;
        if (d.f && t.type !== 'search') { filtre[d.f] = t.type === 'checkbox' ? t.checked : t.value; choix.clear(); dessiner(); }
        if (d.p) { const [k, id] = d.p.split('|'), p = pro(id), v = t.value.trim(); if (k === 'eff' && !/^\d+$/.test(v)) { t.value = p.eff; noter(`<span class="en-err">« ${esc(v)} » refusé : l'effectif est un nombre entier. Valeur précédente gardée.</span>`); $('message').hidden = false; $('message').innerHTML = msg; return; } p[k] = k === 'eff' ? Number(v) : v; noter(''); $('message').hidden = true; t.classList.toggle('en-manque', k === 'hp' && !v); document.querySelector(`[data-manque="${id}"]`).innerHTML = texteManque(p); if (!general) arbre(); }
        if (d.b) { const [k, i] = d.b.split('|'), x = brouillon[i]; x[k] = k === 'pris' ? t.checked : t.value; if (t.hasAttribute('aria-invalid')) erreurLigne(i, k, ''); resume(); }
        if (t.form?.id === 'f-une' && t.name === 'k') { const o = t.form.elements, x = brouillon.find((y) => y.k === t.value); o.nom.value = x.nom; o.eff.value = x.eff; $('u-g').textContent = `Maquette ${maq(x.m).an}. Groupes créés${N}: ${txtG(x.e.g)}`; $('p-err').innerHTML = ''; }
        if (d.sm) {
            const f = form(sel.split(':')[1]), x = Number(d.sm), v = t.value, touche = promosDe(f).some((p) => p.s === x && !p.exc);
            if (touche) { if (!v) { t.value = f.sm[x]; noter(`Semestre ${x} : il faut une maquette tant qu'il a des promotions.`); dessiner(`[data-sm="${x}"]`); return; } chg = v === f.sm[x] ? null : {s: x, m: v}; dessiner(chg ? '[data-a="chg-non"]' : `[data-sm="${x}"]`); return; }
            const avant = copie(); if (v) f.sm[x] = v; else delete f.sm[x]; if (panneau) brouillon = null; noter(`Semestre ${x} : ${v ? `maquette ${maq(v).an}` : 'maquette à choisir'}.`, avant); dessiner(`[data-sm="${x}"]`);
        }
        if (d.exc) { const p = pro(d.exc), avant = copie(), f = form(p.f); p.exc = !!t.value; p.m = t.value || f.sm[p.s]; noter(`${esc(p.nom)} : suit la maquette ${maq(p.m).an}${p.exc ? ', par exception' : ', comme son semestre'}.${p.modules.length ? ' Ses modules seront rattachés aux éléments correspondants ; ceux sans correspondance seront listés.' : ''}`, avant); dessiner(`[data-menu="${p.id}"]`); }
        if (d.o) { const x = lieu(d.o), v = t.value.trim(); $('e-id').innerHTML = ''; if (!v || nomPris(v, d.o)) { t.setAttribute('aria-invalid', 'true'); return err(v ? `« ${v} » existe déjà. Pas enregistré.` : 'Le nom est obligatoire. Pas enregistré.', '', 'e-id'); } t.removeAttribute('aria-invalid'); x.nom = v; noter(''); $('message').hidden = true; $('d-titre').textContent = v; arbre(); }
        if (d.id) {
            const f = form(sel.split(':')[1]), v = t.value.trim(), avant = copie(), pris = d.id === 'apo' && v && D.forms.find((x) => x !== f && plat(x.apo) === plat(v)); $('e-id').innerHTML = '';
            if (pris || (['nom', 'apo'].includes(d.id) && !v)) { err(pris ? `Code « ${v} » déjà utilisé. Pas enregistré.` : 'Ce champ est obligatoire. Pas enregistré.', pris ? ` ${lienN(`f:${pris.id}`, `Ouvrir ${pris.nom}`)}` : '', 'e-id'); t.setAttribute('aria-invalid', 'true'); return; }
            t.removeAttribute('aria-invalid'); const a = f[d.id]; f[d.id] = v; noter(d.id === 'dept' ? `${esc(f.nom)} : rattachée à ${esc(lieu(v).nom)}. Services et paiements des années passées restent à ${esc(lieu(a).nom)}.` : '', d.id === 'dept' ? avant : null);
            if (d.id === 'dept') { parents(sel).forEach((x) => ouverts.add(x)); dessiner('[data-id="dept"]'); } else { $('message').hidden = true; if (d.id === 'nom') $('d-titre').textContent = v; arbre(); }
        }
    });
    racine.addEventListener('input', (ev) => { const t = ev.target; if (t.closest('.en-panneau')) sale = true; if (t.id === 'cherche') { cherche = t.value; arbre(); } if (t.dataset.f && t.type === 'search') { filtre[t.dataset.f] = t.value; choix.clear(); vueGenerale(); } });
    racine.addEventListener('submit', (ev) => {
        ev.preventDefault(); const o = ev.target, d = new FormData(o), v = (k) => (d.get(k) || '').trim();
        if (o.id === 'f-dep' || o.id === 'f-comp') { const n = v('nom'); if (!n || nomPris(n)) { $('p-err').innerHTML = ''; o.querySelector('[role=alert]').innerHTML = `<p class="en-err">⛔ ${n ? 'Ce nom existe déjà.' : 'Il faut un nom.'}</p>`; o.elements.nom.focus(); return; } const id = 'x' + nid++; sale = false; if (o.id === 'f-dep') comp(sel.split(':')[1]).depts.push({id, nom: n, pers: 0}); else D.comps.push({id, nom: n, depts: []}); choisir(`${o.id === 'f-dep' ? 'd' : 'c'}:${id}`); noter(`${esc(n)} : ajouté.`); dessiner('#d-titre'); }
        if (o.id === 'f-form') {
            const manque = [['nom', 'le libellé'], ['apo', 'le code diplôme']].filter(([k]) => !v(k)); if (manque.length) { err(`Il manque ${manque.map(([, t]) => t).join(' et ')}.`); o.elements[manque[0][0]].focus(); return; }
            const pris = D.forms.find((x) => plat(x.apo) === plat(v('apo'))); if (pris) return err('Ce code diplôme est déjà utilisé.', ` ${lienN(`f:${pris.id}`, `Ouvrir ${pris.nom}`)}`);
            const id = 'f' + nid++; D.forms.push({id, nom: v('nom'), court: v('nom'), type: v('type'), dept: v('dept'), apo: v('apo'), hp: v('hp'), sm: {}, avant: {}}); sale = false; choisir(`f:${id}`); noter(`${esc(v('nom'))} : créée. Il lui faut une maquette pour avoir des promotions.`); dessiner('#d-titre');
        }
        if (o.id === 'f-une') {
            const f = form(sel.split(':')[1]), x = brouillon.find((y) => y.k === v('k')); if (x.existe) return err(`Cette promotion existe déjà en ${annee} : ${x.existe.nom}.`, ` <a href="${esc(racine.dataset.promotion)}">L'ouvrir</a>`);
            if (!v('nom') || !/^\d+$/.test(v('eff'))) { err('Il faut un nom, et un effectif en nombre entier.'); o.elements[v('nom') ? 'eff' : 'nom'].focus(); return; } if (promosDe(f).some((p) => plat(p.nom) === plat(v('nom')))) { err('Ce nom est déjà pris.'); o.elements.nom.focus(); return; }
            const q = promosDe(f).find((p) => croise(p, x)); if (q && !o.dataset.sur) { o.dataset.sur = '1'; err(`Elle recouvre ${q.nom} : une partie des étudiants serait dans deux promotions. Validez de nouveau pour la créer quand même.`); return; }
            const avant = copie(); D.promos.push(promo(f, maq(x.m), x.e, x.s, {nom: v('nom'), eff: Number(v('eff')), hp: v('hp')})); panneau = null; brouillon = null; sale = false; noter(`${esc(v('nom'))} : créée, avec ses groupes.`, avant); dessiner('#d-titre');
        }
    });
    racine.addEventListener('keydown', (ev) => {
        const t = ev.target; if (ev.key === 'Escape' && t.closest('.en-panneau')) return sale && panneau ? null : ACTIONS.fermer();
        // Entrée, flèches haut et bas : même colonne, ligne suivante ou précédente ; Entrée ne crée jamais le lot
        const a = t.dataset?.b ? 'b' : t.dataset?.p ? 'p' : ''; if (!a || t.tagName === 'SELECT' || !['Enter', 'ArrowDown', 'ArrowUp'].includes(ev.key)) return;
        ev.preventDefault(); const k = t.dataset[a].split('|')[0], l = [...document.querySelectorAll(`[data-${a}^="${k}|"]`)], n = l[l.indexOf(t) + (ev.key === 'ArrowUp' ? -1 : 1)]; if (n) { n.focus(); n.select?.(); } else { t.blur(); t.focus(); }
    });

    // ---------- largeur des colonnes : souris, clavier (flèches), double-clic pour revenir ----------
    if (!general) {
        const c = $('cols'), sep = $('sep'), CLE = 'planif-formations-largeur', MIN = 200, max = () => Math.round(c.clientWidth * 0.6), DEF = 290;
        const poser = (w, garder = true) => { w = Math.max(MIN, Math.min(max() || DEF, Math.round(w))); c.style.setProperty('--fo-arbre', `${w}px`); sep.setAttribute('aria-valuenow', w); sep.setAttribute('aria-valuemax', max()); if (garder) try { localStorage.setItem(CLE, w); } catch (e) { /* stockage indisponible */ } };
        const lue = () => { let w = DEF; try { w = Number(localStorage.getItem(CLE)) || DEF; } catch (e) { /* stockage indisponible */ } return w; };
        const w0 = () => $('gauche').getBoundingClientRect().width;
        sep.addEventListener('pointerdown', (ev) => { ev.preventDefault(); sep.setPointerCapture(ev.pointerId); sep.classList.add('actif'); const x = ev.clientX, w = w0(), bouge = (e) => poser(w + e.clientX - x), fin = () => { sep.classList.remove('actif'); sep.removeEventListener('pointermove', bouge); }; sep.addEventListener('pointermove', bouge); sep.addEventListener('pointerup', fin, {once: true}); sep.addEventListener('pointercancel', fin, {once: true}); });
        sep.addEventListener('keydown', (ev) => { const p = {ArrowLeft: w0() - 20, ArrowRight: w0() + 20, Home: MIN, End: max()}[ev.key]; if (p === undefined) return; ev.preventDefault(); poser(p); });
        sep.addEventListener('dblclick', () => poser(DEF)); addEventListener('resize', () => poser(lue(), false)); poser(lue(), false);
        addEventListener('popstate', () => { sale = false; choisir(new URLSearchParams(location.search).get('sel') || depart(), {pousse: false}); });
    }
    // ---------- simuler ----------
    const simu = (o) => { $('simu').hidden = !o; $('simu-btn').setAttribute('aria-expanded', o); };
    $('simu-btn').addEventListener('click', () => { simu($('simu').hidden); if (!$('simu').hidden) $('s-acteur').focus(); });
    $('simu-fermer').addEventListener('click', () => { simu(false); $('simu-btn').focus(); });
    const remettre = () => { panneau = null; chg = null; brouillon = null; sale = false; menu = null; msg = ''; defait = null; choix.clear(); };
    $('s-acteur').addEventListener('change', (e) => { acteur = e.target.value; remettre(); sel = null; ouverts.clear(); filtreForms(); dessiner(); });
    $('s-annee').addEventListener('change', (e) => { annee = e.target.value; donnees(); remettre(); dessiner(); });
    const filtreForms = () => { const x = document.querySelector('[data-f="form"]'); if (x) x.innerHTML = opt(D.forms.filter(visible).map((f) => [f.id, f.nom]), filtre.form = '', 'Toutes'); };
    donnees(); filtreForms();
    if (!general) { const n = new URLSearchParams(location.search).get('sel'); if (n && /^s?f?:?/.test(n) && ['f', 's', 'd', 'c'].includes(n[0]) && existeN(n)) { sel = n; parents(n).forEach((x) => ouverts.add(x)); } }
    dessiner();
})();
