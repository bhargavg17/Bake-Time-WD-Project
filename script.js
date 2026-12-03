(() => {
  const instagram = 'https://www.instagram.com/baketime_2026/';
  const menuFilters = document.querySelectorAll('.filter');
  const products = document.querySelectorAll('.product-card');
  const productGrid = document.querySelector('#product-grid');
  const productViewport = document.createElement('div');
  productViewport.className = 'menu-viewport';
  productViewport.setAttribute('role', 'region');
  productViewport.setAttribute('aria-label', 'Product carousel. Use left and right arrow keys to browse.');
  productViewport.tabIndex = 0;
  const carouselStage = document.createElement('div');
  carouselStage.className = 'menu-carousel-stage';
  productGrid.parentNode.insertBefore(carouselStage, productGrid);
  carouselStage.appendChild(productViewport);
  productViewport.appendChild(productGrid);
  const carouselControls = document.createElement('div');
  carouselControls.className = 'menu-carousel-controls';
  carouselControls.innerHTML = `
    <button class="carousel-arrow carousel-previous" type="button" aria-label="Show previous product">←</button>
    <button class="carousel-arrow carousel-next" type="button" aria-label="Show next product">→</button>`;
  carouselStage.appendChild(carouselControls);

  const pagination = document.createElement('div');
  pagination.className = 'menu-pagination';
  pagination.innerHTML = '<span class="carousel-count" aria-live="polite"></span><div class="carousel-dots" role="group" aria-label="Choose a product"></div>';
  carouselStage.parentNode.insertBefore(pagination, carouselStage.nextSibling);

  let productIndex = 0;
  const visibleProducts = () => [...products].filter(card => !card.hidden);
  const updateCarousel = () => {
    const visible = visibleProducts();
    if (visible.length) productIndex = ((productIndex % visible.length) + visible.length) % visible.length;
    visible.forEach((card, index) => {
      const count = visible.length;
      let offset = index - productIndex;
      if (offset > count / 2) offset -= count;
      if (offset < -count / 2) offset += count;
      card.classList.remove('carousel-active', 'carousel-prev', 'carousel-next', 'carousel-far-prev', 'carousel-far-next');
      card.inert = Math.abs(offset) > 0;
      card.setAttribute('aria-hidden', String(Math.abs(offset) > 2));
      if (offset === 0) card.classList.add('carousel-active');
      else if (offset === -1) card.classList.add('carousel-prev');
      else if (offset === 1) card.classList.add('carousel-next');
      else if (offset < 0) card.classList.add('carousel-far-prev');
      else card.classList.add('carousel-far-next');
    });

    const count = pagination.querySelector('.carousel-count');
    count.innerHTML = `<b>${String(visible.length ? productIndex + 1 : 0).padStart(2, '0')}</b><span> / ${String(visible.length).padStart(2, '0')}</span>`;
    const dots = pagination.querySelector('.carousel-dots');
    dots.replaceChildren(...visible.map((card, index) => {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'carousel-dot';
      dot.setAttribute('aria-label', `Show ${card.querySelector('h3')?.textContent || 'product'} (${index + 1} of ${visible.length})`);
      dot.setAttribute('aria-current', String(index === productIndex));
      dot.addEventListener('click', () => { productIndex = index; updateCarousel(); });
      return dot;
    }));
    const showControls = visible.length > 1;
    carouselControls.hidden = !showControls;
    pagination.hidden = !showControls;
  };

  carouselControls.querySelector('.carousel-previous').addEventListener('click', () => {
    productIndex -= 1;
    updateCarousel();
  });
  carouselControls.querySelector('.carousel-next').addEventListener('click', () => {
    productIndex += 1;
    updateCarousel();
  });
  carouselStage.addEventListener('keydown', event => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    if (event.target.closest('a,button,input,select,textarea')) return;
    productIndex += event.key === 'ArrowRight' ? 1 : -1;
    updateCarousel();
  });
  let touchStartX = null;
  carouselStage.addEventListener('pointerdown', event => {
    if (event.pointerType === 'touch') touchStartX = event.clientX;
  }, { passive: true });
  carouselStage.addEventListener('pointerup', event => {
    if (touchStartX === null) return;
    const distance = event.clientX - touchStartX;
    touchStartX = null;
    if (Math.abs(distance) < 45) return;
    productIndex += distance < 0 ? 1 : -1;
    updateCarousel();
  }, { passive: true });

  menuFilters.forEach(button => button.addEventListener('click', () => {
    menuFilters.forEach(item => item.classList.toggle('active', item === button));
    products.forEach(card => { card.hidden = button.dataset.filter !== 'all' && card.dataset.category !== button.dataset.filter; });
    productIndex = 0;
    updateCarousel();
  }));
  requestAnimationFrame(updateCarousel);

  const galleryTabs = document.querySelectorAll('.gallery-tab');
  galleryTabs.forEach(button => button.addEventListener('click', () => {
    galleryTabs.forEach(item => item.classList.toggle('active', item === button));
    document.querySelectorAll('[data-gallery-item]').forEach(tile => { tile.hidden = button.dataset.gallery !== 'all' && tile.dataset.galleryItem !== button.dataset.gallery; });
  }));

  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.primary-nav');
  toggle.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') !== 'true';
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    nav.classList.toggle('open', open);
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => { nav.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false'); toggle.setAttribute('aria-label', 'Open navigation'); }));

  const sectionLinks = [...nav.querySelectorAll('a[href^="#"]')]
    .map(link => ({ link, section: document.querySelector(link.getAttribute('href')) }))
    .filter(item => item.section);
  let navTicking = false;
  const updateCurrentNav = () => {
    const marker = (document.querySelector('.site-header')?.getBoundingClientRect().bottom || 0) + 110;
    let current = null;
    sectionLinks.forEach(item => {
      if (item.section.getBoundingClientRect().top <= marker) current = item;
    });
    sectionLinks.forEach(item => {
      const active = item === current;
      item.link.classList.toggle('is-current', active);
      if (active) item.link.setAttribute('aria-current', 'location');
      else item.link.removeAttribute('aria-current');
    });
    navTicking = false;
  };
  window.addEventListener('scroll', () => {
    if (navTicking) return;
    navTicking = true;
    requestAnimationFrame(updateCurrentNav);
  }, { passive: true });
  window.addEventListener('resize', updateCurrentNav);
  updateCurrentNav();


  document.querySelector('#year').textContent = new Date().getFullYear();

  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const revealItems = document.querySelectorAll('.gallery-feature, .why-section, .about-section, .delivery-section, .order-form, .gallery-tile');
    revealItems.forEach((item, index) => {
      item.classList.add('scroll-reveal');
      item.style.setProperty('--reveal-delay', `${(index % 4) * 75}ms`);
    });
    const revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach(item => revealObserver.observe(item));
  }
})();
