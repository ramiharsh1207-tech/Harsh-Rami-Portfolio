const PROJECTS = {
  keyway: {
    key: 'keyway',
    name: 'Keyway',
    discipline: 'Commercial',
    year: '2026',
    scope: 'Acquire · Design · Deliver',
    status: 'Live',
    url: 'https://keyway-app-smoky.vercel.app',
    summary: 'A commercial platform taken from acquisition through to a live, working product.',
    body: 'Keyway brings our commercial development under one roof — sourcing and underwriting opportunities, then carrying them through design and delivery. It is built to keep every stage of a deal visible and accountable.',
    next: 'scout'
  },
  scout: {
    key: 'scout',
    name: 'Feasibility Scout',
    discipline: 'Land & Development',
    year: '2026',
    scope: 'Assess · Test · De-risk',
    status: 'Live',
    url: 'https://scout-web-orpin.vercel.app',
    summary: 'A feasibility and land-assessment tool built to pressure-test development sites before capital is committed.',
    body: 'Feasibility Scout sits at the front of our development process. It lets us read a site quickly — what it can hold, what it is worth and where the risk lives — so we commit only to schemes that stand up.',
    next: 'keyway'
  }
};

let currentProject = 'keyway';

function goTo(screen) {
  document.querySelectorAll('.screen').forEach(el => el.classList.remove('active'));
  document.getElementById('screen-' + screen).classList.add('active');
  window.scrollTo({ top: 0, behavior: 'instant' });
}

function openProject(key) {
  currentProject = key;
  const p = PROJECTS[key];
  const next = PROJECTS[p.next];

  document.getElementById('screen-project').dataset.proj = key;
  document.getElementById('proj-discipline').textContent = p.discipline;
  document.getElementById('proj-name').textContent = p.name;
  document.getElementById('proj-url').href = p.url;
  document.getElementById('proj-summary').textContent = p.summary;
  document.getElementById('proj-body').textContent = p.body;
  document.getElementById('proj-spec-discipline').textContent = p.discipline;
  document.getElementById('proj-spec-year').textContent = p.year;
  document.getElementById('proj-spec-scope').textContent = p.scope;
  document.getElementById('proj-spec-status').textContent = p.status;
  document.getElementById('proj-next-name').textContent = next.name;
  document.getElementById('proj-next').dataset.nextKey = p.next;

  goTo('project');
}

// Nav
document.querySelectorAll('[data-nav]').forEach(el => {
  el.addEventListener('click', () => goTo(el.dataset.nav));
});

// Project cards on home
document.querySelectorAll('[data-project]').forEach(el => {
  el.addEventListener('click', () => openProject(el.dataset.project));
});

// Next project button
document.getElementById('proj-next').addEventListener('click', function () {
  openProject(this.dataset.nextKey || PROJECTS[currentProject].next);
});
