const STORAGE_KEY = 'copy-creative-studio-projects-v1';
const form = document.querySelector('#brief-form');
const output = document.querySelector('#prompt-output');
const resultCard = document.querySelector('#result-card');
const toast = document.querySelector('#toast');
let projects = readProjects();
let toastTimer;

const templates = {
  sales: {
    title: 'Página de vendas',
    body: (d) => `Atue como estrategista de marketing digital e copywriter especializado em páginas de vendas claras, persuasivas e éticas. Escreva em português brasileiro, com o tom indicado. Não invente resultados, depoimentos, números, certificações, escassez, garantias ou características que não estejam no briefing. Se faltar uma informação essencial, sinalize com [PRECISA CONFIRMAR] ou faça perguntas antes de afirmar.

BRIEFING
Produto/serviço: ${d.product}
O que é e o que inclui: ${d.offer}
Público: ${d.audience}
Preço/condição: ${d.price || 'Não informado — não presumir'}
Benefício principal: ${d.benefit || 'Não especificado — peça esclarecimento'}
Diferenciais e provas fornecidas: ${d.proof || 'Nenhuma prova fornecida; não criar depoimentos ou dados'}
Tom de voz: ${d.tone}
Canal: ${d.channel}

TAREFA
1. Resuma a oferta e a transformação prometida em uma frase. Se houver ambiguidade, faça até 5 perguntas objetivas e aguarde respostas.
2. Proponha uma estrutura de página mobile-first e escreva a copy para: título principal e subtítulo; identificação do problema; apresentação da solução; benefícios concretos; como funciona; para quem é/não é; diferenciais comprovados; oferta e o que está incluído; dúvidas frequentes; chamada para ação. Inclua prova social e garantia somente se o briefing trouxer informações reais.
3. Crie 3 opções de título e CTA, com ângulos diferentes, sem promessas absolutas ou pressão enganosa.
4. Sugira notas visuais para cada seção (hierarquia, imagens e elementos), sem depender de imagens falsas ou marcas de terceiros.
5. Feche com uma lista de fatos que preciso validar antes de publicar.

Entregue em seções fáceis de copiar. Seja específico, natural e útil; evite clichês, exageros e afirmações sem evidência.`
  },
  ads: {
    title: 'Criativos para anúncios',
    body: (d) => `Atue como estrategista de anúncios digitais e copywriter criativo. Crie ideias originais, claras e responsáveis em português brasileiro. Nunca invente características, resultados, avaliações ou provas. Evite garantias de resultado, urgência falsa e alegações pessoais sensíveis sobre quem vê o anúncio.

BRIEFING
Produto/serviço: ${d.product}
Oferta e conteúdo: ${d.offer}
Público: ${d.audience}
Preço/condição: ${d.price || 'Não informado'}
Benefício principal: ${d.benefit || 'Não informado'}
Diferenciais e provas disponíveis: ${d.proof || 'Nenhum informado; não invente'}
Tom: ${d.tone}
Canal: ${d.channel}

Crie 5 conceitos de anúncio distintos. Para cada conceito, entregue: ângulo criativo; hook de abertura; texto principal curto; título; CTA; sugestão de visual ou cena; e uma versão alternativa do hook. Inclua formatos adequados ao canal escolhido e indique quando uma alegação precisa ser comprovada. Faça o texto soar humano, específico e fiel ao briefing; não prometa performance nem invente escassez.`
  },
  social: {
    title: 'Conteúdo para redes sociais',
    body: (d) => `Atue como estrategista de conteúdo para redes sociais e copywriter. Crie conteúdo em português brasileiro alinhado à oferta e ao tom da marca, sem inventar fatos, depoimentos, resultados ou autoridade. Não use clickbait enganoso.

BRIEFING
Produto/serviço: ${d.product}
Oferta e o que inclui: ${d.offer}
Público: ${d.audience}
Preço/condição: ${d.price || 'Não informado'}
Benefício: ${d.benefit || 'Não informado'}
Provas/diferenciais confirmados: ${d.proof || 'Nenhum informado'}
Tom de voz: ${d.tone}
Canal: ${d.channel}

Crie um pequeno plano de 5 publicações variadas: educativo, bastidores/processo, objeção frequente, apresentação da oferta e convite para conversar. Para cada publicação, inclua formato sugerido, primeira frase (hook), legenda/roteiro, CTA e uma ideia visual simples. Se depender de informação não fornecida, marque [PRECISA CONFIRMAR]. Mantenha cada peça clara, natural e apropriada ao canal.`
  }
};

function readProjects() {
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    return Array.isArray(parsed) ? parsed.slice(0, 20) : [];
  } catch { return []; }
}
function saveProjects() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(projects.slice(0, 20))); }
  catch { showToast('Não foi possível salvar. O armazenamento do navegador pode estar cheio.'); }
}
function getFormData() {
  const data = Object.fromEntries(new FormData(form).entries());
  data.format = form.querySelector('input[name="format"]:checked').value;
  return data;
}
function generatePrompt(data) {
  const template = templates[data.format];
  return { title: template.title, prompt: template.body(data) };
}
function renderPrompt(project) {
  document.querySelector('#empty-state').classList.add('hidden');
  document.querySelector('#result-content').classList.remove('hidden');
  document.querySelector('#result-title').textContent = project.title;
  output.value = project.prompt;
  document.querySelector('#copy-feedback').textContent = '';
  resultCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}
form.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!form.reportValidity()) return;
  const data = getFormData();
  const generated = generatePrompt(data);
  const project = { id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()), name: data.product.trim(), title: generated.title, format: data.format, prompt: generated.prompt, createdAt: new Date().toISOString() };
  projects = [project, ...projects.filter((item) => item.name !== project.name)].slice(0, 20);
  saveProjects();
  renderPrompt(project);
  renderProjects();
  showToast('Prompt criado e projeto salvo neste dispositivo.');
});

async function copyPrompt() {
  if (!output.value) return;
  try {
    await navigator.clipboard.writeText(output.value);
  } catch {
    output.focus(); output.select();
    const copied = document.execCommand('copy');
    if (!copied) { showToast('Selecione o texto e copie manualmente.'); return; }
  }
  document.querySelector('#copy-feedback').textContent = 'Copiado! Agora é só colar no ChatGPT.';
  showToast('Prompt copiado. Abra o ChatGPT e cole em uma conversa.');
}
document.querySelector('#copy-button').addEventListener('click', copyPrompt);
document.querySelector('#copy-full-button').addEventListener('click', copyPrompt);
document.querySelector('#new-project-button').addEventListener('click', () => {
  form.reset();
  document.querySelector('#empty-state').classList.remove('hidden');
  document.querySelector('#result-content').classList.add('hidden');
  window.scrollTo({ top: 0, behavior: 'smooth' });
});
document.querySelector('#clear-projects').addEventListener('click', () => {
  if (!projects.length || !window.confirm('Apagar todos os projetos salvos neste navegador?')) return;
  projects = []; saveProjects(); renderProjects(); showToast('Projetos apagados deste dispositivo.');
});
function renderProjects() {
  const list = document.querySelector('#project-list');
  const clearButton = document.querySelector('#clear-projects');
  clearButton.classList.toggle('hidden', projects.length === 0);
  if (!projects.length) {
    list.innerHTML = '<p class="no-projects">Seus projetos salvos aparecerão aqui.</p>';
    return;
  }
  list.replaceChildren(...projects.map((project) => {
    const button = document.createElement('button');
    button.className = 'project-item'; button.type = 'button';
    const symbol = document.createElement('span'); symbol.className = 'project-symbol'; symbol.textContent = project.format === 'sales' ? '↗' : project.format === 'ads' ? '▧' : '◉';
    const meta = document.createElement('span'); meta.className = 'project-meta';
    const name = document.createElement('span'); name.className = 'project-name'; name.textContent = project.name;
    const date = document.createElement('span'); date.className = 'project-date'; date.textContent = `${project.title} · ${new Date(project.createdAt).toLocaleDateString('pt-BR')}`;
    const arrow = document.createElement('span'); arrow.className = 'project-chevron'; arrow.textContent = '→';
    meta.append(name, date); button.append(symbol, meta, arrow);
    button.addEventListener('click', () => renderPrompt(project));
    return button;
  }));
}
function showToast(message) {
  toast.textContent = message; toast.classList.add('show');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => toast.classList.remove('show'), 2800);
}
renderProjects();
