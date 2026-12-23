/* Wireframe « Remplir une maquette » (22/12/2026) : étapes (VET), puis pour chaque étape UE, modules, coefficients et heures ;
   import du fichier de l'université, contrôles et génération. Données fictives, rien n'est enregistré. */
(() => {
    const $ = (id) => document.getElementById(id), N = '\u00a0';
    const esc = (t) => String(t ?? '').replace(/[&<>"]/g, (c) => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
    const pl = (n, un, des) => `${n} ${n > 1 ? des : un}`;
    const nbr = (x) => String(Math.round(x * 100) / 100).replace('.', ',');
    const lire = (v) => { const x = parseFloat(String(v).replace(',', '.')); return Number.isFinite(x) && x >= 0 ? x : 0; };
    const TYPES = ['CM', 'TD', 'TP'], HETD = [1.5, 1, 1];
    const PAS = [['ue', 'UE'], ['modules', 'Modules'], ['coef', 'Coefficients'], ['heures', 'Heures et partage']];

    // ---------- données fictives ----------
    const COMP = ['Réaliser un développement d\'application', 'Optimiser des applications', 'Administrer des systèmes informatiques communicants complexes', 'Gérer des données de l\'information', 'Conduire un projet', 'Collaborer au sein d\'une équipe informatique'];
    const OBL = 'obligatoire', CARACTERE = [OBL, 'optionnel'];
    let nid = 1;
    // module : num, nom, section CNU, coefficients dans l'ordre des UE, heures CM TD TP
    const M = (num, nom, cnu, coef, h, plus) => ({id: nid++, num, nom, code: 'MX' + num.replace(/\W/g, ''), cnu, eval: 'CC intégral', coef: [...coef], h: [...h], type: 'présentiel', com: '', opt: OBL, teds: 'non', perso: 0, g: null, ...plus});
    // voies d'accès proposées d'après la modalité, à corriger si besoin
    const VOIES = [['etudiant', 'étudiants'], ['apprenti', 'apprentis'], ['pro', 'contrats pro'], ['fc', 'autre formation continue']];
    const voies = (mod) => mod === 'initial' ? ['etudiant', 'fc'] : mod === 'alternance' ? ['apprenti', 'pro'] : VOIES.map(([k]) => k);
    const suivi = (nom, mode, h) => ({id: nid++, nom, mode, h});
    // heures de projet : une ligne par semestre et par étape, pas forcément devant les étudiants
    const ENCADR = 'Encadrement pédagogique (projet)';
    function etape(id, nom, parcours, modalite, sems, effectif, comps, g) {
        return {id, nom, parcours, modalite, code: 'MXVET' + id.toUpperCase(), effectif, voies: voies(modalite), g: [...g],
            sem: sems.map((s) => ({s, ue: comps.map((c) => ({nom: `${s}.${c} ${COMP[c - 1]}`, code: `MXUE${s}${c}`, ects: 30 / comps.length, opt: OBL})), mod: [], hors: [suivi(ENCADR, 'forfait', 0)]}))};
    }
    // PART : partages entre étapes { s, num, avec: [étapes], types: [0 CM, 1 TD, 2 TP], porte }
    let E = [], PART = [], SEP = [], lecture = false;
    function donnees(vide) {
        nid = 1; E = []; PART = []; SEP = [];
        if (vide) return;
        const tous = [1, 2, 3, 4, 5, 6];
        const b1 = etape('b1', 'BUT 1', '', '', [1, 2], 60, tous, [1, 2, 4]), d2 = etape('d2', 'BUT 2', 'D', '', [3, 4], 26, tous, [1, 1, 2]), a2 = etape('a2', 'BUT 2', 'A', '', [3, 4], 26, tous, [1, 1, 2]);
        const a3 = etape('a3', 'BUT 3', 'A', 'initial', [5, 6], 14, [1, 2, 6], [1, 1, 1]), d3 = etape('d3', 'BUT 3', 'D', 'initial', [5, 6], 14, [1, 5, 6], [1, 1, 1]);
        const a3a = etape('a3a', 'BUT 3', 'A', 'alternance', [5, 6], 14, [1, 2, 6], [1, 1, 1]), d3a = etape('d3a', 'BUT 3', 'D', 'alternance', [5, 6], 14, [1, 5, 6], [1, 1, 1]);
        b1.sem[0].mod = [
            M('R1.01', 'Initiation au développement', '27', [42, 24, 0, 0, 0, 0], [24, 33, 40]), M('R1.02', 'Développement d\'interfaces web', '27', [18, 0, 0, 0, 18, 5], [3, 2, 18]),
            M('R1.03', 'Introduction à l\'architecture des ordinateurs', '27', [0, 16, 24, 0, 0, 0], [9, 10, 4]), M('R1.05', 'Introduction aux bases de données et SQL', '27', [0, 0, 0, 42, 0, 0], [10, 24, 12]),
            M('R1.06', 'Mathématiques discrètes', '26', [0, 20, 0, 18, 0, 0], [4, 34, 0]), M('R1.08', 'Introduction à la gestion des organisations', '06', [0, 0, 0, 0, 42, 15], [6, 21, 0]),
            M('R1.10', 'Anglais technique', '11', [0, 0, 36, 0, 0, 20], [0, 18, 8]), M('R1.11', 'Bases de la communication', '71', [0, 0, 0, 0, 0, 20], [0, 9, 9]),
            M('S1.01', 'Implémentation d\'un besoin client', '27', [40, 0, 0, 0, 0, 0], [0, 4, 3]), M('S1.02', 'Comparaison d\'approches algorithmiques', '27', [0, 40, 0, 0, 0, 0], [0, 6, 4]),
            M('S1.03', 'Installation d\'un poste pour le développement', '27', [0, 0, 40, 0, 0, 0], [0, 4, 6]), M('S1.04', 'Création d\'une base de données', '27', [0, 0, 0, 40, 0, 0], [0, 3, 3]),
            M('S1.05', 'Recueil de besoins', '27', [0, 0, 0, 0, 40, 0], [2, 4, 0]), M('S1.06', 'Découverte de l\'environnement économique', '06', [0, 0, 0, 0, 0, 40], [0, 0, 4])];
        b1.sem[0].hors = [suivi(ENCADR, 'groupe', 40)]; b1.sem[1].hors = [suivi(ENCADR, 'groupe', 40)];
        b1.sem[1].mod = [M('R2.01', 'Développement orienté objets', '27', [60, 40, 0, 0, 0, 0], [12, 18, 27])];
        const s3 = () => [
            M('R3.01', 'Développement web', '27', [20, 10, 10, 20, 0, 0], [5, 3, 24]), M('R3.02', 'Développement efficace', '27', [15, 20, 0, 0, 0, 0], [3, 6, 8]),
            M('R3.04', 'Qualité de développement', '27', [25, 0, 0, 0, 20, 10], [11, 10, 12]), M('R3.05', 'Programmation système', '27', [0, 0, 35, 0, 0, 0], [7, 8, 10]),
            M('R3.07', 'SQL dans un langage de programmation', '27', [0, 0, 0, 30, 0, 0], [6, 10, 12]), M('R3.08', 'Probabilités', '26', [0, 30, 0, 10, 0, 0], [7, 27, 0]),
            M('R3.10', 'Management des systèmes d\'information', '06', [0, 0, 0, 0, 40, 20], [4, 16, 10]), M('R3.12', 'Anglais', '11', [0, 0, 15, 0, 0, 30], [0, 16, 6])];
        d2.sem[0].mod = [...s3(), M('S3.D.01', 'Gestion de projet et développement logiciel', '27', [40, 40, 40, 40, 40, 40], [0, 48, 33])];
        a2.sem[0].mod = [...s3(), M('S3.A.01', 'Développement d\'une application', '27', [40, 40, 40, 40, 40, 40], [0, 48, 33])];
        d2.sem[0].mod[5].type = 'hybride'; d2.sem[0].mod[5].com = '9 h de TD en autonomie, encadrées par l\'enseignant de CM';
        a2.sem[0].mod[4].coef[3] = 25; // total à 95 : à corriger
        [d2, a2].forEach((e) => { e.sem[0].hors = [suivi(ENCADR, 'forfait', 50)]; e.sem[1].hors = [suivi(ENCADR, 'forfait', 25), suivi('Suivi de stage', 'etudiant', 3), suivi('Suivi d\'alternants', 'etudiant', 8)]; });
        ['R3.01', 'R3.02', 'R3.04', 'R3.05', 'R3.07', 'R3.08', 'R3.10'].forEach((n) => { PART.push({s: 3, num: n, avec: ['d2', 'a2'], types: [0], porte: 'd2', code: `MXC${n.replace(/\W/g, '')}`}); });
        a3.sem[0].mod = [
            M('R5.A.05', 'Programmation avancée', '27', [30, 20, 0], [4, 0, 24]), M('R5.A.12', 'Modélisations mathématiques', '26', [0, 40, 0], [2, 27, 0]),
            M('R5.A.08 = R5.D.07', 'Qualité de développement', '27', [30, 0, 0], [5, 8, 10]), M('R5.A.14 = R5.D.12', 'Anglais', '11', [0, 0, 30], [2, 20, 9]),
            M('R5.03', 'Politique de communication', '71', [0, 0, 30], [2, 6, 9]), M('S5.A.01', 'Développement avancé', '27', [40, 40, 40], [9, 32, 14])];
        d3.sem[0].mod = [
            M('R5.D.04', 'Développement pour progiciels', '27', [35, 0, 0], [6, 14, 14]), M('R5.D.11', 'Intégration et performance des SI', '27', [0, 60, 0], [7, 16, 16]),
            M('R5.A.08 = R5.D.07', 'Qualité de développement', '27', [25, 0, 0], [5, 8, 10]), M('R5.A.14 = R5.D.12', 'Anglais', '11', [0, 0, 30], [2, 20, 9]),
            M('R5.03', 'Politique de communication', '71', [0, 0, 30], [2, 6, 9]), M('S5.D.01', 'Adaptation d\'un système d\'information', '27', [40, 40, 40], [9, 32, 14])];
        [a3, d3].forEach((e) => { e.sem[0].hors = [suivi(ENCADR, 'forfait', 60)]; });
        ['R5.A.08 = R5.D.07', 'R5.A.14 = R5.D.12', 'R5.03'].forEach((n) => { PART.push({s: 5, num: n, avec: ['a3', 'd3'], types: /D\.07/.test(n) ? [0, 1] : [0], porte: 'a3'}); });
        b1.sem[0].mod.at(-1).teds = 'oui'; [a3, d3].forEach((e) => { e.sem[0].mod.find((m) => m.num === 'R5.03').teds = 'oui'; });
        E = [b1, d2, a2, a3, d3, a3a, d3a];
        E.forEach((e) => e.sem.forEach((s) => s.mod.forEach((m) => { if (m.num[0] === 'S') m.perso = 10; })));
    }

    // ---------- calculs ----------
    const nomE = (e) => [e.nom, e.parcours && `parcours ${e.parcours}`, e.modalite].filter(Boolean).join(' ');
    const parId = (id) => E.find((e) => e.id === id);
    const part = (e, s, m) => PART.find((p) => p.s === s.s && p.num === m.num && p.avec.includes(e.id));
    // type d'heures porté ailleurs : renvoie l'étape qui porte, sinon null
    const portePar = (e, s, m, i) => { const p = part(e, s, m); return p && p.porte !== e.id && p.types.includes(i) ? parId(p.porte) : null; };
    const jumeau = (e, s, m) => { const o = e?.sem.find((x) => x.s === s.s); return o?.mod.find((x) => x.num === m.num); };
    const heure = (e, s, m, i) => { const p = portePar(e, s, m, i); return p ? (jumeau(p, s, m)?.h[i] ?? 0) : m.h[i]; };
    const groupe = (e, m, i) => (m.g ? m.g[i] : null) ?? e.g[i];
    const hetd = (e, s, m) => TYPES.reduce((t, _, i) => t + (portePar(e, s, m, i) ? 0 : m.h[i] * groupe(e, m, i) * HETD[i]), 0);
    const hetdHors = (e, x) => x.h * (x.mode === 'etudiant' ? e.effectif : x.mode === 'groupe' ? e.g[1] : 1);
    const somme = (s, k) => s.mod.reduce((t, m) => t + (m.coef[k] || 0), 0);
    // mutualisé d'après le numéro : deux numéros de parcours, ou aucun
    const parNumero = (num) => /=/.test(num) || /^[RSP]\d\.\d/.test(num);
    // étapes de la même année qui ont ce module, quelle que soit leur modalité
    const voisines = (e, s, m) => E.filter((x) => x !== e && x.nom === e.nom && jumeau(x, s, m));
    const court = (x) => [x.parcours && `parcours ${x.parcours}`, x.modalite].filter(Boolean).join(' ') || x.nom;
    const soeurs = (e) => E.filter((x) => x !== e && x.nom === e.nom && x.modalite === e.modalite && x.parcours !== e.parcours);

    // contrôles, par étape, semestre et pas : « bloquant » (à corriger), « remplir » (pas encore saisi), « attention » (à vérifier, n'empêche rien)
    const NIV = {bloquant: ['à corriger', '⛔', 'bloquant'], remplir: ['à remplir', '○', 'neutre'], attention: ['à vérifier', '⚠', 'attention'], ok: ['complet', '✓', 'succes']};
    const sep = (e, s, m) => SEP.includes([e.nom, e.modalite, s.s, m.num].join('|'));
    function controles(e) {
        const r = [], add = (s, pas, niv, txt, k) => r.push({e, s: s.s, pas, niv, txt, k});
        e.sem.forEach((s) => {
            const ects = s.ue.reduce((t, u) => t + u.ects, 0);
            if (!s.ue.length) add(s, 'ue', 'remplir', 'aucune UE');
            else if (Math.abs(ects - 30) > 0.01) add(s, 'ue', 'bloquant', `les ECTS du semestre font ${nbr(ects)}, pas 30`, 'ects|0');
            s.ue.forEach((u, k) => { if (!u.nom) add(s, 'ue', 'remplir', `libellé de l'UE ${k + 1}`, `un|${k}`); if (!u.code) add(s, 'ue', 'remplir', `code de l'UE ${u.nom.split(' ')[0] || k + 1}`, `uc|${k}`); });
            if (!s.mod.length) { ['modules', 'coef', 'heures'].forEach((p) => add(s, p, 'remplir', 'aucun module')); return; }
            s.hors.filter((x) => !x.h).forEach((x) => add(s, 'modules', 'remplir', `heures de « ${x.nom || 'suivi sans nom'} »`, `hh|${x.id}`));
            const tot = s.ue.map((_, k) => somme(s, k));
            s.ue.forEach((u, k) => { if (Math.abs(tot[k] - 100) > 0.01) add(s, 'coef', tot[k] ? 'bloquant' : 'remplir', tot[k] ? `UE ${u.nom.split(' ')[0]} : les coefficients font ${nbr(tot[k])}, pas 100` : `UE ${u.nom.split(' ')[0]}`, `c|${s.mod[0].id}|${k}`); });
            s.mod.forEach((m) => {
                const p = part(e, s, m), ailleurs = p && TYPES.every((_, i) => !m.h[i] || portePar(e, s, m, i));
                if (s.mod.some((x) => x !== m && x.num === m.num)) add(s, 'modules', 'bloquant', `${m.num} figure deux fois`, `mn|${m.id}`);
                if (!m.nom) add(s, 'modules', 'remplir', `libellé de ${m.num}`, `ml|${m.id}`);
                if (!m.code) add(s, 'modules', 'remplir', `code Apogée de ${m.num}`, `mc|${m.id}`);
                if (!m.cnu) add(s, 'modules', ailleurs ? 'attention' : 'remplir', ailleurs ? `${m.num} : section CNU absente (facultative, le module est porté par ${nomE(parId(p.porte))})` : `section CNU de ${m.num}`, `cnu|${m.id}`);
                if (!m.coef.some(Boolean) && tot.every((t) => Math.abs(t - 100) < 0.01)) add(s, 'coef', 'attention', `${m.num} ne compte dans aucune UE`, `c|${m.id}|0`);
                if (!TYPES.some((_, i) => heure(e, s, m, i))) add(s, 'heures', 'remplir', `heures de ${m.num}`, `h|${m.id}|0`);
                TYPES.forEach((t, i) => { if (m.h[i] && !portePar(e, s, m, i) && !groupe(e, m, i)) add(s, 'heures', 'bloquant', `${m.num} : ${nbr(m.h[i])} h de ${t} sans groupe, comptées pour 0`, `g|${m.id}|${i}`); });
                if (!p && !sep(e, s, m) && parNumero(m.num) && soeurs(e).some((x) => jumeau(x, s, m))) add(s, 'heures', 'bloquant', `${m.num} : commun aux parcours d'après son numéro ; le partager ou le garder séparé`, `p|${m.id}`);
            });
        });
        return r;
    }
    const pasVide = (e, pas, ss = e.sem) => !ss.some((s) => (pas === 'ue' ? s.ue : s.mod).length);
    const compte = (c) => ['bloquant', 'remplir', 'attention'].map((n) => [n, c.filter((x) => x.niv === n).length]).filter(([, n]) => n);
    // état d'un pas (toute l'étape ou un seul semestre), ou d'un semestre entier si pas est nul
    function etatPas(e, pas, un) {
        const c = controles(e).filter((x) => (!pas || x.pas === pas) && (!un || x.s === un.s)), [[niv, n] = ['ok', 0]] = compte(c);
        const court = niv === 'remplir' && pas && pasVide(e, pas, un ? [un] : e.sem) ? 'à faire' : niv === 'ok' ? 'complet' : `${n} ${NIV[niv][0]}`;
        return {t: court, n, niv, c: NIV[niv][2], i: NIV[niv][1], fini: !['bloquant', 'remplir'].includes(niv)};
    }
    // semestre à ouvrir : le premier où il reste quelque chose à faire pour ce pas
    const semA = (e, pas) => Math.max(0, e.sem.findIndex((s) => !etatPas(e, pas, s).fini));

    // ---------- navigation : étapes › une étape, un semestre, un pas › vérifier ; import ----------
    let vue = 'etapes', eid = null, sem = 0, pas = 'ue', ouvert = null, detail = false, retrait = null, defait = null;
    const etapeC = () => parId(eid), semC = () => etapeC().sem[sem];
    function aller(v, o = {}, focus) { vue = v; if (o.e) eid = o.e; if ('sem' in o) sem = o.sem; if (o.pas) pas = o.pas; ouvert = null; retrait = null; detail = false; dessiner(); window.scrollTo(0, 0); if (focus) (document.querySelector(`[data-k="${focus}"]`) || $('titre')).focus(); else $('titre').focus(); }
    const ro = () => lecture ? ' disabled' : '';
    const champ = (k, v, cl, aria, plus = '') => `<input type="text" class="${cl}" data-k="${k}" value="${esc(v)}" aria-label="${esc(aria)}"${ro()}${plus}>`;
    const num = (k, v, aria, plus) => champ(k, v ? nbr(v) : '', 'mq-n', aria, ' inputmode="decimal"' + (plus || ''));
    const pastille = (x) => `<span class="pm-pastille ${x.c}"><span aria-hidden="true">${x.i}</span> ${x.t}</span>`;

    function vueEtapes() {
        if (!E.length) return `<section class="mq-carte mq-vide"><h2>Comment voulez-vous remplir cette maquette${N}?</h2>
            <div class="mq-choix"><button type="button" class="mq-option" data-a="import"><strong>Importer le fichier Excel de l'université</strong><span>Le fichier de l'an dernier, ou celui que vous avez déjà commencé. Tout reste modifiable ensuite.</span></button>
            <button type="button" class="mq-option" data-a="ajout"${ro()}><strong>Saisir ici</strong><span>Vous listez d'abord les étapes (BUT 1, BUT 2 parcours A…), puis vous remplissez chacune.</span></button></div>${ouvert === 'ajout' ? formEtape() : ''}</section>`;
        const suite = E.map((e) => { const p = PAS.find(([k]) => !etatPas(e, k).fini); return p ? [e, p[0]] : null; }).find(Boolean);
        return `<section class="mq-carte"><div class="mq-tete"><h2>Étapes de la maquette</h2><span class="pm-discret">Une étape (VET) est un onglet du fichier de l'université${N}: une année, un parcours et, si besoin, une modalité.</span></div>
            <div class="mq-defile"><table class="mq-table"><thead><tr><th scope="col">Étape</th><th scope="col">Code</th><th scope="col" class="mq-d">Effectif prévu</th>${PAS.map(([, l], i) => `<th scope="col">${i + 1}. ${l}</th>`).join('')}<th scope="col" class="mq-d">HeTD portées</th><th scope="col"><span class="pm-sr">Actions</span></th></tr></thead><tbody>
            ${E.map((e) => `<tr><th scope="row"><button type="button" class="pm-lien mq-fort" data-e="${e.id}" data-p="ue">${esc(nomE(e))}</button></th><td><code>${esc(e.code)}</code></td><td class="mq-d">${num(`eff|${e.id}`, e.effectif, `Effectif prévu, ${nomE(e)}`)}</td>
                ${PAS.map(([k, l]) => { const x = etatPas(e, k); return `<td><button type="button" class="mq-pas" data-e="${e.id}" data-p="${k}" data-sem="${semA(e, k)}" aria-label="${esc(`${l}, ${nomE(e)} : ${x.t}`)}">${pastille(x)}</button></td>`; }).join('')}
                <td class="mq-d">${nbr(totalE(e))}</td><td>${lecture ? '' : `<span class="mq-act">${pasVide(e, 'modules') ? copier(e) : ''}<button type="button" class="pm-btn pm-petit" data-mod="${e.id}" aria-expanded="${ouvert === e.id}" aria-label="${esc(`Modifier ${nomE(e)}`)}">Modifier</button><button type="button" class="pm-btn pm-petit" data-xl="${e.id}" aria-label="${esc(`Fichier Excel de ${nomE(e)}`)}">Excel…</button></span>`}</td></tr>${ouvert === e.id ? `<tr><td colspan="9">${formEtape(e)}</td></tr>` : ''}`).join('')}
            </tbody><tfoot><tr><th scope="row" colspan="7">Total de la maquette</th><td class="mq-d"><strong>${nbr(E.reduce((t, e) => t + totalE(e), 0))}</strong></td><td></td></tr></tfoot></table></div>
            <div class="mq-bas"><button type="button" class="pm-btn" data-a="ajout"${ro()}>+ Ajouter une étape</button>${suite && !lecture ? `<button type="button" class="pm-btn pm-principal mq-fin" data-e="${suite[0].id}" data-p="${suite[1]}" data-sem="${semA(...suite)}">Continuer${N}: ${esc(nomE(suite[0]))}, semestre ${suite[0].sem[semA(...suite)].s}, ${PAS.find(([k]) => k === suite[1])[1]} →</button>` : ''}</div>
            ${ouvert === 'ajout' ? formEtape() : ''}</section>`;
    }
    const totalE = (e) => e.sem.reduce((t, s) => t + s.mod.reduce((u, m) => u + hetd(e, s, m), 0) + s.hors.reduce((u, x) => u + hetdHors(e, x), 0), 0);
    function copier(e) {
        const src = E.filter((x) => x.nom === e.nom && !pasVide(x, 'modules')).sort((a, b) => (b.parcours === e.parcours) - (a.parcours === e.parcours));
        return src.length ? `<button type="button" class="pm-btn pm-petit" data-copie="${e.id}|${src[0].id}" aria-label="${esc(`Copier ${nomE(src[0])} dans ${nomE(e)}`)}">Copier «${N}${esc(court(src[0]).replace('parcours ', ''))}${N}»</button>` : '';
    }
    const opt = (l, v) => l.map(([k, t]) => `<option value="${k}"${k === v ? ' selected' : ''}>${t}</option>`).join('');
    const formEtape = (e) => `<form class="mq-form" id="f-etape" data-id="${e?.id || ''}" aria-label="${e ? esc(`Modifier ${nomE(e)}`) : 'Ajouter une étape'}">${e ? `<strong>${e.nom}</strong>` : `<label>Année <select name="nom">${opt([['BUT 1', 'BUT 1'], ['BUT 2', 'BUT 2'], ['BUT 3', 'BUT 3']])}</select></label>`}<label>Parcours <input name="parcours" size="4" placeholder="aucun" value="${esc(e?.parcours)}"></label><label>Modalité <select name="modalite">${opt([['', 'commune'], ['initial', 'initial'], ['alternance', 'alternance']], e?.modalite)}</select></label><label>Code Apogée <input name="code" size="12" value="${esc(e?.code)}"></label><fieldset class="mq-ligne"><legend>Voies d'accès</legend>${VOIES.map(([k, t]) => `<label><input type="checkbox" name="voie" value="${k}"${(e ? e.voies : voies('')).includes(k) ? ' checked' : ''}> ${t}</label>`).join('')}</fieldset>${e ? '' : '<label>Effectif <input name="effectif" size="4" inputmode="numeric"></label>'}<button type="submit" class="pm-btn pm-principal">${e ? 'Valider' : 'Ajouter'}</button><button type="button" class="pm-btn" data-a="annuler">Annuler</button>${e ? `<span class="mq-fin">${suppr(`etape|${e.id}`, `Retirer ${nomE(e)}`, 'Retirer l\'étape')}</span>` : ''}<span class="mq-err" role="alert"></span></form>`;

    function vueEtape() {
        const e = etapeC(), s = semC(), i = PAS.findIndex(([k]) => k === pas), ie = E.indexOf(e);
        const suivant = i < 3 ? `<button type="button" class="pm-btn pm-principal" data-e="${e.id}" data-p="${PAS[i + 1][0]}">${i + 2}. ${PAS[i + 1][1]} →</button>`
            : sem === 0 ? `<button type="button" class="pm-btn pm-principal" data-e="${e.id}" data-p="ue" data-sem="1">Semestre ${e.sem[1].s} →</button>`
            : E[ie + 1] ? `<button type="button" class="pm-btn pm-principal" data-e="${E[ie + 1].id}" data-p="ue">Étape suivante${N}: ${esc(nomE(E[ie + 1]))} →</button>` : '<button type="button" class="pm-btn pm-principal" data-a="verifier">Vérifier et générer →</button>';
        const prec = i > 0 ? `<button type="button" class="pm-btn" data-e="${e.id}" data-p="${PAS[i - 1][0]}">← ${i}. ${PAS[i - 1][1]}</button>` : '<button type="button" class="pm-btn" data-a="etapes">← Toutes les étapes</button>';
        const c = controles(e).filter((x) => x.pas === pas && x.s === s.s);
        return `<div class="mq-nav"><div class="lm-bascule" role="group" aria-label="Semestre">${e.sem.map((x, k) => `<button type="button" aria-pressed="${k === sem}" data-e="${e.id}" data-p="${pas}" data-sem="${k}">Semestre ${x.s} ${ico(etatPas(e, null, x))}</button>`).join('')}</div>
            <ol class="mq-etapes" aria-label="Remplir ${esc(nomE(e))}, semestre ${s.s}">${PAS.map(([k, l], n) => { const x = etatPas(e, k, s); return `<li><button type="button" data-e="${e.id}" data-p="${k}"${k === pas ? ' aria-current="step"' : ''}><span class="mq-num">${n + 1}</span> ${l} ${ico(x)}</button></li>`; }).join('')}</ol></div>
            <section class="mq-carte"><h2 class="pm-sr">${PAS[i][1]} du semestre ${s.s}</h2><div class="mq-tete"><span class="pm-discret">${AIDE[pas]}</span><span class="mq-fin">${c.length ? `<button type="button" class="mq-resume" data-a="detail" aria-expanded="${detail}" aria-controls="alertes">${compte(c).map(([k, n]) => `<span class="mq-ico ${NIV[k][2]}"><span aria-hidden="true">${NIV[k][1]}</span> ${n} ${NIV[k][0]}</span>`).join(' ')} <span class="mq-voir">${detail ? 'Masquer' : 'Voir'}</span></button>` : `<span class="mq-ok">✓ complet</span>`}</span></div>
            <ul class="mq-alertes" id="alertes"${detail && c.length ? '' : ' hidden'}>${c.map((x) => `<li><span class="mq-ico ${NIV[x.niv][2]}" aria-hidden="true">${NIV[x.niv][1]}</span> ${x.k ? `<button type="button" class="pm-lien" data-f="${x.k}">${txt(x)}</button>` : txt(x)}</li>`).join('')}</ul>${({ue: pasUE, modules: pasModules, coef: pasCoef, heures: pasHeures})[pas](e, s)}
            <div class="mq-bas">${prec}<span class="mq-fin">${suivant}</span></div></section>`;
    }
    const ico = (x) => `<span class="mq-ico ${x.c}" aria-hidden="true">${x.i}${x.n ? ` ${x.n}` : ''}</span><span class="pm-sr">, ${x.t}</span>`;
    const AIDE = {ue: 'Une UE par compétence. Le total doit faire 30 ECTS.', modules: `Chaque module est saisi une seule fois, même s'il compte dans plusieurs UE.`,
        coef: `Une case vide${N}: le module ne compte pas dans cette UE. Chaque UE doit faire 100.`, heures: 'Heures par étudiant. Le nombre de groupes est celui de l\'étape, sauf si vous le changez pour un module.'};
    const maj = (t) => t.charAt(0).toUpperCase() + t.slice(1), esp = (t) => esc(t).replace(/ ([:;?!»])/g, N + '$1').replace(/« /g, '«' + N);
    const txt = (x) => esp(maj(x.niv === 'remplir' ? `à remplir : ${x.txt}` : x.txt));
    // retrait : direct si rien n'est perdu, sinon confirmation sur place ; toujours annulable
    const suppr = (k, aria, lib) => lecture ? '' : retrait?.k === k ? `<span class="mq-confirme" role="group" aria-label="${esc(aria)}">${esp(retrait.t)} ${retrait.non ? '' : `<button type="button" class="pm-btn pm-petit pm-danger" data-oui="${k}">Retirer</button>`}<button type="button" class="pm-btn pm-petit" data-a="garder">${retrait.non ? 'Fermer' : 'Annuler'}</button></span>`
        : `<button type="button" class="pm-btn pm-petit${lib ? '' : ' pm-leger'}" data-x="${k}" aria-label="${esc(aria)}" title="${esc(aria)}">${lib || '×'}</button>`;

    const caractere = (k, v, nom) => `<select data-k="${k}" aria-label="${esc(`Obligatoire ou optionnel, ${nom}`)}"${ro()}>${CARACTERE.map((x) => `<option${x === v ? ' selected' : ''}>${x}</option>`).join('')}</select>`;
    const pasUE = (e, s) => `<div class="mq-defile"><table class="mq-table"><thead><tr><th scope="col">UE</th><th scope="col">Code Apogée</th><th scope="col">Caractère</th><th scope="col" class="mq-d">ECTS</th><th scope="col"><span class="pm-sr">Retirer</span></th></tr></thead><tbody>
        ${s.ue.map((u, k) => `<tr><td>${champ(`un|${k}`, u.nom, 'mq-l', `Libellé de l'UE ${k + 1}`)}</td><td>${champ(`uc|${k}`, u.code, 'mq-c', `Code, ${u.nom}`)}</td><td>${caractere(`uo|${k}`, u.opt, u.nom)}</td><td class="mq-d">${num(`ects|${k}`, u.ects, `ECTS, ${u.nom}`)}</td><td>${suppr(`ue|${k}`, `Retirer ${u.nom}`)}</td></tr>`).join('')}
        </tbody><tfoot><tr><th scope="row" colspan="3">Total</th><td class="mq-d">${total(s.ue.reduce((t, u) => t + u.ects, 0), 30)}</td><td></td></tr></tfoot></table></div>${lecture ? '' : '<button type="button" class="pm-btn" data-a="ue+">+ Ajouter une UE</button>'}`;
    const total = (t, but) => Math.abs(t - but) < 0.01 ? `<span class="mq-ok">✓ ${nbr(t)}</span>` : `<span class="mq-ko">⛔ ${nbr(t)} / ${but}</span>`;

    const CNU = {'06': 'Sciences de gestion', '11': 'Études anglophones', '26': 'Mathématiques appliquées', '27': 'Informatique', '71': 'Information et communication'};
    const pasModules = (e, s) => `<div class="mq-defile"><table class="mq-table mq-modules"><thead><tr><th scope="col">Numéro</th><th scope="col">Libellé</th><th scope="col">Code Apogée</th><th scope="col">Caractère</th><th scope="col"><abbr title="Le cours compte pour l'obligation légale d'enseignement TEDS">TEDS</abbr></th><th scope="col">Section CNU</th><th scope="col">Évaluation</th><th scope="col">Enseignement</th><th scope="col">Commentaire</th><th scope="col"><span class="pm-sr">Retirer</span></th></tr></thead><tbody>
        ${s.mod.map((m) => `<tr><td>${champ(`mn|${m.id}`, m.num, 'mq-num', `Numéro, ${m.nom}`)}</td><td>${champ(`ml|${m.id}`, m.nom, 'mq-l', `Libellé, ${m.num}`)}</td><td>${champ(`mc|${m.id}`, m.code, 'mq-c', `Code Apogée, ${m.num}`)}</td><td>${caractere(`mo|${m.id}`, m.opt, m.num)}</td><td class="mq-teds"><label><input type="checkbox" data-k="te|${m.id}"${m.teds === 'oui' ? ' checked' : ''}${ro()}><span class="pm-sr">Compte pour l'obligation TEDS, ${esc(m.num)}</span></label></td>
        <td><select data-k="cnu|${m.id}" aria-label="Section CNU, ${esc(m.num)}"${ro()}><option value="">à choisir</option>${Object.entries(CNU).map(([k, v]) => `<option value="${k}"${k === m.cnu ? ' selected' : ''}>${k} ${v}</option>`).join('')}</select></td>
        <td><select data-k="ev|${m.id}" aria-label="Évaluation, ${esc(m.num)}"${ro()}>${['CC intégral', 'Rapport et soutenance', 'Examen terminal'].map((v) => `<option${v === m.eval ? ' selected' : ''}>${v}</option>`).join('')}</select></td>
        <td><select data-k="ty|${m.id}" aria-label="Type d'enseignement, ${esc(m.num)}"${ro()}>${['présentiel', 'distanciel', 'hybride'].map((v) => `<option${v === m.type ? ' selected' : ''}>${v}</option>`).join('')}</select></td><td>${champ(`co|${m.id}`, m.com, 'mq-com', `Commentaire, ${m.num}`, ` title="${esc(m.com)}"`)}</td><td>${suppr(`mod|${m.id}`, `Retirer ${m.num}`)}</td></tr>`).join('') || '<tr><td colspan="10" class="pm-discret">Aucun module pour ce semestre.</td></tr>'}
        </tbody></table></div>${lecture ? '' : '<button type="button" class="pm-btn" data-a="mod+">+ Ajouter un module</button>'}
        <h3>Hors UE${N}: encadrement pédagogique (heures de projet) et suivis</h3><div class="mq-defile"><table class="mq-table"><thead><tr><th scope="col">Libellé</th><th scope="col">Calcul</th><th scope="col" class="mq-d">Heures</th><th scope="col" class="mq-d">HeTD</th><th scope="col"><span class="pm-sr">Retirer</span></th></tr></thead><tbody>
        ${s.hors.map((x) => `<tr><td>${champ(`hl|${x.id}`, x.nom, 'mq-l', 'Libellé')}</td><td><select data-k="hm|${x.id}" aria-label="Calcul, ${esc(x.nom)}"${ro()}>${[['forfait', 'forfait'], ['groupe', 'par groupe'], ['etudiant', 'par étudiant']].map(([k, v]) => `<option value="${k}"${k === x.mode ? ' selected' : ''}>${v}</option>`).join('')}</select></td><td class="mq-d">${num(`hh|${x.id}`, x.h, `Heures, ${x.nom}`)}</td><td class="mq-d">${nbr(hetdHors(e, x))}${x.mode === 'etudiant' ? ` <span class="pm-discret">× ${e.effectif} étudiants</span>` : ''}</td><td>${suppr(`hors|${x.id}`, `Retirer ${x.nom}`)}</td></tr>`).join('') || '<tr><td colspan="5" class="pm-discret">Aucun.</td></tr>'}
        </tbody></table></div>${lecture ? '' : '<button type="button" class="pm-btn" data-a="hors+">+ Ajouter un suivi</button>'}`;

    const vides = (e) => `<p class="mq-info">Ce semestre n'a pas encore de module. <button type="button" class="pm-lien" data-e="${e.id}" data-p="modules">Saisir les modules</button></p>`;
    const pasCoef = (e, s) => !s.mod.length ? vides(e) : `<div class="mq-defile mq-fige"><table class="mq-table mq-mat"><thead><tr><th scope="col">Module</th>${s.ue.map((u) => `<th scope="col" title="${esc(u.nom)}"><span class="mq-uen">UE ${esc(u.nom.split(' ')[0])}</span><span class="mq-uel">${esc(u.nom.split(' ').slice(1).join(' '))}</span></th>`).join('')}</tr></thead><tbody>
        ${s.mod.map((m) => `<tr><th scope="row"><span class="mq-code">${esc(m.num)}</span> ${esc(m.nom)}</th>${s.ue.map((u, k) => `<td>${num(`c|${m.id}|${k}`, m.coef[k], `Coefficient, ${m.num}, UE ${u.nom.split(' ')[0]}`)}</td>`).join('')}</tr>`).join('')}
        </tbody><tfoot><tr><th scope="row">Total</th>${s.ue.map((u, k) => `<td class="mq-d">${total(somme(s, k), 100)}</td>`).join('')}</tr></tfoot></table></div>`;

    function pasHeures(e, s) {
        if (!s.mod.length) return vides(e);
        const lignes = s.mod.map((m) => {
            const p = part(e, s, m);
            const cases = TYPES.map((t, i) => { const o = portePar(e, s, m, i);
                return o ? `<td class="mq-porte mq-d mq-type" title="Heures saisies dans ${esc(nomE(o))}">${nbr(heure(e, s, m, i))}</td><td class="mq-porte" title="Portées par ${esc(nomE(o))}"><span aria-hidden="true">→ ${esc(o.parcours || o.nom)}</span><span class="pm-sr">portées par ${esc(nomE(o))}</span></td>`
                    : `<td class="mq-d mq-type">${num(`h|${m.id}|${i}`, m.h[i], `Heures de ${t}, ${m.num}`)}</td><td class="mq-g mq-d">${champ(`g|${m.id}|${i}`, m.g?.[i] ?? '', m.g?.[i] != null ? 'mq-n mq-propre' : 'mq-n', `Groupes de ${t}, ${m.num} (vide : ${e.g[i]}, comme l'étape)`, ` inputmode="numeric" placeholder="${e.g[i]}"`)}</td>`; }).join('');
            const autres = p && p.avec.filter((x) => x !== e.id).map((x) => court(parId(x))).join(', '), types = p && p.types.map((i) => TYPES[i]).join(' et ');
            const lib = !p ? 'propre à cette étape' : p.porte === e.id ? `${types} porté${p.types.length > 1 ? 's' : ''} ici, aussi pour ${autres}` : `${types} porté${p.types.length > 1 ? 's' : ''} par ${court(parId(p.porte))}`;
            const sel = voisines(e, s, m).length && !lecture ? `<button type="button" class="pm-lien" data-part="${m.id}" aria-expanded="${ouvert === m.id}" aria-label="${esc(`Partage, ${m.num} : ${lib}`)}" data-k="p|${m.id}">${esc(lib)}</button>` : `<span class="pm-discret">${esc(lib)}</span>`;
            return `<tr><th scope="row"><span class="mq-code">${esc(m.num)}</span> ${esc(m.nom)}</th>${cases}<td class="mq-d mq-type">${num(`x|${m.id}`, m.perso, `Heures de travail personnel, ${m.num}`)}</td><td class="mq-type">${sel}</td><td class="mq-d">${nbr(hetd(e, s, m))}${compteDans(e, s, m)}</td></tr>${ouvert === m.id ? `<tr><td colspan="10">${formModule(e, s, m)}</td></tr>` : ''}`;
        }).join('');
        return `<div class="mq-groupes"><strong>Groupes de l'étape</strong> ${TYPES.map((t, i) => `<label>${t} ${num(`eg|${i}`, e.g[i], `Groupes de ${t} de l'étape`)}</label>`).join('')}
            ${soeurs(e).length && !lecture ? '<button type="button" class="pm-btn" data-a="partager">Partager d\'après les numéros…</button>' : ''}</div>${ouvert === 'partager' ? formPartage(e, s) : ''}
            <div class="mq-defile mq-fige"><table class="mq-table mq-heures"><thead><tr><th scope="col" rowspan="2">Module</th>${TYPES.map((t) => `<th scope="colgroup" colspan="2">${t}</th>`).join('')}<th scope="col" rowspan="2" class="mq-d mq-type" title="Pour mémoire : ne figure pas dans le fichier de l\'université">Travail<br>personnel</th><th scope="col" rowspan="2">Partage entre étapes</th><th scope="col" rowspan="2" class="mq-d">HeTD</th></tr><tr>${TYPES.map(() => '<th scope="col" class="mq-d">heures</th><th scope="col" class="mq-d">groupes</th>').join('')}</tr></thead><tbody>${lignes}</tbody>
            <tfoot><tr><th scope="row" colspan="9">Total du semestre, hors UE compris</th><td class="mq-d"><strong>${nbr(s.mod.reduce((t, m) => t + hetd(e, s, m), 0) + s.hors.reduce((t, x) => t + hetdHors(e, x), 0))}</strong></td></tr></tfoot></table></div>`;
    }
    const compteDans = (e, s, m) => { const p = part(e, s, m); return p && p.porte !== e.id && !hetd(e, s, m) ? `<span class="mq-ailleurs">compté dans ${esc(court(parId(p.porte)))}</span>` : ''; };
    // types communs, étapes qui suivent, étape qui porte
    const casesTypes = (types) => `<fieldset class="mq-ligne"><legend>Types communs</legend>${TYPES.map((t, i) => `<label><input type="checkbox" name="type" value="${i}"${types.includes(i) ? ' checked' : ''}> ${t}</label>`).join('')}</fieldset>`;
    const choixPorte = (l, porte) => `<label>Porté par <select name="porte">${l.map((x) => `<option value="${x.id}"${x.id === porte ? ' selected' : ''}>${esc(nomE(x))}</option>`).join('')}</select></label>`;
    function formModule(e, s, m) {
        const p = part(e, s, m), v = voisines(e, s, m), avec = p ? p.avec : [e.id, v[0].id];
        return `<form class="mq-form" id="f-mod" data-m="${m.id}" aria-label="${esc(`Partage de ${m.num}`)}">${casesTypes(p ? p.types : [0])}
            <fieldset class="mq-ligne"><legend>Suivi aussi par</legend>${v.map((x) => `<label><input type="checkbox" name="avec" value="${x.id}"${avec.includes(x.id) ? ' checked' : ''}> ${esc(nomE(x))}</label>`).join('')}</fieldset>
            ${choixPorte([e, ...v], p ? p.porte : e.id)}<label>Code Apogée commun <input name="commun" size="12" placeholder="facultatif" value="${esc(p?.code)}"></label><button type="submit" class="pm-btn pm-principal">Valider</button>${p ? '<button type="button" class="pm-btn" data-a="separer">Ne plus partager</button>' : parNumero(m.num) && !sep(e, s, m) && soeurs(e).some((x) => jumeau(x, s, m)) ? '<button type="button" class="pm-btn" data-a="seul">Garder séparé</button>' : ''}<button type="button" class="pm-btn" data-a="annuler">Annuler</button><span class="mq-err" role="alert"></span></form>`;
    }
    // enregistre un partage ; si le porteur change, les heures communes suivent chez le nouveau porteur
    function partager(e, s, m, avec, types, porte, code = part(e, s, m)?.code || '') {
        const p = part(e, s, m), h = TYPES.map((_, i) => heure(e, s, m, i));
        PART = PART.filter((x) => x.s !== s.s || x.num !== m.num || !x.avec.some((a) => avec.includes(a) || a === e.id));
        const jp = jumeau(parId(porte), s, m); if (p) p.types.forEach((i) => { jp.h[i] = h[i]; });
        PART.push({s: s.s, num: m.num, avec, types, porte, code});
    }
    // proposition d'après les numéros : deux numéros de parcours ou aucun
    const aPartager = (e, s) => s.mod.filter((m) => parNumero(m.num) && !part(e, s, m) && !sep(e, s, m)).map((m) => [m, soeurs(e).find((x) => jumeau(x, s, m))]).filter(([, x]) => x);
    function formPartage(e, s) {
        const l = aPartager(e, s), x = soeurs(e)[0];
        if (!l.length) return `<div class="mq-form" role="group"><span>Rien à proposer${N}: les modules communs sont déjà partagés, ou ne sont pas encore saisis dans ${esc(nomE(x))}.</span><button type="button" class="pm-btn" data-a="annuler">Fermer</button></div>`;
        return `<form class="mq-form" id="f-part"><fieldset><legend>D'après leur numéro (deux parcours, ou aucun), ces modules sont communs avec ${esc(nomE(x))}</legend>${l.map(([m]) => `<label><input type="checkbox" name="m" value="${m.id}" checked> ${esc(m.num)} ${esc(m.nom)}</label>`).join('')}</fieldset>
            ${casesTypes([0])}${choixPorte([e, x], e.id)}<button type="submit" class="pm-btn pm-principal">Partager</button><button type="button" class="pm-btn" data-a="annuler">Annuler</button><span class="mq-err" role="alert"></span></form>`;
    }

    function vueVerifier() {
        const c = E.flatMap(controles).filter((x) => ['ue', 'modules'].includes(x.pas) || x.txt !== 'aucun module'), b = compte(c).filter(([n]) => n !== 'attention'), pret = !b.length && E.length;
        const fini = (e) => !c.some((x) => x.e === e);
        const ligne = (e, s, k, l) => { const x = c.filter((y) => y.e === e && y.s === s.s && y.pas === k); if (!x.length) return ''; const v = etatPas(e, k, s);
            return `<li><span class="mq-ico ${v.c}" aria-hidden="true">${v.i}</span> <button type="button" class="pm-lien" data-e="${e.id}" data-p="${k}" data-sem="${e.sem.indexOf(s)}" data-f="${esc(x[0].k || '')}">Semestre ${s.s}, ${l}</button>${N}: ${compte(x).map(([n]) => `${n === 'remplir' && x[0].txt !== 'aucun module' ? 'à remplir, ' : ''}${esp(x.filter((y) => y.niv === n).slice(0, 3).map((y) => y.txt).join(' ; '))}${x.filter((y) => y.niv === n).length > 3 ? ` et ${x.filter((y) => y.niv === n).length - 3} de plus` : ''}`).join(`${N}; `)}</li>`; };
        // semestre sans module : une seule ligne
        const teds = (e) => { const l = e.sem.flatMap((x) => x.mod.filter((m) => m.teds === 'oui').map((m) => m.num)); return `<p class="pm-discret">Cours TEDS${N}: ${esc(l.join(', ')) || 'aucun'}</p>`; };
        const lignes = (e) => e.sem.map((s) => PAS.filter(([k]) => s.mod.length || ['ue', 'modules'].includes(k)).map(([k, l]) => ligne(e, s, k, l)).join('')).join('');
        return `<section class="mq-carte"><div class="mq-tete"><h2>Vérifier et générer</h2><span class="pm-discret">Le fichier a un onglet par étape${N}; chaque module y est répété dans les UE où il compte, avec ses heures une seule fois.</span></div>
            <div class="mq-gen"><button type="button" class="pm-btn pm-principal" data-a="generer"${pret ? '' : ' disabled aria-describedby="gen-raison"'}>Générer le fichier Excel de l'université</button>
            <span id="gen-raison">${pret ? pastille({c: 'succes', i: '✓', t: 'prêt'}) : `${b.map(([n, k]) => pastille({c: NIV[n][2], i: NIV[n][1], t: `${k} ${NIV[n][0]}`})).join(' ')} avant le fichier définitif.`}</span>${pret ? '' : '<button type="button" class="pm-btn" data-a="generer">Générer un brouillon quand même</button>'}</div>
            <p class="mq-info" id="gen-ok" role="status"></p><ul class="mq-verif">${[...E.filter((e) => !fini(e)), ...E.filter(fini)].map((e) => `<li><h3>${esc(nomE(e))} ${fini(e) ? pastille({c: 'succes', i: '✓', t: 'complet'}) : ''}</h3>${fini(e) ? '' : `<ul class="mq-alertes">${lignes(e)}</ul>`}${teds(e)}</li>`).join('')}</ul></section>`;
    }

    // ---------- import : le fichier de l'université, avec des corrections proposées ----------
    const IMP = [
        {t: 'BUT 3 parcours A, initial et alternance', p: 'La colonne « Semestre » est vide sur 22 lignes ; elles seraient oubliées dans les totaux.', c: 'Écrire « Impair » (S5), d\'après leur UE', n: 'Écrire « Pair » (S6)'},
        {t: 'BUT 3 parcours D alternance, R5.A.13 = R5.D.10', p: 'Le semestre contient « TEDS ».', c: 'Écrire « Impair » (S5)', n: 'Écrire « Pair » (S6)'},
        {t: 'BUT 2, R3.08 Probabilités', p: 'Le CM est compté dans les deux parcours, alors que les autres CM du semestre 3 sont portés par le parcours D.', c: 'CM porté par BUT 2 parcours D'},
        {t: 'BUT 3 parcours D initial, R5.A.14 = R5.D.12 Anglais', p: '« Enseign. porté » est à « non », alors que seul le CM est porté par le parcours A : ses TD et TP ne seraient pas comptés.', c: 'CM commun, TD et TP portés ici'},
    ];
    let imp = null;
    function vueImport() {
        const n = (t) => t.replace(/ ([:;?!»])/g, N + '$1').replace(/« /g, '«' + N);
        if (!imp) return `<section class="mq-carte"><div class="mq-tete"><h2>Importer le fichier de l'université</h2></div><p>Le classeur Excel (.xlsm ou .xlsx) avec ses onglets VET1, VET2… Rien n'est enregistré avant votre accord.</p>
            <div class="mq-depot"><button type="button" class="pm-btn pm-principal" data-a="lire">Choisir un fichier…</button> <span class="pm-discret">(le wireframe prend un exemple)</span></div><div class="mq-bas"><button type="button" class="pm-btn" data-a="etapes">← Toutes les étapes</button></div></section>`;
        const reste = imp.filter((x) => !x).length;
        return `<section class="mq-carte"><div class="mq-tete"><h2>maquette-exemple.xlsm</h2><span class="pm-discret">7 étapes, 78 UE, 212 modules, 21 suivis hors UE lus.</span></div>
            ${E.length ? '<p class="pm-bandeau info">ⓘ La maquette contient déjà des étapes. Les lignes sont rapprochées par leur code : 3 modules ajoutés, 41 modifiés, aucun retiré.</p>'.replace(' :', N + ':') : ''}
            <h3>${reste ? `${pl(reste, 'point demande', 'points demandent')} une réponse` : 'Tout est réglé'}</h3>
            <ul class="mq-imp">${IMP.map((x, i) => `<li><div><strong>${esc(n(x.t))}</strong><p>${esc(n(x.p))}</p></div><div class="mq-rep" role="group" aria-label="${esc(x.t)}"><button type="button" class="pm-btn" data-r="${i}|oui" data-k="r|${i}" aria-pressed="${imp[i] === 'oui'}">${imp[i] === 'oui' ? '✓ ' : ''}${esc(n(x.c))}</button><button type="button" class="pm-btn pm-leger" data-r="${i}|non" aria-pressed="${imp[i] === 'non'}">${imp[i] === 'non' ? '✓ ' : ''}${esc(n(x.n || 'Garder tel quel'))}</button></div></li>`).join('')}</ul>
            <div class="mq-bas"><button type="button" class="pm-btn" data-a="etapes">Abandonner</button>${reste ? '<button type="button" class="pm-btn" data-a="accepter">Accepter toutes les corrections</button>' : ''}<span class="mq-fin"><button type="button" class="pm-btn pm-principal" data-a="importer"${reste ? ' disabled' : ''}>Importer dans la maquette</button></span></div></section>`;
    }

    // ---------- fichier Excel d'une étape : exporter, modifier, réimporter ----------
    // À l'export, l'outil garde une copie de l'étape : au retour, il distingue ce qui a changé dans le fichier de ce qui a changé dans la planif.
    const copies = {}; let lu = null;
    const CHAMPS = {
        ue: [['nom', 'libellé'], ['code', 'code Apogée'], ['ects', 'ECTS', 1], ['opt', 'caractère']],
        mod: [['nom', 'libellé'], ['code', 'code Apogée'], ['cnu', 'section CNU'], ['eval', 'évaluation'], ['type', 'type d\'enseignement'], ['com', 'commentaire'], ['opt', 'caractère'], ['teds', 'TEDS'], ['perso', 'travail personnel', 1]],
        hors: [['nom', 'libellé'], ['mode', 'calcul'], ['h', 'heures', 1]],
    };
    // toutes les cases d'une ligne : [chemin, libellé, valeur]
    function cases(genre, x, s) {
        const l = CHAMPS[genre].map(([k, lib]) => [[k], lib, x[k]]);
        if (genre === 'mod') { s.ue.forEach((u, k) => l.push([['coef', k], `coefficient UE ${u.nom.split(' ')[0]}`, x.coef[k] || 0])); TYPES.forEach((t, i) => l.push([['h', i], `heures de ${t}`, x.h[i]], [['g', i], `groupes de ${t}`, x.g?.[i] ?? null])); }
        return l;
    }
    const GENRES = ['ue', 'mod', 'hors'], cleL = (g, x) => g === 'mod' ? x.num : x.nom;
    const val = (v) => v === '' || v === null || v === undefined ? 'vide' : typeof v === 'number' ? nbr(v) : v;
    // comparaison à trois : copie de l'export, planif d'aujourd'hui, fichier
    function comparer(e, base, fichier) {
        const l = [];
        e.sem.forEach((s, n) => GENRES.forEach((g) => {
            const B = base[n][g], F = fichier[n][g];
            s[g].forEach((x) => {
                const b = B.find((y) => y.id === x.id), y = F.find((z) => z.id === x.id), ou = `Semestre ${s.s}, ${cleL(g, x)}`, d = {n, g, id: x.id, ou};
                if (!y) { if (b) l.push(g === 'mod' && part(e, s, x)?.porte === e.id ? {...d, sorte: 'ignore', quoi: 'ligne absente du fichier', pourquoi: 'gardé : il porte des heures communes'} : {...d, sorte: 'retrait', quoi: 'ligne absente du fichier'}); return; }
                const ca = cases(g, x, s), cb = b && cases(g, b, s);
                cases(g, y, s).forEach(([ch, lib, vf], i) => {
                    const va = ca[i][2], vb = cb ? cb[i][2] : va; if (String(vf ?? '') === String(vb ?? '') || String(vf ?? '') === String(va ?? '')) return;
                    const c = {...d, ch, quoi: lib, avant: va, apres: vf};
                    const porteur = ['h', 'g'].includes(ch[0]) && g === 'mod' && portePar(e, s, x, ch[1]);
                    if (porteur) l.push({...c, sorte: 'ignore', pourquoi: `heures portées par ${nomE(porteur)}`});
                    else if (typeof vf === 'string' && (typeof va === 'number' || ch[0] === 'g')) l.push({...c, sorte: 'erreur'});
                    else l.push({...c, sorte: String(va ?? '') !== String(vb ?? '') ? 'conflit' : 'modif', prendre: true});
                });
            });
            F.filter((y) => !s[g].some((x) => x.id === y.id)).forEach((y) => l.push(B.some((b) => b.id === y.id) ? {n, g, id: y.id, ou: `Semestre ${s.s}, ${cleL(g, y)}`, sorte: 'ignore', quoi: 'ligne encore dans le fichier', pourquoi: 'retirée de la planif depuis l\'export'} : {n, g, id: y.id, ou: `Semestre ${s.s}, ${cleL(g, y)}`, sorte: 'modif', quoi: 'nouvelle ligne', nouveau: y, prendre: true, apres: y.nom}));
        }));
        return l;
    }
    // fichier d'exemple : la copie de l'export, avec quelques modifications faites « dans Excel »
    function exempleFichier(e) {
        const base = structuredClone(copies[e.id].sem), fi = structuredClone(base), n = Math.max(0, fi.findIndex((s) => s.mod.length)), s = e.sem[n], m = fi[n].mod, libre = (x, i) => !portePar(e, s, x, i), propres = m.filter((x) => !part(e, s, x));
        if (m.length > 2) {
            m[0].h[1] += 3; m[1].com = 'TD en salle de projet'; fi[n].hors[0] && (fi[n].hors[0].h += 5);
            s.ue.forEach((u, k) => { const t = somme(s, k); if (t && t < 100) { const x = m.filter((y) => y.coef[k]).at(-2) || m[0]; x.coef[k] += 100 - t; } });
            const p = m.find((x) => !libre(x, 0)); if (p) p.h[0] += 2;
            m[2].h[2] = 'dix'; const c = m[3]; c.h[1] += 4; base[n].mod[3].h[1] += 1; // Camille l'a changé dans la planif depuis l'export
            if (propres.length > 1) fi[n].mod = m.filter((x) => x !== propres[0]);
        }
        fi[n].mod.push(M(`R${s.s}.15`, 'Atelier de professionnalisation', '27', s.ue.map(() => 0), [0, 6, 0]));
        return comparer(e, base, fi);
    }
    const nomFichier = (e) => `maquette-2027-${nomE(e).toLowerCase().replace(/\s+/g, '-')}.xlsx`;
    const aDecider = (x) => ['conflit', 'retrait', 'erreur'].includes(x.sorte);
    function vueExcel() {
        const e = etapeC(), c = copies[e.id];
        const exporter = `<section class="mq-carte"><h2>1. Exporter</h2><p>Un classeur pour ${esc(nomE(e))}, avec un onglet par pas${N}: UE, Modules, Coefficients, Heures. Les deux semestres y sont, avec ce qui est déjà saisi. Ce n'est pas le fichier de l'université.</p>
            <button type="button" class="pm-btn${c ? '' : ' pm-principal'}" data-a="exporter">Exporter ${esc(nomFichier(e))}</button> <span role="status">${c ? `✓ Exporté ${c.quand}.` : ''}</span></section>`;
        if (!lu) return `${exporter}<section class="mq-carte"><h2>2. Réimporter</h2><p>Le fichier modifié est comparé à la planif. Vous voyez chaque changement avant de l'accepter, et ce que vos collègues ont saisi entre-temps n'est pas écrasé.</p>
            ${lecture ? `<p class="pm-discret">Lecture seule${N}: vous pouvez exporter, pas réimporter.</p>` : `<div class="mq-depot"><button type="button" class="pm-btn${c ? ' pm-principal' : ''}" data-a="relire"${c ? '' : ' disabled aria-describedby="x-raison"'}>Choisir le fichier modifié…</button> <span class="pm-discret" id="x-raison">${c ? '(le wireframe simule des modifications)' : 'Exportez d\'abord l\'étape. Un fichier d\'une autre étape ou d\'un ancien modèle est refusé.'}</span></div>`}
            <div class="mq-bas"><button type="button" class="pm-btn" data-e="${e.id}" data-p="${pas}">← Revenir à l'étape</button></div></section>`;
        const dec = lu.filter(aDecider), reste = dec.filter((x) => !x.choix).length, mods = lu.filter((x) => x.sorte === 'modif'), ign = lu.filter((x) => x.sorte === 'ignore'), n = mods.filter((x) => x.prendre).length + dec.filter((x) => x.choix === 'fichier').length;
        const bouton = (x, v, t) => `<button type="button" class="pm-btn" data-c="${lu.indexOf(x)}|${v}" aria-pressed="${x.choix === v}">${x.choix === v ? '✓ ' : ''}${t}</button>`;
        const decision = (x) => `<li><div><strong>${esc(x.ou)}</strong><p>${x.sorte === 'conflit' ? `${esc(maj(x.quoi))}${N}: changé des deux côtés depuis l'export.` : x.sorte === 'retrait' ? 'Cette ligne n\'est plus dans le fichier.' : `${esc(maj(x.quoi))}${N}: «${N}${esc(x.apres)}${N}» n'est pas un nombre.`}</p></div>
            <div class="mq-rep" role="group" aria-label="${esc(`${x.ou}, ${x.quoi}`)}">${x.sorte === 'conflit' ? bouton(x, 'planif', `Garder ${esc(val(x.avant))} (planif)`) + bouton(x, 'fichier', `Prendre ${esc(val(x.apres))} (fichier)`) : x.sorte === 'retrait' ? bouton(x, 'planif', 'Garder le module'.replace('le module', x.g === 'mod' ? 'le module' : 'la ligne')) + bouton(x, 'fichier', 'Retirer de la planif') : bouton(x, 'planif', `Garder ${esc(val(x.avant))} (planif)`)}</div></li>`;
        return `<section class="mq-carte"><div class="mq-tete"><h2>${esc(nomFichier(e))}</h2><span class="pm-discret">${pl(mods.length + dec.length, 'changement trouvé', 'changements trouvés')}. Rien n'est enregistré avant «${N}Appliquer${N}».</span></div>
            ${dec.length ? `<h3>${reste ? `${pl(reste, 'point à décider', 'points à décider')}` : '✓ Tout est décidé'}</h3><ul class="mq-imp">${dec.map(decision).join('')}</ul>${dec.some((x) => x.sorte === 'erreur') ? '<p class="pm-discret">Pour une valeur refusée, vous pouvez aussi corriger le fichier et le réimporter.</p>' : ''}` : ''}
            <h3>Modifications du fichier</h3><div class="mq-defile"><table class="mq-table"><thead><tr><th scope="col"><label class="mq-coche"><input type="checkbox" data-a="tous"${mods.every((x) => x.prendre) ? ' checked' : ''}> Prendre</label></th><th scope="col">Ligne</th><th scope="col">Donnée</th><th scope="col">Dans la planif</th><th scope="col">Dans le fichier</th></tr></thead><tbody>
            ${mods.map((x) => `<tr><td><input type="checkbox" data-m="${lu.indexOf(x)}"${x.prendre ? ' checked' : ''} aria-label="Prendre${N}: ${esc(`${x.ou}, ${x.quoi}`)}"></td><th scope="row">${esc(x.ou)}</th><td>${esc(x.quoi)}</td><td>${x.nouveau ? '—' : esc(val(x.avant))}</td><td><strong>${esc(val(x.apres))}</strong></td></tr>`).join('')}</tbody></table></div>
            ${ign.length ? `<h3>Non repris</h3><ul class="mq-alertes">${ign.map((x) => `<li>ⓘ ${esc(x.ou)}, ${esc(x.quoi)}${N}: ${esp(x.pourquoi)}.</li>`).join('')}</ul>` : ''}
            <div class="mq-bas"><button type="button" class="pm-btn" data-a="abandon">Abandonner</button><span class="mq-fin">${reste ? `<span class="pm-discret">Répondez d'abord ${reste > 1 ? `aux ${reste} points` : 'au dernier point'}. </span>` : ''}<button type="button" class="pm-btn pm-principal" data-a="appliquer"${reste || !n ? ' disabled' : ''}>Appliquer ${pl(n, 'changement', 'changements')}</button></span></div></section>`;
    }
    function appliquer() {
        const e = etapeC(), avant = structuredClone({E, PART, SEP}), pris = lu.filter((x) => (x.sorte === 'modif' && x.prendre) || x.choix === 'fichier');
        pris.forEach((x) => {
            const s = e.sem[x.n], o = s[x.g].find((y) => y.id === x.id);
            if (x.nouveau) s[x.g].push(structuredClone(x.nouveau));
            else if (x.sorte === 'retrait') { const p = x.g === 'mod' && part(e, s, o); if (p) { p.avec = p.avec.filter((y) => y !== e.id); PART = PART.filter((q) => q.avec.length > 1); } if (x.g === 'ue') { const k = s.ue.indexOf(o); s.mod.forEach((m) => m.coef.splice(k, 1)); } s[x.g] = s[x.g].filter((y) => y !== o); }
            else if (x.ch.length > 1) { if (x.ch[0] === 'g') o.g = o.g || [null, null, null]; o[x.ch[0]][x.ch[1]] = x.apres; } else o[x.ch[0]] = x.apres;
        });
        lu = null; delete copies[e.id]; defait = {t: `${pl(pris.length, 'changement repris', 'changements repris')} du fichier, dans ${nomE(e)}.`, avant};
        const n = Math.max(0, e.sem.findIndex((s) => PAS.some(([k]) => !etatPas(e, k, s).fini))), p = PAS.find(([k]) => !etatPas(e, k, e.sem[n]).fini);
        aller('etape', {e: e.id, sem: n, pas: p ? p[0] : 'modules'}); $('etat').innerHTML = '<span class="pm-point ok"></span>Import terminé';
    }

    // ---------- dessin ----------
    function dessiner() {
        const actif = document.activeElement?.dataset?.k, def = document.querySelector('.mq-fige'), pos = def && [def.scrollTop, def.scrollLeft], e = eid && etapeC();
        const lienM = '<button type="button" class="pm-lien" data-a="etapes">BUT Informatique 2027</button>';
        $('fil').innerHTML = `<span>Maquettes</span> <span aria-hidden="true">›</span> ${vue === 'etapes' ? '<span aria-current="page">BUT Informatique 2027</span>' : `${lienM} <span aria-hidden="true">›</span> <span aria-current="page">${vue === 'etape' ? esc(nomE(e)) : vue === 'excel' ? `${esc(nomE(e))}, fichier Excel` : vue === 'import' ? 'Importer' : 'Vérifier et générer'}</span>`}`;
        $('titre').innerHTML = ['etape', 'excel'].includes(vue) ? esc(nomE(e)) : 'Maquette BUT Informatique 2027';
        $('b-ro').hidden = !lecture; $('b-ro').textContent = `ⓘ Lecture seule${N}: vous n'avez pas la modification sur cette formation.`;
        $('actions').innerHTML = `${vue === 'etapes' && E.length && !lecture ? '<button type="button" class="pm-btn" data-a="import">Importer…</button>' : ''}${vue === 'etape' ? `<button type="button" class="pm-btn" data-xl="${e.id}">Excel${N}: exporter, réimporter…</button>` : ''}${vue !== 'verifier' && E.length ? '<button type="button" class="pm-btn" data-a="verifier">Vérifier et générer</button>' : ''}`;
        $('presents').hidden = !E.length; $('msg').textContent = '';
        $('defaire').hidden = !defait; if (defait) $('defaire').innerHTML = `${esp(defait.t)} <button type="button" class="pm-btn pm-petit" data-a="defaire">Annuler</button>`;
        $('contenu').innerHTML = ({etapes: vueEtapes, etape: vueEtape, verifier: vueVerifier, import: vueImport, excel: vueExcel})[vue]();
        const nd = document.querySelector('.mq-fige'); if (pos && nd) [nd.scrollTop, nd.scrollLeft] = pos;
        if (actif) { const c = document.querySelector(`[data-k="${actif}"]`); c?.focus(); if (c?.matches('input')) c.select(); }
    }
    // enregistrement case par case ; on redessine après le changement de focus, pour ne pas perdre la case suivante
    function changer(k, v) {
        const [t, a, b] = k.split('|'), e = eid && etapeC(), s = e && semC(), m = s?.mod.find((x) => x.id === Number(a)), h = s?.hors.find((x) => x.id === Number(a));
        // un texte qui n'est pas un nombre est refusé, la valeur précédente est gardée
        const entier = ['eff', 'eg', 'g'].includes(t);
        if ((entier || ['ects', 'c', 'h', 'x', 'hh'].includes(t)) && !(entier ? /^\d*$/ : /^(\d+([.,]\d+)?)?$/).test(v.trim())) { setTimeout(() => { dessiner(); $('msg').textContent = `«${N}${v}${N}» refusé${N}: il faut un nombre${entier ? ' entier' : ''}. Valeur précédente gardée.`; }, 0); return; }
        defait = null;
        const f = {
            x: () => { m.perso = lire(v); }, eff: () => { parId(a).effectif = lire(v); }, eg: () => { e.g[a] = lire(v); }, un: () => { s.ue[a].nom = v; }, uc: () => { s.ue[a].code = v; }, ects: () => { s.ue[a].ects = lire(v); },
            mn: () => { const p = part(e, s, m); if (p) { p.avec.forEach((x) => { if (x !== e.id) jumeau(parId(x), s, m).num = v; }); p.num = v; } m.num = v; }, ml: () => { m.nom = v; }, mc: () => { m.code = v; }, cnu: () => { m.cnu = v; }, ev: () => { m.eval = v; }, ty: () => { m.type = v; }, co: () => { m.com = v; }, uo: () => { s.ue[a].opt = v; }, mo: () => { m.opt = v; },
            te: () => { m.teds = v; part(e, s, m)?.avec.forEach((x) => { if (x !== e.id) jumeau(parId(x), s, m).teds = v; }); }, c: () => { m.coef[b] = lire(v); }, h: () => { m.h[b] = lire(v); },
            g: () => { m.g = m.g || [null, null, null]; m.g[b] = v.trim() === '' ? null : lire(v); }, hl: () => { h.nom = v; }, hm: () => { h.mode = v; }, hh: () => { h.h = lire(v); },
        }[t];
        f?.();
        $('etat').innerHTML = '<span class="pm-point ok"></span>Enregistré à l\'instant';
        setTimeout(() => { dessiner(); $('annonce').textContent = t === 'c' ? `UE ${s.ue[b].nom.split(' ')[0]}${N}: ${nbr(somme(s, b))} sur 100` : t === 'ects' ? `${nbr(s.ue.reduce((n, u) => n + u.ects, 0))} ECTS sur 30` : ''; }, 0);
    }
    const ACTIONS = {
        etapes: () => aller('etapes'), verifier: () => aller('verifier'), import: () => { imp = null; aller('import'); }, lire: () => { imp = IMP.map(() => null); dessiner(); $('titre').focus(); },
        accepter: () => { imp = imp.map((x) => x || 'oui'); dessiner(); document.querySelector('[data-a="importer"]').focus(); }, importer: () => { donnees(false); remplir(); E.forEach((e) => e.sem.forEach((s) => aPartager(e, s).forEach(([m, x]) => partager(e, s, m, [e.id, x.id], [0], e.id)))); aller('etapes'); $('etat').innerHTML = '<span class="pm-point ok"></span>Import terminé'; },
        ajout: () => { ouvert = 'ajout'; dessiner(); document.querySelector('#f-etape select').focus(); },
        annuler: () => { const o = ouvert; ouvert = null; dessiner(); document.querySelector(typeof o === 'number' ? `[data-part="${o}"]` : parId(o) ? `[data-mod="${o}"]` : `[data-a="${o}"]`)?.focus(); }, partager: () => { ouvert = 'partager'; dessiner(); document.querySelector('.mq-form input, .mq-form button').focus(); },
        detail: () => { detail = !detail; dessiner(); document.querySelector('[data-a="detail"]').focus(); },
        garder: () => { const k = retrait.k; retrait = null; dessiner(); document.querySelector(`[data-x="${k}"]`)?.focus(); },
        defaire: () => { ({E, PART, SEP} = defait.avant); defait = null; dessiner(); $('titre').focus(); $('annonce').textContent = 'Annulé'; },
        seul: () => { const e = etapeC(), s = semC(), id = ouvert, m = s.mod.find((x) => x.id === id); SEP.push([e.nom, e.modalite, s.s, m.num].join('|')); ouvert = null; dessiner(); document.querySelector(`[data-part="${id}"]`).focus(); },
        exporter: () => { const e = etapeC(); copies[e.id] = {sem: structuredClone(e.sem), quand: 'à l\'instant'}; dessiner(); (document.querySelector('[data-a="relire"]') || document.querySelector('[data-a="exporter"]')).focus(); },
        relire: () => { lu = exempleFichier(etapeC()); dessiner(); $('titre').focus(); }, abandon: () => { lu = null; dessiner(); $('titre').focus(); }, appliquer,
        tous: () => { const l = lu.filter((x) => x.sorte === 'modif'), v = !l.every((x) => x.prendre); l.forEach((x) => { x.prendre = v; }); dessiner(); document.querySelector('[data-a="tous"]').focus(); },
        'ue+': () => { const s = semC(); s.ue.push({nom: '', code: '', ects: 0, opt: OBL}); s.mod.forEach((m) => m.coef.push(0)); dessiner(); document.querySelector(`[data-k="un|${s.ue.length - 1}"]`).focus(); },
        'mod+': () => { const s = semC(), m = M(`R${s.s}.`, '', '', s.ue.map(() => 0), [0, 0, 0], {code: ''}); s.mod.push(m); dessiner(); document.querySelector(`[data-k="mn|${m.id}"]`).focus(); },
        'hors+': () => { const x = suivi('', 'forfait', 0); semC().hors.push(x); dessiner(); document.querySelector(`[data-k="hl|${x.id}"]`).focus(); },
        separer: () => { const e = etapeC(), s = semC(), id = ouvert, m = s.mod.find((x) => x.id === id), p = part(e, s, m); p.types.forEach((i) => { p.avec.forEach((x) => { const y = parId(x); if (x !== p.porte) jumeau(y, s, m).h[i] = heure(y, s, m, i); }); }); PART = PART.filter((x) => x !== p); ouvert = null; dessiner(); document.querySelector(`[data-part="${id}"]`).focus(); },
        generer: () => { $('gen-ok').textContent = `Le fichier serait téléchargé ici${N}: un onglet par étape, au format demandé par l'université.`; },
    };
    // après l'import, toutes les étapes ont leurs modules (exemple)
    function remplir() { E.forEach((e) => e.sem.forEach((s) => s.hors.forEach((x) => { x.h = x.h || 15; }))); E.forEach((e) => e.sem.forEach((s) => { if (!s.mod.length) s.mod = [M(`R${s.s}.01`, 'Module importé', '27', s.ue.map(() => 60), [4, 10, 10]), M(`S${s.s}.01`, 'SAÉ importée', '27', s.ue.map(() => 40), [0, 6, 10])]; })); E[0].sem[1].mod = [M('R2.01', 'Développement orienté objets', '27', E[0].sem[1].ue.map(() => 60), [12, 18, 27]), M('S2.01', 'Développement d\'une application', '27', E[0].sem[1].ue.map(() => 40), [0, 6, 8])]; }

    $('contenu').addEventListener('focusin', (ev) => { if (ev.target.matches('table input')) ev.target.select(); });
    document.addEventListener('click', (ev) => {
        const m = ev.target.closest('input[data-m]'); if (m) { lu[m.dataset.m].prendre = m.checked; dessiner(); document.querySelector(`[data-m="${m.dataset.m}"]`).focus(); return; }
        const b = ev.target.closest('button, [data-a]'); if (!b || !$('mq').contains(b) || b.disabled) return;
        const d = b.dataset;
        if (d.a) ACTIONS[d.a]();
        else if (d.xl) { lu = null; aller('excel', {e: d.xl, sem: d.xl === eid ? sem : 0}); }
        else if (d.c) { const [i, v] = d.c.split('|'); lu[i].choix = v; dessiner(); document.querySelector(`[data-c="${d.c}"]`).focus(); }
        else if (d.part) { const id = Number(d.part); ouvert = ouvert === id ? null : id; dessiner(); (document.querySelector('#f-mod input') || document.querySelector(`[data-part="${id}"]`)).focus(); }
        else if (d.r) { const [i, v] = d.r.split('|'); imp[i] = v; dessiner(); b.isConnected || document.querySelector(`[data-r="${d.r}"]`).focus(); }
        else if (d.e) aller('etape', {e: d.e, pas: d.p, sem: d.sem !== undefined ? Number(d.sem) : d.e === eid ? sem : 0}, d.f);
        else if (d.copie) { const [a, c] = d.copie.split('|'), e = parId(a), o = parId(c); e.sem.forEach((s, k) => { s.ue = structuredClone(o.sem[k].ue); s.mod = o.sem[k].mod.map((m) => ({...structuredClone(m), id: nid++})); s.hors = o.sem[k].hors.map((x) => ({...x, id: nid++})); }); dessiner(); document.querySelector(`[data-e="${a}"]`).focus(); }
        else if (d.mod) { ouvert = ouvert === d.mod ? null : d.mod; retrait = null; dessiner(); (document.querySelector('#f-etape input') || document.querySelector(`[data-mod="${d.mod}"]`)).focus(); }
        else if (d.f) { const c = document.querySelector(`[data-k="${d.f}"]`); c?.focus(); }
        else if (d.x) { const p = perte(d.x); if (!p) return retirer(d.x); retrait = {k: d.x, ...p}; dessiner(); document.querySelector('[data-a="garder"]').focus(); }
        else if (d.oui) retirer(d.oui);
    });
    // ce qu'un retrait ferait perdre, ou pourquoi il est refusé
    function perte(k) {
        const [t, id] = k.split('|'), s = t !== 'etape' && semC(), porteur = (e, ss) => PART.some((p) => p.porte === e.id && ss.some(([n, num]) => p.s === n && p.num === num));
        const non = (n) => ({non: true, t: `${n} porte des heures communes : changez d'abord l'étape qui porte.`});
        if (t === 'etape') { const e = parId(id), n = e.sem.reduce((x, y) => x + y.mod.length, 0); if (porteur(e, e.sem.flatMap((y) => y.mod.map((m) => [y.s, m.num])))) return non(nomE(e)); return n && {t: `${pl(n, 'module perdu', 'modules perdus')}.`}; }
        if (t === 'ue') { const n = s.mod.filter((m) => m.coef[id]).length; return n && {t: `${pl(n, 'coefficient perdu', 'coefficients perdus')}.`}; }
        if (t === 'mod') { const m = s.mod.find((x) => x.id === Number(id)); if (porteur(etapeC(), [[s.s, m.num]])) return non(m.num); return (m.h.some(Boolean) || m.coef.some(Boolean)) && {t: 'Heures et coefficients perdus.'}; }
        return s.hors.find((x) => x.id === Number(id)).h && {t: 'Heures perdues.'};
    }
    function retirer(k) {
        const [t, id] = k.split('|'), s = t !== 'etape' && semC(), avant = structuredClone({E, PART, SEP}); let n;
        const quitte = (e, test) => { PART = PART.map((p) => test(p) ? {...p, avec: p.avec.filter((x) => x !== e.id)} : p).filter((p) => p.avec.length > 1); };
        if (t === 'etape') { const e = parId(id); n = nomE(e); quitte(e, () => true); E = E.filter((x) => x !== e); ouvert = null; }
        else if (t === 'ue') { n = `UE ${s.ue[id].nom.split(' ')[0]}`; s.ue.splice(id, 1); s.mod.forEach((m) => m.coef.splice(id, 1)); }
        else if (t === 'mod') { const m = s.mod.find((x) => x.id === Number(id)); n = m.num; quitte(etapeC(), (p) => p.s === s.s && p.num === m.num); s.mod = s.mod.filter((x) => x !== m); }
        else { n = s.hors.find((x) => x.id === Number(id)).nom; s.hors = s.hors.filter((x) => x.id !== Number(id)); }
        retrait = null; defait = {t: `${n || 'Ligne'} : retrait fait.`, avant}; dessiner(); document.querySelector('[data-a="defaire"]').focus();
    }
    $('contenu').addEventListener('change', (ev) => { // la modalité d'une étape propose ses voies d'accès
        if (ev.target.matches('#f-etape [name=modalite]')) document.querySelectorAll('#f-etape [name=voie]').forEach((c) => { c.checked = voies(ev.target.value).includes(c.value); });
        if (ev.target.dataset.k) changer(ev.target.dataset.k, ev.target.type === 'checkbox' ? (ev.target.checked ? 'oui' : 'non') : ev.target.value); });
    const cle = (x) => x.dataset.k.replace(/\|\w+/, '|#');
    // Entrée, flèches haut et bas : même colonne, ligne suivante ou précédente
    $('contenu').addEventListener('keydown', (ev) => {
        const t = ev.target; if (t.matches('input') && ev.key === 'Escape' && t.dataset.k) { t.value = t.defaultValue; t.select(); return; }
        if (!t.matches('table input[data-k]') || !['Enter', 'ArrowDown', 'ArrowUp'].includes(ev.key)) return;
        const td = t.closest('td'), tr = td.parentElement, l = [...tr.parentElement.rows], col = [...tr.querySelectorAll('input')].indexOf(t), pre = cle(t);
        ev.preventDefault();
        for (let i = l.indexOf(tr) + (ev.key === 'ArrowUp' ? -1 : 1); l[i]; i += ev.key === 'ArrowUp' ? -1 : 1) { const c = [...l[i].querySelectorAll('input')].find((x) => x.dataset.k && cle(x) === pre) || null; if (c) { c.focus(); c.select(); return; } }
        t.blur(); t.focus(); void col;
    });
    document.addEventListener('submit', (ev) => {
        ev.preventDefault(); const d = new FormData(ev.target);
        if (ev.target.id === 'f-etape') {
            const x = parId(ev.target.dataset.id), nom = x ? x.nom : d.get('nom'), parcours = d.get('parcours').trim().toUpperCase(), modalite = d.get('modalite'), a = Number(nom.slice(-1)) * 2 - 1;
            if (E.some((y) => y !== x && y.nom === nom && y.parcours === parcours && y.modalite === modalite)) { ev.target.querySelector('.mq-err').textContent = 'Cette étape existe déjà.'; return; }
            if (!d.getAll('voie').length) { ev.target.querySelector('.mq-err').textContent = 'Cochez au moins une voie d\'accès.'; return; }
            const e = x || etape('n' + nid++, nom, '', '', [a, a + 1], lire(d.get('effectif')), [1, 2, 3, 4, 5, 6], [1, 1, 2]);
            if (!x) { e.sem.forEach((s) => s.ue.forEach((u) => { u.code = ''; })); E.push(e); }
            Object.assign(e, {parcours, modalite, voies: d.getAll('voie'), code: d.get('code')}); ouvert = null; dessiner(); document.querySelector(`[data-e="${e.id}"]`).focus();
        }
        if (ev.target.id === 'f-part' || ev.target.id === 'f-mod') {
            const e = etapeC(), s = semC(), types = d.getAll('type').map(Number), porte = d.get('porte'), un = ev.target.dataset.m, err = (t) => { ev.target.querySelector('.mq-err').textContent = t; };
            const avec = un ? [e.id, ...d.getAll('avec')] : [e.id, soeurs(e)[0].id];
            if (!types.length) return err('Cochez au moins un type commun.');
            if (avec.length < 2) return err('Cochez au moins une autre étape.');
            if (!avec.includes(porte)) return err('L\'étape qui porte doit suivre le module.');
            (un ? [un] : d.getAll('m')).forEach((id) => partager(e, s, s.mod.find((y) => y.id === Number(id)), avec, types, porte, un ? d.get('commun').trim() : undefined));
            ouvert = null; dessiner(); document.querySelector(un ? `[data-part="${un}"]` : '[data-a="partager"]').focus();
        }
    });
    // ---------- simuler ----------
    const simu = (o) => { $('simu').hidden = !o; $('simu-btn').setAttribute('aria-expanded', o); };
    $('simu-btn').addEventListener('click', () => { simu($('simu').hidden); if (!$('simu').hidden) $('s-depart').focus(); });
    $('simu-fermer').addEventListener('click', () => { simu(false); $('simu-btn').focus(); });
    $('s-depart').addEventListener('change', (e) => { defait = null; ouvert = null; donnees(e.target.value === 'vide'); vue = 'etapes'; eid = null; dessiner(); });
    $('s-etat').addEventListener('change', (e) => { lecture = e.target.value === 'lecture'; dessiner(); });
    donnees(false); dessiner();
})();
