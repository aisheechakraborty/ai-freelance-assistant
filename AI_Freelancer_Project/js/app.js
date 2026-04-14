/* ========================================
   AI Freelance Assistant — Main App
   ======================================== */

// ========== STATE ==========
let state = {
  background: '',
  existingSkills: '',
  interests: '',
  timePerDay: 3,
  platform: 'Fiverr',
  niche: '',
  suggestedSkills: [],
  gigs: [],
  selectedGig: null,
  selectedSkill: null,
  proposal: null,
  sampleContent: null,
  currentStep: 1,
  results: null
};

// ========== AGENTS ==========
const skillAnalyzer = new SkillAnalyzerAgent();
const gigFinder = new GigFinderAgent();
const proposalWriter = new ProposalWriterAgent();
const contentGenerator = new ContentGeneratorAgent();

// ========== INITIALIZATION ==========
document.addEventListener('DOMContentLoaded', () => {
  // Slider display
  const slider = document.getElementById('time-per-day');
  const display = document.getElementById('time-display');
  if (slider && display) {
    slider.addEventListener('input', () => {
      display.textContent = `${slider.value} hrs/day`;
      state.timePerDay = parseInt(slider.value);
    });
  }

  // Enter key on interests
  const interestsInput = document.getElementById('interests-input');
  if (interestsInput) {
    interestsInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') e.preventDefault();
    });
  }

  // Platform select glow
  const platformBtns = document.querySelectorAll('.platform-btn');
  platformBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      platformBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      state.platform = btn.dataset.platform;
    });
  });

  // Particle background
  createParticles();

  // Animate hero on load
  setTimeout(() => {
    document.querySelector('.hero-content')?.classList.add('visible');
  }, 100);
});

// ========== NAVIGATION ==========
function showSection(sectionId) {
  document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
  const target = document.getElementById(sectionId);
  if (target) {
    target.classList.add('active');
    // Trigger entrance animations
    setTimeout(() => {
      target.querySelectorAll('.animate-in').forEach((el, idx) => {
        setTimeout(() => el.classList.add('visible'), idx * 100);
      });
    }, 100);
  }

  document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
  const navLink = document.getElementById(`nav-${sectionId === 'hero' ? 'home' : sectionId}`);
  if (navLink) navLink.classList.add('active');

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ========== FORM HANDLING ==========
function collectInput() {
  state.background = document.getElementById('background-input')?.value.trim() || '';
  state.existingSkills = document.getElementById('skills-input')?.value.trim() || '';
  state.interests = document.getElementById('interests-input')?.value.trim() || '';
  state.timePerDay = parseInt(document.getElementById('time-per-day')?.value) || 3;
  state.niche = document.getElementById('niche-input')?.value.trim() || '';

  // Validation
  if (!state.interests) {
    showToast('Please enter at least your interests!', 'error');
    return false;
  }

  return true;
}

// ========== MAIN GENERATION FLOW ==========
function startAnalysis() {
  if (!collectInput()) return;

  showLoading(() => {
    const userProfile = {
      background: state.background,
      existingSkills: state.existingSkills,
      interests: state.interests,
      timePerDay: state.timePerDay,
      platform: state.platform,
      niche: state.niche
    };

    // Step 1: Skill Analysis
    state.suggestedSkills = skillAnalyzer.analyze(userProfile);

    // Step 2: Gig Finding
    state.gigs = gigFinder.findGigs(state.suggestedSkills, state.platform, state.timePerDay);

    // Step 3: Auto-select first gig and skill for proposal
    state.selectedGig = state.gigs[0] || null;
    state.selectedSkill = state.suggestedSkills[0] || null;

    // Step 4: Generate proposal
    if (state.selectedGig) {
      state.proposal = proposalWriter.generateProposal(state.selectedGig, userProfile, state.selectedSkill);
    }

    // Step 5: Generate content
    if (state.selectedGig) {
      state.sampleContent = contentGenerator.generate(state.selectedGig, userProfile);
    }

    // Show results
    showSection('results');
    renderResults();

    showToast('🚀 Your freelance plan is ready!', 'success');
  });
}

// ========== RESULTS RENDERING ==========
function renderResults() {
  renderAgentStatus();
  renderSkills();
  renderGigs();
  renderProposal();
  renderSampleContent();
}

function renderAgentStatus() {
  const agents = ['skill', 'gig', 'proposal', 'content'];
  agents.forEach((a, idx) => {
    setTimeout(() => {
      const el = document.getElementById(`status-${a}`);
      if (el) {
        el.classList.add('active-agent');
        el.querySelector('.status-state').textContent = 'Complete';
      }
    }, idx * 300);
  });
}

function renderSkills() {
  const container = document.getElementById('skills-output');
  if (!container) return;

  container.innerHTML = state.suggestedSkills.map((skill, idx) => `
    <div class="skill-card animate-in ${idx === 0 ? 'recommended' : ''}" style="animation-delay: ${idx * 0.15}s">
      ${idx === 0 ? '<div class="recommended-badge">⭐ Best Match</div>' : ''}
      <div class="skill-card-header">
        <span class="skill-icon">${skill.icon}</span>
        <div>
          <h3 class="skill-name">${skill.name}</h3>
          <span class="skill-difficulty ${skill.difficulty}">${skill.difficulty}</span>
        </div>
      </div>
      <p class="skill-desc">${skill.description}</p>
      <div class="skill-meta">
        <div class="meta-item">
          <span class="meta-icon">⏱️</span>
          <div>
            <span class="meta-label">Time to Learn</span>
            <span class="meta-value">${skill.timeToLearn}</span>
          </div>
        </div>
        <div class="meta-item">
          <span class="meta-icon">💰</span>
          <div>
            <span class="meta-label">Earning Potential</span>
            <span class="meta-value">${skill.earningPotential}</span>
          </div>
        </div>
      </div>
      <div class="skill-fit">
        <h4>🎯 Why This Fits You:</h4>
        <ul>
          ${skill.whyGoodFit.map(r => `<li>${r}</li>`).join('')}
        </ul>
      </div>
      <div class="skill-resources">
        <h4>📚 Free Learning Resources:</h4>
        <ul>
          ${skill.resources.map(r => `<li>${r}</li>`).join('')}
        </ul>
      </div>
    </div>
  `).join('');

  // Trigger animations
  setTimeout(() => {
    container.querySelectorAll('.animate-in').forEach((el, idx) => {
      setTimeout(() => el.classList.add('visible'), idx * 150);
    });
  }, 200);
}

function renderGigs() {
  const container = document.getElementById('gigs-output');
  if (!container) return;

  container.innerHTML = state.gigs.map((gig, idx) => `
    <div class="gig-card animate-in ${state.selectedGig?.key === gig.key ? 'selected' : ''}" 
         onclick="selectGig(${idx})" 
         style="animation-delay: ${idx * 0.15}s">
      <div class="gig-card-header">
        <span class="gig-icon">${gig.icon}</span>
        <div>
          <h3 class="gig-title">${gig.title}</h3>
          <div class="gig-badges">
            <span class="gig-badge difficulty">${gig.difficulty}</span>
            <span class="gig-badge demand">${gig.demandLevel} Demand</span>
          </div>
        </div>
      </div>
      <p class="gig-desc">${gig.description}</p>
      <div class="gig-details">
        <div class="gig-detail">
          <span class="detail-label">💰 Price Range</span>
          <span class="detail-value">${gig.priceRange}</span>
        </div>
        <div class="gig-detail">
          <span class="detail-label">⏰ Delivery</span>
          <span class="detail-value">${gig.deliveryTime}</span>
        </div>
        <div class="gig-detail">
          <span class="detail-label">🌐 Best Platforms</span>
          <span class="detail-value">${gig.bestPlatforms.map(p => p.charAt(0).toUpperCase() + p.slice(1)).join(', ')}</span>
        </div>
      </div>
      <div class="gig-tips">
        <h4>💡 Pro Tips:</h4>
        <ul>
          ${gig.tips.map(t => `<li>${t}</li>`).join('')}
        </ul>
      </div>
      <button class="btn btn-sm btn-select-gig" onclick="event.stopPropagation(); selectGig(${idx})">
        ${state.selectedGig?.key === gig.key ? '✓ Selected' : 'Select This Gig'}
      </button>
    </div>
  `).join('');

  // Trigger animations
  setTimeout(() => {
    container.querySelectorAll('.animate-in').forEach((el, idx) => {
      setTimeout(() => el.classList.add('visible'), idx * 150);
    });
  }, 400);
}

function selectGig(idx) {
  state.selectedGig = state.gigs[idx];
  state.selectedSkill = state.suggestedSkills[0];

  const userProfile = {
    background: state.background,
    existingSkills: state.existingSkills,
    interests: state.interests,
    timePerDay: state.timePerDay,
    platform: state.platform,
    niche: state.niche
  };

  // Regenerate proposal and content for selected gig
  state.proposal = proposalWriter.generateProposal(state.selectedGig, userProfile, state.selectedSkill);
  state.sampleContent = contentGenerator.generate(state.selectedGig, userProfile);

  // Flash agents
  flashAgent('proposal');
  flashAgent('content');

  // Re-render
  renderGigs();
  renderProposal();
  renderSampleContent();

  showToast(`✨ Proposal & content updated for "${state.selectedGig.title}"`, 'success');
}

function renderProposal() {
  const container = document.getElementById('proposal-output');
  if (!container || !state.proposal) return;

  const proposal = state.proposal;

  container.innerHTML = `
    <div class="proposal-card animate-in">
      <div class="proposal-header">
        <div class="proposal-platform">
          <span class="platform-icon">📨</span>
          <span>${proposal.platform}</span>
        </div>
        <button class="btn btn-sm btn-copy" onclick="copyProposal()">
          📋 Copy to Clipboard
        </button>
      </div>
      <div class="proposal-subject">
        <strong>Subject:</strong> ${proposal.subject}
      </div>
      <div class="proposal-body">${formatProposalBody(proposal.body)}</div>
      <div class="proposal-tips">
        <h4>💡 Sending Tips:</h4>
        <ul>
          ${proposal.tips.map(t => `<li>${t}</li>`).join('')}
        </ul>
      </div>
    </div>
  `;

  setTimeout(() => {
    container.querySelector('.animate-in')?.classList.add('visible');
  }, 600);
}

function formatProposalBody(body) {
  return body
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/• (.*?)(?=\n|$)/g, '<span class="proposal-bullet">• $1</span>')
    .replace(/\d\. (.*?)(?=\n|$)/g, '<span class="proposal-step">$&</span>')
    .replace(/\n/g, '<br>');
}

function copyProposal() {
  if (!state.proposal) return;
  const text = `Subject: ${state.proposal.subject}\n\n${state.proposal.body}`;

  navigator.clipboard.writeText(text).then(() => {
    showToast('✅ Proposal copied to clipboard!', 'success');
  }).catch(() => {
    // Fallback
    const textarea = document.createElement('textarea');
    textarea.value = text;
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand('copy');
    document.body.removeChild(textarea);
    showToast('✅ Proposal copied to clipboard!', 'success');
  });
}

function renderSampleContent() {
  const container = document.getElementById('content-output');
  if (!container || !state.sampleContent) return;

  const content = state.sampleContent;
  const body = typeof content.content === 'string' ? content.content : content.content.body;
  const title = typeof content.content === 'string' ? content.type : content.content.title;

  container.innerHTML = `
    <div class="content-card animate-in">
      <div class="content-header">
        <div>
          <span class="content-type-badge">${content.type}</span>
          <h3 class="content-title">${title}</h3>
        </div>
        <button class="btn btn-sm btn-copy" onclick="copyContent()">
          📋 Copy
        </button>
      </div>
      <div class="content-body">${formatContentBody(body)}</div>
      <div class="content-usage">
        <span class="usage-icon">✨</span>
        <p>${content.usage}</p>
      </div>
    </div>
  `;

  setTimeout(() => {
    container.querySelector('.animate-in')?.classList.add('visible');
  }, 800);
}

function formatContentBody(body) {
  return body
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.*?)\*/g, '<em>$1</em>')
    .replace(/#{1,3} (.*?)(?=\n|$)/g, '<h4>$1</h4>')
    .replace(/━+/g, '<hr class="content-divider">')
    .replace(/---/g, '<hr class="content-divider">')
    .replace(/• (.*?)(?=\n|$)/g, '<span class="content-bullet">• $1</span>')
    .replace(/→ (.*?)(?=\n|$)/g, '<span class="content-arrow">→ $1</span>')
    .replace(/[✅❌🎯📧📊⭐🎉🔥🚀📌✨💡🎨📝📱🎬📋🌐🌍📄🎙️📊❓✍️💻💰📈🏁🏆💎⚡☀️🌱🤝🔄🌟🌿💚✨🔍📖📚✏️⚠️🧠💪🎉📸🍕]/g, '<span class="emoji">$&</span>')
    .replace(/\n/g, '<br>');
}

function copyContent() {
  if (!state.sampleContent) return;
  const body = typeof state.sampleContent.content === 'string'
    ? state.sampleContent.content
    : state.sampleContent.content.body;

  navigator.clipboard.writeText(body).then(() => {
    showToast('✅ Content copied to clipboard!', 'success');
  }).catch(() => {
    const textarea = document.createElement('textarea');
    textarea.value = body;
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand('copy');
    document.body.removeChild(textarea);
    showToast('✅ Content copied to clipboard!', 'success');
  });
}

// ========== LOADING ANIMATION ==========
function showLoading(callback) {
  const overlay = document.getElementById('loading-overlay');
  overlay.classList.remove('hidden');

  const agents = ['la-skill', 'la-gig', 'la-proposal', 'la-content'];
  const texts = [
    'Analyzing your skills & interests...',
    'Scanning freelance marketplaces...',
    'Finding perfect gig matches...',
    'Crafting your proposal...',
    'Generating portfolio sample...',
    'Finalizing your freelance plan...'
  ];

  let textIdx = 0;
  let agentIdx = 0;

  const textInterval = setInterval(() => {
    const el = document.getElementById('loading-text');
    if (el) el.textContent = texts[textIdx % texts.length];
    textIdx++;
  }, 600);

  const agentInterval = setInterval(() => {
    agents.forEach(id => {
      const el = document.getElementById(id);
      if (el) el.classList.remove('active-la');
    });
    const current = document.getElementById(agents[agentIdx % agents.length]);
    if (current) current.classList.add('active-la');
    agentIdx++;
  }, 500);

  setTimeout(() => {
    clearInterval(textInterval);
    clearInterval(agentInterval);
    overlay.classList.add('hidden');
    if (callback) callback();
  }, 3500);
}

// ========== AGENT FLASH ==========
function flashAgent(agentName) {
  const el = document.getElementById(`status-${agentName}`);
  if (!el) return;
  el.style.transform = 'scale(1.08)';
  el.style.boxShadow = '0 0 30px rgba(99, 102, 241, 0.4)';
  setTimeout(() => {
    el.style.transform = '';
    el.style.boxShadow = '';
  }, 1000);
}

// ========== TABS ==========
function switchResultTab(tabId) {
  document.querySelectorAll('.result-tab-btn').forEach(b => b.classList.remove('active'));
  document.querySelectorAll('.result-tab-content').forEach(c => c.classList.remove('active'));

  const btn = document.querySelector(`[data-tab="${tabId}"]`);
  const content = document.getElementById(`tab-${tabId}`);
  if (btn) btn.classList.add('active');
  if (content) content.classList.add('active');
}

// ========== TOAST NOTIFICATIONS ==========
function showToast(message, type = 'info') {
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.textContent = message;
  container.appendChild(toast);

  // Trigger entrance
  requestAnimationFrame(() => toast.classList.add('visible'));

  setTimeout(() => {
    toast.classList.remove('visible');
    toast.classList.add('exiting');
    setTimeout(() => toast.remove(), 400);
  }, 3500);
}

// ========== PARTICLES ==========
function createParticles() {
  const container = document.querySelector('.particle-container');
  if (!container) return;

  for (let i = 0; i < 30; i++) {
    const particle = document.createElement('div');
    particle.className = 'particle';
    particle.style.left = Math.random() * 100 + '%';
    particle.style.top = Math.random() * 100 + '%';
    particle.style.animationDelay = Math.random() * 8 + 's';
    particle.style.animationDuration = (6 + Math.random() * 8) + 's';
    particle.style.width = particle.style.height = (2 + Math.random() * 4) + 'px';
    container.appendChild(particle);
  }
}

// ========== START OVER ==========
function startOver() {
  if (!confirm('Start over with new inputs?')) return;

  state = {
    background: '',
    existingSkills: '',
    interests: '',
    timePerDay: 3,
    platform: 'Fiverr',
    niche: '',
    suggestedSkills: [],
    gigs: [],
    selectedGig: null,
    selectedSkill: null,
    proposal: null,
    sampleContent: null,
    currentStep: 1,
    results: null
  };

  // Reset form
  const fields = ['background-input', 'skills-input', 'interests-input', 'niche-input'];
  fields.forEach(id => {
    const el = document.getElementById(id);
    if (el) el.value = '';
  });

  const slider = document.getElementById('time-per-day');
  if (slider) slider.value = 3;
  const display = document.getElementById('time-display');
  if (display) display.textContent = '3 hrs/day';

  showSection('hero');
  showToast('Ready for a fresh start!', 'info');
}

// ========== SCROLL ANIMATION ==========
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, observerOptions);

// Observe elements after DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.animate-in').forEach(el => observer.observe(el));
});
