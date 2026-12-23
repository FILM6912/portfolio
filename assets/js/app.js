const languages = [...document.querySelectorAll('button[lang]')];
const theme = document.querySelector('#theme');
const root = document.documentElement;
const skills = ['Python','PyTorch','TensorFlow','OpenCV','Transformers','vLLM','LangChain','Unsloth','FastAPI','SQL','Docker','CUDA'];
document.querySelector('#stack').outerHTML = tags(skills);

let lang = 0;
let dark = true;
try {
  const prefs = JSON.parse(localStorage.getItem('film-prefs'));
  if (Number.isInteger(prefs?.[0]) && languages[prefs[0]]) lang = prefs[0];
  if (typeof prefs?.[1] === 'boolean') dark = prefs[1];
} catch { /* Storage is optional. */ }

function render() {
  root.lang = languages[lang].lang;
  root.classList.toggle('dark', dark);
  document.querySelectorAll('[data-t]').forEach(el => el.textContent = copy[el.dataset.t][lang]);
  languages.forEach((el,i) => el.setAttribute('aria-pressed', i === lang));
  theme.setAttribute('aria-label', copy.theme[lang]);
  theme.setAttribute('aria-pressed', dark);
  showProjects(lang);
  try { localStorage.setItem('film-prefs', JSON.stringify([lang,dark])); } catch {}
}

languages.forEach((el,i) => el.onclick = () => { lang = i; render(); });
theme.onclick = () => { dark = !dark; render(); };
render();
