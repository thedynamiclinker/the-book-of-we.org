function followManuscriptAppearance(refreshViewer) {
  const manuscript = document.querySelector('main[data-master-height]');
  if (!manuscript) return;

  const root = document.documentElement;
  const masterOnly = manuscript.querySelectorAll('[data-master-only]');
  const paired = manuscript.querySelectorAll('a[data-page-order]:not([data-master-only] *)');
  const pages = Array.from(paired, link => {
    const thumbnail = link.querySelector('img');
    const light = link.getAttribute('href');
    const filename = light.split('/').pop();
    const dark = link.dataset.masterSrc || `/_wtn/pages/master/${filename}`;
    const darkHeight = link.dataset.masterHeight || manuscript.dataset.masterHeight;
    return { link, thumbnail, light, dark, lightHeight: thumbnail.getAttribute('height'), darkHeight };
  });

  function update() {
    const useMaster = ['dev', 'yue'].includes(root.dataset.appearance);
    for (const { link, thumbnail, light, dark, lightHeight, darkHeight } of pages) {
      const path = useMaster ? dark : light;
      if (link.getAttribute('href') === path) continue;
      thumbnail.setAttribute('height', useMaster ? darkHeight : lightHeight);
      thumbnail.src = path;
      link.href = path;
    }
    for (const page of masterOnly) page.hidden = !useMaster;
    refreshViewer?.();
  }

  update();
  new MutationObserver(update).observe(root, { attributeFilter: ['data-appearance'] });
}

const pageViewer = document.querySelector('#page-viewer');

if (typeof pageViewer?.showModal === 'function') {
  const title = pageViewer.querySelector('[data-page-title]');
  const image = pageViewer.querySelector('[data-page-image]');
  const original = pageViewer.querySelector('[data-page-original]');
  const previous = pageViewer.querySelector('[data-page-step="-1"]');
  const next = pageViewer.querySelector('[data-page-step="1"]');
  const pages = Array.from(document.querySelectorAll('a[data-page-order]'))
    .sort((left, right) => Number(left.dataset.pageOrder) - Number(right.dataset.pageOrder));
  let opener;
  let pageIndex;

  function showPageImage(page) {
    const thumbnail = page.querySelector('img');
    image.setAttribute('width', thumbnail.getAttribute('width'));
    image.setAttribute('height', thumbnail.getAttribute('height'));
    image.alt = thumbnail.alt;
    image.src = page.href;
    original.href = page.href;
  }

  function adjacentPage(step) {
    for (let index = pageIndex + step; pages[index]; index += step) {
      if (!pages[index].closest('[hidden]')) return index;
    }
    return -1;
  }

  function updateNavigation() {
    const focused = document.activeElement;
    previous.disabled = adjacentPage(-1) === -1;
    next.disabled = adjacentPage(1) === -1;
    if (focused === previous && previous.disabled) next.focus();
    if (focused === next && next.disabled) previous.focus();
  }

  function showPage(index) {
    const page = pages[index];
    if (!page || page.closest('[hidden]')) return;

    pageIndex = index;
    title.textContent = page.dataset.page;
    showPageImage(page);
    updateNavigation();
    pageViewer.scrollTop = 0;
  }

  document.addEventListener('click', (event) => {
    if (event.defaultPrevented || event.button !== 0 || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;

    const link = event.target.closest('a[data-page-order]');
    const index = pages.indexOf(link);
    if (index === -1 || link.closest('[hidden]')) return;

    opener = link;
    showPage(index);
    pageViewer.showModal();
    event.preventDefault();
  });

  previous.addEventListener('click', () => showPage(adjacentPage(-1)));
  next.addEventListener('click', () => showPage(adjacentPage(1)));
  pageViewer.addEventListener('keydown', (event) => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      showPage(adjacentPage(-1));
    }
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      showPage(adjacentPage(1));
    }
  });

  pageViewer.addEventListener('close', () => {
    const target = opener?.closest('[hidden]') ? pages[pageIndex] : opener;
    target?.focus({ preventScroll: true });
  });

  followManuscriptAppearance(() => {
    const page = pages[pageIndex];
    if (!pageViewer.open || !page) return;
    if (page.closest('[hidden]')) {
      const prior = adjacentPage(-1);
      showPage(prior === -1 ? adjacentPage(1) : prior);
      return;
    }
    if (image.src !== page.href) showPageImage(page);
    updateNavigation();
  });
} else {
  followManuscriptAppearance();
}
