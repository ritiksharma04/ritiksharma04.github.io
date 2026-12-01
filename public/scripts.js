const experienceTimeline = document.getElementById('experienceTimeline');

document.addEventListener('DOMContentLoaded', () => {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add('visible');
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -50px 0px' },
  );
  document.querySelectorAll('.fade-in').forEach((el) => observer.observe(el));
});

function toggleExperience(index) {
  const items = experienceTimeline?.querySelectorAll('.timeline-item');
  const clickedItem = items?.[index];
  if (!clickedItem) return;

  const isExpanded = clickedItem.classList.toggle('expanded');
  clickedItem.classList.toggle('collapsed', !isExpanded);
  clickedItem.querySelector('.timeline-header')?.setAttribute('aria-expanded', String(isExpanded));
}
