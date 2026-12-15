'use strict';

// Perfil de partida. Els textos multilingües segueixen l’ordre ca | es | en.
const candidate = {
  "name": "Sergi Martínez Bragós",
  "profession": "Enginyer industrial|Ingeniero industrial|Industrial Engineer",
  "specialty": "Business Intelligence",
  "email": "smart.bragos@gmail.com",
  "phone": "+34 690 65 99 56",
  "linkedin": "linkedin.com/in/sergi-martinez-bragos",
  "summary": "Enginyer industrial amb més de quatre anys d’experiència en BI i elaboració d’informes.|Ingeniero industrial con más de cuatro años de experiencia en BI y elaboración de informes.|Industrial engineer with over four years of experience in BI and reporting.",
  "extraSummary": "Experiència en automatització de processos i integració de CRM.|Experiencia en automatización de procesos e integración de CRM.|Experience in process automation and CRM integration.",
  "motivation": "Com a enginyer industrial, fa més de quatre anys que treballo en BI i elaboració d’informes.|Como ingeniero industrial, llevo más de cuatro años trabajando en BI y elaboración de informes.|I am an industrial engineer with over four years of experience in BI and reporting.",
  "education": [{
    "degree": "Grau i màster en Enginyeria Industrial|Grado y máster en Ingeniería Industrial|Industrial Engineering · Bachelor’s and Master’s degrees",
    "description": "Universitat Politècnica de Catalunya / Sorbonne Universités · 2013–2020"
  }, {
    "description": "Business Administration · ThePowerMBA · 2024–2025"
  }, {
    "description": "Deep Learning & Artificial Intelligence · 2020–2021"
  }],
  "skills": {
    "Power BI": 5,
    "Power Apps": 5,
    "Power Automate": 4,
    "SQL": 5,
    "Python": 4,
    "Git": 3,
    "HTML": 3,
    "CSS": 3,
    "JavaScript": 3,
    "Salesforce": 3,
    "HubSpot": 5,
    "SugarAI": 4,
    "Google Data Studio": 5,
    "Google Drive": 5,
    "Microsoft Office": 5,
    "AI tools": 4
  },
  "languages": [["Català|Catalán|Catalan", 5],
    ["Castellà|Castellano|Spanish", 5],
    ["Anglès|Inglés|English", 4],
    ["Francès|Francés|French", 4],
    ["Italià|Italiano|Italian", 4]],
  "competencies": [["Orientació al client|Orientación al cliente|Client focus", 5],
    ["Gestió de projectes|Gestión de proyectos|Project management", 4],
    ["Orientació a KPI|Orientación a KPI|KPI focus", 3],
    ["Comunicació|Comunicación|Communication", 5]],
  "jobs": ["BI Technician · Bové Montero y Asociados · 2026", "Front Office + BI Technician · Veolia · 2022–2025", "Onboarding + Integrations Specialist · Bloobirds SL · 2021–2022"],
  "companies": ["Bové Montero", "Veolia", "Bloobirds"],
  "experiences": [{
    "slot": "bove-bi",
    "company": 0,
    "keywords": "Power BI|PowerBI|HR analytics|absentisme|absentismo|absenteeism|recursos humans|recursos humanos|human resources|rrhh|people analytics",
    "label": "anàlisi de dades de personal|análisis de datos de personal|HR analytics",
    "line": "A Bové Montero vaig crear informes amb Power BI per analitzar l’absentisme, els costos i la rotació de personal.|En Bové Montero creé informes en Power BI para analizar el absentismo, los costes y la rotación de personal.|At Bové Montero, I built Power BI reports to analyse absenteeism, costs and employee turnover.",
    "ending": "definir indicadors que ajudin a interpretar les dades de personal|definir indicadores que ayuden a interpretar los datos de personal|define metrics that help teams interpret workforce data"
  }, {
    "slot": "bove-app",
    "company": 0,
    "keywords": "Power Apps|PowerApps|Power Platform|Power Automate|automatitz|automatiz|automat|low code|processos|procesos|processes",
    "label": "automatització de processos|automatización de procesos|process automation",
    "line": "A Bové Montero vaig desenvolupar una aplicació amb Power Apps per automatitzar processos de gestió de clients entre departaments. L’estalvi va superar una hora per cas i empleat.|En Bové Montero desarrollé una aplicación con Power Apps para automatizar procesos de gestión de clientes entre departamentos. El ahorro superó una hora por caso y empleado.|At Bové Montero, I built a Power Apps application to automate client processes across departments, saving each employee over an hour per case.",
    "ending": "identificar tasques repetitives i automatitzar-les amb els equips que les fan|identificar tareas repetitivas y automatizarlas junto con los equipos que las realizan|work with teams to identify and automate repetitive tasks"
  }, {
    "slot": "bove-crm",
    "company": 0,
    "keywords": "crm|salesforce|hubspot|sugarai",
    "label": "gestió de CRM|gestión de CRM|CRM management",
    "line": "A Bové Montero vaig gestionar i optimitzar el CRM.|En Bové Montero gestioné y optimicé el CRM.|At Bové Montero, I managed and optimised the CRM.",
    "ending": "adaptar el CRM a les necessitats dels equips que el fan servir|adaptar el CRM a las necesidades de los equipos que lo utilizan|adapt CRM workflows to the needs of the teams using them"
  }, {
    "slot": "veolia-projectes",
    "company": 1,
    "keywords": "smart metering|iot|telelectura|project|proyect|gateway|energia|energy|enginyeria|ingenieria|engineering",
    "label": "gestió de projectes de telelectura|gestión de proyectos de telelectura|smart metering projects",
    "line": "A Veolia vaig gestionar projectes de telelectura arreu d’Espanya en què es van instal·lar més de 200 passarel·les de dades.|En Veolia gestioné proyectos de telelectura en toda España en los que se instalaron más de 200 pasarelas de datos.|At Veolia, I managed smart metering projects across Spain involving the installation of over 200 data gateways.",
    "ending": "coordinar la implantació de solucions tècniques sobre el terreny|coordinar la implantación de soluciones técnicas sobre el terreno|coordinate the rollout of technical solutions in the field"
  }, {
    "slot": "veolia-bi",
    "company": 1,
    "keywords": "bi|business intelligence|report|informe|dashboard|kpi|visuali|data analysis|analisi de dades|analisis de datos|water|aigua|agua",
    "label": "informes de BI per a direcció i clients|informes de BI para dirección y clientes|BI reporting for management and clients",
    "line": "A Veolia vaig crear informes de BI per a direcció i clients en projectes que van millorar la qualitat de les lectures en més de 1.000 municipis.|En Veolia creé informes de BI para dirección y clientes en proyectos que mejoraron la calidad de las lecturas en más de 1.000 municipios.|At Veolia, I created BI reports for management and clients on projects that improved meter reading quality in over 1,000 municipalities.",
    "ending": "convertir les dades operatives en informes útils per prendre decisions|convertir los datos operativos en informes útiles para tomar decisiones|turn operational data into reports that inform decisions"
  }, {
    "slot": "bloobirds",
    "company": 2,
    "keywords": "onboarding|integracion|integracio|integrat|crm|customer success|implantacio|implantacion|clients|clientes|customers",
    "label": "integració de CRM i incorporació de clients|integración de CRM e incorporación de clientes|CRM integration and client onboarding",
    "line": "A Bloobirds vaig coordinar la incorporació de més de 50 clients i la integració amb els seus CRM.|En Bloobirds coordiné la incorporación de más de 50 clientes y la integración con sus CRM.|At Bloobirds, I managed onboarding for over 50 clients and integration with their CRM systems.",
    "ending": "acompanyar els clients durant la implantació de noves eines|acompañar a los clientes durante la implantación de nuevas herramientas|guide clients through the adoption of new tools"
  }]
};
const {
  experiences,
  jobs,
  companies
} = candidate;
const slots = experiences.map(item => item.slot);
const skills = Object.keys(candidate.skills);

// Estat de la interfície i utilitats
const $ = id => document.getElementById(id),
  pages = [...document.querySelectorAll('article')],
  tabs = [...document.querySelectorAll('#formats button')].slice(0, 3),
  val = id => $(id).value.trim(),
  esc = s => s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;'),
  norm = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
let L = 2,
  current = 0,
  dirty = false,
  changed = false;
const t = s => s.split('|')[L] || s.split('|')[0];

// Banc de frases. El lector accepta tant el text de l’editor com el d’un fitxer.
function parseBank(text) {
  let lang = 2,
    errors = [],
    entries = [];
  text.split(/\r?\n/).forEach((raw, i) => {
    let line = raw.trim();
    if (!line || line.startsWith('#')) return;
    if (line.startsWith('[')) {
      lang = ['[ca]', '[es]', '[en]'].indexOf(line.toLowerCase());
      if (lang < 0) errors.push(i + 1);
      return;
    }
    let fields = line.split('|').map(z => z.trim()),
      [slot, list, phrase] = fields;
    slot = tagKey(slot);
    if (slot === 'profile') slot = 'perfil';
    let tags = [...new Set((list || '').split(',').map(norm).filter(Boolean))];
    if (lang < 0 || fields.length !== 3 || !tags.length || !phrase || !slot || slot.includes(',')) {
      errors.push(i + 1);
      return;
    }
    entries.push({
      slot,
      phrase,
      tags,
      lang,
      position: i
    });
  });
  return {
    entries,
    errors
  };
}

function readBank() {
  const {
    entries,
    errors
  } = parseBank($('bank').value);
  $('validation').textContent = entries.length + ' valid entries.' + (errors.length ? ' Ignored invalid lines · '
    + errors.join(', ') : '');
  refreshTagOptions(entries);
  return entries;
}

function selectEntries(entries, language, jobText, adText) {
  let selected = [],
    pool = entries.filter(e => e.lang === language).map(e => ({
      ...e,
      hits: e.tags.filter(k => jobText.includes(' ' + k + ' ') || adText.includes(' ' + k + ' '))
    })).filter(e => e.hits.length).sort((a, b) => b.hits.length - a.hits.length);
  const titleHits = e => e.hits.filter(k => jobText.includes(' ' + k + ' ')).length;
  const winner = pool.filter(e => e.slot === 'perfil').sort((x, y) => y.hits.length - x.hits.length || titleHits(y) - titleHits(x))[0];
  for (const e of pool) {
    if (e.slot === 'perfil' && e !== winner) continue;
    const group = selected.filter(v => v.slot === e.slot);
    const limit = isWorkTag(e.slot) ? Infinity : e.slot === 'habilitat' ? 4 : 1;
    const key = str => str.normalize('NFC').replace(/\s+/g, ' ').toLowerCase();
    const duplicate = group.find(v => key(v.phrase) === key(e.phrase));
    if (duplicate) {
      duplicate.hits = [...new Set([...duplicate.hits, ...e.hits])];
      if (e.position < duplicate.position) {
        duplicate.position = e.position;
        duplicate.phrase = e.phrase;
      }
    } else if (group.length < limit) selected.push(e);
  }
  selected.sort((a, b) => a.position - b.position);
  return selected;
}

// Regles d’adaptació de les experiències del perfil de partida
function adapt(items) {
  const sentences = val('ad').split(/[\n•;!?]+|\.\s+/).map(s => s.trim()).filter(Boolean);
  const rules = [[/power ?bi\b|absenti|absent[eí]|rrhh|people analytics|recursos huma|human resources|employee turnover|rotacio|rotacion|hr analytics/, /inform|report|dashboard|quadro|quadre|cuadro|indicador|analis|analy|kpi|visual/],
    [/power ?apps|automat|low code|power platform/, /process|proces|client|aplicaci|applicat|workflow|flux|flujo/],
    [/\bcrm\b/, /optimi|gesti|manag|administ|millor|mejor|improv/],
    [/telelect|smart meter|passarel|pasarel|gateway|iot|telemedida/, /gesti|coordin|project|proyect|install|instal|deploy/],
    [/report|informe|dashboard|quadre|cuadro|visuali|business intelligence|\bbi\b/, /client|customer|directi|direcci|management|stakeholder|gerenc|executiv/],
    [/onboarding|incorporacio|alta de client|integrac|integrat/, /client|crm|customer|usuari/]];
  for (let x of items) {
    let i = x.id,
      [primary, context] = rules[i];
    let candidates = sentences.map(raw => {
      let s = norm(raw);
      return {
        raw,
        s,
        n: primary.test(s) ? 1 + 2 * context.test(s) : 0
      };
    }).sort((a, b) => b.n - a.n);
    let best = candidates[0];
    if (!best?.n) continue;
    let {
      s,
      raw,
      n
    } = best;
    if (i === 2 && n === 1 && /integr|onboard/.test(s)) continue;
    if (i === 5 && n === 1 && !/onboard/.test(s)) continue;
    if (i === 4 && n === 1 && /power ?bi|rrhh|human resource|recursos huma/.test(s)) continue;
    let sources = candidates.filter(c => c.n > 0 && !(i === 2 && c.n === 1 && /integr|onboard/.test(c.s))
      && !(i === 5 && c.n === 1 && !/onboard/.test(c.s)) && !(i === 4 && c.n === 1 && /power ?bi|rrhh|human resource|recursos huma/.test(c.s)));
    x.sources = sources.map(c => c.raw);
    s = sources.map(c => c.s).join(' ');
    let has = re => re.test(s);
    let metrics = [[/absent/, 'l’absentisme|el absentismo|absenteeism'],
      [/cost/, 'els costos|los costes|costs'],
      [/rotac|turnover/, 'la rotació de personal|la rotación de personal|employee turnover']].filter(([re]) => has(re)).map(([, word]) => t(word));
    let m = metrics.length ? new Intl.ListFormat(['ca', 'es', 'en'][L]).format(metrics) : t('indicadors de recursos humans|indicadores de recursos humanos|HR metrics');
    let who = has(/direcci|directi|management|executiv|gerenc/) ? t('direcció i clients|dirección y clientes|management and clients') : t('clients i direcció|clientes y dirección|clients and management');
    let lines = [has(/analis|analy|analit|absent|cost|rotac|turnover/) ? t('Vaig analitzar |Analicé |I analysed ')
      + m + t(' mitjançant informes de Power BI.| mediante informes de Power BI.| using Power BI reports.') : t('Vaig elaborar informes de Power BI per fer el seguiment de |Elaboré informes de Power BI para el seguimiento de |I developed Power BI reports to track ')
      + m + '.', has(/automat|workflow|proces/) ? t('Vaig automatitzar processos de gestió de clients amb una aplicació de Power Apps que va estalviar més d’una hora per cas i empleat.|Automaticé procesos de gestión de clientes con una aplicación de Power Apps que ahorró más de una hora por caso y empleado.|I automated client management processes with a Power Apps application, saving each employee over an hour per case.') : t('Vaig crear una aplicació interna amb Power Apps per a tots els departaments. Va reduir el temps de gestió en més d’una hora per cas i empleat.|Desarrollé una aplicación interna en Power Apps para todos los departamentos. Redujo el tiempo de gestión en más de una hora por caso y empleado.|I developed an internal Power Apps application for all departments, saving over an hour per employee per case.'),
      has(/optimi|millor|mejor|improv/) ? t('Vaig optimitzar el CRM i em vaig encarregar de gestionar-lo.|Optimicé el CRM y me encargué de su gestión.|I optimised the CRM and managed its operation.') : t('Em vaig encarregar de la gestió i l’optimització del CRM.|Me encargué de la gestión y optimización del CRM.|I was responsible for CRM management and optimisation.'),
      t('Vaig coordinar projectes de telelectura amb més de 200 passarel·les de dades instal·lades a Espanya.|Coordiné proyectos de telelectura con más de 200 pasarelas de datos instaladas en España.|I coordinated smart metering projects involving over 200 data gateways installed across Spain.'),
      t('Vaig elaborar informes de BI per a |Elaboré informes de BI para |I produced BI reports for ')
      + who + t(' per visualitzar els resultats de projectes que van millorar les lectures en més de 1.000 municipis.| para visualizar los resultados de proyectos que mejoraron las lecturas en más de 1.000 municipios.| to show the results of projects that improved meter readings across over 1,000 municipalities.'),
      has(/integr/) ? t('Vaig gestionar la integració amb els CRM dels clients i la incorporació de més de 50 clients a la plataforma.|Gestioné la integración con los CRM de los clientes y la incorporación de más de 50 clientes a la plataforma.|I managed CRM integration and onboarded more than 50 clients.') : t('Vaig gestionar l’onboarding de més de 50 clients i la integració amb els seus CRM.|Gestioné el onboarding de más de 50 clientes y la integración con sus CRM.|I handled onboarding for more than 50 clients and integration with their CRM systems.')];
    x.bullet = lines[i].replace('de els costos', 'dels costos').replace('de el absentismo', 'del absentismo');
    x.source = raw;
    x.score += n * 2;
    let company = companies[x.company];
    x.line = t('A |En |At ') + company + (L === 2 ? ', ' : ' ') + (L === 2 ? x.bullet : x.bullet[0].toLowerCase() + x.bullet.slice(1));
  }
  items.sort((a, b) => b.score - a.score);
  $('trace').textContent = items.filter(x => x.source).map(x => '«' + x.sources.join('» · «')
    + '»\n→ ' + x.bullet).join('\n\n') || 'No adapted phrases. Using the original wording.';
}

// Plantilles dels documents
function headerHtml(withPhoto = false) {
  const image = withPhoto ? '<img alt="Sergi" src="' + portrait + '">' : '';
  return '<div class="hero">' + image + '<div><h1>' + esc(candidate.name) + '</h1><div class="role">'
    + esc(t(candidate.profession)) + ' · ' + esc(candidate.specialty) + '</div><div class="contact">'
    + esc(candidate.email) + ' · ' + esc(candidate.phone) + '<br>' + esc(candidate.linkedin)
    + '</div></div></div>';
}

function educationHtml() {
  return '<h2>' + t('Formació|Formación|Education') + '</h2>' + candidate.education.map(({
    degree,
    description
  }) => {
    const heading = degree ? '<b>' + esc(t(degree)) + '</b><br>' : '';
    return '<p>' + heading + esc(description) + '</p>';
  }).join('');
}

function panel(ordered, matched) {
  function group(name, list) {
    return '<h2>' + t(name) + '</h2>' + list.map(([s, n]) => '<div class="meter' + (matched.some(k => k === s
      || s === 'HTML, CSS, JS' && ['HTML', 'CSS', 'JavaScript'].includes(k) || s.startsWith('Eines')
      && k === 'AI tools') ? ' key' : '') + '"><span>' + t(s) + '</span><svg contenteditable="false" viewBox="0 0 75 7" width="75" height="7" aria-label="'
      + n + '/5"><rect width="75" height="7" rx="3" fill="#dbe6e8"/><rect width="' + 15 * n
      + '" height="7" rx="3" fill="#09695e"/></svg><small>' + n + '/5</small></div>').join('');
  }
  return group('Tecnologia|Tecnología|Technology', ordered.filter(k => !['CSS', 'JavaScript'].includes(k)).map(k => [k === 'HTML' ? 'HTML, CSS, JS' : k === 'AI tools' ? 'Eines d’IA|Herramientas de IA|AI tools' : k, candidate.skills[k]]))
    + group('Idiomes|Idiomas|Languages', candidate.languages) + group('Competències|Competencias|Core skills', candidate.competencies);
}

function experienceHtml(cvRows) {
  return '<h2>' + t('Experiència professional|Experiencia profesional|Professional experience')
    + '</h2>' + jobs.map((s, i) => '<h3>' + s + '</h3><ul>' + cvRows.filter(x => x.company === i).map(x => {
    let l = x.bullet || x.line.replace(/^(A |En |At )(Bové Montero|Veolia|Bloobirds)(, I)? /, '');
    let line = l[0].toUpperCase() + l.slice(1);
    if (x.custom) return x.custom.map(e => '<li class="relevant"><b>' + esc(e.phrase) + '</b></li>').join('');
    if (!x.source && val('focus') !== String(x.id)) return '<li>' + line + '</li>';
    let tag = x.label[0].toUpperCase() + x.label.slice(1);
    return '<li class="relevant"><b>' + tag + '</b> · ' + line + '</li>';
  }).join('') + '</ul>').join('');
}

function letterHtml(job, org, examples, customLetter) {
  const p = s => '<p>' + s + '</p>';
  let intro = job ? t('Em presento a la vacant de |Me presento a la vacante de |I am applying for the ')
    + job + (L === 2 ? ' position' : '') + (org ? t(' a | en | at ') + org : '') + '. ' : '';
  return headerHtml() + '<h3>' + t('Candidatura|Candidatura|Application') + (job ? ' · '
    + job : '') + (org ? ' — ' + org : '') + '</h3>'
    + p(t('Benvolgut equip de selecció,|Estimado equipo de selección:|Dear Hiring Team,'))
    + p(intro + (val('why') ? esc(val('why')) : esc(t(candidate.motivation))))
    + (customLetter ? p(customLetter) : '')
    + p(examples.map(x => x.line).join(' '))
    + p(t('M’agradaria aprofitar aquesta experiència per |Me gustaría aprovechar esta experiencia para |I would like to draw on this experience to ')
    + t(experiences[examples[0].id].ending) + '. ' + t('Em faria il·lusió conèixer les prioritats de l’equip i comentar com hi podria contribuir.|Me gustaría conocer las prioridades del equipo y conversar sobre cómo podría contribuir.|I would welcome the opportunity to discuss your team’s priorities and how I could contribute.'))
    + p(t('Cordialment,|Un saludo,|Kind regards,') + '<br>' + esc(candidate.name));
}

// Selecció de contingut i generació dels tres documents
function buildSample() {
  let job = esc(val('job')),
    org = esc(val('org')),
    a = ' ' + norm(val('ad')) + ' ',
    j = ' ' + norm(job) + ' ';
  function weight(k) {
    let word = ' ' + norm(k) + (/^(automat|automatitz|automatiz|project|proyect|gateway|report|informe|dashboard|visuali|integracion|integracio|integrat|implantacio|implantacion)$/i.test(k) ? '' : ' ');
    return 3 * j.includes(word) + Number(a.includes(word));
  }
  let ranked = experiences.map(({
    company,
    keywords,
    label,
    line
  }, i) => ({
    id: i,
    company,
    label: t(label),
    line: t(line),
    score: keywords.split('|').reduce((s, k) => s + weight(k), 0) + (val('focus') === String(i) ? 100 : 0)
  })).sort((x, y) => y.score - x.score);
  adapt(ranked);
  const roles = readRoles();
  const bank = readBank();
  const selected = selectedForProfile(bank, L, j, a, roles);
  let own = slot => esc(selected.find(e => e.slot === slot)?.phrase || '');
  let personal = selected.filter(e => e.slot === 'habilitat').map(e => e.phrase);
  for (let x of ranked) {
    const matches = selected.filter(e => e.slot === slots[x.id]);
    if (matches.length) {
      x.custom = matches;
      x.score += 20;
    }
  }
  ranked.sort((a, b) => b.score - a.score);
  $('chosen').textContent = selected.length ? 'Selected for this job\n'
    + selected.map(e => e.slot + ' · ' + e.hits.join(', ') + ' → ' + e.phrase).join('\n') : val('bank') ? 'No matches in this language.' : '';

  // La carta prioritza la rellevància. Dins de cada empresa, els CV segueixen l’ordre del TXT.
  const cvRows = ranked.flatMap(x => x.custom ? x.custom.map(e => ({
    ...x,
    custom: [e],
    position: e.position
  })) : [{
    ...x,
    position: Infinity
  }]).sort((a, b) => a.company - b.company || (a.position === b.position ? 0 : a.position - b.position));
  if (ranked.some(x => x.custom)) $('trace').textContent = cvRows.flatMap(x => x.custom ? x.custom.map(e => slots[x.id]
    + ' · ' + e.hits.join(', ') + '\n→ ' + e.phrase) : x.source ? ['«' + x.sources.join('» · «')
    + '»\n→ ' + x.bullet] : []).join('\n\n');
  let top = ranked.filter(x => x.score).slice(0, 2),
    examples = top.length ? top : [ranked[1], ranked[4]];
  let sk = k => weight(k) + weight(k.replaceAll(' ', '')),
    ordered = skills.slice().sort((x, y) => sk(y) - sk(x));
  let check = ['DAX', 'Power Query', 'ETL', 'Azure', 'AWS', 'Fabric', 'Tableau', 'Dataverse', 'Excel', 'Snowflake', 'dbt', 'Spark', 'Docker', 'SAP', 'API', 'APIs', 'R', 'VBA', 'Scrum', 'B2', 'C1', 'C2', 'Databricks', 'Looker', 'Kubernetes'].filter(weight);
  $('match').textContent = (top.length ? 'Priority · '
    + top.map(x => x.label).join(' / ') : 'No direct matches. Using general examples.')
    + '\n\n' + (ordered.filter(sk).length ? 'Matching tools · ' + ordered.filter(sk).join(', ')
    + '\n\n' : '') + (check.length ? 'To confirm · ' + check.join(', ') : '') + '\nCheck the remaining requirements manually.';
  let keyTools = ordered.filter(sk).filter(k => !personal.some(z => norm(z) === norm(k)));
  check = check.filter(k => !personal.some(z => norm(z) === norm(k)));
  let phrases = val('ad').split(/[\n•;!?]+|\.\s+/).map(s => s.trim()).filter(Boolean);
  let contains = (line, k) => (' ' + norm(line) + ' ').includes(' ' + norm(k) + ' ')
    || (' ' + norm(line) + ' ').includes(' ' + norm(k).replaceAll(' ', '') + ' ');
  $('review').innerHTML = phrases.length ? '<h4>Responsibilities and requirements</h4>' + phrases.map((line, i) => {
    let refs = ranked.filter(x => x.custom ? x.custom.some(e => e.hits.some(k => contains(line, k))) : x.sources?.includes(line)).map(x => jobs[x.company].split(' · ')[1]
      + ' · ' + x.label);
    let found = [...keyTools, ...personal.map(esc)].filter(k => contains(line, k)),
      missing = check.filter(k => contains(line, k));
    return '<div><b>' + (i + 1) + '.</b> ' + esc(line) + (refs.length ? '<span>' + refs.join('<br>')
      + '</span>' : '') + (found.length ? '<span>CV tools · ' + found.join(', ') + '</span>' : '')
      + (missing.length || !(refs.length + found.length) ? '<span class="missing">Review'
      + (missing.length ? ' · ' + missing.join(', ') : ' · no direct match')
      + '</span>' : '') + '</div>';
  }).join('') : '';
  let focusTools = keyTools.length ? t(' Eines destacades: | Herramientas destacadas: | Relevant tools: ')
    + keyTools.map(k => '<b class="key">' + k + '</b>').join(', ') + '. ' : ' ';
  let summary = own('perfil') || t(candidate.summary) + (top.length ? '' : ' ' + t(candidate.extraSummary));
  let profile = '<h2>' + t('Perfil professional|Perfil profesional|Professional profile')
    + '</h2><p>' + summary + focusTools + esc(val('extra')) + '</p>';
  if (personal.length) profile += '<p><b class="key">' + t('Habilitats|Habilidades|Skills') + ' · ' + personal.map(esc).join(' · ') + '</b></p>';
  const exp = bank.some(e => isWorkTag(e.slot)) ? workHtml(roles, selected, bank) : experienceHtml(cvRows);
  const ed = educationHtml();
  let tools = '<h2>' + t('Eines i tecnologies|Herramientas y tecnologías|Technical skills')
    + '</h2><p>' + ordered.map(k => sk(k) ? '<b class="key">' + k + '</b>' : k).join(' · ')
    + '</p><h2>' + t('Idiomes|Idiomas|Languages') + '</h2><p>' + t('Català, castellà, anglès, francès i italià|Catalán, castellano, inglés, francés e italiano|Catalan, Spanish, English, French and Italian')
    + '</p>';
  pages[0].innerHTML = headerHtml(true) + profile + '<div class="cols"><div>' + exp + '</div><div class="side">'
    + panel(ordered, ordered.filter(sk)) + '</div></div>' + ed;
  pages[1].innerHTML = headerHtml() + profile + exp + tools + ed;
  pages[2].innerHTML = letterHtml(job, org, examples, own('carta'));
}
// Ajust de l’espaiat i de l’escala a una pàgina A4
let full = true;

function fit() {
  if ($('documents').hidden || $('output').hidden) return;
  $('pdf').disabled = $('txt').disabled = dirty;
  let el = pages[current],
    paper = 297 * 96 / 25.4;
  el.style.zoom = 1;
  el.classList.add('measure');
  if (current < 2) {
    let lo = 0,
      hi = 16;
    for (let k = 0; k < 8; k++) {
      let mid = (lo + hi) / 2;
      el.style.setProperty('--gap', mid + 'px');
      el.style.lineHeight = 1.14 + mid * .017;
      if (el.offsetHeight <= paper - 8) lo = mid;else hi = mid;
    }
    el.style.setProperty('--gap', lo + 'px');
    el.style.lineHeight = 1.14 + lo * .017;
  }
  let h = el.offsetHeight,
    over = h > Math.floor(paper);
  el.classList.toggle('over', over);
  el.classList.remove('measure');
  let z = Math.min(1, $('frame').clientWidth / 794, full ? Math.max(300, window.innerHeight - 225) / Math.max(h, paper) : 1);
  el.style.zoom = z;
  $('status').textContent = dirty ? 'Details changed. Regenerate from Job offer before exporting.' : 'A4 · 12 pt · Zoom '
    + Math.round(z * 100) + ' % · ' + (over ? 'Text exceeds one A4 page. Shorten it before printing. ' : '')
    + 'Click the document to edit. Print at 100% on A4 with headers and footers off.';
}

// Controls de l’oferta, el perfil i l’exportació
experiences.forEach(({label}, i) => $('focus').add(new Option(label.split('|')[2], i)));

$('bank').oninput = () => {
  readBank();
  $('chosen').textContent = '';
};

$('loadbank').onchange = async e => {
  let f = e.target.files[0];
  if (!f) return;
  try {
    if (val('bank') && !confirm('Replace the current phrase bank with this file?')) return;
    $('bank').value = await f.text();
    $('bank').oninput();
    invalidate();
  } catch {
    $('validation').textContent = 'Cannot read this file. Select a TXT file.';
  } finally {
    e.target.value = '';
  }
};

$('savebank').onclick = () => {
  let link = document.createElement('a');
  link.download = 'ApplyGenius_phrases.txt';
  link.href = URL.createObjectURL(new Blob([$('bank').value], {
    type: 'text/plain;charset=utf-8'
  }));
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
};

$('view').onclick = () => {
  full = !full;
  $('view').textContent = full ? 'Full width' : 'Fit page';
  fit();
};
window.addEventListener('load', fit);
tabs.forEach((b, i) => b.onclick = () => {
  current = i;
  pages.forEach((el, k) => {
    el.hidden = k !== i;
    tabs[k].classList.toggle('active', k === i);
  });
  fit();
});
pages.forEach(el => {
  el.oninput = () => {
    changed = true;
    fit();
  };
  el.onpaste = e => {
    e.preventDefault();
    document.execCommand('insertText', false, e.clipboardData.getData('text/plain'));
  };
});

const ok = () => !changed || confirm('Regenerating will replace your manual document edits. Continue?');

$('make').onclick = generate;
$('demo').onclick = () => {
  $('job').value = 'Power BI Analyst';
  $('org').value = 'Example Company';
  $('ad').value = 'Create Power BI reports for human resources. Analyse absenteeism. Automate processes with Power Apps. Requirements: SQL, DAX and Power Query.';
  invalidate();
};
$('clear').onclick = () => {
  for (const id of ['job','org','ad','why','extra','focus']) $(id).value='';
  $('lang').value='2';
  invalidate();
};

$('pdf').onclick = () => {
  if (!dirty) {
    fit();
    window.print();
  } else fit();
};

$('txt').onclick = () => {
  if (dirty) return fit();
  let a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([pages[current].innerText], {
    type: 'text/plain;charset=utf-8'
  }));
  a.download = ['Visual_CV', 'ATS_CV', 'Cover_letter'][current] + '_' + norm(val('org') || val('job')).replaceAll(' ', '_') + '.txt';
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
};

// Imatge local incrustada per poder treballar sense connexió.
const portrait = 'data:image/jpeg;base64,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';
// Read each PDF in its original block order. Preserve column breaks and font size.
function pdfLines({items}) {
  const lines = [];
  let row;
  for (const item of items) {
    if (!item.str?.trim()) continue;
    const [, , , , x, y] = item.transform;
    const gap = x - row?.right;
    if (!row || Math.abs(y - row.y) > 2.5 || gap < -5 || gap > 35) {
      row = {text: '', y, size: item.height};
      lines.push(row);
    } else if (gap > 1 && !row.text.endsWith(' ')) row.text += ' ';
    row.text += item.str;
    row.right = x + item.width;
  }
  return lines.map(row => ({...row, text: row.text.replace(/\s+/g,' ').trim()}))
    .filter(row => !/^[-–—_ .•]+$/.test(row.text));
}

const headings = {
  summary: /^(about( me)?|personal (statement|profile)|profile|professional (profile|summary)|summary|career summary|objective|sobre mi|perfil( professional| profesional)?|resum(en)?( professional| profesional)?)$/,
  experience: /^((pro|professional|work|employment|relevant|career) )?(work experience|experience|employment|history|experiencia( professional| profesional| laboral)?|trajectoria professional|historial laboral)$/,
  education: /^(education( and training)?|academic (background|qualifications)|qualifications|educacio|educacion|formacio(n)?( academica)?)$/,
  skillList: /^(skills|skills and tools|skills and abilities|technical skills|technologies|tech abilities|core skills|core competencies|soft skills|hard skills|technical expertise|tools and technologies|competencies( tecnologiques)?|competencias( tecnologicas)?|habilitats|habilidades|eines i tecnologies|herramientas y tecnologias)$/,
  languages: /^(languages?( spoken| skills)?|idiomes|idiomas|llengues)$/,
  other: /^(interests.*|intereses.*|interessos.*|hobbies.*|contact( information| details)?|contacto|contacte|certifications?|references|projects|awards|personal details|curriculum vitae|resume|cv)$/
};
const sectionName = text => Object.keys(headings).find(key=>headings[key].test(norm(text)));
const emailPattern = /[\w.+-]+@[\w.-]+\.[a-z]{2,}/i;
const phonePattern = /(?:\+\d{1,3}[\s.-]?)?(?:\(?\d{2,4}\)?[ .-]?){2,5}\d{2,4}/g;
const unique = list => [...new Map(list.filter(Boolean).map(s=>[s.toLowerCase(),s])).values()];
function parseCV(lines) {
  const text = lines.map(r=>r.text).join('\n');
  const email = text.match(emailPattern)?.[0] || '';
  const phone = lines.flatMap(r=>r.text.match(phonePattern)||[]).map(s=>s.trim())
    .find(s=>/^(?:\D*\d){9,15}\D*$/.test(s) && !/^(?:19|20)\d{2}\s*[-–]/.test(s)) || '';
  const linked = text.match(/(?:https?:\/\/)?(?:[\w.-]+\.)?linkedin\.com\/in\/[\p{L}\d%_-]+(?:\n[\p{Ll}\d]+-[\p{Ll}\d-]+)?/iu);
  const linkedin = linked ? linked[0].replace('\n','') : '';
  const candidates = lines.filter(({text})=>!sectionName(text) &&
    /^(?:[\p{L}][\p{L}.'’\-]*\s+){1,5}[\p{L}][\p{L}.'’\-]*$/u.test(text) &&
    !/^(?:page |[a-z]+ skills$|data analyst|software engineer|tech abilities|business intelligence)/i.test(text));
  const nameRow = candidates.sort((a,b)=>b.size-a.size || b.y-a.y)[0];
  const fullName = nameRow?.text || '';
  const index = lines.indexOf(nameRow);
  const contact = index < 0 ? [] : lines.slice(index+1,index+7).map(r=>r.text);
  const locationLine = contact.find(s=>/^[\p{L} .’'-]+,\s*[\p{L} \d.’'-]+$/u.test(s) && s.length<60 && !sectionName(s));
  const location = locationLine?.replace(/,.*\d.*/, '') || '';
  let headline = contact[0] || '';
  if (headline===locationLine || sectionName(headline) || /[@:\d]|linkedin|www\.|^[-•]/i.test(headline) || headline.length>85) headline='';
  const parts={summary:[],experience:[],education:[],languages:[],skillList:[]};
  let current;
  for(const row of lines){
    const s=row.text;
    const key=sectionName(s);
    if(key){ current=key; continue; }
    const label=s.match(/^([^:]{2,36}):\s*(.+)$/);
    if(label && sectionName(label[1])){
      current=sectionName(label[1]);
      parts[current]?.push(label[2]);
      continue;
    }
    if(row===nameRow){current=null;continue}
    if(emailPattern.test(s)||/linkedin\.com/i.test(s)||s===locationLine||(phone&&s.includes(phone)))continue;
    if(current==='languages' && /^(Microsoft|Google|Developing|Ofimàtica|Ofimática|Office|CRM|Programming|Tools)$/i.test(s)) current='skillList';
    if(current==='languages' && parts.languages.length && !/^[-•]/.test(s) && s.length>55)current='skillList';
    if(parts[current]) parts[current].push(s);
  }
  const clean=s=>s.replace(/^[•–-]\s*/,'').trim();
  const skillList=parts.skillList.flatMap(line=>clean(line)
    .replace(/^(Business Intelligence|CAD i simulació física|CAD y elementos finitos)\s+(?=[A-Z])/,'$1, ')
    .replace(/\bPower(BI|Apps|Automate)\b/gi,'Power $1')
    .split(/[,;|•]|\.\s+/))
    .map(s=>s.trim().replace(/\.$/,'')).filter(s=>s && s.length<90);
  const experience=parts.experience.map((s,i)=> {
    if (!i) return s;
    if (/^[-•–]/.test(s)) return '\n• '+clean(s);
    if (/^\d{4}|^(?:\p{L}+\.? (?:de )?)?\d{4}\s*[–-]/u.test(s)) return '\n'+s;
    if (/^[A-ZÀ-Ü ]{3,}/.test(s) && s.includes(' / '))return '\n\n'+s;
    if (/^(internships|becari|becario):/i.test(s))return '\n\n'+s;
    return /[.?!]$/.test(parts.experience[i-1])?'\n'+s:' '+s;
  }).join('');
  const education=parts.education.map((s,i)=>!i?s:(/^[-•]|^\d{4}|thesis:|^TF[MG]/i.test(s)?'\n':/^[A-ZÀ-Ü -]{5,}/.test(s)?'\n\n':' ')+s).join('');
  if(!headline && parts.experience[0]?.includes(' / ')) headline=parts.experience[0].split(' / ')[0];
  return {text, fields:{fullName,headline:headline.length<90?headline:'',email,phone,linkedin,location,
    summary:parts.summary.join(' '),experience,education,
    languages:unique(parts.languages.map(clean)).join('\n'),skillList:unique(skillList).join(', ')},
    language:lines.some(r=>/^(about me|education|pro experience|work experience|professional experience|skills|languages)$/i.test(r.text))?'en':
      lines.some(r=>/^(idiomes|educació|experiència laboral)$/i.test(r.text))?'ca':'es'};
}

// A work tag identifies a position. The second column contains job keywords.
const tagKey = tag => tag.trim().normalize('NFC').toLowerCase();
const reservedTags = new Set(['profile', 'perfil', 'habilitat', 'carta']);
const isWorkTag = tag => !reservedTags.has(tagKey(tag));
const roleTags = text => [...new Set(text.split(/[,\n]+/).map(tagKey).filter(Boolean))];

function splitExperience(text) {
  if (Array.isArray(text)) return text;
  if (!text?.trim()) return [];
  // Migrate saved free text and split PDF sections. Keep unmatched text editable.
  const blocks = text.trim().split(/\n\s*\n|\n(?=[^•\n]{1,95} \/ [^\n]+\n[^\n]*\b(?:19|20)\d{2}\b)/);
  return blocks.map(block => {
    const [heading, ...lines] = block.trim().split('\n');
    const parts = heading.split(/\s+(?:·|\/|\||@|at)\s+/);
    const dateLine = parts[2] || (lines[0]?.match(/^(?![•-]).{0,20}\b(?:19|20)\d{2}\b/) ? lines.shift() : '');
    const years = dateLine.match(/\b(?:19|20)\d{2}\b/g) || [];
    const current = /\b(present|current|actualitat|actualidad|now)\b/i.test(dateLine);
    const title = parts[1] || heading;
    const position = parts.length > 1 ? parts[0] : '';
    const sampleIndex = companies.findIndex(company => norm(title).startsWith(norm(company)));
    const tags = experiences.filter(row => row.company === sampleIndex).map(row => row.slot);
    return {
      title, position, start: years[0] || '', end: current ? 'Present' : years[1] || '',
      tags, description: lines.join('\n')
    };
  });
}

function readRoles() {
  return [...$('experience').children].map(row => {
    const fields = row.elements;
    return {
      title: fields.title.value.trim(), position: fields.position.value.trim(),
      start: fields.start.value.trim(), end: fields.end.value.trim(),
      tags: roleTags(fields.tags.value), description: fields.description.value.trim()
    };
  }).filter(role => role.title || role.position || role.start || role.end || role.tags.length || role.description);
}

function showRoles(value) {
  $('experience').replaceChildren();
  const roles = splitExperience(value);
  for (const role of roles.length ? roles : [{}]) appendRole(role);
  readBank();
}

function appendRole(role) {
  const row = $('roleTemplate').content.firstElementChild.cloneNode(true);
  for (const field of row.querySelectorAll('input,textarea')) {
    field.value = field.name === 'tags' ? (role.tags || []).join(', ') : role[field.name] || '';
  }
  row.querySelector('.original').hidden = !role.description;
  row.querySelector('.remove-role').onclick = () => {
    if ([...row.querySelectorAll('input,textarea')].some(el => el.value.trim()) &&
        !confirm('Remove this experience from your profile? The phrase bank will stay intact.')) return;
    row.remove();
    changeRoles();
  };
  $('experience').append(row);
  return row;
}

function changeRoles() {
  edited.add('experience');
  setSample(false);
  readBank();
  invalidate();
}

$('addExperience').onclick = () => {
  const row = appendRole({});
  readBank();
  row.elements.namedItem('title').focus();
};

$('experience').addEventListener('input', event => {
  edited.add('experience');
  setSample(false);
  if (event.target.name === 'tags') readBank();
});

function refreshTagOptions(entries) {
  const work = entries.filter(entry => isWorkTag(entry.slot));
  const options = [...new Set(work.map(entry => entry.slot))];
  const assigned = new Set();
  for (const [index, row] of [...$('experience').children].entries()) {
    row.querySelector('legend span').textContent = index + 1;
    const input = row.elements.namedItem('tags');
    const tags = roleTags(input.value);
    tags.forEach(tag => assigned.add(tag));
    const choices = row.querySelector('.tag-options');
    choices.replaceChildren();
    for (const tag of options) {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = tag;
      button.setAttribute('aria-pressed', tags.includes(tag));
      button.onclick = () => {
        input.value = (tags.includes(tag) ? tags.filter(t => t !== tag) : [...tags,tag]).join(', ');
        changeRoles();
        choices.children[options.indexOf(tag)]?.focus({preventScroll:true});
      };
      choices.append(button);
    }
    const invalid = tags.filter(tag => !isWorkTag(tag) || tag.includes('|'));
    const missing = tags.filter(tag => !options.includes(tag));
    const count = work.filter(entry => tags.includes(entry.slot)).length;
    row.querySelector('.tag-info').textContent = invalid.length ? 'Invalid or reserved tags: '+invalid.join(', ') :
      missing.length ? 'Not in phrase bank: '+missing.join(', ') :
      tags.length ? count+' linked phrase'+(count===1?'':'s')+' across all languages' : 'No tags assigned';
  }
  const unused = options.filter(tag => !assigned.has(tag));
  $('unassigned').textContent = unused.length ? 'Tags not assigned to a position: '+unused.join(', ') : '';
}

function selectedForProfile(bank, language, job, offer, roles) {
  const linked = new Set(roles.flatMap(role => role.tags));
  return selectEntries(bank.filter(e => !isWorkTag(e.slot) || linked.has(e.slot)), language, job, offer);
}

function workHtml(roles, selected, bank) {
  if (!roles.length) return '';
  const hasBank = bank.some(entry => isWorkTag(entry.slot));
  const heading = t('Experiència professional|Experiencia profesional|Professional experience');
  const sections = roles.map(role => {
    const dates = [role.start, role.end].filter(Boolean).join('–');
    const label = [role.position, role.title, dates].filter(Boolean).join(' · ');
    const seen = new Set();
    const bullets = [];
    // selectEntries returns source order, even when several tags point to this role.
    for (const entry of selected) {
      if (!isWorkTag(entry.slot) || !role.tags.includes(entry.slot)) continue;
      const key = entry.phrase.normalize('NFC').replace(/\s+/g,' ').toLowerCase();
      if (seen.has(key)) continue;
      seen.add(key);
      bullets.push('<li class="relevant"><b>'+esc(entry.phrase)+'</b></li>');
    }
    const fallback = role.description && (!role.tags.length || !hasBank)
      ? '<p class="preserve">'+esc(role.description)+'</p>' : '';
    return (label ? '<h3>'+esc(label)+'</h3>' : '') +
      (bullets.length ? '<ul>'+bullets.join('')+'</ul>' : fallback);
  }).join('');
  return sections ? '<h2>'+heading+'</h2>'+sections : '';
}

function getField(key) {
  return key === 'experience' ? readRoles() : val(key);
}
function setField(key, value) {
  if (key === 'experience') showRoles(value);
  else $(key).value = value || '';
}

// PDF sources stay in memory. Only the reviewed form is saved on explicit request.
const profileKeys = ['fullName','headline','email','phone','linkedin','location',
  'summary','experience','education','languages','skillList'];
const profileValues = () => Object.fromEntries(profileKeys.map(key=>[key,getField(key)]));
const storageKey = 'ApplyGenius.profile.v1';
let sources = [], reading = false, sampleMode = false, pdfLibrary;
const edited = new Set();

function showStep(id) {
  document.querySelectorAll('.workspace').forEach(section=>section.hidden=section.id!==id);
  for(const button of $('steps').children) {
    if(button.dataset.go===id) button.setAttribute('aria-current','page');
    else button.removeAttribute('aria-current');
  }
  window.scrollTo(0,0);
  if(id==='documents') fit();
}
document.querySelectorAll('[data-go]').forEach(button=>{
  button.onclick=()=>showStep(button.dataset.go);
});

function setSample(enabled) {
  sampleMode=enabled;
  $('focusLabel').hidden=!enabled;
  $('mode').textContent=enabled ? 'Using the original sample and its tailored rules. Editing profile fields switches to a custom profile.' :
    'Save a copy in this browser to keep your details after reloading.';
}
function invalidate() {
  dirty=true;
  $('saved').textContent='';
  $('warning').textContent='';
  fit();
}
function resetProfile() {
  sources=[];
  edited.clear();
  for(const key of [...profileKeys,'bank']) setField(key, '');
  $('sources').replaceChildren();
  $('progress').textContent=$('chosen').textContent='';
  $('empty').hidden=false;
  $('output').hidden=true;
  pages.forEach(page=>page.replaceChildren());
  changed=false;
  setSample(false);
  readBank();
  invalidate();
}

$('clearProfile').onclick=()=>{
  if(!confirm('Clear the profile, saved copy, phrase bank and generated documents?'))return;
  resetProfile();
  try{localStorage.removeItem(storageKey)}catch{$('saved').textContent='Browser storage is unavailable.'}
};
$('sample').onclick=()=>{
  if((profileKeys.some(key=>getField(key).length) || val('bank')) && !confirm('Replace the current form and phrase bank with the sample?'))return;
  resetProfile();
  const en=s=>s.split('|')[2]||s;
  const sample={
    fullName:candidate.name,headline:en(candidate.profession)+' · '+candidate.specialty,
    email:candidate.email,phone:candidate.phone,linkedin:candidate.linkedin,
    summary:en(candidate.summary)+' '+en(candidate.extraSummary),
    experience:jobs.map((job,i)=>[job,...experiences.filter(x=>x.company===i).map(x=>'• '+en(x.line))].join('\n')).join('\n\n'),
    education:candidate.education.map(e=>[e.degree&&en(e.degree),e.description].filter(Boolean).join('\n')).join('\n\n'),
    languages:candidate.languages.map(([s,n])=>en(s)+' · '+n+'/5').join('\n'),skillList:skills.join(', ')
  };
  for(const [key,value] of Object.entries(sample)) setField(key, value);
  setSample(true);
};

$('saveProfile').onclick=()=>{
  try{
    localStorage.setItem(storageKey,JSON.stringify({fields:profileValues(),bank:$('bank').value,sampleMode}));
    $('saved').textContent='Profile and phrase bank saved. Source PDFs are not stored.';
  }catch{$('saved').textContent='Could not save. Check your browser storage settings.'}
};
function restoreProfile(){
  try{
    const saved=JSON.parse(localStorage.getItem(storageKey));
    if(!saved)return;
    for(const key of profileKeys){
      setField(key, saved.fields[key]);
      if(getField(key).length)edited.add(key);
    }
    $('bank').value=saved.bank||'';
    setSample(saved.sampleMode===true);
    $('saved').textContent='Saved profile restored.';
  }catch{$('saved').textContent='No saved profile available in this browser.'}
}

async function extractPDF(file) {
  if(!/\.pdf$/i.test(file.name)&&file.type!=='application/pdf')throw Error('Choose a PDF file.');
  pdfLibrary ??= window.loadPdfJs();
  const pdfjs=await pdfLibrary;
  const task=pdfjs.getDocument({data:new Uint8Array(await file.arrayBuffer()),isEvalSupported:false,useSystemFonts:true});
  try{
    const pdf=await task.promise;
    const lines=[];
    for(let i=1;i<=pdf.numPages;i++){
      const page=await pdf.getPage(i);
      lines.push(...pdfLines(await page.getTextContent()));
      page.cleanup();
    }
    if(!lines.length)throw Error('no-text');
    return {...parseCV(lines),name:file.name,pages:pdf.numPages};
  }catch(error){
    if(error.name==='PasswordException') throw Error('Unlock this PDF before importing.');
    if(error.message==='no-text')throw Error('No selectable text. Use OCR first or enter your details below.');
    throw Error('Could not read this PDF. Try another copy.');
  }finally{await task.destroy()}
}

function mergedFields() {
  const preferred=sources.slice().sort((a,b)=>Number(b.language==='en')-Number(a.language==='en'));
  const fields={};
  for(const key of profileKeys){
    const available=preferred.filter(source=>source.fields[key]);
    const values=available.filter(s=>s.language===available[0].language).map(s=>s.fields[key]);
    fields[key]=values[0]||'';
    if(key==='skillList')fields[key]=unique(values.flatMap(s=>s.split(', '))).join(', ');
    if(key==='education'||key==='experience'){
      const blocks=new Map();
      for(const value of values){
        for(const block of value.split(/\n{2,}/)){
          const id=norm(block.split('\n')[0]);
          if(!blocks.has(id)||blocks.get(id).length<block.length) blocks.set(id,block);
        }
      }
      fields[key]=[...blocks.values()].join('\n\n');
    }
    if(key==='languages')fields[key]=values.sort((a,b)=>b.length-a.length)[0]||'';
  }
  return fields;
}

function refreshSources() {
  const fields=mergedFields();
  for(const key of profileKeys)if(!edited.has(key))setField(key, fields[key]);
  $('sources').replaceChildren();
  for(const source of sources) {
    const details=document.createElement('details');
    const summary=document.createElement('summary');
    summary.textContent=source.name+' · '+source.pages+(source.pages===1?' page':' pages');
    const raw=document.createElement('pre');
    raw.textContent=source.text;
    const remove=document.createElement('button');
    remove.textContent='Remove PDF';
    remove.onclick=()=>{
      if(reading)return;
      sources=sources.filter(s=>s!==source);
      refreshSources();
    };
    const use=document.createElement('button');
    use.textContent='Use this version';
    use.onclick=()=>{
      if(reading||!confirm('Replace your current profile fields with this PDF’s details? Other PDFs stay available for review.'))return;
      for(const key of profileKeys){
        setField(key, source.fields[key]);
        edited.add(key);
      }
      invalidate();
      $('progress').textContent='Using '+source.name+'. Review your profile and skills before generating documents.';
    };
    details.append(summary,raw,use,remove);
    $('sources').append(details);
  }
  $('progress').classList.remove('error');
  $('progress').textContent=sources.length ? 'Review the extracted details and skills. Open a file below to check its text.'+
    (sources.length>1?' English versions take priority.':'') : '';
  if(edited.size && sources.length) $('progress').textContent+=' Saved or edited fields stay unchanged. Choose “Use this version” to replace them.';
  invalidate();
}

async function importFiles(files) {
  if(reading || !files.length)return;
  if(sampleMode&&!confirm('Replace the sample profile with imported details?'))return;
  reading=true;
  let imported=false;
  const controls=['browse','sample','clearProfile','saveProfile','make','demo'];
  for(const key of controls) $(key).disabled=true;
  const errors=[];
  $('progress').classList.remove('error');
  try{
    for(const [i,file] of files.entries()){
      $('progress').textContent='Reading '+(i+1)+' of '+files.length+' · '+file.name;
      try{
        const source=await extractPDF(file);
        if(sources.some(s=>s.name===source.name && s.text===source.text)){errors.push(file.name+' · Already imported.');continue}
        const existing=sampleMode?'':val('email');
        if(existing && source.fields.email && existing.toLowerCase()!==source.fields.email.toLowerCase()
          && !confirm(file.name+' has a different email. Merge it into this profile?'))continue;
        if(sampleMode)resetProfile();
        sources.push(source);
        imported=true;
        refreshSources();
      }catch(error){errors.push(file.name+' · '+error.message)}
    }
    if(!imported) $('progress').textContent='';
    if(errors.length){
      $('progress').classList.add('error');
      $('progress').textContent+= '\n'+errors.join('\n');
    }
  }finally{
    reading=false;
    for(const key of controls) $(key).disabled=false;
  }
}
$('browse').onclick=()=>$('pdfFiles').click();
$('pdfFiles').onchange=e=>{
  const files=Array.from(e.target.files);
  e.target.value='';
  importFiles(files);
};
for(const name of ['dragover','dragleave','drop']){
  $('drop').addEventListener(name,e=>{
    e.preventDefault();
    $('drop').classList.toggle('over',name==='dragover');
    if(name==='drop') importFiles(Array.from(e.dataTransfer.files));
  });
}
for(const id of ['profile','skills','offer'])$(id).addEventListener('input',event=>{
  if(event.target.type==='file')return;
  if(profileKeys.includes(event.target.id)){
    edited.add(event.target.id);
    setSample(false);
  }
  invalidate();
});

// Use only the reviewed form and phrase bank for custom profiles.
function buildCustom() {
  const data=profileValues();
  const offer=' '+norm(val('ad'))+' ';
  const job=' '+norm(val('job'))+' ';
  const bank = readBank();
  const entries = selectedForProfile(bank, L, job, offer, data.experience);
  const own=slot=>entries.find(e=>e.slot===slot)?.phrase;
  const list=unique([...data.skillList.split(/[,\n;]/).map(s=>s.trim()),
    ...entries.filter(e=>e.slot==='habilitat').flatMap(e=>e.phrase.split(/[,;]/).map(s=>s.trim()))]);
  const matches=skill=>norm(skill)&&[job,offer].some(text=>text.includes(' '+norm(skill)+' '));
  const ranked=list.sort((a,b)=>Number(matches(b))-Number(matches(a)));
  const relevant=ranked.filter(matches);
  const title=t('Perfil professional|Perfil profesional|Professional profile');
  const summary=own('perfil')||data.summary;
  function block(heading,body){
    return body?'<h2>'+heading+'</h2><p class="preserve">'+esc(body)+'</p>':'';
  }
  const header='<div class="hero"><div><h1>'+esc(data.fullName)+'</h1><div class="role">'+esc(data.headline)
    +'</div><div class="contact">'+[data.email,data.phone,data.location,data.linkedin].filter(Boolean).map(esc).join(' · ')+'</div></div></div>';
  const intro=block(title,[summary,val('extra')].filter(Boolean).join(' '));
  const work = workHtml(data.experience, entries, bank);
  const education=block(t('Formació|Formación|Education'),data.education);
  const languages=block(t('Idiomes|Idiomas|Languages'),data.languages);
  const tools=ranked.length?'<h2>'+t('Habilitats|Habilidades|Skills')+'</h2><p>'+
    ranked.map(s=>matches(s)?'<b class="key">'+esc(s)+'</b>':esc(s)).join(' · ')+'</p>':'';
  pages[0].innerHTML=header+intro+'<div class="cols"><div>'+work+'</div><div class="side">'+tools+languages+'</div></div>'+education;
  pages[1].innerHTML=header+intro+work+tools+languages+education;

  const role=val('job')+(val('org')?t(' a | en | at ')+val('org'):'');
  const paragraphs=[
    t('Benvolgut equip de selecció,|Estimado equipo de selección:|Dear Hiring Team,'),
    t('Em presento a la vacant de |Me presento a la vacante de |I am applying for the position of ')+role+'.',
    val('why')||summary,own('carta'),
    relevant.length?t('Entre les meves habilitats destaquen |Entre mis habilidades destacan |My relevant skills include ')+relevant.slice(0,5).join(', ')+'.':'',
    t('M’agradaria parlar de com podria contribuir al vostre equip.|Me gustaría conversar sobre cómo podría contribuir a su equipo.|I would welcome the opportunity to discuss how I could contribute to your team.'),
    t('Cordialment,|Un saludo,|Kind regards,')+'\n'+data.fullName
  ];
  pages[2].innerHTML=header+'<h3>'+esc(role)+'</h3>'+paragraphs.filter(Boolean).map(p=>'<p>'+esc(p)+'</p>').join('');
  $('match').textContent=relevant.length?'Matching skills · '+relevant.join(', '):'No exact skill matches.';
  $('chosen').textContent=entries.map(e=>e.slot+' · '+e.phrase).join('\n');
  $('review').replaceChildren();
  $('trace').textContent='';
}

function generate(){
  if(!val('fullName')){
    $('warning').textContent='Add your full name in Profile first.';
    return;
  }
  if(!val('job')||!val('ad')){
    $('warning').textContent='Enter a job title and description.';
    return;
  }
  if(!ok())return;
  $('warning').textContent='';
  L=Number(val('lang'));
  if(sampleMode)buildSample();
  else buildCustom();
  pages.forEach(page=>page.lang=['ca','es','en'][L]);
  changed=dirty=false;
  $('empty').hidden=true;
  $('output').hidden=false;
  showStep('documents');
}

window.addEventListener('resize', fit);
showRoles([]);
restoreProfile();
readBank();
