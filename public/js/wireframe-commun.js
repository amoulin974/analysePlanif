/* Outils communs aux wireframes de l'itération 3 (création des modules, année et calendrier, référentiels) :
   textes, message avec « Annuler », saisie en colonnes au clavier, panneau « Simuler ». */
window.WF = (() => {
    const $ = (id) => document.getElementById(id), N = '\u00a0';
    const esc = (t) => String(t ?? '').replace(/[&<>"]/g, (c) => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
    const nb = (t) => String(t).replace(/ ([:;?!»])/g, N + '$1').replace(/« /g, '«' + N);
    const pl = (n, un, des) => `${n} ${n > 1 ? des : un}`;
    const nbr = (x) => x === null || x === undefined || x === '' ? '' : String(x).replace('.', ',');
    const plat = (t) => String(t ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
    const opt = (l, v, vide) => (vide !== undefined ? `<option value="">${esc(vide)}</option>` : '') + l.map((x) => { const [k, t] = Array.isArray(x) ? x : [x, x]; return `<option value="${esc(k)}"${String(k) === String(v ?? '') ? ' selected' : ''}>${esc(t)}</option>`; }).join('');
    // nombre positif, virgule ou point ; '' : vide permis ; undefined : refusé
    const nombre = (v) => v.trim() === '' ? '' : /^\d+([.,]\d+)?$/.test(v.trim()) ? parseFloat(v.replace(',', '.')) : undefined;
    let msg = '', avant = null, enfonce = false, annonce;
    addEventListener('pointerdown', () => { enfonce = true; }, true); ['pointerup', 'pointercancel'].forEach((x) => addEventListener(x, () => { enfonce = false; }, true));
    // une saisie validée par un clic ailleurs : attendre la fin du clic avant de redessiner, sinon il se perd
    const apres = (fn) => { if (!enfonce) return setTimeout(fn, 0); let fait = false; const f = () => { if (!fait) { fait = true; setTimeout(fn, 0); } }; ['pointerup', 'pointercancel'].forEach((x) => addEventListener(x, f, {once: true})); };
    // valeur refusée : le message est sous la ligne, la valeur tapée reste visible, rien n'est enregistré
    function erreur(c, t) {
        document.querySelectorAll('.i3-err').forEach((x) => x.remove()); document.querySelectorAll('[aria-invalid]').forEach((x) => { x.removeAttribute('aria-invalid'); x.removeAttribute('aria-describedby'); }); if (!t) return;
        c.setAttribute('aria-invalid', 'true'); c.setAttribute('aria-describedby', 'i3-err'); const m = `<span class="en-err" id="i3-err" role="alert">⛔ ${nb(t)} Pas enregistré ; Échap remet la valeur précédente.</span>`.replace(' ;', `${N};`), tr = c.closest('tr');
        if (tr) tr.insertAdjacentHTML('afterend', `<tr class="i3-err"><td colspan="${tr.cells.length}">${m}</td></tr>`); else c.closest('.i3-barre, .en-ligne').insertAdjacentHTML('afterend', `<p class="i3-err">${m}</p>`);
    }
    /** Écran redessiné en entier : lire() rend les données, remettre(d) les remplace, dessin() écrit la page. Les actions sont dans data-a="nom|argument". */
    function ecran({racine, lire, remettre, dessin, actions}) {
        const dessiner = (focus) => {
            const k = document.activeElement?.dataset?.k, def = [...racine.querySelectorAll('.lm-boite')].map((x) => x.scrollTop), y = scrollY;
            dessin();
            racine.querySelectorAll('.lm-boite').forEach((x, i) => { if (def[i]) x.scrollTop = def[i]; });
            const m = $('message'); m.hidden = !msg; m.innerHTML = msg ? `${msg}${avant ? ' <button type="button" class="pm-btn pm-petit" data-a="defaire">Annuler</button>' : ''}` : '';
            clearTimeout(annonce); if (msg) annonce = setTimeout(() => { $('annonce').textContent = ''; $('annonce').textContent = m.textContent; }, 150);
            scrollTo(0, y); const c = document.querySelector(focus || (k ? `[data-k="${CSS.escape(k)}"]` : 'x-rien')); c?.focus({preventScroll: !focus}); if (c?.matches('input:not([type=checkbox]):not([type=date])')) c.select();
        };
        const noter = (t, garder) => { msg = t ? nb(t) : ''; avant = garder || null; if ($('etat')) $('etat').innerHTML = '<span class="pm-point ok"></span>Enregistré à l\'instant'; };
        const taire = () => { msg = ''; avant = null; };
        racine.addEventListener('click', (ev) => {
            const b = ev.target.closest('[data-a]'); if (!b || b.matches('select, input:not([type=checkbox])') || b.disabled) return; if (b.matches('a')) ev.preventDefault();
            const [a, ...arg] = b.dataset.a.split('|');
            if (a === 'defaire') { if (avant) { remettre(avant); taire(); dessiner('#titre'); } return; }
            actions[a]?.(arg.join('|'), b);
        });
        return {dessiner, noter, taire, copie: () => structuredClone(lire()), apres};
    }
    // Entrée, flèches haut et bas : même colonne, ligne suivante ou précédente ; Échap remet la valeur enregistrée. Clé des cases : data-k="colonne|ligne"
    function colonnes(racine) {
        racine.addEventListener('focusin', (ev) => { if (ev.target.matches('table input[data-k]:not([type=checkbox]):not([type=date])')) ev.target.select(); });
        racine.addEventListener('keydown', (ev) => {
            const t = ev.target; if (!t.matches('table input[data-k]:not([type=checkbox])')) return;
            if (ev.key === 'Escape') { t.value = t.defaultValue; erreur(); if (t.type !== 'date') t.select(); return; }
            if (!['Enter', 'ArrowDown', 'ArrowUp'].includes(ev.key) || (t.type === 'date' && ev.key !== 'Enter')) return;
            ev.preventDefault(); const c = t.dataset.k.split('|')[0], l = [...racine.querySelectorAll(`table input[data-k^="${c}|"]`)], n = l[l.indexOf(t) + (ev.key === 'ArrowUp' ? -1 : 1)];
            if (n) n.focus(); else { t.blur(); t.focus(); }
        });
    }
    function simuler(quand) {
        const o = (x) => { $('simu').hidden = !x; $('simu-btn').setAttribute('aria-expanded', x); };
        $('simu-btn').addEventListener('click', () => { o($('simu').hidden); if (!$('simu').hidden) $('simu').querySelector('select').focus(); });
        $('simu-fermer').addEventListener('click', () => { o(false); $('simu-btn').focus(); });
        $('simu').addEventListener('change', (ev) => quand(ev.target.id, ev.target.value));
    }
    function annee(a, close, defaut = '2026-2027') {
        window.menuPlanif?.annee(a, a !== defaut); const b = $('b-annee'); b.hidden = a === defaut;
        b.textContent = close ? `Année close${N}: lecture seule.` : `Vous travaillez sur ${a}, pas sur l'année en cours (${defaut}).`;
    }
    const lecture = (oui, t) => { $('b-ro').hidden = !oui; $('b-ro').textContent = nb(`ⓘ Lecture seule : ${t}`); if ($('etat')) $('etat').hidden = oui; };
    return {$, N, esc, nb, pl, nbr, plat, opt, nombre, ecran, colonnes, simuler, annee, lecture, erreur};
})();
