'use strict';

// Estat de la interfície i utilitats
const $ = id => document.getElementById(id),
  pages = [...document.querySelectorAll('article')],
  tabs = [...document.querySelectorAll('#formats button')].slice(0, 3),
  val = id => $(id).value.trim(),
  esc = s => s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;'),
  norm = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
let L = 2,
  current = 0,
  dirty = false,
  changed = false;
const t = s => s.split('|')[L] || s.split('|')[0];

// Keep older phrase banks readable, but use the current tags for selection and export.
const tagKey = tag => tag.trim().normalize('NFC').toLowerCase();
const oldTags = new Map([['habilitat', 'ability'], ['carta', 'letter']]);
const skillSlots = ['ability-tech', 'ability-core', 'ability'];
const reservedTags = new Set(['profile', 'perfil', ...skillSlots, 'letter', 'language', ...oldTags.keys()]);
const isWorkTag = tag => !reservedTags.has(tagKey(tag));
function currentBankText(text) {
  return text.replace(/^([ \t]*(?:#[ \t]*)?)(habilitat|carta)(?=[ \t]*\|)/gim,
    (_, prefix, tag) => prefix + oldTags.get(tagKey(tag)));
}

// Language names are the only keywords for these entries. Keep the user's
// wording and level, even when the offer uses a different language.
const languageAliases = new Map();
if (typeof Intl.DisplayNames === 'function') {
  const locales = ['en', 'ca', 'es'].map(locale => new Intl.DisplayNames([locale], {type:'language'}));
  const codes = 'ar bg ca cs da de el en es et eu fa fi fr ga gl he hi hr hu id it ja ko lt lv nl no pl pt ro ru sk sl sr sv th tr uk ur vi zh'.split(' ');
  for (const code of codes) {
    const names = locales.map(locale => norm(locale.of(code)));
    if (code === 'es') names.push('castella', 'castellano', 'castilian');
    if (code === 'nl') names.push('holandes');
    const aliases = [...new Set(names)];
    for (const name of aliases) languageAliases.set(name, aliases);
  }
}
function languageKeys(name) {
  const key = norm(name);
  return languageAliases.get(key) || [key];
}

function selectLanguages(bank, language, job, offer) {
  const selected = new Map();
  // Prefer a localised entry, then English, then the original wording.
  const order = [language, 2, 0, 1];
  const items = bank.filter(e => e.slot === 'language')
    .sort((a,b) => order.indexOf(a.lang) - order.indexOf(b.lang));
  for (const item of items) {
    const key = item.tags[0];
    if (selected.has(key)) continue;
    const hits = item.tags.filter(k => job.includes(' ' + k + ' ') || offer.includes(' ' + k + ' '));
    selected.set(key, {...item, hits});
  }
  return [...selected.values()].sort((a,b) => Number(!!b.hits.length) - Number(!!a.hits.length));
}

// Keep the bank editable. Match, deduplicate and rate plain text only.
const highlightPattern = /\*\*([^*\r\n]+)\*\*/g;
const plainPhrase = text => text.replace(highlightPattern, '$1');
const phraseHtml = text => esc(text).replace(highlightPattern, '<span class="highlight">$1</span>');

function languagesHtml(entries, visual) {
  if (!entries.length) return '';
  const lines = entries.map(entry => {
    const text = phraseHtml(entry.rawName) + ' — ' + phraseHtml(entry.rawPhrase);
    return entry.hits.length ? '<b class="key">' + text + '</b>' : text;
  });
  return '<h2>' + t('Idiomes|Idiomas|Languages') + '</h2><p class="preserve">'
    + lines.join(visual ? '\n' : ' · ') + '</p>';
}

// Convert the old one-language-per-line field on load. Preserve ambiguous
// lines as comments for review instead of guessing a level.
function restoreLanguages(bank, text) {
  if (!text?.trim()) return bank;
  const known = new Set(parseBank(bank).entries.filter(e => e.slot === 'language').map(e => e.tags[0]));
  const lines = [];
  for (const raw of text.split(/\r?\n/)) {
    const line = raw.trim().replace(/^[•–-]\s*/, '');
    if (!line) continue;
    const pair = line.match(/^(.+?)\s*[:·–—-]\s*(.+)$/) ||
      line.match(/^(.+?)\s+([A-C][12]\+?|[1-5]\/5|native|fluent|basic|intermediate|advanced|professional|natiu|nativo|fluid|fluido)$/i);
    if (!pair || /[|,;]/.test(line) || !norm(pair[1])) {
      lines.push('# Check language: ' + line);
      continue;
    }
    const key = languageKeys(pair[1])[0];
    if (!known.has(key)) lines.push('language | ' + pair[1] + ' | ' + pair[2]);
    known.add(key);
  }
  return lines.length ? lines.join('\n') + (bank ? '\n\n' + bank : '') : bank;
}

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
    const fields = line.split('|').map(z => z.trim());
    const rawTag = tagKey(fields[0]);
    const slot = rawTag === 'profile' ? 'perfil' : oldTags.get(rawTag) || rawTag;
    const rawPhrase = fields[2] || '';
    const rawName = fields[1] || '';
    const phrase = plainPhrase(rawPhrase);
    const name = plainPhrase(rawName);
    const tags = slot === 'language' ? languageKeys(name) : [...new Set(name.split(',').map(norm).filter(Boolean))];
    const valid = fields.length === 3 && tags[0] && (slot !== 'language' || !name.includes(','));
    if (lang < 0 || !valid || !phrase || !slot || slot.includes(',')) {
      errors.push(i + 1);
      return;
    }
    entries.push({
      slot,
      ...(slot === 'language' ? {name, rawName} : {}),
      rawPhrase,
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
    pool = entries.filter(e => e.lang === language && e.slot !== 'language').map(e => ({
      ...e,
      hits: e.tags.filter(k => jobText.includes(' ' + k + ' ') || adText.includes(' ' + k + ' '))
    })).filter(e => e.hits.length).sort((a, b) => b.hits.length - a.hits.length);
  const titleHits = e => e.hits.filter(k => jobText.includes(' ' + k + ' ')).length;
  const winner = pool.filter(e => e.slot === 'perfil').sort((x, y) =>
    y.hits.length - x.hits.length || titleHits(y) - titleHits(x) || x.position - y.position
  )[0];
  for (const e of pool) {
    if (e.slot === 'perfil' && e !== winner) continue;
    const group = selected.filter(v => v.slot === e.slot);
    const limit = skillSlots.includes(e.slot) ? 4 : (e.slot === 'perfil' || e.slot === 'letter') ? 1 : Infinity;
    const key = str => str.normalize('NFC').replace(/\s+/g, ' ').toLowerCase();
    const duplicate = group.find(v => key(v.phrase) === key(e.phrase));
    if (duplicate) {
      duplicate.hits = [...new Set([...duplicate.hits, ...e.hits])];
      if (e.position < duplicate.position) {
        duplicate.position = e.position;
        duplicate.phrase = e.phrase;
        duplicate.rawPhrase = e.rawPhrase;
      }
    } else if (group.length < limit) selected.push(e);
  }
  selected.sort((a, b) => a.position - b.position);
  return selected;
}

// A rating is optional and must be present in the user's own text.
const ratingPattern = /\s+(?:·\s*)?([1-5])\s*\/\s*5$/;
const ratingLabel = text => text.replace(ratingPattern, '');

// Preserve the spelling and order of selected abilities. A generic rating can fill
// a missing score, but must never override an explicit score in the phrase bank.
function rankedSkills(entries, data, matches, bank) {
  const categories = new Map();
  const defaults = new Map();
  const values = new Map();
  const featured = new Set();
  const keyOf = item => tagKey(ratingLabel(item)).replace(/\s+/g, ' ');
  for (const entry of bank) {
    if (entry.lang !== L || !skillSlots.slice(0, 2).includes(entry.slot)) continue;
    for (const item of entry.phrase.split(/[,;\n]/)) defaults.set(keyOf(item.trim()), entry.slot);
  }
  function add(text, slot, fromBank = false) {
    for (const raw of text.split(/[,\n;]/)) {
      const item = raw.trim();
      const key = keyOf(item);
      if (!key) continue;
      const previous = values.get(key);
      if (!previous) values.set(key, item);
      else if (!ratingPattern.test(previous) && ratingPattern.test(item)) {
        values.set(key, previous + ' ' + item.match(ratingPattern)[1] + '/5');
      }
      if (!categories.has(key) || categories.get(key) === 'ability') {
        categories.set(key, slot === 'ability' ? defaults.get(key) || slot : slot);
      }
      if (fromBank) featured.add(key);
    }
  }
  for (const entry of entries) if (skillSlots.includes(entry.slot)) add(entry.phrase, entry.slot, true);
  add(data.techSkills, 'ability-tech');
  add(data.coreSkills, 'ability-core');
  add(data.skillList, 'ability');
  const highlighted = item => featured.has(keyOf(item));
  const priority = item => highlighted(item) ? 2 : Number(matches(item));
  const ranked = [...values.values()].sort((a,b) => priority(b) - priority(a));
  const groups = skillSlots.map((slot, i) => ({
    heading: t(['Habilitats tècniques|Habilidades técnicas|Technical skills',
      'Competències personals|Competencias personales|Core skills',
      'Altres habilitats|Otras habilidades|Other skills'][i]),
    items: ranked.filter(item => categories.get(keyOf(item)) === slot)
  })).filter(group => group.items.length);
  return {ranked, highlighted, groups};
}

function visualList(heading, items, highlighted = () => false) {
  if (!items.length) return '';
  const content = items.map(item => {
    const rating = item.match(ratingPattern);
    const label = esc(ratingLabel(item));
    if (!rating) return highlighted(item) ? '<b class="key">' + label + '</b>' : label;
    const value = Number(rating[1]);
    return '<div class="meter' + (highlighted(item) ? ' key' : '') + '"><span>' + label + '</span>'
      + '<svg contenteditable="false" viewBox="0 0 75 7" width="75" height="7" aria-hidden="true">'
      + '<rect width="75" height="7" rx="3" fill="#dbe6e8"/>'
      + '<rect width="' + (15 * value) + '" height="7" rx="3" class="level"/></svg>'
      + '<small>' + value + '/5</small></div>';
  });
  const separator = items.some(item => ratingPattern.test(item)) ? '' : ' · ';
  return '<h2>' + heading + '</h2>' + (separator ? '<p>' + content.join(separator) + '</p>'
    : content.map(entry => '<div>' + entry + '</div>').join(''));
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

// Recolour existing documents without rebuilding their editable content.
function setColour(value) {
  const choices = [...$('palette').querySelectorAll('input')];
  const choice = choices.find(input => input.value === value) || choices[0];
  choice.checked = true;
  $('frame').dataset.colour = choice.value;
}
$('palette').onchange = event => {
  setColour(event.target.value);
  $('saved').textContent = '';
};
setColour('green');

// Controls de l’oferta, el perfil i l’exportació
$('editBank').onclick = () => {
  showStep('skills');
  $('bank').focus();
};

$('bank').oninput = () => {
  readBank();
  $('chosen').textContent = '';
};

$('loadbank').onchange = async e => {
  let f = e.target.files[0];
  if (!f) return;
  try {
    if (val('bank') && !confirm('Replace the current phrase bank with this file?')) return;
    $('bank').value = currentBankText(await f.text());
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
  link.href = URL.createObjectURL(new Blob([currentBankText($('bank').value)], {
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
  for (const id of ['job','org','ad']) $(id).value='';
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
  techSkills: /^(technical skills|technologies|tech abilities|hard skills|technical expertise|tools and technologies|competencies tecnologiques|competencias tecnologicas|habilitats tecniques|habilidades tecnicas|eines i tecnologies|herramientas y tecnologias)$/,
  coreSkills: /^(core skills|core competencies|soft skills|people skills|competencies personals|competencias personales|habilitats personals|habilidades personales)$/,
  skillList: /^(other skills|altres habilitats|otras habilidades|skills|skills and tools|skills and abilities|competencies|competencias|habilitats|habilidades)$/,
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
  const parts={experience:[],education:[],languages:[],skillList:[],techSkills:[],coreSkills:[]};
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
  const parseSkills=lines=>unique(lines.flatMap(line=>clean(line)
    .split(/[,;|•]|\s+·\s+|\.\s+/))
    .map(s=>s.trim().replace(/\.$/,'')).filter(s=>s && s.length<90)).join(', ');
  const experience=parts.experience.map((s,i)=> {
    if (!i) return s;
    if (/^[-•–]/.test(s)) return '\n• '+clean(s);
    if (/^(?:\p{L}+\.? (?:de )?)?(?:19|20)\d{2}\b/u.test(s)) return '\n'+s;
    if (/^.{1,95}\s(?:\/|·|@|at|\|)\s.+/i.test(s) && /\b(?:19|20)\d{2}\b/.test(parts.experience[i+1]||'')) return '\n\n'+s;
    if (/^(internships|becari|becario):/i.test(s))return '\n\n'+s;
    return /[.?!]$/.test(parts.experience[i-1])?'\n'+s:' '+s;
  }).join('');
  const education = parts.education.join('\n');
  return {text, fields:{fullName,email,phone,linkedin,location,
    experience,education,skillList:parseSkills(parts.skillList),
    techSkills:parseSkills(parts.techSkills),coreSkills:parseSkills(parts.coreSkills)},
    language:lines.some(r=>/^(about me|education|pro experience|work experience|professional experience|skills|languages)$/i.test(r.text))?'en':
      lines.some(r=>/^(idiomes|educació|experiència laboral)$/i.test(r.text))?'ca':'es'};
}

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
    return {
      title, position, start: years[0] || '', end: current ? 'Present' : years[1] || '',
      tags: [], description: lines.join('\n')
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

function workHtml(roles, selected) {
  if (!roles.length) return '';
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
      bullets.push('<li class="relevant">· '+phraseHtml(entry.rawPhrase)+'</li>');
    }
    return (label ? '<h3>'+esc(label)+'</h3>' : '') +
      (bullets.length ? '<ul class="work-points">'+bullets.join('')+'</ul>' : '');
  }).join('');
  return sections ? '<h2>'+heading+'</h2>'+sections : '';
}

// Previous profiles stored free text. PDFs also arrive as lines, sometimes
// wrapping the institution, dates or thesis onto a second line.
function splitEducation(value) {
  if (Array.isArray(value)) return value;
  if (!value?.trim()) return [];
  const degree = /^(?:bachelor|master|ph\.?d|b\.?sc|m\.?sc|b\.?a\.?|m\.?a\.?|mba|degree|diploma|certificate|certificat|certificado|grau|grado|màster|máster|postgrau|postgrado|post[- ]degree|doctorat|doctorado|licenciatura|curs|curso|course)\b/i;
  const detail = /^(?:[-•]|TF[GM]\b|.*\bthesis:)/i;
  const year = /\b(?:19|20)\d{2}\b/;
  const blocks = [];
  let block = [];
  for (const raw of value.split(/\r?\n/)) {
    const line = raw.trim();
    if (!line) { block = []; continue; }
    const startsDegree = !detail.test(line) && (degree.test(line) ||
      (/^[A-ZÀ-Ü]{4,}\s/.test(line) && block.some(s => year.test(s))));
    const datedEntry = !detail.test(line) && /[,·|]\s*(?:19|20)\d{2}/.test(line) &&
      !/^(?:university|universitat|universidad|college|school|institut)\b/i.test(line) &&
      block.some(s => year.test(s));
    if (!block.length || startsDegree || datedEntry) {
      block = [];
      blocks.push(block);
    }
    block.push(line);
  }
  return blocks.map(lines => {
    let qualification = lines.shift();
    let institution = '', start = '', end = '';
    const dates = /(?:^|[\s,·|])((?:19|20)\d{2})(?:\s*(?:-|–|—|\/|to)\s*((?:19|20)\d{2}|present|actualitat|actualidad))?$/i;
    function takeDates(text) {
      const match = text.match(dates);
      if (!match) return text;
      if (match[2]) { start = match[1]; end = match[2]; }
      else end = match[1];
      return text.slice(0,match.index).replace(/[\s,·|–—-]+$/,'');
    }
    qualification = takeDates(qualification);
    const school = /\b(?:universit(?:y|at|é)|universidad|college|institut(?:e|o)?|school|escola|escuela)\b/i;
    const separator = qualification.search(/\s+[·|–—]\s+|,\s+|\s+(?:-\s+)?(?=universit(?:y|at|é)\b|universidad\b)/i);
    if (separator > 0) {
      institution = qualification.slice(separator).replace(/^[\s,·|–—-]+/,'');
      qualification = qualification.slice(0,separator);
    }
    if (!institution && lines[0] && school.test(lines[0]) && !detail.test(lines[0])) {
      institution = end ? lines.shift() : takeDates(lines.shift());
    }
    if (institution && /^(?:university|universitat|universidad)$/i.test(institution) && lines.length && !year.test(lines[0])) {
      institution += ' ' + lines.shift();
    }
    if (!end && lines.length) {
      // A compound period may wrap onto the next line in a narrow PDF column.
      if (year.test(lines[0]) && /^\d{4}\s*[-–—]/.test(lines[1] || '') && !detail.test(lines[1])) {
        lines.splice(0, 2, lines[0] + ' ' + lines[1]);
      }
      const first = lines[0].replace(/^[-•]\s*/, '');
      if (dates.exec(first)?.index === 0) {
        takeDates(first);
        lines.shift();
      } else {
        const years = first.match(/\b(?:19|20)\d{2}\b/g) || [];
        if (years.length >= 2 && !/thesis:|^TF[MG]/i.test(first)) {
          start = years[0];
          end = years.at(-1);
          // Keep the exact months and intermediate qualifications for review.
        }
      }
    }
    return {qualification, institution, start, end, description:lines.join('\n')};
  });
}

function readEducation() {
  return [...$('education').children].map(row => {
    const entry = {};
    for (const field of row.querySelectorAll('input,textarea')) {
      if (field.value.trim()) entry[field.name] = field.value.trim();
    }
    return entry;
  }).filter(entry => Object.keys(entry).length);
}

function numberEducation() {
  const rows = [...$('education').children];
  rows.forEach((row, i) => {
    row.querySelector('legend span').textContent = i + 1;
    row.querySelector('.move-up').disabled = i === 0;
    row.querySelector('.move-down').disabled = i === rows.length - 1;
  });
}

function appendEducation(entry) {
  const row = $('educationTemplate').content.firstElementChild.cloneNode(true);
  for (const field of row.querySelectorAll('input,textarea')) field.value = entry[field.name] || '';
  row.querySelector('.move-up').onclick = () => {
    row.previousElementSibling.before(row);
    educationChanged();
  };
  row.querySelector('.move-down').onclick = () => {
    row.nextElementSibling.after(row);
    educationChanged();
  };
  row.querySelector('.remove-role').onclick = () => {
    if ([...row.querySelectorAll('input,textarea')].some(field => field.value.trim()) &&
        !confirm('Remove this qualification from your profile?')) return;
    row.remove();
    educationChanged();
  };
  $('education').append(row);
  return row;
}

function educationChanged() {
  edited.add('education');
  numberEducation();
  invalidate();
}

function showEducation(value) {
  $('education').replaceChildren();
  const records = splitEducation(value);
  for (const entry of records.length ? records : [{}]) appendEducation(entry);
  numberEducation();
}

$('addEducation').onclick = () => {
  const row = appendEducation({});
  numberEducation();
  row.elements.namedItem('qualification').focus();
};
$('education').addEventListener('input', () => edited.add('education'));

function educationHtml(records, language) {
  const content = records.map(entry => {
    const title = entry['qualification_' + language] || entry.qualification;
    const description = entry['description_' + language] || entry.description;
    const years = [entry.start, entry.end].filter(Boolean).join('–');
    const heading = [title && '<strong>' + esc(title) + '</strong>', entry.institution && esc(entry.institution),
      years && '<span class="education-years">' + esc(years) + '</span>'].filter(Boolean).join(' · ');
    if (!heading && !description) return '';
    return '<div class="cv-education">' + (heading ? '<div>' + heading + '</div>' : '')
      + (description ? '<div class="preserve">' + esc(description) + '</div>' : '') + '</div>';
  }).join('');
  return content ? '<h2>' + t('Formació|Formación|Education') + '</h2>' + content : '';
}

function getField(key) {
  if (key === 'experience') return readRoles();
  if (key === 'education') return readEducation();
  return val(key);
}
function setField(key, value) {
  if (key === 'experience') showRoles(value);
  else if (key === 'education') showEducation(value);
  else $(key).value = value || '';
}

// PDF sources stay in memory. Only the reviewed form is saved on explicit request.
const profileKeys = ['fullName','email','phone','linkedin','location',
  'experience','education','skillList','techSkills','coreSkills'];
const profileValues = () => Object.fromEntries(profileKeys.map(key=>[key,getField(key)]));
const storageKey = 'ApplyGenius.profile.v1';
let sources = [], reading = false, pdfLibrary;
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

function invalidate() {
  dirty=true;
  $('saved').textContent='';
  $('warning').textContent='';
  fit();
}
// A fresh page always starts blank. Loading a browser copy is an explicit action.
function resetProfile() {
  sources = [];
  edited.clear();
  $('bank').value = '';
  for (const key of profileKeys) setField(key, '');
  for (const key of ['job', 'org', 'ad']) $(key).value = '';
  $('lang').value = '2';
  setPhoto('');
  setColour('green');
  for (const id of ['sources', 'progress', 'chosen', 'review', 'match', 'profileReason']) {
    $(id).replaceChildren();
  }
  $('empty').hidden = false;
  $('output').hidden = true;
  pages.forEach(page => page.replaceChildren());
  changed = false;
  readBank();
  invalidate();
}

function hasDraft() {
  return profileKeys.some(key => getField(key).length) || val('bank') || photo ||
    val('job') || val('org') || val('ad') || sources.length || changed;
}

$('clearProfile').onclick = () => {
  if (hasDraft() && !confirm('Start over? Unsaved details, phrases and documents will be cleared.')) return;
  resetProfile();
};

function updateStorageControls() {
  let stored = false;
  try {
    stored = Boolean(localStorage.getItem(storageKey));
  } catch {
    $('saved').textContent = 'Browser storage is unavailable. You can still create documents.';
  }
  $('loadProfile').hidden = $('forgetProfile').hidden = !stored;
}

$('saveProfile').onclick = () => {
  try {
    const previous = localStorage.getItem(storageKey);
    if (previous && !confirm('Replace the profile saved in this browser with the current details and phrase bank?')) return;
    localStorage.setItem(storageKey, JSON.stringify({fields:profileValues(), bank:currentBankText($('bank').value), photo, colour:$('frame').dataset.colour}));
    updateStorageControls();
    $('saved').textContent = 'Saved in this browser. Source PDFs are not stored.';
  } catch {
    $('saved').textContent = 'Could not save this profile. Check your browser storage settings.';
  }
};

$('loadProfile').onclick = () => {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    if (!saved?.fields) throw Error('Missing profile');
    if (hasDraft() && !confirm('Replace the current form, offer and documents with the saved profile?')) return;
    resetProfile();
    // Legacy demo copies could contain personal data supplied by the old app.
    if (!saved.sampleMode) {
      for (const key of profileKeys) {
        setField(key, saved.fields[key]);
        if (getField(key).length) edited.add(key);
      }
      setPhoto(saved.photo || '');
      setColour(saved.colour);
    }
    const bank = currentBankText(saved.bank || '');
    $('bank').value = saved.sampleMode ? bank : restoreLanguages(bank, saved.fields.languages);
    readBank();
    $('saved').textContent = saved.sampleMode
      ? 'This copy used the old demo. Only your phrase bank was restored.'
      : $('bank').value !== bank ? 'Saved profile loaded. Review the languages at the top of your phrase bank.'
      : 'Saved profile loaded. Start a new profile before importing another person’s CV.';
  } catch {
    $('saved').textContent = 'The saved profile could not be loaded.';
    updateStorageControls();
  }
};

$('forgetProfile').onclick = () => {
  if (!confirm('Delete the saved copy from this browser? Your current form will stay open.')) return;
  try {
    localStorage.removeItem(storageKey);
    updateStorageControls();
    $('saved').textContent = 'Saved copy deleted.';
  } catch {
    $('saved').textContent = 'Could not delete the saved copy.';
  }
};

// Only the photo chosen in this form can appear on the visual CV.
let photo = '';
function setPhoto(value) {
  photo = /^data:image\/(?:jpeg|png|webp);base64,[A-Za-z0-9+/]+=*$/.test(value) ? value : '';
  $('photoPreview').hidden = $('removePhoto').hidden = !photo;
  if (photo) $('photoPreview').src = photo;
  else $('photoPreview').removeAttribute('src');
  $('photo').value = '';
  $('photoError').textContent = '';
}
$('removePhoto').onclick = () => {
  setPhoto('');
  invalidate();
};
$('photo').onchange = async event => {
  const file = event.target.files[0];
  if (!file) return;
  try {
    const bitmap = await createImageBitmap(file);
    if (event.target.files[0] !== file) { bitmap.close(); return; }
    const canvas = document.createElement('canvas');
    const scale = Math.min(1, 600 / Math.max(bitmap.width, bitmap.height));
    canvas.width = Math.max(1, Math.round(bitmap.width * scale));
    canvas.height = Math.max(1, Math.round(bitmap.height * scale));
    const context = canvas.getContext('2d');
    context.fillStyle = 'white';
    context.fillRect(0,0,canvas.width,canvas.height);
    context.drawImage(bitmap,0,0,canvas.width,canvas.height);
    bitmap.close();
    setPhoto(canvas.toDataURL('image/jpeg', 0.9));
    invalidate();
  } catch {
    $('photoError').textContent = 'Could not read the image. Choose a PNG, JPEG or WebP file.';
  }
};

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
    if(['skillList','techSkills','coreSkills'].includes(key))fields[key]=unique(values.flatMap(s=>s.split(', '))).join(', ');
    if (key === 'education') {
      const records = new Map();
      for (const entry of values.flatMap(splitEducation)) {
        const id = [entry.qualification, entry.institution, entry.start, entry.end].map(norm).join('|');
        if (!records.has(id) || records.get(id).description.length < entry.description.length) records.set(id, entry);
      }
      fields.education = [...records.values()];
    }
    if(key==='experience'){
      const blocks=new Map();
      for(const value of values){
        for(const block of value.split(/\n{2,}/)){
          const id=norm(block.split('\n')[0]);
          if(!blocks.has(id)||blocks.get(id).length<block.length) blocks.set(id,block);
        }
      }
      fields[key]=[...blocks.values()].join('\n\n');
    }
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
  reading=true;
  let imported=false;
  const controls=['browse','loadProfile','clearProfile','saveProfile','make','demo'];
  for(const key of controls) $(key).disabled=true;
  const errors=[];
  $('progress').classList.remove('error');
  try{
    for(const [i,file] of files.entries()){
      $('progress').textContent='Reading '+(i+1)+' of '+files.length+' · '+file.name;
      try{
        const source=await extractPDF(file);
        if(sources.some(s=>s.name===source.name && s.text===source.text)){errors.push(file.name+' · Already imported.');continue}
        const oldEmail = val('email').toLowerCase();
        const newEmail = source.fields.email.toLowerCase();
        const nameDiffers = val('fullName') && source.fields.fullName &&
          norm(val('fullName')) !== norm(source.fields.fullName);
        if ((oldEmail && newEmail && oldEmail !== newEmail) || nameDiffers) {
          if (!confirm(file.name + ' has different contact details. Is this another CV for the same person? Cancel and use New profile for someone else.')) continue;
        }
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
  }
  invalidate();
});

// Both CVs use only the current form and selected bank entries.
function renderDocuments() {
  const data = profileValues();
  const offer = ' ' + norm(val('ad')) + ' ';
  const job = ' ' + norm(val('job')) + ' ';
  const bank = readBank();
  const entries = selectedForProfile(bank, L, job, offer, data.experience);
  const bankHtml = slot => phraseHtml(entries.find(entry => entry.slot === slot)?.rawPhrase || '');
  const summary = bankHtml('perfil');
  const intro = summary ? '<h2>' + t('Perfil professional|Perfil profesional|Professional profile')
    + '</h2><p class="preserve">' + summary + '</p>' : '';
  const work = workHtml(data.experience, entries);
  const education = educationHtml(data.education, ['ca', 'es', 'en'][L]);
  const languages = selectLanguages(bank, L, job, offer);

  const matches = skill => {
    const key = norm(ratingLabel(skill));
    return key && [job, offer].some(text => text.includes(' ' + key + ' '));
  };
  const {ranked, highlighted, groups} = rankedSkills(entries, data, matches, bank);
  const relevant = ranked.filter(matches);
  const tools = groups.map(({heading, items}) => '<h2>' + heading + '</h2><p>' +
    items.map(s => highlighted(s) ? '<b class="key">' + esc(s) + '</b>' : esc(s)).join(' · ') + '</p>').join('');
  const column = groups.map(({heading, items}) => visualList(heading, items, highlighted)).join('')
    + languagesHtml(languages, true);

  const contact = [data.email, data.phone, data.location, data.linkedin].filter(Boolean).map(esc).join(' · ');
  function header(withPhoto = false) {
    const image = withPhoto && photo ? '<img alt="" src="' + photo + '">' : '';
    return '<div class="hero">' + image + '<div><h1>' + esc(data.fullName) + '</h1>'
      + (contact ? '<div class="contact">' + contact + '</div>' : '') + '</div></div>';
  }
  const body = work && column
    ? '<div class="cols"><div>' + work + '</div><div class="side">' + column + '</div></div>'
    : work + column;
  pages[0].innerHTML = header(true) + intro + body + education;
  pages[1].innerHTML = header() + intro + work + tools + languagesHtml(languages, false) + education;

  const role = val('job') + (val('org') ? t(' a | en | at ') + val('org') : '');
  const paragraphs = [
    t('Benvolgut equip de selecció,|Estimado equipo de selección:|Dear Hiring Team,'),
    t('Em presento a la vacant de |Me presento a la vacante de |I am applying for the position of ') + esc(role) + '.',
    summary, bankHtml('letter'),
    t('M’agradaria parlar de com podria contribuir al vostre equip.|Me gustaría conversar sobre cómo podría contribuir a su equipo.|I would welcome the opportunity to discuss how I could contribute to your team.'),
    t('Cordialment,|Un saludo,|Kind regards,') + '\n' + esc(data.fullName)
  ];
  pages[2].innerHTML = header() + '<h3>' + esc(role) + '</h3>' +
    paragraphs.filter(Boolean).map(p => '<p>' + p + '</p>').join('');

  $('profileNotice').hidden = Boolean(summary);
  if (!summary) {
    const language = $('lang').selectedOptions[0].textContent;
    $('profileReason').textContent = bank.some(e => e.slot === 'perfil' && e.lang === L)
      ? 'Professional profile omitted. No ' + language + ' profile matched this job.'
      : 'Professional profile omitted. Add a ' + language + ' profile to the phrase bank.';
  }
  const mentioned = languages.filter(e => e.hits.length).map(e => e.name);
  $('match').textContent = [
    relevant.length ? 'Matching skills · ' + relevant.join(', ') : '',
    mentioned.length ? 'Matching languages · ' + mentioned.join(', ') : ''
  ].filter(Boolean).join('\n') || 'No exact skill or language matches.';
  const selected = entries.concat(languages);
  $('chosen').textContent = selected.map(e => e.slot + (e.hits.length ? ' · ' + e.hits.join(', ') : '')
    + ' → ' + (e.name ? e.name + ' — ' : '') + e.phrase).join('\n');
  reviewRequirements(selected, ranked.map(ratingLabel));
}

function reviewRequirements(entries, skills) {
  const phrases = val('ad').split(/[\n•;!?]+|\.\s+/).map(s => s.trim()).filter(Boolean);
  const tools = ['DAX','Power Query','ETL','Azure','AWS','Fabric','Tableau','Dataverse','Excel',
    'Snowflake','dbt','Spark','Docker','SAP','API','APIs','R','VBA','Scrum','B2','C1','C2',
    'Databricks','Looker','Kubernetes'];
  $('review').innerHTML = '<h4>Responsibilities and requirements</h4>' + phrases.map((line, i) => {
    const text = ' ' + norm(line) + ' ';
    const contains = k => text.includes(' ' + norm(k) + ' ');
    const refs = unique(entries.filter(e => e.hits.some(contains)).map(e => e.slot));
    const found = skills.filter(contains);
    const levels = entries.filter(e => e.slot === 'language' && e.hits.some(contains)).map(e => norm(e.phrase));
    const missing = tools.filter(k => contains(k) && !found.some(s => norm(s) === norm(k)) && !levels.includes(norm(k)));
    return '<div><b>' + (i + 1) + '.</b> ' + esc(line)
      + (refs.length ? '<span>Phrase bank · ' + esc(refs.join(', ')) + '</span>' : '')
      + (found.length ? '<span>CV tools · ' + esc(found.join(', ')) + '</span>' : '')
      + (missing.length || !(refs.length + found.length) ? '<span class="missing">Review · '
        + (missing.length ? missing.join(', ') : 'no direct match') + '</span>' : '') + '</div>';
  }).join('');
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
  renderDocuments();
  pages.forEach(page=>page.lang=['ca','es','en'][L]);
  changed=dirty=false;
  $('empty').hidden=true;
  $('output').hidden=false;
  showStep('documents');
}

window.addEventListener('resize', fit);
showRoles([]);
showEducation([]);
updateStorageControls();
readBank();
