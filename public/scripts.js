let lastModalTrigger = null;

const elements = {
  skillsContainer: document.getElementById('skillsContainer'),
  experienceTimeline: document.getElementById('experienceTimeline'),
  skillModal: document.getElementById('skillModal'),
  modalIcon: document.getElementById('modalIcon'),
  modalTitle: document.getElementById('modalTitle'),
  modalLevel: document.getElementById('modalLevel'),
  modalExperience: document.getElementById('modalExperience'),
  modalProjects: document.getElementById('modalProjects'),
  modalProjectsSection: document.getElementById('modalProjectsSection'),
};

document.addEventListener('DOMContentLoaded', () => {
  initSkillTabs();
  initFadeInAnimations();
});

function toggleExperience(index) {
  const items = elements.experienceTimeline?.querySelectorAll('.timeline-item');
  const clickedItem = items?.[index];
  if (!clickedItem) return;

  const isExpanded = clickedItem.classList.toggle('expanded');
  clickedItem.classList.toggle('collapsed', !isExpanded);
  clickedItem.querySelector('.timeline-header')?.setAttribute('aria-expanded', String(isExpanded));
}

function initSkillTabs() {
  if (!elements.skillsContainer) return;
  elements.skillsContainer.querySelectorAll('.skill-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      const category = tab.dataset.category;
      elements.skillsContainer.querySelectorAll('.skill-tab').forEach((t) => {
        const active = t === tab;
        t.classList.toggle('active', active);
        t.setAttribute('aria-pressed', String(active));
      });
      elements.skillsContainer.querySelectorAll('.skill-category-grid').forEach((grid) => {
        grid.classList.toggle('active', grid.dataset.category === category);
      });
    });
  });
}

function openSkillModal(skillId) {
  const data = window.portfolioData;
  const skill = data?.skills?.find((s) => s.id === skillId);
  if (!skill || !elements.skillModal) return;

  lastModalTrigger = document.activeElement;
  elements.modalIcon.src = skill.icon;
  elements.modalIcon.alt = skill.name;
  elements.modalTitle.textContent = skill.name;
  elements.modalLevel.textContent = skill.level;
  elements.modalExperience.innerHTML = skill.experience.map((exp) => `<li>${exp}</li>`).join('');

  if (skill.projects?.length) {
    elements.modalProjects.innerHTML = skill.projects
      .map((projectId) => {
        const project = data.projects?.find((p) => p.id === projectId);
        return project
          ? `<button type="button" class="modal-project-tag" onclick="scrollToProject('${projectId}')">${project.name}</button>`
          : '';
      })
      .filter(Boolean)
      .join('');
    elements.modalProjectsSection.style.display = 'block';
  } else {
    elements.modalProjectsSection.style.display = 'none';
  }

  elements.skillModal.classList.add('active');
  elements.skillModal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  document.getElementById('modalClose')?.focus();
}

function closeModal() {
  if (!elements.skillModal?.classList.contains('active')) return;
  elements.skillModal.classList.remove('active');
  elements.skillModal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  lastModalTrigger?.focus();
  lastModalTrigger = null;
}

elements.skillModal?.addEventListener('click', (e) => {
  if (e.target === elements.skillModal) closeModal();
});

document.addEventListener('keydown', (event) => {
  if (!elements.skillModal?.classList.contains('active')) return;
  if (event.key === 'Escape') {
    closeModal();
    return;
  }
  if (event.key === 'Tab') {
    const focusable = Array.from(
      elements.skillModal.querySelectorAll('button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'),
    );
    if (!focusable.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }
});

function scrollToProject(projectId) {
  closeModal();
  setTimeout(() => {
    const projectElement = document.querySelector(`[data-project-id="${projectId}"]`);
    if (projectElement) {
      projectElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
      projectElement.style.animation = 'pulse 0.5s ease';
    }
  }, 300);
}

function initFadeInAnimations() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add('visible');
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -50px 0px' },
  );
  document.querySelectorAll('.fade-in').forEach((el) => observer.observe(el));
}
