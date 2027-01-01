/**
 * ColdPackPro - Digital Catalog Isolated Category Navigation Engine
 * Requirement:
 * - Each category ONLY displays products belonging to that category (e.g. Cooler Boxes only shows Cooler Boxes)
 * - Do NOT show other categories below it when scrolling down
 * - Support smooth category switching, previous/next buttons, and deep linking from search and XLSX links
 */

(function () {
  const CATEGORY_CONFIG = [
  {
    "key": "pcm",
    "nameEn": "Reusable Rigid Ice Packs",
    "nameZh": "Reusable Rigid Ice Packs",
    "countEn": "37 listings",
    "countZh": "37 listings",
    "sectionIds": [
      "pcm"
    ],
    "primarySectionId": "pcm",
    "aliases": [
      "pcm-bricks",
      "phase-change"
    ]
  },
  {
    "key": "gel-packs",
    "nameEn": "Gel Ice Packs",
    "nameZh": "Gel Ice Packs",
    "countEn": "13 listings",
    "countZh": "13 listings",
    "sectionIds": [
      "gel-packs"
    ],
    "primarySectionId": "gel-packs",
    "aliases": [
      "gel",
      "ice-packs"
    ]
  },
  {
    "key": "water-activated",
    "nameEn": "Water-Activated Ice Sheets",
    "nameZh": "Water-Activated Ice Sheets",
    "countEn": "23 listings",
    "countZh": "23 listings",
    "sectionIds": [
      "gel-packs"
    ],
    "primarySectionId": "gel-packs",
    "aliases": [
      "hydration-sheets"
    ]
  },
  {
    "key": "water-fillable",
    "nameEn": "Water-Fillable Ice Packs",
    "nameZh": "Water-Fillable Ice Packs",
    "countEn": "5 listings",
    "countZh": "5 listings",
    "sectionIds": [
      "gel-packs"
    ],
    "primarySectionId": "gel-packs",
    "aliases": [
      "water"
    ]
  },
  {
    "key": "instant-packs",
    "nameEn": "Instant Cold Packs",
    "nameZh": "Instant Cold Packs",
    "countEn": "1 listing",
    "countZh": "1 listing",
    "sectionIds": [
      "gel-packs"
    ],
    "primarySectionId": "gel-packs",
    "aliases": [
      "instant-cold",
      "instant"
    ]
  },
  {
    "key": "cooler-boxes",
    "nameEn": "Insulated Cooler Boxes",
    "nameZh": "Insulated Cooler Boxes",
    "countEn": "40 listings",
    "countZh": "40 listings",
    "sectionIds": [
      "cooler-box-catalog"
    ],
    "primarySectionId": "cooler-box-catalog",
    "aliases": [
      "cooler-box-catalog",
      "coolers",
      "cooler",
      "trolley"
    ]
  },
  {
    "key": "epp",
    "nameEn": "EPP Insulated Boxes",
    "nameZh": "EPP Insulated Boxes",
    "countEn": "21 listings",
    "countZh": "21 listings",
    "sectionIds": [
      "epp"
    ],
    "primarySectionId": "epp",
    "aliases": [
      "epp-boxes",
      "epp-foam"
    ]
  },
  {
    "key": "cooler-bags",
    "nameEn": "Insulated Cooler Bags",
    "nameZh": "Insulated Cooler Bags",
    "countEn": "1 listing",
    "countZh": "1 listing",
    "sectionIds": [
      "cooler-bags"
    ],
    "primarySectionId": "cooler-bags",
    "aliases": [
      "series-cooler-bag",
      "cooler-bag"
    ]
  },
  {
    "key": "all",
    "nameEn": "All Categories",
    "nameZh": "All Categories",
    "countEn": "141 listings",
    "countZh": "141 listings",
    "sectionIds": [
      "pcm",
      "gel-packs",
      "cooler-box-catalog",
      "epp",
      "cooler-bags"
    ],
    "primarySectionId": "pcm",
    "aliases": [
      "all-categories"
    ]
  }
];
  const ALL_SECTION_IDS = CATEGORY_CONFIG.at(-1).sectionIds;
  const CYCLIC_CATEGORY_KEYS = CATEGORY_CONFIG.slice(0,-1).map(c=>c.key);
  CATEGORY_CONFIG.push({...CATEGORY_CONFIG[1],key:'flexible-packs',nameEn:'Flexible packs & sheets',nameZh:'Flexible packs & sheets',countEn:'43 listings',countZh:'43 listings',aliases:[]});
  let currentCategory = 'pcm';

  function modelCategory(id){
    const key = id.toLowerCase().replace(/^product-model-/,'').split('-')[0];
    return ({hwbd:'cooler-bags',zxd:'water-activated',scx:'water-activated',zsd:'water-fillable',sld:'instant-packs',nwip:'gel-packs',zhb:'gel-packs',xld:'gel-packs'})[key];
  }
  window.catalogModelCategory=modelCategory;
  function getLang() {
    return (window.CATALOG_CURRENT_LANG || localStorage.getItem('coldpackpro_lang') || 'en').startsWith('zh') ? 'zh' : 'en';
  }

  function findCategoryByKeyOrAlias(input) {
    if (!input) return null;
    const clean = input.toLowerCase().replace(/^#/, '').trim();
    for (const cat of CATEGORY_CONFIG) {
      if (cat.key === clean || (cat.aliases && cat.aliases.includes(clean))) {
        return cat;
      }
    }
    return null;
  }

  function findCategoryBySectionId(secId) {
    if (!secId) return null;
    for (const cat of CATEGORY_CONFIG) {
      if (cat.key !== 'all' && cat.sectionIds.includes(secId)) {
        return cat;
      }
    }
    return null;
  }

  function findCategoryByElementId(elId) {
    if (!elId) return null;
    if(modelCategory(elId))return findCategoryByKeyOrAlias(modelCategory(elId));
    const targetEl = document.getElementById(elId);
    if (targetEl) {
      const parentSec = targetEl.closest('section');
      if (parentSec && parentSec.id) {
        const cat = findCategoryBySectionId(parentSec.id);
        if (cat) return cat;
      }
    }
    // Heuristic fallback based on model prefix
    const lower = elId.toLowerCase();
    if (lower.includes('epp-')) return findCategoryByKeyOrAlias('epp');
    if (lower.includes('pcm-') || lower.includes('xlh-')) return findCategoryByKeyOrAlias('pcm');
    if (lower.includes('xld-') || lower.includes('zxd-') || lower.includes('zsd-') || lower.includes('sld-') || lower.includes('gp-') || lower.includes('gel') || lower.includes('water') || lower.includes('sheet') || lower.includes('instant') || lower.includes('icp-')) {
      return findCategoryByKeyOrAlias('gel-packs');
    }
    if (lower.includes('hp-16c') || lower.includes('hp-26c') || lower.includes('hp-65c') || lower.includes('hp-28lg') || lower.includes('hp-38lg') || lower.includes('hp-65lg') || lower.includes('trolley')) return findCategoryByKeyOrAlias('cooler-boxes');
    if (lower.includes('hp-')) return findCategoryByKeyOrAlias('cooler-boxes');
    return findCategoryByKeyOrAlias('cooler-boxes');
  }

  function switchCatalogCategory(targetKey, shouldScroll = true, event = null) {
    if (event && typeof event.preventDefault === 'function') {
      event.preventDefault();
    }

    const catObj = findCategoryByKeyOrAlias(targetKey) || CATEGORY_CONFIG[0];
    currentCategory = catObj.key;

    // Show/hide sections: only the selected category sections remain visible!
    const activeSecIds = new Set(catObj.sectionIds);
    ALL_SECTION_IDS.forEach(secId => {
      const secEl = document.getElementById(secId);
      if (secEl) {
        if (activeSecIds.has(secId)) {
          secEl.classList.remove('hidden');
          secEl.style.display = '';
        } else {
          secEl.classList.add('hidden');
          secEl.style.display = 'none';
        }
      }
    });

    const tab = {'gel-packs':'gel','water-activated':'self','water-fillable':'water','instant-packs':'instant','flexible-packs':'all',all:'all'}[currentCategory];
    if(tab && window.filterGelModels) {
      window.filterGelModels(tab);
      const series=tab==='all'?'Flexible packs & sheets':catObj.nameEn;
      const section=document.getElementById('gel-packs');
      section.dataset.tab=tab;
      section.querySelector('h2').textContent=series;
      section.querySelector('[data-cat-i18n="gel_pill"]').textContent='Flexible cold packs';
      section.querySelector('[data-cat-i18n="gel_desc"]').textContent=({
        gel:'Compare pouch sizes and weights for chilled or frozen deliveries. For custom printing, share your artwork, order quantity and target delivery date.',
        self:'These nylon/PE and nonwoven sheets ship dry. Soak and freeze them before packing chilled goods.',
        water:'ZSD pouches ship flat with dry absorbent inside. Add water through the inlet before freezing. Water-activated sheets are soaked instead.',
        instant:'Single-use cooling on demand, with no pre-freezing or water filling required.',
        all:'Compare gel packs, water-activated sheets, water-fillable packs and instant cold packs.'
      })[tab];
      const inquiry=section.querySelector('[data-cat-i18n="gel_btn_inquiry"]');
      inquiry.textContent=tab==='self'?'Ask about sheets →':tab==='water'?'Ask about ZSD →':tab==='instant'?'Ask about packs →':'Ask about '+series+' →';
      inquiry.href='/#inquiry-form?inquiry=1&category='+encodeURIComponent(series);
      section.querySelector('[data-cat-i18n="gel_btn_pi"]').href='/request-quote?category='+encodeURIComponent(series);
    }
    if (['all','cooler-bags','cooler-boxes'].includes(currentCategory) && window.setCoolerFilter) {
      const field=document.getElementById('coolerSearchInput');
      if(field)field.value='';
      window.setCoolerFilter('all');
    }
    // Update navigation bars and indicators
    updateCategoryNavStyles(currentCategory);
    updateCategoryIndicatorBar(catObj);
    updateBottomSwitcherBar(catObj);

    // Save preference
    try {
      sessionStorage.setItem('coldpackpro_active_cat', currentCategory);
    } catch (e) {}

    // Scroll to section top
    if (shouldScroll) {
      const targetSec = document.getElementById(catObj.primarySectionId);
      if (targetSec) {
        const yOffset = -document.querySelector('header').offsetHeight - document.getElementById('catalogCategoryIndicatorBar').offsetHeight;
        const y = targetSec.getBoundingClientRect().top + window.pageYOffset + yOffset;
        window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
      }
    }

    // Update URL hash smoothly without causing full jump
    if (shouldScroll && window.history && window.history.replaceState) {
      window.history.replaceState(null, '', '#' + (catObj.key === 'cooler-boxes' ? 'cooler-box-catalog' : catObj.key));
    }
  }

  function updateCategoryNavStyles(activeKey) {
    const isZh = getLang() === 'zh';

    // 1. Desktop Top-Level Nav Links
    document.querySelectorAll('[data-nav-cat]').forEach(el => {
      const cat = el.getAttribute('data-nav-cat');
      const isActive = (cat === activeKey) || (cat === 'all' && activeKey !== 'all');

      if (isActive) {
        el.className = 'nav-cat-item transition text-cyan-300 font-bold flex items-center gap-1.5 bg-cyan-950/80 px-3.5 py-1.5 rounded-full border border-cyan-400 shadow-md shadow-cyan-500/20';
        if (!el.querySelector('.pulse-dot')) {
          const dot = document.createElement('span');
          dot.className = 'pulse-dot inline-block h-1.5 w-1.5 rounded-full bg-cyan-400 animate-pulse';
          el.prepend(dot);
        }
      } else {
        el.className = 'nav-cat-item transition hover:text-cyan-400 text-slate-300 px-3.5 py-1.5 rounded-full hover:bg-slate-800/60 border border-transparent hover:border-slate-700/80 flex items-center gap-1.5';
        const dot = el.querySelector('.pulse-dot');
        if (dot) dot.remove();
      }
    });

    // The All Categories button label ALWAYS remains "All Categories"
    const dropdownLabel = document.getElementById('allCategoriesBtnLabel');
    if (dropdownLabel) {
      dropdownLabel.textContent = 'All Categories';
    }
    const mobileDropdownLabel = document.getElementById('mobileAllCategoriesBtnLabel');
    if (mobileDropdownLabel) {
      mobileDropdownLabel.textContent = 'All Categories';
    }

    // Update Dropdown Items Active Style (Desktop & Mobile)
    document.querySelectorAll('[data-nav-dropdown-cat], [data-mobile-dropdown-cat]').forEach(el => {
      const cat = el.getAttribute('data-nav-dropdown-cat') || el.getAttribute('data-mobile-dropdown-cat');
      if (cat === activeKey) {
        el.className = 'nav-dropdown-item flex items-center justify-between px-3 py-2 rounded-xl text-cyan-300 bg-cyan-950/70 border border-cyan-500/50 shadow-inner group/item';
      } else {
        el.className = 'nav-dropdown-item flex items-center justify-between px-3 py-2 rounded-xl text-slate-300 hover:text-cyan-300 hover:bg-slate-800/80 border border-transparent transition group/item';
      }
    });

    // 2. Mobile Nav Links
    document.querySelectorAll('[data-mobile-cat]').forEach(el => {
      const cat = el.getAttribute('data-mobile-cat');
      const isActive = (cat === activeKey) || (cat === 'all' && activeKey !== 'all');

      if (isActive) {
        el.className = 'mobile-cat-item whitespace-nowrap text-cyan-300 font-bold flex items-center gap-1.5 bg-cyan-950/90 px-3.5 py-1.5 rounded-full border border-cyan-400 shadow-sm';
        if (!el.querySelector('.pulse-dot')) {
          const dot = document.createElement('span');
          dot.className = 'pulse-dot inline-block h-1.5 w-1.5 rounded-full bg-cyan-400 animate-pulse';
          el.prepend(dot);
        }
      } else {
        el.className = 'mobile-cat-item whitespace-nowrap text-slate-300 hover:text-white px-3 py-1.5 rounded-full border border-slate-800/80 hover:bg-slate-800/60 flex items-center gap-1.5 transition';
        const dot = el.querySelector('.pulse-dot');
        if (dot) dot.remove();
      }
    });

    // 3. Hero Quick Directory Cards
    document.querySelectorAll('[data-dir-cat]').forEach(el => {
      const cat = el.getAttribute('data-dir-cat');
      if (cat === activeKey) {
        el.className = 'dir-cat-item rounded-xl border-2 border-cyan-400 bg-cyan-950/70 p-2.5 text-center text-cyan-300 font-bold shadow-lg shadow-cyan-500/20 scale-[1.02] transition';
      } else {
        el.className = 'dir-cat-item rounded-xl border border-slate-800 bg-slate-900/70 p-2.5 text-center text-slate-300 hover:border-cyan-500/40 hover:text-white transition';
      }
    });
  }

  function selectCategoryFromNav(catKey, event) {
    if (event) {
      if (typeof event.preventDefault === 'function') event.preventDefault();
      if (typeof event.stopPropagation === 'function') event.stopPropagation();
    }
    closeCategoriesDropdown();
    closeMobileCategoriesDropdown();
    switchCatalogCategory(catKey, true, event);
  }

  function toggleCategoriesDropdown(event) {
    if (event) {
      if (typeof event.preventDefault === 'function') event.preventDefault();
      if (typeof event.stopPropagation === 'function') event.stopPropagation();
    }
    const menu = document.getElementById('allCategoriesMenu');
    if (!menu) return;
    const isExpanded = menu.classList.contains('dropdown-open');
    if (isExpanded) {
      closeCategoriesDropdown();
    } else {
      openCategoriesDropdown();
    }
  }

  function openCategoriesDropdown() {
    const menu = document.getElementById('allCategoriesMenu');
    const btn = document.getElementById('allCategoriesDropdownBtn');
    if (!menu) return;
    menu.classList.remove('invisible', 'opacity-0', 'pointer-events-none');
    menu.classList.add('visible', 'opacity-100', 'dropdown-open');
    if (btn) btn.setAttribute('aria-expanded', 'true');
  }

  function closeCategoriesDropdown() {
    const menu = document.getElementById('allCategoriesMenu');
    const btn = document.getElementById('allCategoriesDropdownBtn');
    if (!menu) return;
    menu.classList.remove('visible', 'opacity-100', 'dropdown-open');
    menu.classList.add('invisible', 'opacity-0');
    if (btn) btn.setAttribute('aria-expanded', 'false');
  }

  // Mobile Dropdown Helpers
  function toggleMobileCategoriesDropdown(event) {
    if (event) {
      if (typeof event.preventDefault === 'function') event.preventDefault();
      if (typeof event.stopPropagation === 'function') event.stopPropagation();
    }
    const mobileMenu = document.getElementById('mobileAllCategoriesMenu');
    const mobileBtn = document.getElementById('mobileAllCategoriesDropdownBtn');
    const caret = document.getElementById('mobileAllCategoriesCaret');
    if (!mobileMenu) return;
    const isHidden = mobileMenu.classList.contains('hidden');
    if (isHidden) {
      mobileMenu.classList.remove('hidden');
      if (mobileBtn) mobileBtn.setAttribute('aria-expanded', 'true');
      if (caret) caret.classList.add('rotate-180');
    } else {
      mobileMenu.classList.add('hidden');
      if (mobileBtn) mobileBtn.setAttribute('aria-expanded', 'false');
      if (caret) caret.classList.remove('rotate-180');
    }
  }

  function closeMobileCategoriesDropdown() {
    const mobileMenu = document.getElementById('mobileAllCategoriesMenu');
    const mobileBtn = document.getElementById('mobileAllCategoriesDropdownBtn');
    const caret = document.getElementById('mobileAllCategoriesCaret');
    if (mobileMenu) mobileMenu.classList.add('hidden');
    if (mobileBtn) mobileBtn.setAttribute('aria-expanded', 'false');
    if (caret) caret.classList.remove('rotate-180');
  }

  // Click outside to close dropdowns
  document.addEventListener('click', (e) => {
    const container = document.getElementById('allCategoriesDropdownContainer');
    if (container && !container.contains(e.target)) {
      closeCategoriesDropdown();
    }
    const mobileNav = document.getElementById('mobileCategoryNav');
    const mobileMenu = document.getElementById('mobileAllCategoriesMenu');
    if (mobileNav && mobileMenu && !mobileNav.contains(e.target) && !mobileMenu.contains(e.target)) {
      closeMobileCategoriesDropdown();
    }
  });

  // Escape key to close dropdowns
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeCategoriesDropdown();
      closeMobileCategoriesDropdown();
    }
  });

  function updateCategoryIndicatorBar(catObj) {
    const isZh = getLang() === 'zh';
    const titleEl = document.getElementById('activeCategoryTitle');
    const countEl = document.getElementById('activeCategoryCount');
    const viewAllBtn = document.getElementById('catViewAllBtn');

    if (titleEl) {
      titleEl.textContent = isZh ? catObj.nameZh : catObj.nameEn;
    }
    if (countEl) {
      countEl.textContent = isZh ? catObj.countZh : catObj.countEn;
    }
    if (viewAllBtn) {
      if (catObj.key === 'all') {
        viewAllBtn.className = 'rounded-lg border border-cyan-400 bg-cyan-950/80 px-2.5 py-1 text-[11px] font-bold text-cyan-300 transition';
      } else {
        viewAllBtn.className = 'rounded-lg border border-slate-700 bg-slate-800/80 px-2.5 py-1 text-[11px] font-medium text-slate-300 hover:text-cyan-300 hover:border-cyan-400 transition';
      }
    }
  }

  function updateBottomSwitcherBar(catObj) {
    const isZh = getLang() === 'zh';
    const prevBtn = document.getElementById('catBottomPrevBtn');
    const nextBtn = document.getElementById('catBottomNextBtn');
    const prevLabel = document.getElementById('catBottomPrevLabel');
    const nextLabel = document.getElementById('catBottomNextLabel');
    const headline = document.getElementById('categoryBottomHeadline');

    if (!prevBtn || !nextBtn) return;

    if (catObj.key === 'all' || catObj.key === 'flexible-packs') {
      if (headline) {
        headline.textContent = 'Explore more product categories';
      }
      if (prevLabel) prevLabel.textContent = 'Back to Rigid Ice Packs';
      if (nextLabel) nextLabel.textContent = 'Rigid Ice Packs';
      return;
    }

    const idx = CYCLIC_CATEGORY_KEYS.indexOf(catObj.key);
    const prevIdx = (idx - 1 + CYCLIC_CATEGORY_KEYS.length) % CYCLIC_CATEGORY_KEYS.length;
    const nextIdx = (idx + 1) % CYCLIC_CATEGORY_KEYS.length;

    const prevCat = findCategoryByKeyOrAlias(CYCLIC_CATEGORY_KEYS[prevIdx]);
    const nextCat = findCategoryByKeyOrAlias(CYCLIC_CATEGORY_KEYS[nextIdx]);

    if (headline) {
      headline.textContent = `Explore Next Cold-Chain Category: ${nextCat.nameEn}`;
    }
    if (prevLabel) {
      prevLabel.textContent = `← ${prevCat.nameEn}`;
    }
    if (nextLabel) {
      nextLabel.textContent = `${nextCat.nameEn} →`;
    }
  }

  function navigateAdjacentCategory(direction) {
    const idx = CYCLIC_CATEGORY_KEYS.indexOf(currentCategory);
    if (idx === -1) {
      switchCatalogCategory('pcm', true);
      return;
    }
    const targetIdx = (idx + direction + CYCLIC_CATEGORY_KEYS.length) % CYCLIC_CATEGORY_KEYS.length;
    switchCatalogCategory(CYCLIC_CATEGORY_KEYS[targetIdx], true);
  }

  // Handle Hash Deep Linking & Model Anchors
  function handleCatalogHashRouting() {
    const hash = window.location.hash ? window.location.hash.substring(1) : '';
    if (!hash) {
      // Start with rigid ice packs
      switchCatalogCategory('pcm', false);
      return;
    }

    // Direct category hash (e.g. #cooler-box-catalog, #cooler-boxes, #epp, #pcm, etc.)
    const directCat = findCategoryByKeyOrAlias(hash);
    if (directCat) {
      switchCatalogCategory(directCat.key, false);
      if (directCat.key !== 'all') {
        const scroll = () => requestAnimationFrame(() => {
          if(location.hash.slice(1)!==hash)return;
          const el=document.getElementById(directCat.primarySectionId);
          const top=el.getBoundingClientRect().top+scrollY-document.querySelector('header').offsetHeight-document.getElementById('catalogCategoryIndicatorBar').offsetHeight;
          window.scrollTo({top,behavior:'instant'});
        });
        if(document.readyState==='complete')scroll();
        else window.addEventListener('load',scroll,{once:true});
      }
      return;
    }

    // Direct model link (e.g. #product-model-hp-300, #product-model-epp-18l, etc.)
    const modelCat = findCategoryByElementId(hash);
    if (modelCat) {
      switchCatalogCategory(modelCat.key, false);
      setTimeout(() => {
        const targetEl = document.getElementById(hash);
        if (targetEl) {
          const yOffset = -document.querySelector('header').offsetHeight - document.getElementById('catalogCategoryIndicatorBar').offsetHeight;
          const y = targetEl.getBoundingClientRect().top + window.pageYOffset + yOffset;
          window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
          targetEl.style.outline = '3px solid rgba(34, 211, 238, 0.9)';
          targetEl.style.outlineOffset = '4px';
          setTimeout(() => { targetEl.style.outline = ''; targetEl.style.outlineOffset = ''; }, 3200);
        }
      }, 150);
    }
  }

  // Export to window
  window.CATALOG_CATEGORIES = CATEGORY_CONFIG;
  window.switchCatalogCategory = switchCatalogCategory;
  window.selectCategoryFromNav = selectCategoryFromNav;
  window.toggleCategoriesDropdown = toggleCategoriesDropdown;
  window.openCategoriesDropdown = openCategoriesDropdown;
  window.closeCategoriesDropdown = closeCategoriesDropdown;
  window.toggleMobileCategoriesDropdown = toggleMobileCategoriesDropdown;
  window.closeMobileCategoriesDropdown = closeMobileCategoriesDropdown;
  window.navigateAdjacentCategory = navigateAdjacentCategory;
  window.findCategoryByElementId = findCategoryByElementId;
  window.getCurrentCatalogCategory = () => currentCategory;

  // Initialize on DOM ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', handleCatalogHashRouting);
  } else {
    handleCatalogHashRouting();
  }

  // Listen to hash change from browser navigation
  window.addEventListener('hashchange', () => {
    handleCatalogHashRouting();
  });
})();
