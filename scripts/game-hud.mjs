/**
 * Interface commune aux huit captures conceptuelles, rendue à 1 920 × 1 080.
 * Les environnements 3D restent des images ; tous les textes sont composés ici.
 */

const escape = (value = '') =>
  String(value).replace(
    /[&<>"']/g,
    (character) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character],
  );

const paths = {
  home: '<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1Z"/>',
  computer: '<rect x="3" y="4" width="18" height="13" rx="1.5"/><path d="M8 21h8m-4-4v4"/>',
  phone: '<rect x="6" y="2" width="12" height="20" rx="2"/><path d="M10 5h4m-3 14h2"/>',
  bag: '<rect x="4" y="7" width="16" height="14" rx="2"/><path d="M8 7V5a4 4 0 0 1 8 0v2M4 12h16m-10 0v3h4v-3"/>',
  book: '<path d="M12 5C8 2 4 3 2 4v15c3-1 6-1 10 1 4-2 7-2 10-1V4c-2-1-6-2-10 1Zm0 0v15"/>',
  skill: '<path d="m12 2 2.8 6 6.6.8-4.9 4.5 1.4 6.7-5.9-3.3L6.1 20l1.4-6.7L2.6 8.8l6.6-.8Z"/>',
  moon: '<path d="M20.6 14A9 9 0 0 1 10 3.4 9 9 0 1 0 20.6 14Z"/>',
  career: '<rect x="3" y="7" width="18" height="14" rx="2"/><path d="M8 7V4h8v3M3 12a24 24 0 0 0 18 0m-11 1h4v3h-4Z"/>',
  reputation: '<path d="m12 3 8 3v6c0 5-8 9-8 9s-8-4-8-9V6Z"/><path d="m8 12 3 3 5-6"/>',
  journal: '<path d="M6 3h14v18H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Zm0 0v18m4-13h6m-6 4h6m-6 4h4"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>',
  coin: '<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5a5 5 0 1 0 0 7M6 10h8m-8 4h7"/>',
  lightning: '<path d="m13 2-9 12h7l-1 8 10-13h-7Z"/>',
  food: '<path d="M5 3v6a3 3 0 0 0 6 0V3M8 3v18m11 0V3c-4 1-4 10 0 10"/>',
  mood: '<circle cx="12" cy="12" r="9"/><path d="M8 9h.01M16 9h.01M7.5 14a5 5 0 0 0 9 0"/>',
  heart: '<path d="M20.8 4.9a5.5 5.5 0 0 0-7.8 0l-1 1-1-1a5.5 5.5 0 0 0-7.8 7.8L12 22l8.8-9.3a5.5 5.5 0 0 0 0-7.8Z"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 6 9 7 9-7"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a19 19 0 0 1 0 18 19 19 0 0 1 0-18Z"/>',
  folder: '<path d="M3 6a2 2 0 0 1 2-2h5l2 3h7a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/>',
  terminal: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m6 9 3 3-3 3m7 0h5"/>',
  search: '<circle cx="10" cy="10" r="6"/><path d="m15 15 6 6"/>',
  lock: '<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V6a4 4 0 0 1 8 0v4m-4 5v2"/>',
  warning: '<path d="m12 3 10 18H2Zm0 5v6m0 3h.01"/>',
  server:
    '<rect x="3" y="3" width="18" height="7" rx="2"/><rect x="3" y="14" width="18" height="7" rx="2"/><path d="M7 6h.01M7 17h.01m4-11h6m-6 11h6"/>',
  chart: '<path d="M3 3v18h18M7 16l4-6 4 3 6-8"/>',
  arrow: '<path d="M4 12h16m-6-6 6 6-6 6"/>',
  close: '<path d="m6 6 12 12M6 18 18 6"/>',
  cursor: '<path d="m5 3 14 10-7 1-3 7Z"/>',
};

function icon(name, className = '') {
  return `<svg class="icon ${className}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name] || paths.computer}</svg>`;
}

function percent(value) {
  if (typeof value === 'number') return Math.max(0, Math.min(100, value));
  const fraction = String(value ?? '').match(/([\d\s]+)\s*\/\s*([\d\s]+)/);
  if (fraction)
    return Math.max(
      0,
      Math.min(100, (Number(fraction[1].replace(/\s/g, '')) / Number(fraction[2].replace(/\s/g, ''))) * 100 || 0),
    );
  return Math.max(0, Math.min(100, Number.parseFloat(String(value ?? '')) || 0));
}

function bar(value, className = '') {
  return `<span class="bar ${className}"><span style="width:${percent(value)}%"></span></span>`;
}

const money = (value) =>
  typeof value === 'number'
    ? `${new Intl.NumberFormat('fr-FR').format(value)} €`
    : `${escape(value)}${String(value).includes('€') ? '' : ' €'}`;

function topbar(capture) {
  const day = /^jour/i.test(String(capture.day)) ? capture.day : `Jour ${capture.day}`;
  const navigation = [
    ['home', 'Accueil'],
    ['skill', 'Compétences'],
    ['career', 'Carrière'],
    ['reputation', 'Réputation'],
    ['journal', 'Journal'],
  ];
  const xp = typeof capture.xp === 'number' ? `${capture.xp} %` : String(capture.xp).replace(/\s*XP\s*$/i, '');
  return `<header class="topbar panel">
    <div class="logo"><span>CYBER</span>LIFE<span class="logo-rule"></span></div>
    <nav>${navigation.map(([name, label], index) => `<span class="nav-item ${index === 0 ? 'current' : ''}">${icon(name)}${label}</span>`).join('')}</nav>
    <div class="day">${icon('clock')}<div>${escape(day)}<strong>${escape(capture.time)}</strong></div></div>
    <div class="wallet">${icon('coin')}<strong>${money(capture.money)}</strong></div>
    <div class="experience"><div><strong>Niveau ${escape(capture.level)}</strong><span>${escape(xp)} XP</span></div>${bar(capture.xp)}</div>
  </header>`;
}

function quests(capture) {
  const objectives = capture.objectives || [];
  const done = objectives.filter((objective) => objective.done).length;
  return `<aside class="quests panel">
    <div class="eyebrow amber">${icon('journal')} Quête principale</div>
    <h1>${escape(capture.questTitle)}</h1>
    <p class="quest-description">${escape(capture.questDescription)}</p>
    <ul class="objectives">${objectives.map((objective) => `<li class="${objective.done ? 'done' : ''}"><span class="checkbox">${objective.done ? icon('check') : ''}</span><span>${escape(objective.label)}</span></li>`).join('')}</ul>
    <div class="quest-progress"><span>Progression</span><strong>${done} / ${objectives.length}</strong></div>
    ${bar(objectives.length ? (done / objectives.length) * 100 : 0)}
    ${(capture.secondary || []).length ? `<div class="secondary"><div class="eyebrow">Quêtes secondaires</div>${capture.secondary.map((quest) => `<div class="side-quest"><div><span>${escape(quest.label)}</span><strong>${escape(quest.progress)}${typeof quest.progress === 'number' ? ' %' : ''}</strong></div>${bar(quest.progress, 'violet')}</div>`).join('')}</div>` : ''}
    <div class="quest-footer"><kbd>J</kbd> Ouvrir le journal</div>
  </aside>`;
}

function needs(capture) {
  const items = [
    ['energy', 'Énergie', 'lightning', 'energy'],
    ['hunger', 'Faim', 'food', 'hunger'],
    ['mood', 'Humeur', 'mood', 'mood'],
    ['health', 'Santé', 'heart', 'health'],
  ];
  return `<aside class="needs panel"><div class="needs-header"><span>John Doe</span><span class="status-dot"></span><span>En forme</span></div>${items.map(([key, label, name, color]) => `<div class="need ${color}">${icon(name)}<span>${label}</span>${bar(capture.needs?.[key] ?? 75)}<strong>${escape(capture.needs?.[key] ?? 75)}<small>/100</small></strong></div>`).join('')}</aside>`;
}

function actions(capture) {
  const actions = [
    ['computer', 'Ordinateur'],
    ['phone', 'Téléphone'],
    ['bag', 'Inventaire'],
    ['book', 'Formations'],
    ['skill', 'Compétences'],
    ['moon', 'Repos'],
  ];
  return `<div class="actions panel">${actions.map(([name, label], index) => `<div class="action ${capture.app !== 'none' && index === 0 ? 'selected' : ''}"><kbd>${index + 1}</kbd>${icon(name)}<span>${label}</span></div>`).join('')}</div>`;
}

function notification(capture) {
  if (!capture.notification) return '';
  const note = capture.notification;
  const tone = ['success', 'warning', 'danger', 'info'].includes(note.tone) ? note.tone : 'info';
  return `<aside class="phone panel ${tone}"><div class="phone-top"><span class="phone-speaker"></span><span>${escape(capture.time)}</span>${icon('phone')}</div><div class="phone-source">${icon(tone === 'danger' || tone === 'warning' ? 'warning' : tone === 'success' ? 'reputation' : 'mail')}<span>CYBERLIFE · À L’INSTANT</span><span class="notification-dot"></span></div><h2>${escape(note.title)}</h2><p>${escape(note.text)}</p><div class="phone-bottom"><kbd>2</kbd> Ouvrir le téléphone${icon('arrow')}</div></aside>`;
}

const badge = (text, tone = '') => `<span class="badge ${tone}">${escape(text)}</span>`;
const metric = (label, value, detail, tone = '') =>
  `<div class="metric ${tone}"><span>${escape(label)}</span><strong>${escape(value)}</strong><small>${escape(detail)}</small></div>`;
const heading = (eyebrow, title, description, tag = '') =>
  `<div class="app-heading"><div><div class="app-eyebrow">${escape(eyebrow)}</div><h2>${escape(title)}</h2><p>${escape(description)}</p></div>${tag}</div>`;
const appButton = (label, iconName = 'arrow') => `<span class="app-button">${escape(label)}${icon(iconName)}</span>`;

function desktopApp() {
  return `${heading('Plateforme de formation', 'Un premier pas vers votre nouvelle vie.', 'Apprenez à votre rythme. Chaque leçon fait avancer votre personnage.', badge('Profil débutant', 'blue'))}
    <div class="learning-layout"><section class="featured-course"><div class="course-symbol">${icon('reputation')}</div><span class="app-eyebrow">VOTRE PARCOURS</span><h3>Les bases de la cybersécurité</h3><p>Comprendre les risques, protéger les données et adopter les bons réflexes.</p><div class="course-facts"><span>${icon('clock')} 15 min</span><span>${icon('book')} 4 leçons</span><span>+ 120 XP</span></div><div class="course-progress"><span>Leçon 1 · Comprendre le numérique</span><strong>25 %</strong></div>${bar(25)}${appButton('Reprendre la formation')}</section>
    <div class="desktop-widgets"><div class="app-card message-card"><div class="widget-label">${icon('mail')} MESSAGERIE <span class="unread">1</span></div><strong>Bienvenue, John !</strong><p>Votre compte est prêt. Commencez par les bases : aucune expérience n’est nécessaire.</p><span class="muted">L’équipe Formation · 21:04</span></div><div class="app-card"><div class="widget-label">${icon('career')} CONTRATS</div><strong>Votre première mission vous attend</strong><p>Terminez votre première formation pour débloquer les contrats débutants.</p>${badge('Niveau 2 requis')}</div></div></div>
    <div class="app-bottom"><span>${icon('folder')} Mes fichiers <strong>Documents · 3 éléments</strong></span><span>${icon('terminal')} Terminal <strong>Aucune session active</strong></span></div>`;
}

function confidentialityApp() {
  return `${heading('Contrat #001 · Boutique Les Lucioles', 'Des informations trop accessibles', 'Laboratoire simulé · Tous les comptes et toutes les données sont fictifs.', badge('Confidentialité', 'amber'))}
    <div class="mission-summary">${metric('Périmètre', 'Boutique de test', 'Accès web · compte invité')}${metric('Éléments à examiner', '3 données exposées', 'Un signalement à qualifier', 'alert')}${metric('Analyse', 'En cours', '2 vérifications effectuées')}</div>
    <div class="diagnostic-layout"><section class="app-card"><div class="card-title"><h3>Contrôle des accès</h3>${badge('Lecture invitée', 'red')}</div><table><thead><tr><th>Donnée fictive</th><th>Exemple masqué</th><th>État</th></tr></thead><tbody><tr><td>Adresse e-mail</td><td>c***@exemple.test</td><td><span class="state warn">Accessible</span></td></tr><tr><td>Adresse de livraison</td><td>12, rue des ***</td><td><span class="state warn">Accessible</span></td></tr><tr><td>Historique d’achat</td><td>Commande fictive #104</td><td><span class="state warn">Accessible</span></td></tr></tbody></table><div class="table-note">${icon('lock')} Aucune donnée réelle n’est utilisée dans cet exercice.</div></section>
    <section class="app-card evidence"><h3>Carnet d’enquête</h3><div class="evidence-item">${icon('check')}<div><strong>Signalement examiné</strong><p>Une page est visible sans connexion.</p></div></div><div class="evidence-item">${icon('check')}<div><strong>Périmètre identifié</strong><p>Trois catégories de données clients.</p></div></div><div class="evidence-item pending">${icon('search')}<div><strong>Prochaine étape</strong><p>Expliquer le risque et recommander un accès limité.</p></div></div></section></div><div class="app-status">${icon('journal')} Votre diagnostic sera ajouté au rapport.${appButton('Rédiger le rapport')}</div>`;
}

function integrityApp() {
  return `${heading('Contrat #004 · Atelier Pixel', 'Quelque chose a changé dans le catalogue.', 'Comparez les prix de référence et les données publiées dans la boutique fictive.', badge('Intégrité', 'amber'))}
    <div class="integrity-toolbar"><span>${icon('folder')} Catalogue · import #284</span><span>Dernière mise à jour : 20:41</span>${badge('3 écarts détectés', 'red')}</div>
    <div class="diagnostic-layout"><section class="app-card"><div class="card-title"><h3>Comparer les versions</h3><span class="muted">6 articles examinés</span></div><table class="price-table"><thead><tr><th>Article fictif</th><th>Référence</th><th>Publié</th><th>Écart</th></tr></thead><tbody><tr><td>Lampe de bureau</td><td>24,00 €</td><td class="changed">2,40 €</td><td class="changed">− 90 %</td></tr><tr><td>Clavier compact</td><td>89,00 €</td><td class="changed">8,90 €</td><td class="changed">− 90 %</td></tr><tr><td>Support d’écran</td><td>36,00 €</td><td class="changed">3,60 €</td><td class="changed">− 90 %</td></tr><tr><td>Tapis de souris</td><td>18,00 €</td><td>18,00 €</td><td class="good">Conforme</td></tr></tbody></table></section>
    <section class="app-card evidence"><h3>Historique des changements</h3><div class="timeline"><div><span>20:38</span><strong>Version de référence validée</strong><p>Catalogue sauvegardé.</p></div><div class="timeline-alert"><span>20:41</span><strong>Import automatique #284</strong><p>Trois prix modifiés lors de l’import.</p></div><div><span>20:46</span><strong>Signalement de la boutique</strong><p>Comparaison demandée.</p></div></div></section></div><div class="app-status">${icon('warning')} Hypothèse à vérifier : erreur dans le traitement des prix.${appButton('Préparer une correction')}</div>`;
}

function availabilityApp(capture) {
  const [hour, minute] = capture.time.split(':').map(Number);
  const timeBefore = (minutes) => {
    const total = (((hour * 60 + minute - minutes) % 1440) + 1440) % 1440;
    return `${String(Math.floor(total / 60)).padStart(2, '0')}:${String(total % 60).padStart(2, '0')}`;
  };
  const incidentTime = timeBefore(5);
  return `${heading('Centre de surveillance · Atelier numérique', 'Rétablir le service, étape par étape.', 'Incident simulé #018 · Diagnostic de disponibilité', badge('Blue Team', 'blue'))}
    <div class="mission-summary">${metric('Boutique web', 'Indisponible', `Incident ouvert à ${incidentTime}`, 'alert')}${metric('Services affectés', '1 sur 4', 'Périmètre limité à la boutique')}${metric('Intervention', '3 / 5 étapes', 'Cause identifiée', 'positive')}</div>
    <div class="diagnostic-layout"><section class="app-card monitoring"><div class="card-title"><h3>Disponibilité du service</h3><span class="chart-key"><i></i> Temps de réponse</span></div><div class="chart"><div class="chart-grid"><span>2 s</span><span>1 s</span><span>0 s</span></div><svg viewBox="0 0 550 126" preserveAspectRatio="none"><path class="chart-fill" d="M0 114 40 112 75 113 110 105 140 108 175 99 210 106 245 92 280 86 315 63 350 45 385 14 420 12 455 10 490 10 550 10V126H0Z"/><path class="chart-line" d="m0 114 40-2 35 1 35-8 30 3 35-9 35 7 35-14 35-6 35-23 35-18 35-31 35-2 35-2h95"/><path class="chart-limit" d="M386 0v126"/></svg><span class="incident-marker">Incident · ${escape(incidentTime)}</span></div><div class="chart-labels">${[20, 15, 10, 5, 0].map((minutes) => `<span>${escape(timeBefore(minutes))}</span>`).join('')}</div><div class="service-line"><span>${icon('server')} Base de données</span><span class="state good">Opérationnelle</span></div><div class="service-line"><span>${icon('server')} Paiement</span><span class="state good">Opérationnel</span></div></section>
    <section class="app-card evidence"><div class="card-title"><h3>Suivi de l’incident</h3>${badge('Priorité haute', 'red')}</div><div class="incident-cause">${icon('warning')}<div><strong>File d’attente saturée</strong><p>Le service ne traite plus les demandes dans le délai attendu.</p></div></div><div class="evidence-item">${icon('check')}<div><strong>Cause isolée</strong><p>Les autres services fonctionnent.</p></div></div>${appButton('Restaurer le service', 'server')}<span class="muted final-note">Une vérification sera demandée après la restauration.</span></section></div>`;
}

function redTeamApp(capture) {
  return `${heading('Laboratoire de formation · Mission #012', 'Trouver la faiblesse. Comprendre son impact.', 'Environnement fictif isolé · Périmètre explicitement autorisé', badge(capture.timer || '12:48', 'timer'))}
    <div class="scope-banner">${icon('reputation')}<strong>Autorisation active</strong><span>lab.cyberlife.test · 3 systèmes de test · Aucune donnée réelle</span>${badge('Red Team', 'red')}</div>
    <div class="red-layout"><section class="lab-console"><div class="console-header">${icon('terminal')} Console du laboratoire<span>Simulation pédagogique</span></div><div class="console-content"><p class="console-muted">CYBERLIFE · ESPACE D’EXERCICE AUTORISÉ</p><p><span class="console-prompt">atelier ›</span> Charger le périmètre de la mission</p><p class="console-success">✓ Autorisation vérifiée · 3 systèmes accessibles</p><p><span class="console-prompt">atelier ›</span> Examiner la configuration de test</p><p class="console-muted">Analyse des paramètres de démonstration…</p><p class="console-warning">! Une règle d’accès mérite votre attention</p><p class="console-muted">Indice : comparer les droits des deux profils fictifs.</p><p class="console-last"><span class="console-prompt">atelier ›</span> En attente de votre diagnostic<span class="terminal-caret"></span></p></div><div class="console-footer">${icon('lock')} Interface simulée · Aucune commande système exécutée</div></section><div class="lab-sidebar"><section class="app-card"><h3>Périmètre autorisé</h3><div class="scope-line">${icon('globe')} Application de test${icon('check')}</div><div class="scope-line">${icon('server')} Serveur de laboratoire${icon('check')}</div><div class="scope-line">${icon('folder')} Données fictives${icon('check')}</div></section><section class="app-card"><h3>Votre rapport</h3><div class="report-step"><span>01</span><div><strong>Observation</strong><p>Une règle d’accès incohérente.</p></div></div><div class="report-step"><span>02</span><div><strong>Impact à vérifier</strong><p>Utiliser les profils de test.</p></div></div>${appButton('Ouvrir le rapport')}</section></div></div>`;
}

function computerWindow(capture) {
  if (!capture.app || capture.app === 'none') return '';
  const content = {
    desktop: desktopApp,
    confidentiality: confidentialityApp,
    integrity: integrityApp,
    'blue-team': () => availabilityApp(capture),
    'red-team': () => redTeamApp(capture),
  }[capture.app];
  if (!content) throw new Error(`Application inconnue pour ${capture.id} : ${capture.app}`);
  const activeTab = capture.app === 'desktop' ? 'Formations' : capture.app === 'red-team' ? 'Terminal' : 'Contrats';
  const tabs = [
    ['globe', 'Navigateur'],
    ['mail', 'Messagerie'],
    ['folder', 'Fichiers'],
    ['terminal', 'Terminal'],
    ['career', 'Contrats'],
    ['book', 'Formations'],
  ];
  return `<section class="computer-window"><div class="window-title"><span>${icon('computer')} Ordinateur personnel <span class="window-separator">/</span> ${escape(activeTab)}</span><div class="window-controls"><i></i><i></i>${icon('close')}</div></div><div class="computer-tabs">${tabs.map(([name, title]) => `<div class="computer-tab ${activeTab === title ? 'active' : ''}">${icon(name)}${title}${title === 'Messagerie' && capture.app === 'desktop' ? '<b>1</b>' : ''}</div>`).join('')}</div><div class="application ${escape(capture.app)}">${content()}</div><div class="window-status"><span><i class="status-dot"></i> Session locale · John Doe</span><span>CyberOS · Environnement de jeu</span></div></section><div class="computer-exit"><kbd>Échap</kbd> Quitter l’ordinateur</div>`;
}

// Coins de la surface visible des écrans dans chaque scène 1920 × 1080.
// Ordre : haut gauche, haut droite, bas droite, bas gauche.
const screenCorners = {
  'premier-ordinateur': [
    [827, 344],
    [1268, 344],
    [1275, 659],
    [824, 659],
  ],
  'donnees-exposees': [
    [984, 366],
    [1350, 367],
    [1370, 635],
    [1003, 665],
  ],
  'boutique-compromise': [
    [1069, 378],
    [1258, 377],
    [1252, 535],
    [1059, 526],
  ],
  'defendre-systeme': [
    [1074, 430],
    [1278, 430],
    [1278, 560],
    [1074, 560],
  ],
  'penser-comme-attaquant': [
    [550, 431],
    [867, 432],
    [867, 609],
    [550, 636],
  ],
};

function screenTransform(corners) {
  const [[x0, y0], [x1, y1], [x2, y2], [x3, y3]] = corners;
  const dx1 = x1 - x2;
  const dx2 = x3 - x2;
  const dy1 = y1 - y2;
  const dy2 = y3 - y2;
  const dx3 = x0 - x1 + x2 - x3;
  const dy3 = y0 - y1 + y2 - y3;
  const denominator = dx1 * dy2 - dx2 * dy1;
  if (Math.abs(denominator) < 0.001) throw new Error('Surface d’écran invalide.');
  const g = (dx3 * dy2 - dx2 * dy3) / denominator;
  const h = (dx1 * dy3 - dx3 * dy1) / denominator;
  const a = (x1 - x0 + g * x1) / 1050;
  const b = (y1 - y0 + g * y1) / 1050;
  const c = (x3 - x0 + h * x3) / 640;
  const d = (y3 - y0 + h * y3) / 640;
  return `matrix3d(${[a, b, 0, g / 1050, c, d, 0, h / 640, 0, 0, 1, 0, x0, y0, 0, 1].join(',')})`;
}

function computer(capture) {
  if (!capture.app || capture.app === 'none') return '';
  const corners = screenCorners[capture.id];
  if (!corners) throw new Error(`Surface d’écran manquante : ${capture.id}`);
  if (capture.id === 'boutique-compromise') {
    // Cette scène montre un écran beaucoup plus petit : une interface dédiée,
    // lisible à cette échelle, évite les caractères réduits à quelques pixels.
    return `<section class="computer-window shop-screen" style="transform:${screenTransform(corners)}"><div class="shop-screen__header"><strong>ATELIER PIXEL</strong><span>CATALOGUE</span><span class="shop-screen__dots">● ● ●</span></div><div class="shop-screen__body"><div class="shop-screen__heading"><div><small>CONTRÔLE DES PRIX</small><h2>Comparer les prix</h2></div><span class="shop-screen__alert">3 écarts</span></div><div class="shop-screen__columns"><span>ARTICLE</span><span>RÉF.</span><span>PUBLIÉ</span></div><div class="shop-screen__row"><span>Lampe</span><span>24 €</span><strong>2,40 €</strong></div><div class="shop-screen__row"><span>Clavier</span><span>89 €</span><strong>8,90 €</strong></div><div class="shop-screen__row"><span>Support</span><span>36 €</span><strong>3,60 €</strong></div><div class="shop-screen__footer"><span>●</span> Prix à vérifier</div></div></section>`;
  }
  return computerWindow(capture)
    .replace(
      '<section class="computer-window">',
      `<section class="computer-window" style="transform:${screenTransform(corners)}">`,
    )
    .replace('<div class="computer-exit"><kbd>Échap</kbd> Quitter l’ordinateur</div>', '');
}

function interaction(capture) {
  if (capture.app && capture.app !== 'none') return '';
  const data = capture.interaction;
  if (!data) return '<span class="reticle"></span>';
  const label = typeof data === 'string' ? data : data.label;
  const bounds = typeof data === 'object' ? data.bounds || data : {};
  const points = typeof data === 'object' ? data.outline : null;
  const validPoints = (value) => typeof value === 'string' && /^[\d.,\s-]+$/.test(value);
  const polylines = validPoints(points)
    ? [points]
    : Array.isArray(points) &&
        points.every((point) => Array.isArray(point) && point.length === 2 && point.every(Number.isFinite))
      ? [points.map((point) => point.join(',')).join(' ')]
      : Array.isArray(points)
        ? points.filter(validPoints)
        : [];
  const outline = polylines.length
    ? `<svg class="interaction-outline" viewBox="0 0 1920 1080" aria-hidden="true">${polylines.map((line) => `<polyline points="${escape(line)}"/>`).join('')}</svg>`
    : typeof data === 'object' && [bounds.x, bounds.y, bounds.width, bounds.height].every(Number.isFinite)
      ? `<div class="object-outline" style="left:${bounds.x}px;top:${bounds.y}px;width:${bounds.width}px;height:${bounds.height}px"></div>`
      : '';
  return `${outline}<span class="reticle"></span><div class="interaction">${icon('computer')}<span>${escape(String(label).replace(/^E\s*[—–-]\s*/i, ''))}</span><kbd>E</kbd><small>Utiliser</small></div>`;
}

const styles = `
  *{box-sizing:border-box}html,body{width:1920px;height:1080px;margin:0;overflow:hidden}body{font-family:Archivo,Arial,sans-serif;color:#ecebe7;font-size:16px;font-synthesis:none;-webkit-font-smoothing:antialiased}h1,h2,h3,p{margin:0}.frame{position:relative;width:1920px;height:1080px;overflow:hidden;background:#0a0b0d}.scene{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}.vignette{position:absolute;inset:0;background:linear-gradient(180deg,rgba(5,6,8,.12),transparent 24%,transparent 70%,rgba(5,6,8,.24)),linear-gradient(90deg,rgba(5,6,8,.10),transparent 32%)}.icon{width:22px;height:22px;flex:none;vertical-align:middle}.panel{background:rgba(10,11,13,.86);border:1px solid rgba(236,235,231,.22);border-radius:7px;box-shadow:0 5px 22px #0004}.topbar{position:absolute;top:20px;left:24px;right:24px;height:65px;display:flex;align-items:center;padding:0 22px;gap:25px;box-shadow:0 3px 15px #0004}.logo{width:210px;display:flex;align-items:center;font-size:29px;font-weight:700;letter-spacing:.01em;white-space:nowrap}.logo>span:first-child{font-weight:400;color:#a7a6a1}.logo-rule{width:1px;height:28px;margin-left:25px;background:#ffffff26}.topbar nav{display:flex;gap:26px;align-items:center;flex:1}.nav-item{display:flex;gap:8px;align-items:center;font-size:16px;color:#b2b1ac;white-space:nowrap}.nav-item .icon{width:20px;height:20px}.nav-item.current{color:#f2c27a}.day{display:flex;align-items:center;gap:11px;white-space:nowrap}.day>.icon{color:#b3ada0}.day>div{font-size:13px;color:#c1c0ba}.day strong{font-size:18px;display:block;margin-top:3px;font-weight:500;font-variant-numeric:tabular-nums}.wallet{display:flex;gap:9px;align-items:center;padding:0 24px;border-left:1px solid #ffffff24;border-right:1px solid #ffffff24}.wallet .icon{color:#f2c27a}.wallet strong{font-size:20px;font-weight:500;white-space:nowrap}.experience{width:190px;flex:none}.experience>div{display:flex;justify-content:space-between;align-items:center;margin-bottom:9px;gap:10px}.experience strong{font-size:15px;font-weight:500;white-space:nowrap}.experience>div>span{font-size:11px;color:#b9b8b2;white-space:nowrap}.bar{display:block;height:4px;background:#ffffff20;border-radius:3px;overflow:hidden}.bar>span{display:block;height:100%;background:#f2c27a;border-radius:inherit}.quests{position:absolute;left:24px;top:106px;width:400px;padding:23px 23px 0}.eyebrow{font-size:12px;font-weight:600;letter-spacing:.085em;text-transform:uppercase;color:#a5a39e;display:flex;align-items:center;gap:9px}.eyebrow>.icon{width:16px;height:16px}.amber{color:#f2c27a}.quests h1{font-size:25px;font-weight:600;letter-spacing:-.02em;line-height:1.2;margin-top:13px}.quest-description{font-size:15px;color:#c8c5bd;line-height:1.5;margin-top:10px}.objectives{list-style:none;margin:22px 0 20px;padding:0;display:grid;gap:13px}.objectives li{display:flex;gap:12px;font-size:16px;line-height:1.4;color:#edece8}.checkbox{display:grid;place-items:center;width:16px;height:16px;border:1px solid #ffffff6b;border-radius:3px;flex:none;margin-top:3px}.checkbox>.icon{width:13px;height:13px}.objectives li.done{color:#a3a49b}.done .checkbox{background:#a8bd9320;border-color:#a8bd937a;color:#b2c79d}.quest-progress{display:flex;justify-content:space-between;font-size:12px;color:#aaa9a2;margin-bottom:8px}.quest-progress>strong{font-weight:500;color:#e8dfcf}.secondary{border-top:1px solid #ffffff1c;margin-top:21px;padding-top:20px}.secondary>.eyebrow{font-size:11px;color:#b9a7c5}.side-quest{margin-top:15px}.side-quest>div{display:flex;justify-content:space-between;font-size:14px;gap:10px;margin-bottom:9px}.side-quest strong{font-size:12px;white-space:nowrap;font-weight:400;color:#aaa6ae}.violet>span{background:#b6a0c3}.quest-footer{margin:21px -23px 0;padding:11px 23px;border-top:1px solid #ffffff1c;display:flex;align-items:center;gap:8px;font-size:11px;color:#aaa9a4}kbd{font-family:inherit;display:inline-grid;place-items:center;border:1px solid #ffffff3c;background:#ffffff09;color:#d5d3cb;font-size:11px;font-weight:500;border-radius:3px;min-width:21px;min-height:20px;padding:1px 4px}.needs{position:absolute;left:24px;bottom:24px;width:344px;padding:17px 19px 18px}.needs-header{display:flex;gap:6px;align-items:center;font-size:11px;color:#b9bab0;margin-bottom:16px}.needs-header>span:first-child{font-size:14px;font-weight:600;margin-right:auto;color:#e6e3db}.status-dot{width:6px;height:6px;display:inline-block;background:#9eb88b;border-radius:50%;flex:none}.need{display:grid;grid-template-columns:19px 59px 1fr 56px;gap:10px;align-items:center;margin-top:13px;font-size:12px}.need>.icon{width:17px;height:17px;color:var(--need)}.need .bar{height:5px}.need .bar>span{background:var(--need)}.need>strong{font-size:12px;font-weight:500;text-align:right;font-variant-numeric:tabular-nums}.need small{font-size:9px;color:#aaa79f;margin-left:2px}.energy{--need:#d4bc81}.hunger{--need:#d8a37c}.mood{--need:#a79cc2}.health{--need:#9ab491}.actions{position:absolute;bottom:24px;left:50%;transform:translateX(-50%);height:88px;display:flex;padding:8px 7px;gap:3px}.action{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;width:96px;gap:8px;color:#bdbbb4;border-radius:4px}.action>.icon{width:25px;height:25px}.action>span{font-size:11px}.action kbd{position:absolute;left:5px;top:2px;min-width:16px;min-height:16px;font-size:9px;opacity:.75}.action.selected{background:#f2c27a12;color:#f2c27a;box-shadow:inset 0 0 0 1px #f2c27a3d}.phone{position:absolute;right:24px;bottom:24px;width:310px;padding:0 19px 0;border-radius:15px 15px 9px 9px;background:rgba(15,16,19,.95);--note:#b6c6d4}.phone.warning{--note:#f2c27a}.phone.danger{--note:#d99c8d}.phone.success{--note:#acc39a}.phone-top{display:flex;align-items:center;justify-content:flex-end;gap:8px;height:35px;font-size:10px;color:#a9a8a2;border-bottom:1px solid #ffffff13;position:relative}.phone-top>.icon{width:12px;height:12px}.phone-speaker{position:absolute;left:50%;top:9px;transform:translateX(-50%);width:43px;height:4px;border-radius:4px;background:#ffffff26}.phone-source{display:flex;gap:7px;align-items:center;font-size:9px;letter-spacing:.06em;color:#b2b0a8;padding-top:17px}.phone-source>.icon{width:17px;height:17px;color:var(--note)}.notification-dot{width:5px;height:5px;background:var(--note);border-radius:50%;margin-left:auto}.phone h2{font-size:18px;line-height:1.25;margin-top:12px;font-weight:500;color:#eeece4}.phone p{font-size:13px;line-height:1.55;margin-top:7px;color:#b9b6ae}.phone-bottom{border-top:1px solid #ffffff1d;display:flex;align-items:center;gap:6px;padding:12px 0;margin-top:16px;font-size:10px;color:#bcb9af}.phone-bottom>kbd{font-size:9px;min-width:16px;min-height:16px}.phone-bottom>.icon{width:15px;height:15px;margin-left:auto}.reticle{position:absolute;left:959px;top:539px;width:4px;height:4px;border:1px solid #ffffffce;border-radius:50%;box-shadow:0 0 3px #000}.reticle:after{content:'';position:absolute;inset:-4px;border:1px solid #ffffff32;border-radius:50%}.interaction{position:absolute;left:1020px;top:650px;display:flex;align-items:center;gap:11px;color:#eeeae0;background:rgba(10,11,13,.82);border:1px solid #f2c27a61;border-radius:5px;padding:12px 16px;box-shadow:0 3px 12px #0005}.interaction>.icon{width:20px;height:20px;color:#f2c27a}.interaction>span{font-size:16px}.interaction>kbd{min-width:27px;min-height:27px;border-color:#f2c27a80;color:#f2c27a;margin-left:12px;font-size:13px}.interaction small{font-size:12px;color:#d5d0c3}.object-outline{position:absolute;border:1px solid #f2c27a88;border-radius:5px;box-shadow:0 0 2px #f2c27a33;pointer-events:none}.computer-window{position:absolute;left:510px;top:185px;width:1050px;height:640px;display:flex;flex-direction:column;background:#e7e6e0;border:1px solid #11161c;border-radius:8px;overflow:hidden;box-shadow:0 14px 60px #0007,0 0 0 1px #ffffff30;color:#2c3033}.window-title{height:35px;flex:none;display:flex;align-items:center;justify-content:space-between;padding:0 15px;background:#282b2e;color:#e1e0d9;font-size:12px}.window-title>span{display:flex;align-items:center;gap:8px}.window-title .icon{width:15px;height:15px}.window-separator{margin:0 5px;color:#777a7b}.window-controls{display:flex;align-items:center;gap:18px;color:#a8aaa8}.window-controls>i:first-child{width:10px;border-bottom:1px solid currentColor}.window-controls>i:nth-child(2){width:9px;height:8px;border:1px solid currentColor}.window-controls>.icon{width:12px;height:12px}.computer-tabs{height:47px;background:#d5d6d0;border-bottom:1px solid #bcbfb8;display:flex;align-items:stretch;padding:5px 10px 0;gap:6px;flex:none}.computer-tab{font-size:12px;display:flex;align-items:center;justify-content:center;gap:7px;padding:0 20px;color:#626666;border:1px solid transparent;border-radius:5px 5px 0 0}.computer-tab>.icon{width:17px;height:17px}.computer-tab.active{color:#282e31;background:#f1f0ea;border-color:#bfc1bb;border-bottom-color:#f1f0ea;margin-bottom:-1px}.computer-tab>b{font-size:9px;display:grid;place-items:center;width:15px;height:15px;background:#816b46;border-radius:50%;color:#fff;font-weight:500}.application{background:#f1f0ea;padding:23px 25px 0;flex:1;min-height:0;overflow:hidden}.app-heading{display:flex;justify-content:space-between;gap:16px;align-items:flex-start;margin-bottom:20px}.app-eyebrow{font-size:10px;font-weight:600;letter-spacing:.075em;text-transform:uppercase;color:#747771;margin-bottom:9px}.app-heading h2{font-size:24px;line-height:1.15;letter-spacing:-.025em;font-weight:600;color:#292f32}.app-heading p{font-size:12px;color:#777b75;line-height:1.5;margin-top:8px}.badge{display:inline-flex;align-items:center;padding:5px 9px;border-radius:4px;background:#e7e6df;border:1px solid #d4d4cd;color:#6e736b;font-size:10px;font-weight:500;white-space:nowrap;align-self:flex-start}.badge.amber{background:#f7e8ce;border-color:#deccb0;color:#826238}.badge.blue{background:#e4eaf0;border-color:#c3cdd7;color:#557087}.badge.red{background:#f3e2db;border-color:#e0c4b9;color:#a26652}.badge.timer{font-size:24px;font-variant-numeric:tabular-nums;letter-spacing:.03em;padding:6px 13px;background:#ece1cf;border-color:#d0bb99;color:#84612e}.app-card{background:#fbfaf6;border:1px solid #d9dbd3;border-radius:6px;padding:17px}.app-card h3{font-size:14px;font-weight:600;color:#333b3d}.app-card p{font-size:12px;line-height:1.6;color:#73796f}.learning-layout{display:grid;grid-template-columns:1.25fr 1fr;gap:18px}.featured-course{background:#e4e8df;border:1px solid #c8d0c1;border-radius:6px;padding:22px;position:relative;min-height:300px}.course-symbol{position:absolute;right:20px;top:20px;width:52px;height:52px;display:grid;place-items:center;border:1px solid #aeb9a2;border-radius:12px;color:#6c7e5b;background:#d6ddcc}.course-symbol>.icon{width:28px;height:28px}.featured-course>.app-eyebrow{margin-top:2px;font-size:9px;color:#6f7a65}.featured-course h3{font-size:23px;line-height:1.2;letter-spacing:-.02em;font-weight:600;color:#384135;max-width:330px;margin-top:18px}.featured-course>p{max-width:365px;font-size:13px;line-height:1.6;color:#68715f;margin-top:12px}.course-facts{display:flex;gap:18px;margin-top:19px;color:#6b7762;font-size:11px}.course-facts>span{display:flex;align-items:center;gap:5px}.course-facts .icon{width:14px;height:14px}.course-progress{display:flex;justify-content:space-between;font-size:10px;color:#627055;margin:22px 0 8px}.course-progress strong{font-weight:500}.featured-course>.bar{background:#c9d0c1;height:4px}.featured-course>.bar>span{background:#85976e}.app-button{display:inline-flex;align-items:center;justify-content:center;gap:12px;background:#4e5d45;color:#f5f4ed;border:1px solid #43523b;border-radius:4px;padding:10px 13px;font-size:11px;font-weight:500;white-space:nowrap}.app-button>.icon{width:14px;height:14px}.featured-course>.app-button{margin-top:20px}.desktop-widgets{display:grid;gap:13px;grid-template-rows:1fr 1fr}.widget-label{display:flex;align-items:center;gap:7px;font-size:9px;font-weight:600;letter-spacing:.045em;color:#757d72;margin-bottom:12px}.widget-label>.icon{width:15px;height:15px}.widget-label>.unread{margin-left:auto;background:#ddc7a3;border-radius:50%;width:16px;height:16px;display:grid;place-items:center;color:#795c31}.desktop-widgets strong{font-size:14px;font-weight:500}.desktop-widgets p{margin-top:8px;font-size:12px;line-height:1.55}.muted{font-size:10px;color:#858b80}.message-card>.muted{display:block;margin-top:12px}.desktop-widgets .badge{margin-top:13px}.app-bottom{display:flex;gap:25px;margin-top:19px;border-top:1px solid #daddd3;padding-top:14px;font-size:11px;color:#626b5f}.app-bottom>span{display:flex;align-items:center;gap:7px}.app-bottom .icon{width:16px;height:16px}.app-bottom strong{font-size:10px;font-weight:400;color:#8c9187;margin-left:7px}.window-status{height:24px;flex:none;display:flex;align-items:center;justify-content:space-between;padding:0 13px;background:#e1e3da;border-top:1px solid #ced3c5;color:#727a6c;font-size:9px}.window-status>span{display:flex;align-items:center;gap:6px}.window-status .status-dot{width:4px;height:4px;background:#7e9368}.computer-exit{position:absolute;left:920px;top:844px;display:flex;align-items:center;gap:9px;padding:8px 12px;background:#0a0b0dbd;border-radius:4px;font-size:11px;color:#d2d0c6}.computer-exit>kbd{font-size:10px}.mission-summary{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-bottom:17px}.metric{padding:12px 15px;background:#e7e8e1;border:1px solid #d4d8cc;border-radius:5px}.metric>span{font-size:10px;color:#7b8275}.metric>strong{display:block;font-size:19px;font-weight:500;line-height:1.2;color:#414b3b;margin-top:7px;letter-spacing:-.02em}.metric>small{font-size:10px;display:block;color:#8a9084;margin-top:7px}.metric.alert>strong{color:#a5724c}.metric.positive>strong{color:#63804e}.diagnostic-layout{display:grid;grid-template-columns:1.55fr 1fr;gap:14px}.card-title{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:14px}.card-title>.badge{font-size:8px;padding:4px 7px}.card-title>.muted{font-size:9px}table{width:100%;border-collapse:collapse;font-size:11px}th{text-align:left;font-weight:500;font-size:9px;letter-spacing:.02em;color:#858b81;background:#f0f1e9;padding:10px 8px;white-space:nowrap}td{padding:12px 8px;border-bottom:1px solid #e5e7dd;color:#5d675a}tbody tr:last-child td{border-bottom:0}.state{white-space:nowrap;display:inline-flex;align-items:center;gap:5px;font-size:9px}.state:before{content:'';width:4px;height:4px;border-radius:50%;background:currentColor}.state.warn{color:#ad8045}.state.good,.good{color:#6a8557}.table-note{margin-top:13px;padding-top:12px;border-top:1px solid #e4e6db;color:#959b8e;font-size:9px;display:flex;align-items:center;gap:6px}.table-note>.icon{width:12px;height:12px}.evidence>h3{margin-bottom:16px}.evidence-item{display:flex;gap:10px;margin-top:14px}.evidence-item>.icon{width:16px;height:16px;color:#80976b;margin-top:1px}.evidence-item strong{font-size:11px;font-weight:500;color:#515d49}.evidence-item p{font-size:10px;line-height:1.5;margin-top:5px}.evidence-item.pending>.icon{color:#b28b56}.evidence-item.pending strong{color:#977647}.app-status{display:flex;align-items:center;gap:8px;font-size:10px;color:#888d81;margin-top:15px}.app-status>.icon{width:14px;height:14px}.app-status>.app-button{margin-left:auto}.integrity-toolbar{display:flex;align-items:center;gap:18px;border:1px solid #d8dccf;background:#e7eae0;border-radius:4px;padding:11px 13px;margin-bottom:17px;font-size:10px;color:#7b8472}.integrity-toolbar>span:first-child{display:flex;gap:7px;align-items:center;color:#5b6751}.integrity-toolbar .icon{width:14px;height:14px}.integrity-toolbar>.badge{margin-left:auto;font-size:9px;padding:3px 7px}.integrity .app-heading{margin-bottom:19px}.integrity .diagnostic-layout{grid-template-columns:1.6fr 1fr}.integrity td{padding:14px 8px}.price-table th{font-size:9px}.price-table .changed{color:#ac7354;background:#f4e9dd}.price-table .good{font-size:9px}.timeline{padding-top:2px}.timeline>div{position:relative;border-left:1px solid #cdd4c3;margin-left:8px;padding:0 0 19px 17px}.timeline>div:before{content:'';position:absolute;top:3px;left:-4px;width:7px;height:7px;border-radius:50%;background:#a7b199;border:2px solid #fafaf3}.timeline>div:last-child{padding-bottom:0}.timeline>div>span{font-size:9px;color:#989f8f;display:block;margin-bottom:5px}.timeline strong{font-size:11px;font-weight:500;color:#67735b}.timeline p{font-size:10px;margin-top:4px;line-height:1.4}.timeline>.timeline-alert:before{background:#b78959}.timeline-alert strong{color:#9d754c}.chart-key{font-size:8px;display:flex;align-items:center;gap:4px;color:#929b85}.chart-key>i{width:12px;height:2px;background:#bc9867}.chart{position:relative;height:126px;margin-top:21px;margin-left:24px;background:repeating-linear-gradient(to bottom,transparent 0,transparent 41px,#e7eadd 41px,#e7eadd 42px)}.chart>svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}.chart-line{fill:none;stroke:#bc9867;stroke-width:2.5}.chart-fill{fill:#c39d6420}.chart-limit{stroke:#b58e5e;stroke-width:1;stroke-dasharray:3 4;fill:none}.chart-grid{position:absolute;left:-26px;top:0;bottom:0;display:flex;flex-direction:column;justify-content:space-between;font-size:8px;color:#a4aa99}.incident-marker{position:absolute;top:20px;right:12px;background:#f4e7d2;padding:5px 7px;color:#aa7e48;border-radius:3px;font-size:8px}.chart-labels{display:flex;justify-content:space-between;margin:9px 0 14px 24px;font-size:8px;color:#a5ad99}.service-line{display:flex;align-items:center;justify-content:space-between;border-top:1px solid #e6e9dc;padding:9px 0 0;margin-top:8px;font-size:10px;color:#818e72}.service-line>span:first-child{display:flex;align-items:center;gap:6px}.service-line .icon{width:13px;height:13px}.monitoring .card-title{margin-bottom:10px}.blue-team .diagnostic-layout{grid-template-columns:1.45fr 1fr}.incident-cause{display:flex;gap:10px;padding:14px 12px;background:#f4e7d7;border:1px solid #e0c9aa;border-radius:5px;margin:14px 0 17px}.incident-cause>.icon{width:17px;height:17px;color:#a27a46}.incident-cause strong{font-size:12px;color:#9a7646;font-weight:500}.incident-cause p{font-size:10px;color:#a48c6d;margin-top:7px;line-height:1.6}.blue-team .evidence>.app-button{width:100%;margin-top:20px}.final-note{display:block;line-height:1.5;margin-top:10px;text-align:center;font-size:9px}.scope-banner{display:flex;align-items:center;gap:9px;border:1px solid #c8d3c1;border-radius:4px;background:#e3e9dc;padding:10px 12px;margin-bottom:17px;color:#738666;font-size:10px}.scope-banner>.icon{width:17px;height:17px}.scope-banner>strong{font-size:11px;font-weight:500}.scope-banner>span:not(.badge){margin-left:5px;color:#8c9980;font-size:10px}.scope-banner>.badge{margin-left:auto;font-size:9px;padding:3px 8px}.red-layout{display:grid;grid-template-columns:1.65fr 1fr;gap:14px}.lab-console{background:#292d2c;border:1px solid #1d2320;border-radius:5px;display:flex;flex-direction:column;color:#ced1c8;min-height:320px;overflow:hidden}.console-header{height:33px;display:flex;align-items:center;gap:8px;padding:0 12px;background:#333833;border-bottom:1px solid #41473e;font-size:10px}.console-header>.icon{width:14px;height:14px}.console-header>span{margin-left:auto;font-size:8px;color:#969f8b}.console-content{font-family:ui-monospace,'Courier New',monospace;padding:17px 15px;font-size:10px;line-height:1.6;flex:1}.console-content>p{margin-top:11px;white-space:nowrap;letter-spacing:-.02em}.console-content>p:first-child{margin-top:0;margin-bottom:17px;font-size:9px;letter-spacing:.04em}.console-muted{color:#969f8d}.console-prompt{color:#c5b18e}.console-success{color:#9eb286}.console-warning{color:#c9ae7e}.console-content>.console-last{margin-top:23px}.terminal-caret{display:inline-block;width:6px;height:11px;vertical-align:middle;margin-left:6px;background:#c0c7b4}.console-footer{display:flex;gap:6px;align-items:center;font-size:8px;padding:10px 12px;border-top:1px solid #434a3d;color:#8b9680}.console-footer>.icon{width:12px;height:12px}.lab-sidebar{display:grid;gap:12px;grid-template-rows:auto 1fr}.lab-sidebar>.app-card{padding:14px}.lab-sidebar h3{font-size:12px;margin-bottom:12px}.scope-line{display:flex;gap:8px;align-items:center;font-size:10px;color:#7b8970;margin-top:12px}.scope-line>.icon{width:14px;height:14px}.scope-line>.icon:last-child{margin-left:auto;color:#8ba275;width:12px;height:12px}.report-step{display:flex;gap:9px;margin-top:13px}.report-step>span{font-size:10px;color:#ad9979}.report-step strong{font-weight:500;font-size:10px;color:#6d775f}.report-step p{font-size:9px;margin-top:3px}.lab-sidebar .app-button{margin-top:17px;font-size:10px;padding:8px 12px;width:100%}
  .app-heading p{font-size:13px;color:#6c7566}.app-card p{color:#687360}.metric>span,.metric>small{font-size:11px}.badge{font-size:11px}.app-button{font-size:12px}table{font-size:12px}th,.price-table th{font-size:10px}.state{font-size:11px}.evidence-item strong,.timeline strong{font-size:12px}.evidence-item p,.timeline p{font-size:11px}.evidence-item{margin-top:16px}.table-note{font-size:10px}.integrity-toolbar{font-size:11px}.integrity .app-status{font-size:11px}.incident-cause p{font-size:12px}.incident-cause strong{font-size:13px}.service-line{font-size:11px}.console-content{font-size:12px;line-height:1.55}.console-content>p{margin-top:9px}.console-content>p:first-child{font-size:10px;margin-bottom:14px}.console-content>.console-last{margin-top:16px}.scope-line{font-size:12px}.report-step strong{font-size:12px}.report-step p{font-size:11px}.lab-sidebar h3{font-size:13px}.scope-banner>span:not(.badge){font-size:11px}.interaction-outline{position:absolute;inset:0;width:1920px;height:1080px;pointer-events:none;filter:drop-shadow(0 1px 1px #000b)}.interaction-outline polyline{fill:none;stroke:#ecebe7;stroke-width:1.3;stroke-linecap:round;stroke-linejoin:round;opacity:.78}
`;

// L’interface épouse la perspective de l’écran sans masquer son cadre physique.
const screenStyles = '.computer-window{left:0;top:0;transform-origin:0 0;border:0;border-radius:0;box-shadow:none;}';

const shopScreenStyles = `
  .shop-screen{background:#e2e4e0;color:#293637;font-family:Archivo,Arial,sans-serif}
  .shop-screen__header{height:90px;flex:none;display:flex;align-items:center;gap:40px;padding:0 42px;background:#263238;color:#c7d1cf;font-size:25px;letter-spacing:.035em}
  .shop-screen__header strong{font-size:29px;color:#f0eee5;letter-spacing:.02em}
  .shop-screen__header>span:nth-child(2){padding-left:38px;border-left:2px solid #637073;color:#aab6b3}
  .shop-screen__dots{margin-left:auto;color:#8f9b98;letter-spacing:.12em}
  .shop-screen__body{flex:1;padding:30px 45px;background:#e2e4e0}
  .shop-screen__heading{display:flex;align-items:center;justify-content:space-between;margin-bottom:27px}
  .shop-screen__heading small{display:block;color:#77827b;font-size:21px;font-weight:600;letter-spacing:.07em;margin-bottom:8px}
  .shop-screen__heading h2{font-size:48px;line-height:1.1;letter-spacing:-.025em;color:#2e3c3b}
  .shop-screen__alert{padding:12px 20px;background:#e3c8aa;color:#875c40;font-size:27px;font-weight:600;border-radius:7px}
  .shop-screen__columns,.shop-screen__row{display:grid;grid-template-columns:1fr 200px 205px;align-items:center;gap:20px}
  .shop-screen__columns{height:55px;padding:0 18px;background:#cfd5cf;color:#687670;font-size:21px;font-weight:600;letter-spacing:.04em}
  .shop-screen__row{height:72px;padding:0 18px;border-bottom:2px solid #c8d0c9;color:#475552;font-size:31px}
  .shop-screen__row strong{color:#a76245;font-size:32px;font-weight:600}
  .shop-screen__footer{display:flex;gap:14px;align-items:center;margin-top:27px;color:#788479;font-size:23px}
  .shop-screen__footer span{color:#b77f51}
`;

export function createGameCaptureHtml(capture, { sceneDataUri, fontDataUri }) {
  return `<!doctype html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=1920,initial-scale=1"><title>${escape(capture.title)} — CyberLife</title><style>@font-face{font-family:Archivo;src:url('${fontDataUri}') format('woff2');font-weight:400 700;font-stretch:100% 125%;font-display:block}${styles}${screenStyles}${shopScreenStyles}.confidentiality .app-heading{margin-bottom:16px}</style></head><body><main class="frame" data-capture="${escape(capture.id)}"><img class="scene" src="${sceneDataUri}" alt=""><div class="vignette"></div>${interaction(capture)}${topbar(capture)}${quests(capture)}${needs(capture)}${computer(capture)}${actions(capture)}${notification(capture)}</main></body></html>`;
}
