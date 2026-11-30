// The site remains fully usable without JavaScript.
const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();

// Show every project if JavaScript is unavailable; enhance with paging otherwise.
const projectCards = Array.from(document.querySelectorAll('#project-list > .project-card'));
const projectControls = document.querySelector('.project-controls');
const previousProjects = document.getElementById('projects-previous');
const nextProjects = document.getElementById('projects-next');
const projectStatus = document.querySelector('.project-status');
const narrowProjects = window.matchMedia('(max-width: 800px)');

if (projectCards.length && projectControls && previousProjects && nextProjects && projectStatus) {
  let firstProject = 0;

  function renderProjects() {
    const pageSize = narrowProjects.matches ? 1 : 2;
    const lastProject = Math.min(firstProject + pageSize, projectCards.length);

    projectCards.forEach((card, index) => {
      card.hidden = index < firstProject || index >= lastProject;
    });

    previousProjects.disabled = firstProject === 0;
    nextProjects.disabled = lastProject === projectCards.length;
    projectStatus.textContent = `Showing ${firstProject + 1}–${lastProject} of ${projectCards.length} projects`;
  }

  previousProjects.addEventListener('click', () => {
    firstProject = Math.max(0, firstProject - (narrowProjects.matches ? 1 : 2));
    renderProjects();
  });

  nextProjects.addEventListener('click', () => {
    const pageSize = narrowProjects.matches ? 1 : 2;
    if (firstProject + pageSize < projectCards.length) firstProject += pageSize;
    renderProjects();
  });

  narrowProjects.addEventListener('change', () => {
    const pageSize = narrowProjects.matches ? 1 : 2;
    firstProject = Math.floor(firstProject / pageSize) * pageSize;
    renderProjects();
  });

  renderProjects();
  projectControls.closest('.project-browser').classList.add('is-paged');
  projectControls.hidden = false;
}
