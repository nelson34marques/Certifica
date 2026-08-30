const experts = [
  {
    id: 1,
    name: 'Marina Costa',
    role: 'Consultora ESG e Sustentabilidade',
    category: 'Consultoria',
    location: 'Lisboa',
    price: '€120/h',
    rating: 4.9,
    reviews: 148,
    availability: 'Disponível',
    verified: true,
    experience: '8 anos',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=900&q=80',
    skills: ['ESG', 'Auditoria', 'Compliance'],
    certifications: ['Certificação ESG', 'ISO 14001', 'Lead Auditor'],
    summary: 'Especialista em estratégias de sustentabilidade, riscos ambientais e governança corporativa para empresas que querem fortalecer a reputação e a eficiência operacional.'
  },
  {
    id: 2,
    name: 'Rui Moreira',
    role: 'Product Designer UX/UI',
    category: 'Design',
    location: 'Porto',
    price: '€95/h',
    rating: 4.8,
    reviews: 126,
    availability: 'Agendamento em 3 dias',
    verified: true,
    experience: '6 anos',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=900&q=80',
    skills: ['UX Research', 'Design Systems', 'Prototipagem'],
    certifications: ['Google UX', 'Figma Expert', 'Design Thinking'],
    summary: 'Ajuda empresas a transformar processos complexos em experiências mais intuitivas, acessíveis e alinhadas com objetivos de negócio.'
  },
  {
    id: 3,
    name: 'Ana Ferreira',
    role: 'Especialista em Cybersecurity',
    category: 'Tecnologia',
    location: 'Remote',
    price: '€140/h',
    rating: 5.0,
    reviews: 201,
    availability: 'Disponível',
    verified: true,
    experience: '10 anos',
    image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=900&q=80',
    skills: ['Segurança', 'SIEM', 'Pentest'],
    certifications: ['CEH', 'CompTIA Security+', 'ISO 27001'],
    summary: 'Apoia organizações na criação de estratégias de segurança, mitigação de riscos digitais e implementação de políticas de proteção de dados.'
  },
  {
    id: 4,
    name: 'Diogo Santos',
    role: 'Estratégia de Marketing Digital',
    category: 'Marketing',
    location: 'Braga',
    price: '€80/h',
    rating: 4.7,
    reviews: 96,
    availability: 'Disponível',
    verified: true,
    experience: '5 anos',
    image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=900&q=80',
    skills: ['SEO', 'Campaigns', 'Analytics'],
    certifications: ['HubSpot', 'Google Ads', 'Meta Blueprint'],
    summary: 'Desenvolve campanhas orientadas a resultados, combina análise de dados com storytelling para gerar crescimento sustentável e mensurável.'
  },
  {
    id: 5,
    name: 'Sara Almeida',
    role: 'Advogada de Compliance',
    category: 'Legal',
    location: 'Lisboa',
    price: '€110/h',
    rating: 4.9,
    reviews: 134,
    availability: 'Agendamento em 2 dias',
    verified: true,
    experience: '9 anos',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=900&q=80',
    skills: ['Compliance', 'Contratos', 'Risco regulatório'],
    certifications: ['Advogado', 'Compliance Manager', 'Data Protection'],
    summary: 'Atua no desenho de políticas internas, adequação regulatória e revisão de contratos para empresas que operam em setores sensíveis.'
  },
  {
    id: 6,
    name: 'João Pereira',
    role: 'Consultor Financeiro e Contabilidade',
    category: 'Financeiro',
    location: 'Remote',
    price: '€100/h',
    rating: 4.8,
    reviews: 112,
    availability: 'Disponível',
    verified: true,
    experience: '7 anos',
    image: 'https://images.unsplash.com/photo-1504593811423-6dd665756598?auto=format&fit=crop&w=900&q=80',
    skills: ['Cash Flow', 'Modelagem', 'Planeamento'],
    certifications: ['CFA Level II', 'CPA', 'Finanças Sustentáveis'],
    summary: 'Apoia empresas na análise financeira, otimização de fluxo de caixa e suporte à tomada de decisão estratégica com base em dados reais.'
  }
];

const searchInput = document.getElementById('searchInput');
const categoryFilter = document.getElementById('categoryFilter');
const locationFilter = document.getElementById('locationFilter');
const resultsCount = document.getElementById('resultsCount');
const expertsGrid = document.getElementById('expertsGrid');
const modal = document.getElementById('profileModal');
const modalContent = document.getElementById('modalContent');
const authModal = document.getElementById('authModal');
const authForm = document.getElementById('authForm');
const authTitle = document.getElementById('authTitle');
const authMessage = document.getElementById('authMessage');
const chips = document.querySelectorAll('.chip');
const themeButtons = document.querySelectorAll('.theme-btn');
const authTriggers = document.querySelectorAll('.auth-trigger');

let activeCategory = 'all';

function applyTheme(themeName) {
  document.body.setAttribute('data-theme', themeName);
  themeButtons.forEach((button) => {
    button.classList.toggle('active', button.dataset.theme === themeName);
  });
}

function getFilteredExperts() {
  const searchTerm = searchInput.value.trim().toLowerCase();
  const selectedCategory = categoryFilter.value;
  const selectedLocation = locationFilter.value;

  return experts.filter((expert) => {
    const matchesSearch =
      !searchTerm ||
      expert.name.toLowerCase().includes(searchTerm) ||
      expert.role.toLowerCase().includes(searchTerm) ||
      expert.skills.some((skill) => skill.toLowerCase().includes(searchTerm)) ||
      expert.category.toLowerCase().includes(searchTerm);

    const matchesCategory = selectedCategory === 'all' || expert.category === selectedCategory;
    const matchesLocation = selectedLocation === 'all' || expert.location === selectedLocation;
    const matchesChip = activeCategory === 'all' || expert.category === activeCategory;

    return matchesSearch && matchesCategory && matchesLocation && matchesChip;
  });
}

function renderExperts() {
  const filtered = getFilteredExperts();
  resultsCount.textContent = `${filtered.length} ${filtered.length === 1 ? 'resultado' : 'resultados'}`;

  if (!filtered.length) {
    expertsGrid.innerHTML = '<div class="empty-state">Nenhum especialista corresponde aos filtros selecionados.</div>';
    return;
  }

  expertsGrid.innerHTML = filtered
    .map(
      (expert) => `
        <article class="expert-card card">
          <div class="expert-top">
            <img class="expert-avatar" src="${expert.image}" alt="Foto de ${expert.name}" />
            <div>
              <h3 class="expert-name">${expert.name}</h3>
              <p class="expert-role">${expert.role}</p>
            </div>
          </div>

          <div class="verified-line">
            <span class="verified-pill">✓ Verificado</span>
            <span class="rating">★ ${expert.rating} (${expert.reviews})</span>
          </div>

          <p class="expert-summary">${expert.summary}</p>

          <div class="skill-badges">
            ${expert.skills.map((skill) => `<span>${skill}</span>`).join('')}
          </div>

          <div class="expert-footer">
            <div>
              <div class="expert-price">${expert.price}</div>
              <div class="expert-location">${expert.location} • ${expert.availability}</div>
            </div>
            <button class="link-btn" data-id="${expert.id}">Ver perfil</button>
          </div>
        </article>
      `
    )
    .join('');

  document.querySelectorAll('.link-btn').forEach((button) => {
    button.addEventListener('click', () => {
      const expert = experts.find((item) => item.id === Number(button.dataset.id));
      if (expert) openModal(expert);
    });
  });
}

function openModal(expert) {
  modal.classList.remove('hidden');
  modal.setAttribute('aria-hidden', 'false');

  modalContent.innerHTML = `
    <div class="modal-body">
      <img class="modal-portrait" src="${expert.image}" alt="Retrato de ${expert.name}" />
      <div>
        <div class="modal-header">
          <h3 id="modalTitle">${expert.name}</h3>
          <p>${expert.role}</p>
        </div>

        <div class="modal-metrics">
          <span class="metric-pill">★ ${expert.rating}</span>
          <span class="metric-pill">${expert.reviews} avaliações</span>
          <span class="metric-pill">${expert.experience}</span>
          <span class="metric-pill">${expert.location}</span>
        </div>

        <div class="verified-line">
          <span class="verified-pill">✓ Certificações verificadas</span>
          <span class="expert-price">${expert.price}</span>
        </div>

        <div class="modal-section-title">Sobre</div>
        <p class="modal-copy">${expert.summary}</p>

        <div class="modal-section-title">Competências</div>
        <div class="skill-badges">
          ${expert.skills.map((skill) => `<span>${skill}</span>`).join('')}
        </div>

        <div class="modal-section-title">Certificações</div>
        <div class="cert-badges">
          ${expert.certifications.map((cert) => `<span>${cert}</span>`).join('')}
        </div>
      </div>
    </div>
  `;
}

function closeModal() {
  modal.classList.add('hidden');
  modal.setAttribute('aria-hidden', 'true');
}

function openAuthModal(mode = 'signup') {
  authModal.classList.remove('hidden');
  authModal.setAttribute('aria-hidden', 'false');
  authMessage.textContent = '';

  if (mode === 'login') {
    authTitle.textContent = 'Entrar';
    authForm.querySelector('button[type="submit"]').textContent = 'Entrar na conta';
    document.getElementById('authRole').closest('.field').style.display = 'none';
    document.getElementById('authPassword').setAttribute('placeholder', '••••••••');
  } else {
    authTitle.textContent = 'Criar conta';
    authForm.querySelector('button[type="submit"]').textContent = 'Criar conta';
    document.getElementById('authRole').closest('.field').style.display = 'block';
  }
}

function closeAuthModal() {
  authModal.classList.add('hidden');
  authModal.setAttribute('aria-hidden', 'true');
  authMessage.textContent = '';
}

searchInput.addEventListener('input', renderExperts);
categoryFilter.addEventListener('change', renderExperts);
locationFilter.addEventListener('change', renderExperts);
document.getElementById('searchButton').addEventListener('click', renderExperts);

chips.forEach((chip) => {
  chip.addEventListener('click', () => {
    chips.forEach((item) => item.classList.remove('active'));
    chip.classList.add('active');
    activeCategory = chip.dataset.category;
    renderExperts();
  });
});

themeButtons.forEach((button) => {
  button.addEventListener('click', () => applyTheme(button.dataset.theme));
});

authTriggers.forEach((button) => {
  button.addEventListener('click', () => openAuthModal(button.dataset.authMode));
});

authForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const formData = new FormData(authForm);
  const name = formData.get('name');
  const email = formData.get('email');
  const role = formData.get('role');

  authMessage.textContent = `Conta criada com sucesso para ${name} (${role}) — ${email}.`;
  authForm.reset();
});

document.querySelector('[data-close="true"]').addEventListener('click', closeModal);
document.querySelector('.modal-close').addEventListener('click', closeModal);
document.querySelector('[data-close-auth="true"]').addEventListener('click', closeAuthModal);
document.querySelector('.auth-close').addEventListener('click', closeAuthModal);
window.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    if (!modal.classList.contains('hidden')) closeModal();
    if (!authModal.classList.contains('hidden')) closeAuthModal();
  }
});

applyTheme('executive');
renderExperts();
