// Galería de comunidad: carpetas + vista carrusel o lista + visor ampliado.
//
// Las carpetas y las fotos viven en assets/community-gallery-data.js
// (window.DIFTEL_GALLERY). Este script sólo pinta la galería y maneja:
//   - la fila de carpetas (incluye "Todas"),
//   - el cambio entre vista carrusel y vista lista,
//   - el visor a pantalla completa (clic o Enter, flechas, Esc y deslizar).
(() => {
  const DATA = window.DIFTEL_GALLERY;
  if (!DATA || !Array.isArray(DATA.photos) || !DATA.photos.length) return;

  const ALL = { id: '*', name: 'Todas', blurb: 'Todas las fotos de la comunidad.', tone: 'blue' };
  const FOLDERS = [ALL, ...(DATA.folders || [])];
  const folderById = (id) => FOLDERS.find((folder) => folder.id === id) || ALL;
  const toneOf = (id) => folderById(id).tone || 'blue';
  const nameOf = (id) => folderById(id).name;
  const photosOf = (id) => (id === '*' ? DATA.photos : DATA.photos.filter((photo) => photo.folder === id));
  const esc = (value) => String(value == null ? '' : value).replace(/[&<>"]/g, (char) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'
  }[char]));

  const totalPhotos = DATA.photos.length;
  const totalFolders = (DATA.folders || []).length;
  document.querySelectorAll('[data-photo-count]').forEach((node) => {
    node.textContent = `${totalPhotos} foto${totalPhotos === 1 ? '' : 's'} · ${totalFolders} carpeta${totalFolders === 1 ? '' : 's'}`;
  });

  document.querySelectorAll('[data-gallery]').forEach(init);

  function init(root) {
    const rail = root.querySelector('[data-folder-rail]');
    const track = root.querySelector('[data-carousel-track]');
    const stage = root.querySelector('[data-gallery-stage]');
    const dotsWrap = root.querySelector('[data-carousel-dots]');
    const statusEl = root.querySelector('[data-carousel-status]');
    const captionEl = root.querySelector('[data-gallery-caption]');
    const prevBtn = root.querySelector('[data-carousel-prev]');
    const nextBtn = root.querySelector('[data-carousel-next]');
    const switchers = [...root.querySelectorAll('[data-view]')];
    if (!rail || !track || !stage) return;

    const state = { folder: '*', view: 'carousel' };
    let slides = [];
    let dots = [];
    let frame = null;

    const viewer = createViewer();

    // --- Carpetas ---------------------------------------------------------
    rail.innerHTML = FOLDERS.map((folder) => {
      const list = photosOf(folder.id);
      if (!list.length) return '';
      const cover = list[0];
      return `<button class="folder-card" type="button" data-folder="${esc(folder.id)}" data-tone="${esc(folder.tone || 'blue')}" aria-pressed="false">
        <span class="folder-card-media"><img src="${esc(cover.src)}" alt="" loading="lazy" decoding="async"><span class="folder-card-count">${list.length}</span></span>
        <span class="folder-card-name">${esc(folder.name)}</span>
        <small>${esc(folder.blurb || '')}</small>
      </button>`;
    }).join('');

    const folderButtons = [...rail.querySelectorAll('[data-folder]')];
    folderButtons.forEach((button) => button.addEventListener('click', () => {
      state.folder = button.dataset.folder;
      render();
    }));

    // --- Vista carrusel / lista ------------------------------------------
    switchers.forEach((button) => button.addEventListener('click', () => {
      state.view = button.dataset.view === 'list' ? 'list' : 'carousel';
      applyView();
    }));

    // --- Carrusel ---------------------------------------------------------
    const trackLeft = () => track.getBoundingClientRect().left;
    const gap = () => parseFloat(getComputedStyle(track).columnGap || getComputedStyle(track).gap) || 12;
    const step = () => (slides[0] ? slides[0].getBoundingClientRect().width + gap() : 340);
    const scrollByAmount = (amount) => track.scrollBy({ left: amount, behavior: 'smooth' });

    if (prevBtn) prevBtn.addEventListener('click', () => scrollByAmount(-step()));
    if (nextBtn) nextBtn.addEventListener('click', () => scrollByAmount(step()));

    const goTo = (index) => {
      const safe = Math.max(0, Math.min(slides.length - 1, index));
      const slide = slides[safe];
      if (!slide) return;
      track.scrollTo({ left: slide.getBoundingClientRect().left - trackLeft() + track.scrollLeft, behavior: 'smooth' });
    };

    const current = () => {
      let best = 0;
      let bestDistance = Infinity;
      slides.forEach((slide, i) => {
        const distance = Math.abs(slide.getBoundingClientRect().left - trackLeft());
        if (distance < bestDistance) { bestDistance = distance; best = i; }
      });
      return best;
    };

    const sync = () => {
      const index = current();
      dots.forEach((dot, i) => {
        const active = i === index;
        dot.classList.toggle('is-active', active);
        dot.setAttribute('aria-current', active ? 'true' : 'false');
      });
      if (statusEl) statusEl.textContent = slides.length ? `Foto ${index + 1} de ${slides.length}` : '';
      if (prevBtn) prevBtn.disabled = track.scrollLeft <= 2;
      if (nextBtn) nextBtn.disabled = track.scrollLeft + track.clientWidth >= track.scrollWidth - 2;
    };

    track.addEventListener('scroll', () => {
      if (frame) return;
      frame = requestAnimationFrame(() => { frame = null; sync(); });
    });

    track.addEventListener('keydown', (event) => {
      if (state.view !== 'carousel') return;
      if (event.key === 'ArrowRight') { event.preventDefault(); scrollByAmount(step()); }
      if (event.key === 'ArrowLeft') { event.preventDefault(); scrollByAmount(-step()); }
      if (event.key === 'Home') { event.preventDefault(); goTo(0); }
      if (event.key === 'End') { event.preventDefault(); goTo(slides.length - 1); }
    });

    // --- Pintar -----------------------------------------------------------
    const buildSlides = (list) => {
      track.innerHTML = list.map((photo) => `
        <li class="photo-slide" data-tone="${esc(toneOf(photo.folder))}">
          <img src="${esc(photo.src)}" alt="${esc(photo.alt || photo.title)}" loading="lazy" decoding="async">
          <div class="photo-caption"><strong>${esc(photo.title)}</strong><span class="photo-meta">${esc(photo.meta || nameOf(photo.folder))}</span></div>
        </li>`).join('');
      slides = [...track.querySelectorAll('.photo-slide')];
    };

    const buildDots = () => {
      if (!dotsWrap) { dots = []; return; }
      dotsWrap.innerHTML = slides.map((_, i) => `<button class="carousel-dot" type="button" aria-label="Ir a la foto ${i + 1} de ${slides.length}"></button>`).join('');
      dots = [...dotsWrap.querySelectorAll('.carousel-dot')];
      dots.forEach((dot, i) => dot.addEventListener('click', () => goTo(i)));
    };

    const applyView = () => {
      const isList = state.view === 'list';
      stage.classList.toggle('is-list', isList);
      track.setAttribute('aria-label', isList ? 'Fotos de la comunidad, vista lista' : 'Fotos de la comunidad');
      switchers.forEach((button) => {
        const on = button.dataset.view === state.view;
        button.classList.toggle('is-active', on);
        button.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
      if (isList) { track.scrollLeft = 0; } else { requestAnimationFrame(sync); }
    };

    const render = () => {
      const list = photosOf(state.folder);
      folderButtons.forEach((button) => {
        const on = button.dataset.folder === state.folder;
        button.classList.toggle('is-active', on);
        button.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
      buildSlides(list);
      buildDots();
      viewer.setPhotos(slides);
      track.scrollLeft = 0;
      if (captionEl) {
        const folder = folderById(state.folder);
        captionEl.textContent = `${folder.name} · ${list.length} foto${list.length === 1 ? '' : 's'}`;
      }
      applyView();
      requestAnimationFrame(sync);
    };

    render();
  }

  // Visor a pantalla completa, compartido por todas las fotos del carrusel.
  function createViewer() {
    const box = document.createElement('div');
    box.className = 'lightbox';
    box.hidden = true;
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-modal', 'true');
    box.setAttribute('aria-label', 'Foto ampliada');
    box.innerHTML = `
      <button class="lightbox-close" type="button" aria-label="Cerrar la foto">×</button>
      <button class="lightbox-arrow lightbox-prev" type="button" aria-label="Foto anterior">←</button>
      <figure class="lightbox-body">
        <img src="" alt="">
        <figcaption><strong></strong><span></span></figcaption>
      </figure>
      <button class="lightbox-arrow lightbox-next" type="button" aria-label="Foto siguiente">→</button>`;
    document.body.append(box);

    const image = box.querySelector('img');
    const title = box.querySelector('figcaption strong');
    const meta = box.querySelector('figcaption span');
    const closeBtn = box.querySelector('.lightbox-close');
    const prevBtn = box.querySelector('.lightbox-prev');
    const nextBtn = box.querySelector('.lightbox-next');
    let photos = [];
    let index = 0;
    let origin = null;

    const show = (next) => {
      if (!photos.length) return;
      index = (next + photos.length) % photos.length;
      const slide = photos[index];
      const img = slide.querySelector('img');
      image.src = img.currentSrc || img.src;
      image.alt = img.alt || '';
      title.textContent = slide.querySelector('.photo-caption strong')?.textContent || '';
      const caption = slide.querySelector('.photo-meta')?.textContent || '';
      meta.textContent = photos.length > 1 ? `${caption} · ${index + 1} de ${photos.length}` : caption;
      prevBtn.hidden = nextBtn.hidden = photos.length < 2;
    };

    const open = (slide) => {
      origin = document.activeElement;
      show(photos.indexOf(slide));
      box.hidden = false;
      document.body.style.overflow = 'hidden';
      closeBtn.focus();
    };

    const close = () => {
      box.hidden = true;
      document.body.style.overflow = '';
      if (origin && origin.focus) origin.focus();
    };

    closeBtn.addEventListener('click', close);
    prevBtn.addEventListener('click', () => show(index - 1));
    nextBtn.addEventListener('click', () => show(index + 1));
    box.addEventListener('click', (event) => { if (event.target === box) close(); });

    document.addEventListener('keydown', (event) => {
      if (box.hidden) return;
      if (event.key === 'Escape') close();
      if (event.key === 'ArrowRight') show(index + 1);
      if (event.key === 'ArrowLeft') show(index - 1);
    });

    let startX = null;
    box.addEventListener('touchstart', (event) => { startX = event.touches[0].clientX; }, { passive: true });
    box.addEventListener('touchend', (event) => {
      if (startX === null) return;
      const delta = event.changedTouches[0].clientX - startX;
      if (Math.abs(delta) > 50) show(index + (delta < 0 ? 1 : -1));
      startX = null;
    });

    return {
      setPhotos(next) {
        photos = next.filter((slide) => slide.querySelector('img'));
        if (!box.hidden) close();
        photos.forEach((slide) => {
          const label = slide.querySelector('.photo-caption strong')?.textContent || 'foto';
          slide.classList.add('has-photo');
          slide.setAttribute('role', 'button');
          slide.setAttribute('tabindex', '0');
          slide.setAttribute('aria-label', `Ampliar foto: ${label}`);
          slide.addEventListener('click', (event) => {
            if (event.target.closest('a, button')) return;
            open(slide);
          });
          slide.addEventListener('keydown', (event) => {
            if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); open(slide); }
          });
        });
      }
    };
  }
})();
