(() => {
  const commands = window.CSS233_CATALOG || [];
  const list = document.querySelector('#command-list');
  const search = document.querySelector('#command-search');
  const resultCount = document.querySelector('#result-count');
  const noResults = document.querySelector('#no-results');
  const noResultsTitle = document.querySelector('#no-results-title');
  const noResultsDesc = document.querySelector('#no-results-desc');
  const clearSearch = document.querySelector('#clear-search');
  const searchShortcutHint = document.querySelector('#search-shortcut-hint');
  const openDetails = document.querySelector('#open-details');
  const closeDetails = document.querySelector('#close-details');
  const resetFilters = document.querySelector('#reset-filters');
  const floatingDock = document.querySelector('#floating-dock');
  const backToSearch = document.querySelector('#back-to-search');
  const commandTools = document.querySelector('#command-tools');
  const commandSection = document.querySelector('#commands');
  const filters = Array.from(document.querySelectorAll('.filter[data-chapter]'));
  const savedFilterBtn = document.querySelector('#saved-filter-btn');
  const groupFilterWrap = document.querySelector('#group-filter-wrap');
  const groupFiltersContainer = document.querySelector('#group-filters');
  const sidebarIndex = document.querySelector('#sidebar-command-index');
  const sidebarIndexCount = document.querySelector('#sidebar-index-count');
  const mobileIndex = document.querySelector('#mobile-command-index');
  const mobileIndexCount = document.querySelector('#mobile-index-count');
  const mobileIndexDrawer = document.querySelector('#mobile-index-drawer');
  const quickTags = Array.from(document.querySelectorAll('.quick-tag'));
  const layoutButtons = Array.from(document.querySelectorAll('.layout-btn'));
  const headerSearchTrigger = document.querySelector('#header-search-trigger');
  const themeToggle = document.querySelector('#theme-toggle');
  const chapterCards = Array.from(document.querySelectorAll('.chapter-card[data-jump-chapter]'));

  const cards = new Map();
  let chapter = 'all';
  let activeGroup = 'all';
  let showAllGroups = false;

  // Safe localStorage helpers (works even under strict file:// privacy modes)
  function loadStorage(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveStorage(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {}
  }

  const savedIds = new Set(loadStorage('css233-saved-commands', []));

  const kindNames = {
    runnable: 'ไฟล์ test ครบ',
    external: 'ไฟล์ test ครบ · ใช้ Lab7',
    excerpt: 'ส่วนหนึ่งของไฟล์',
    command: 'คำสั่ง Terminal',
    sql: 'คำสั่ง SQL',
    config: 'ไฟล์ config',
    plan: 'แผนคิดก่อนเขียนโค้ด'
  };

  const copyNames = {
    runnable: 'คัดลอกไฟล์ test',
    external: 'คัดลอกไฟล์ test',
    excerpt: 'คัดลอกส่วนโค้ด',
    command: 'คัดลอกคำสั่ง',
    sql: 'คัดลอก SQL',
    config: 'คัดลอก config',
    plan: 'คัดลอกแผน'
  };

  const scenarioKindNames = {
    api: 'Playwright API Test · รันได้ครบไฟล์',
    e2e: 'Playwright E2E Test · รันได้ครบไฟล์',
    external: 'Playwright API Test · ใช้ Server Lab7',
    command: 'คำสั่ง Terminal & แผนทดสอบ'
  };

  function node(tag, className = '', value) {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (value !== undefined) element.textContent = value;
    return element;
  }

  async function copyTextToClipboard(text, button, originalLabel) {
    let ok = false;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
        ok = true;
      }
    } catch {}

    if (!ok) {
      try {
        const area = document.createElement('textarea');
        area.value = text;
        area.setAttribute('readonly', '');
        area.style.position = 'fixed';
        area.style.opacity = '0';
        document.body.append(area);
        area.select();
        ok = document.execCommand('copy');
        area.remove();
      } catch {}
    }

    button.textContent = ok ? '✓ คัดลอกแล้ว' : 'คัดลอกไม่ได้';
    button.classList.toggle('copied', ok);
    window.setTimeout(() => {
      button.textContent = originalLabel;
      button.classList.remove('copied');
    }, 1800);
  }

  function renderExample(command, example, index) {
    const item = node('div', 'example');
    const heading = node('div', 'example-head');
    const label = node('strong', '', `ตัวอย่าง ${index + 1} · ${example.label}`);
    const kind = node('span', `example-kind kind-${example.kind}`, kindNames[example.kind] || example.kind);
    const originalLabel = copyNames[example.kind] || 'คัดลอกโค้ด';
    const copy = node('button', 'copy-button', originalLabel);

    copy.type = 'button';
    copy.setAttribute('aria-label', `${originalLabel}: ${example.label} ของ ${command.name}`);
    copy.addEventListener('click', () => copyTextToClipboard(example.code, copy, originalLabel));

    heading.append(label, kind, copy);
    const pre = node('pre');
    pre.append(node('code', '', example.code));
    item.append(heading, pre, node('p', 'example-result', `✓ ผลที่ควรเห็น: ${example.expected}`));
    return item;
  }

  function updateSavedCountUI() {
    if (savedFilterBtn) {
      savedFilterBtn.textContent = `★ ปักหมุดไว้ (${savedIds.size})`;
    }
  }

  function togglePin(commandId, pinBtn) {
    if (savedIds.has(commandId)) {
      savedIds.delete(commandId);
    } else {
      savedIds.add(commandId);
    }
    saveStorage('css233-saved-commands', Array.from(savedIds));
    const pinned = savedIds.has(commandId);
    pinBtn.classList.toggle('is-pinned', pinned);
    pinBtn.textContent = pinned ? '★ ปักหมุดแล้ว' : '☆ ปักหมุด';
    pinBtn.setAttribute('aria-pressed', String(pinned));
    updateSavedCountUI();
    if (chapter === 'saved') {
      renderGroupFilters();
      update();
    }
  }

  function renderCommand(command) {
    const card = node('article', 'command-card');
    card.id = `cmd-${command.id}`;
    card.dataset.id = command.id;

    const meta = node('div', 'card-meta');
    meta.append(
      node('span', `chapter-chip ch-${command.chapter}`, `บท ${command.chapter}`),
      node('span', 'group-chip', command.group),
      node('span', 'id-chip', `#${command.id}`)
    );

    const pinned = savedIds.has(command.id);
    const pinBtn = node('button', `pin-btn${pinned ? ' is-pinned' : ''}`, pinned ? '★ ปักหมุดแล้ว' : '☆ ปักหมุด');
    pinBtn.type = 'button';
    pinBtn.setAttribute('aria-pressed', String(pinned));
    pinBtn.setAttribute('aria-label', `ปักหมุดคำสั่ง ${command.name}`);
    pinBtn.addEventListener('click', () => togglePin(command.id, pinBtn));
    meta.append(pinBtn);

    const whenLine = node('p', 'when');
    whenLine.append(node('strong', '', 'ใช้เมื่อ:'), document.createTextNode(command.when));

    card.append(meta, node('h3', '', command.name), node('p', 'meaning', command.meaning), whenLine);

    const guide = node('div', 'command-explanation');
    const howBlock = node('div', 'explain-block');
    howBlock.append(node('strong', '', 'ทำงานอย่างไร'), node('p', '', command.how));
    const ioBlock = node('div', 'explain-block');
    ioBlock.append(node('strong', '', 'รับค่าอะไร และดูผลตรงไหน'), node('p', '', command.inputOutput));
    guide.append(howBlock, ioBlock);

    const details = node('details');
    const summary = node('summary');
    summary.append(
      node('span', '', `อ่านวิธีใช้และตัวอย่าง ${command.examples.length} แบบ`),
      node('span', 'summary-chevron', '▾')
    );
    details.append(summary, guide);

    const examples = node('div', 'examples');
    const origin = node('div', 'example-origin');
    const originTop = node('div', 'example-origin-top');
    const source = node('a', '', command.origin.file);
    source.href = command.origin.href;
    originTop.append(node('strong', '', 'ที่มาและสิ่งที่ต้องมีก่อน'), source);
    origin.append(originTop, node('p', '', command.origin.before));

    examples.append(origin, ...command.examples.map((example, idx) => renderExample(command, example, idx)));
    details.append(examples, node('p', 'pitfall', `ข้อควรระวัง: ${command.pitfall}`));

    if (command.source) {
      const footerLinks = node('div', 'card-footer-links');
      const documentation = node('a', 'card-source', 'เปิดเอกสารทางการ ↗');
      documentation.href = command.source;
      documentation.target = '_blank';
      documentation.rel = 'noopener noreferrer';
      footerLinks.append(documentation);
      details.append(footerLinks);
    }

    card.append(details);
    details.addEventListener('toggle', () => {
      card.classList.toggle('is-open', details.open);
      refreshDetailButtons();
    });
    return card;
  }

  function refreshDetailButtons() {
    const visibleCards = Array.from(cards.values()).filter((card) => !card.hidden);
    const anyOpen = visibleCards.some((card) => card.querySelector('details').open);
    const allOpen = visibleCards.length > 0 && visibleCards.every((card) => card.querySelector('details').open);

    closeDetails.disabled = !anyOpen;
    closeDetails.hidden = !anyOpen;
    if (openDetails) {
      openDetails.hidden = visibleCards.length === 0 || allOpen;
    }
  }

  function searchText(command) {
    return [
      command.id, command.name, command.group, command.meaning, command.when, command.how,
      command.inputOutput, command.pitfall, command.origin.file, command.origin.before,
      ...command.examples.flatMap((example) => [example.label, example.code, example.expected])
    ].join(' ').toLocaleLowerCase();
  }

  const searchable = new Map(commands.map((command) => [command.id, searchText(command)]));

  // Populate chapter totals
  const chapterCounts = commands.reduce((counts, command) => {
    counts[command.chapter] = (counts[command.chapter] || 0) + 1;
    return counts;
  }, {});

  const navCmdCount = document.querySelector('#nav-cmd-count');
  if (navCmdCount) navCmdCount.textContent = String(commands.length);

  document.querySelectorAll('[data-chapter-total]').forEach((badge) => {
    const ch = badge.dataset.chapterTotal;
    if (chapterCounts[ch]) badge.textContent = `${chapterCounts[ch]} คำสั่ง`;
  });

  filters.forEach((button) => {
    if (button.dataset.chapter === 'saved') return;
    const count = button.dataset.chapter === 'all' ? commands.length : chapterCounts[button.dataset.chapter] || 0;
    button.textContent = `${button.textContent} (${count})`;
  });
  updateSavedCountUI();

  for (const command of commands) {
    const card = renderCommand(command);
    cards.set(command.id, card);
    list.append(card);
  }

  function commandsInCurrentChapter() {
    if (chapter === 'all') return commands;
    if (chapter === 'saved') return commands.filter((cmd) => savedIds.has(cmd.id));
    return commands.filter((cmd) => cmd.chapter === chapter);
  }

  function renderGroupFilters() {
    if (!groupFiltersContainer || !groupFilterWrap) return;
    const pool = commandsInCurrentChapter();
    const counts = new Map();
    for (const cmd of pool) {
      counts.set(cmd.group, (counts.get(cmd.group) || 0) + 1);
    }

    if (activeGroup !== 'all' && !counts.has(activeGroup)) {
      activeGroup = 'all';
    }

    if (counts.size <= 1) {
      groupFilterWrap.hidden = true;
      return;
    }
    groupFilterWrap.hidden = false;
    groupFiltersContainer.textContent = '';

    const allBtn = node('button', `group-filter-btn${activeGroup === 'all' ? ' active' : ''}`, `ทุกหมวดย่อย (${pool.length})`);
    allBtn.type = 'button';
    allBtn.addEventListener('click', () => {
      activeGroup = 'all';
      renderGroupFilters();
      update();
    });
    groupFiltersContainer.append(allBtn);

    const entries = Array.from(counts.entries()).sort((a, b) => b[1] - a[1]);
    const maxPreview = chapter === 'all' ? 7 : 10;
    const activeIndex = entries.findIndex(([name]) => name === activeGroup);
    const shouldCollapse = !showAllGroups && entries.length > maxPreview && activeIndex < maxPreview;
    const visibleEntries = shouldCollapse ? entries.slice(0, maxPreview) : entries;

    for (const [groupName, count] of visibleEntries) {
      const btn = node('button', `group-filter-btn${activeGroup === groupName ? ' active' : ''}`, `${groupName} (${count})`);
      btn.type = 'button';
      btn.addEventListener('click', () => {
        activeGroup = activeGroup === groupName ? 'all' : groupName;
        renderGroupFilters();
        update();
      });
      groupFiltersContainer.append(btn);
    }

    if (entries.length > maxPreview) {
      const hiddenCount = entries.length - maxPreview;
      const toggleBtn = node(
        'button',
        'group-filter-btn group-more-btn',
        shouldCollapse ? `+ อีก ${hiddenCount} หมวดย่อย` : 'ย่อหมวดย่อย'
      );
      toggleBtn.type = 'button';
      toggleBtn.addEventListener('click', () => {
        showAllGroups = !shouldCollapse;
        renderGroupFilters();
      });
      groupFiltersContainer.append(toggleBtn);
    }
  }

  function jumpToCommand(commandId) {
    const card = cards.get(commandId);
    if (!card) return;
    const details = card.querySelector('details');
    if (details && !details.open) {
      details.open = true;
    }
    if (mobileIndexDrawer && mobileIndexDrawer.open) {
      mobileIndexDrawer.open = false;
    }
    card.scrollIntoView({ behavior: 'smooth', block: 'start' });
    card.classList.remove('flash-target');
    void card.offsetWidth;
    card.classList.add('flash-target');
  }

  function renderQuickIndices(visibleCommands) {
    if (sidebarIndexCount) sidebarIndexCount.textContent = `${visibleCommands.length} รายการ`;
    if (mobileIndexCount) mobileIndexCount.textContent = String(visibleCommands.length);

    const buildItem = (command) => {
      const btn = node('button', 'index-item');
      btn.type = 'button';
      btn.title = `${command.name} — ${command.meaning}`;
      btn.append(
        node('span', `index-id ch-${command.chapter}`, command.id),
        node('span', 'index-name', command.name)
      );
      btn.addEventListener('click', () => jumpToCommand(command.id));
      return btn;
    };

    if (sidebarIndex) {
      sidebarIndex.textContent = '';
      for (const cmd of visibleCommands) sidebarIndex.append(buildItem(cmd));
    }
    if (mobileIndex) {
      mobileIndex.textContent = '';
      for (const cmd of visibleCommands) mobileIndex.append(buildItem(cmd));
    }
  }

  function syncQuickTags() {
    const current = search.value.trim().toLocaleLowerCase();
    quickTags.forEach((tag) => {
      tag.classList.toggle('is-active', current !== '' && current === tag.dataset.quickQuery.toLocaleLowerCase());
    });
  }

  function update() {
    const query = search.value.trim().toLocaleLowerCase();
    const visibleCommands = [];

    for (const command of commands) {
      const matchChapter =
        chapter === 'all' ||
        (chapter === 'saved' ? savedIds.has(command.id) : command.chapter === chapter);
      const matchGroup = activeGroup === 'all' || command.group === activeGroup;
      const matchQuery = !query || searchable.get(command.id).includes(query);
      const visible = matchChapter && matchGroup && matchQuery;

      cards.get(command.id).hidden = !visible;
      if (visible) visibleCommands.push(command);
    }

    const count = visibleCommands.length;
    resultCount.textContent = `พบ ${count} รายการ จากทั้งหมด ${commands.length} รายการ`;
    noResults.hidden = count !== 0;

    if (count === 0 && noResultsTitle && noResultsDesc) {
      if (chapter === 'saved' && savedIds.size === 0) {
        noResultsTitle.textContent = 'ยังไม่มีคำสั่งที่ปักหมุดไว้';
        noResultsDesc.textContent = 'กดปุ่ม "☆ ปักหมุด" บนการ์ดคำสั่งที่อยากเก็บไว้ทวนก่อนสอบ แล้วกลับมาดูที่นี่ได้เลย';
      } else {
        noResultsTitle.textContent = 'ไม่พบคำสั่งที่ตรงกับเงื่อนไข';
        noResultsDesc.textContent = 'ลองใช้ชื่อ method, HTTP status code (เช่น 201, 400, 409) หรือคำไทยที่ใกล้เคียง';
      }
    }

    const hasQuery = search.value.length > 0;
    clearSearch.hidden = !hasQuery;
    if (searchShortcutHint) searchShortcutHint.hidden = hasQuery;

    chapterCards.forEach((card) => {
      card.classList.toggle('is-selected', card.dataset.jumpChapter === chapter);
    });

    syncQuickTags();
    renderQuickIndices(visibleCommands);
    refreshDetailButtons();
  }

  function setChapter(value) {
    chapter = value;
    activeGroup = 'all';
    showAllGroups = false;
    filters.forEach((filter) => {
      const selected = filter.dataset.chapter === chapter;
      filter.classList.toggle('active', selected);
      filter.setAttribute('aria-pressed', String(selected));
    });
    renderGroupFilters();
    update();
  }

  function focusSearchInput() {
    commandTools.scrollIntoView({ behavior: 'smooth', block: 'start' });
    window.setTimeout(() => search.focus({ preventScroll: true }), 120);
  }

  // Event Listeners: Filters & Search
  filters.forEach((button) => button.addEventListener('click', () => setChapter(button.dataset.chapter)));

  document.querySelectorAll('[data-jump-chapter]').forEach((link) => {
    link.addEventListener('click', () => {
      search.value = '';
      setChapter(link.dataset.jumpChapter);
    });
  });

  quickTags.forEach((tag) => {
    tag.addEventListener('click', () => {
      const targetQuery = tag.dataset.quickQuery;
      if (search.value.trim().toLocaleLowerCase() === targetQuery.toLocaleLowerCase()) {
        search.value = '';
      } else {
        search.value = targetQuery;
      }
      update();
    });
  });

  search.addEventListener('input', update);

  clearSearch.addEventListener('click', () => {
    search.value = '';
    update();
    search.focus();
  });

  resetFilters.addEventListener('click', () => {
    search.value = '';
    setChapter('all');
    search.focus();
  });

  if (openDetails) {
    openDetails.addEventListener('click', () => {
      for (const card of cards.values()) {
        if (!card.hidden) card.querySelector('details').open = true;
      }
      refreshDetailButtons();
    });
  }

  closeDetails.addEventListener('click', () => {
    for (const card of cards.values()) {
      if (!card.hidden) card.querySelector('details').open = false;
    }
    refreshDetailButtons();
  });

  if (headerSearchTrigger) {
    headerSearchTrigger.addEventListener('click', focusSearchInput);
  }

  // Layout switcher (2 columns vs 1 column wide code)
  function applyLayout(mode) {
    const single = mode === 'list';
    list.classList.toggle('is-single-col', single);
    layoutButtons.forEach((btn) => btn.classList.toggle('active', btn.dataset.layout === mode));
    try {
      localStorage.setItem('css233-layout', mode);
    } catch {}
  }

  try {
    const savedLayout = localStorage.getItem('css233-layout');
    if (savedLayout === 'list' || savedLayout === 'grid') applyLayout(savedLayout);
  } catch {}

  layoutButtons.forEach((btn) => {
    btn.addEventListener('click', () => applyLayout(btn.dataset.layout));
  });

  // Theme Toggle (Light / Dark)
  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const isDark = document.documentElement.dataset.theme === 'dark';
      const next = isDark ? 'light' : 'dark';
      if (next === 'dark') {
        document.documentElement.dataset.theme = 'dark';
      } else {
        delete document.documentElement.dataset.theme;
      }
      try {
        localStorage.setItem('css233-theme', next);
      } catch {}
    });
  }

  // Keyboard shortcuts: `/` or `Ctrl+K` / `Cmd+K` to focus search, `Escape` to clear
  document.addEventListener('keydown', (event) => {
    const modalEl = document.querySelector('#code-modal');
    if (modalEl && !modalEl.hidden) {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeCodeViewer();
      } else if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'f') {
        const findInput = document.querySelector('#code-find-input');
        if (findInput) {
          event.preventDefault();
          findInput.focus();
          findInput.select();
        }
      }
      return;
    }

    const typing =
      event.target instanceof HTMLElement &&
      (event.target.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(event.target.tagName));

    const isCmdK = (event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k';
    const isSlash = event.key === '/' && !typing && !event.ctrlKey && !event.metaKey && !event.altKey;

    if (isCmdK || isSlash) {
      event.preventDefault();
      commandTools.scrollIntoView({ block: 'start' });
      search.focus({ preventScroll: true });
      search.select();
    } else if (event.key === 'Escape' && document.activeElement === search) {
      search.value = '';
      update();
      search.blur();
    }
  });

  // Workflow Interactive Phase Tabs & Progress Checklist
  const phaseTabs = Array.from(document.querySelectorAll('.phase-tab'));
  const workflowSteps = Array.from(document.querySelectorAll('.workflow-step'));
  const workflowProgressText = document.querySelector('#workflow-progress-text');
  const resetWorkflowBtn = document.querySelector('#reset-workflow-checks');
  const checkedSteps = new Set(loadStorage('css233-workflow-checks', []));

  function syncWorkflowUI() {
    workflowSteps.forEach((stepEl) => {
      const id = stepEl.dataset.step;
      stepEl.classList.toggle('is-checked', checkedSteps.has(id));
    });
    if (workflowProgressText) {
      workflowProgressText.textContent = `เช็กแล้ว ${checkedSteps.size}/${workflowSteps.length} ขั้น`;
    }
    if (resetWorkflowBtn) {
      resetWorkflowBtn.hidden = checkedSteps.size === 0;
    }
  }

  workflowSteps.forEach((stepEl) => {
    const checkBtn = stepEl.querySelector('.step-check');
    if (!checkBtn) return;
    checkBtn.addEventListener('click', () => {
      const id = stepEl.dataset.step;
      if (checkedSteps.has(id)) checkedSteps.delete(id);
      else checkedSteps.add(id);
      saveStorage('css233-workflow-checks', Array.from(checkedSteps));
      syncWorkflowUI();
    });
  });

  if (resetWorkflowBtn) {
    resetWorkflowBtn.addEventListener('click', () => {
      checkedSteps.clear();
      saveStorage('css233-workflow-checks', []);
      syncWorkflowUI();
    });
  }

  phaseTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const phase = tab.dataset.phase;
      phaseTabs.forEach((t) => t.classList.toggle('active', t === tab));
      workflowSteps.forEach((stepEl) => {
        stepEl.hidden = !(phase === 'all' || stepEl.dataset.phase === phase);
      });
    });
  });
  syncWorkflowUI();

  // Worked Situations: Category filters, Expand/Collapse all & Copy Code Toolbars
  const scenarioFilters = Array.from(document.querySelectorAll('.scenario-filter'));
  const scenarios = Array.from(document.querySelectorAll('.scenario'));
  const expandAllScenarios = document.querySelector('#expand-all-scenarios');
  const collapseAllScenarios = document.querySelector('#collapse-all-scenarios');

  scenarioFilters.forEach((btn) => {
    btn.addEventListener('click', () => {
      const cat = btn.dataset.scenarioCat;
      scenarioFilters.forEach((b) => b.classList.toggle('active', b === btn));
      scenarios.forEach((item) => {
        item.hidden = !(cat === 'all' || item.dataset.cat === cat);
      });
    });
  });

  if (expandAllScenarios) {
    expandAllScenarios.addEventListener('click', () => {
      scenarios.forEach((item) => {
        if (!item.hidden) item.open = true;
      });
    });
  }

  if (collapseAllScenarios) {
    collapseAllScenarios.addEventListener('click', () => {
      scenarios.forEach((item) => {
        if (!item.hidden) item.open = false;
      });
    });
  }

  // Enhance scenario code blocks with header & copy button dynamically
  document.querySelectorAll('.scenario pre[data-verify]').forEach((pre) => {
    const kind = pre.dataset.verify;
    const codeEl = pre.querySelector('code');
    if (!codeEl) return;
    const rawCode = codeEl.textContent || '';

    const wrapper = node('div', 'scenario-code-box');
    const head = node('div', 'scenario-code-head');
    const title = node('strong', '', scenarioKindNames[kind] || 'ตัวอย่างโค้ด');
    const badge = node('span', `example-kind kind-${kind === 'external' ? 'external' : 'runnable'}`, kind.toUpperCase());
    const originalCopyLabel = kind === 'command' ? 'คัดลอกคำสั่ง' : 'คัดลอกไฟล์ test';
    const copyBtn = node('button', 'copy-button', originalCopyLabel);
    copyBtn.type = 'button';
    copyBtn.addEventListener('click', () => copyTextToClipboard(rawCode, copyBtn, originalCopyLabel));

    head.append(title, badge, copyBtn);
    pre.parentNode.insertBefore(wrapper, pre);
    wrapper.append(head, pre);
  });

  // Scroll-spy for top navigation & floating quick tools
  const trackedSections = ['commands', 'workflow', 'situations', 'sources']
    .map((id) => ({
      id,
      section: document.getElementById(id),
      link: document.querySelector(`.top-nav a[data-nav-section="${id}"]`)
    }))
    .filter((entry) => entry.section && entry.link);

  function updateScrollState() {
    const showBackSearch =
      commandTools.getBoundingClientRect().bottom < 0 &&
      commandSection.getBoundingClientRect().bottom > 140;
    const showDock = window.scrollY > 420;

    if (floatingDock) floatingDock.hidden = !showDock;
    if (backToSearch) backToSearch.hidden = !showBackSearch;

    let activeId = '';
    const probeY = 140;
    for (const entry of trackedSections) {
      const rect = entry.section.getBoundingClientRect();
      if (rect.top <= probeY && rect.bottom > probeY) {
        activeId = entry.id;
        break;
      }
    }
    trackedSections.forEach((entry) => {
      entry.link.classList.toggle('is-active', entry.id === activeId);
    });
  }

  window.addEventListener('scroll', updateScrollState, { passive: true });
  window.addEventListener('resize', updateScrollState);

  // IN-PAGE CODE VIEWER MODAL
  const sources = window.CSS233_SOURCES || {};
  const codeModal = document.querySelector('#code-modal');
  const codeModalBackdrop = document.querySelector('#code-modal-backdrop');
  const codeModalTitle = document.querySelector('#code-modal-title');
  const codeModalMeta = document.querySelector('#code-modal-meta');
  const codeModalDesc = document.querySelector('#code-modal-desc');
  const codeFileTree = document.querySelector('#code-file-tree');
  const codeMobileSelect = document.querySelector('#code-mobile-select');
  const codeViewport = document.querySelector('#code-viewport');
  const codeLinesEl = document.querySelector('#code-lines');
  const codeFindInput = document.querySelector('#code-find-input');
  const codeFindCount = document.querySelector('#code-find-count');
  const codeFindPrev = document.querySelector('#code-find-prev');
  const codeFindNext = document.querySelector('#code-find-next');
  const codeWrapBtn = document.querySelector('#code-wrap-btn');
  const codeCopyBtn = document.querySelector('#code-copy-btn');
  const codeCloseBtn = document.querySelector('#code-close-btn');
  const codeModalFooter = document.querySelector('#code-modal-footer');
  const codeRelatedList = document.querySelector('#code-related-list');
  const headerCodeTrigger = document.querySelector('#header-code-trigger');

  let currentFileHref = '../src/07-api-tests.spec.js';
  let lastModalTrigger = null;
  let findHits = [];
  let activeHitIndex = -1;
  let wrapLines = false;

  const treeButtons = new Map();

  function escapeHtml(str) {
    return str
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;');
  }

  const tokenRegex = /(\/\/.*$|--.*$|\/\*[\s\S]*?\*\/|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|`(?:\\.|[^`\\])*`|\b(?:import|export|from|default|const|let|var|function|async|await|return|if|else|for|while|try|catch|finally|throw|new|typeof|true|false|null|undefined|SELECT|INSERT|INTO|VALUES|UPDATE|SET|DELETE|FROM|WHERE|ORDER|BY|RETURNING|CREATE|TABLE|PRIMARY|KEY| SERIAL|INTEGER|TEXT|CHECK|BEGIN|COMMIT|ROLLBACK)\b|\b\d+(?:\.\d+)?\b)/gm;

  function highlightLineSyntax(rawLine, lang) {
    if (lang === 'HTML') {
      return escapeHtml(rawLine);
    }
    let result = '';
    let lastIdx = 0;
    tokenRegex.lastIndex = 0;
    let match;
    while ((match = tokenRegex.exec(rawLine)) !== null) {
      if (match.index > lastIdx) {
        result += escapeHtml(rawLine.slice(lastIdx, match.index));
      }
      const tok = match[0];
      let cls = 'tok-kw';
      if (tok.startsWith('//') || tok.startsWith('/*') || tok.startsWith('--')) cls = 'tok-com';
      else if (tok.startsWith('"') || tok.startsWith("'") || tok.startsWith('`')) cls = 'tok-str';
      else if (/^\d/.test(tok)) cls = 'tok-num';
      result += `<span class="${cls}">${escapeHtml(tok)}</span>`;
      lastIdx = tokenRegex.lastIndex;
    }
    if (lastIdx < rawLine.length) {
      result += escapeHtml(rawLine.slice(lastIdx));
    }
    return result;
  }

  function highlightLineSearch(rawLine, queryLower) {
    const lower = rawLine.toLocaleLowerCase();
    let result = '';
    let pos = 0;
    const qLen = queryLower.length;
    while (pos < rawLine.length) {
      const idx = lower.indexOf(queryLower, pos);
      if (idx === -1) {
        result += escapeHtml(rawLine.slice(pos));
        break;
      }
      if (idx > pos) {
        result += escapeHtml(rawLine.slice(pos, idx));
      }
      result += `<mark class="code-hit">${escapeHtml(rawLine.slice(idx, idx + qLen))}</mark>`;
      pos = idx + qLen;
    }
    return result;
  }

  function buildFileExplorer() {
    if (!codeFileTree || !codeMobileSelect) return;
    const entries = Object.values(sources);
    if (!entries.length) return;

    if (!sources[currentFileHref]) {
      currentFileHref = entries[0].href;
    }

    const groups = new Map();
    for (const item of entries) {
      if (!groups.has(item.groupLabel)) groups.set(item.groupLabel, []);
      groups.get(item.groupLabel).push(item);
    }

    codeFileTree.textContent = '';
    codeMobileSelect.textContent = '';

    for (const [groupName, items] of groups.entries()) {
      const groupDiv = node('div', 'tree-group');
      groupDiv.append(node('span', 'tree-group-label', groupName));

      const optGroup = document.createElement('optgroup');
      optGroup.label = groupName;

      for (const item of items) {
        const shortName = item.path.replace(/^(?:Lab[678]|src)\//, '');
        const btn = node('button', 'tree-file-btn');
        btn.type = 'button';
        btn.title = `${item.path} — ${item.description}`;
        btn.append(node('span', 'tree-file-name', shortName));
        btn.addEventListener('click', () => renderSourceFile(item.href));
        treeButtons.set(item.href, btn);
        groupDiv.append(btn);

        const opt = document.createElement('option');
        opt.value = item.href;
        opt.textContent = item.path;
        optGroup.append(opt);
      }

      codeFileTree.append(groupDiv);
      codeMobileSelect.append(optGroup);
    }

    codeMobileSelect.addEventListener('change', () => {
      if (sources[codeMobileSelect.value]) renderSourceFile(codeMobileSelect.value);
    });
  }

  function renderCodeBody(sourceItem) {
    if (!codeLinesEl) return;
    const query = codeFindInput ? codeFindInput.value.trim().toLocaleLowerCase() : '';
    const rawLines = sourceItem.content.replace(/\n$/, '').split('\n');
    codeLinesEl.textContent = '';

    const frag = document.createDocumentFragment();
    rawLines.forEach((rawLine, index) => {
      const row = node('div', 'code-line');
      const num = node('span', 'line-num', String(index + 1));
      num.addEventListener('click', () => {
        row.classList.toggle('is-selected');
      });

      const codeSpan = node('span', 'line-code');
      codeSpan.innerHTML = query
        ? highlightLineSearch(rawLine, query)
        : highlightLineSyntax(rawLine, sourceItem.lang);

      row.append(num, codeSpan);
      frag.append(row);
    });
    codeLinesEl.append(frag);

    findHits = query ? Array.from(codeLinesEl.querySelectorAll('mark.code-hit')) : [];
    activeHitIndex = findHits.length > 0 ? 0 : -1;
    updateFindStatus(true);
  }

  function updateFindStatus(scrollToActive) {
    const hasQuery = codeFindInput && codeFindInput.value.trim().length > 0;
    if (codeFindCount) {
      codeFindCount.hidden = !hasQuery;
      codeFindCount.textContent = findHits.length > 0 ? `${activeHitIndex + 1}/${findHits.length}` : '0 จุด';
    }
    const showNav = findHits.length > 1;
    if (codeFindPrev) codeFindPrev.hidden = !showNav;
    if (codeFindNext) codeFindNext.hidden = !showNav;

    findHits.forEach((el, idx) => el.classList.toggle('is-current', idx === activeHitIndex));
    if (scrollToActive && activeHitIndex >= 0 && findHits[activeHitIndex]) {
      findHits[activeHitIndex].scrollIntoView({ block: 'center' });
    }
  }

  function stepFindHit(delta) {
    if (!findHits.length) return;
    activeHitIndex = (activeHitIndex + delta + findHits.length) % findHits.length;
    updateFindStatus(true);
  }

  function renderRelatedCommands(href) {
    if (!codeModalFooter || !codeRelatedList) return;
    const related = commands.filter((cmd) => cmd.origin && cmd.origin.href === href);
    if (!related.length) {
      codeModalFooter.hidden = true;
      return;
    }
    codeModalFooter.hidden = false;
    codeRelatedList.textContent = '';

    for (const cmd of related) {
      const chip = node('button', 'related-cmd-chip', `#${cmd.id} ${cmd.name}`);
      chip.type = 'button';
      chip.title = cmd.meaning;
      chip.addEventListener('click', () => {
        closeCodeViewer(false);
        if (cards.get(cmd.id)?.hidden) {
          search.value = '';
          setChapter('all');
        }
        jumpToCommand(cmd.id);
      });
      codeRelatedList.append(chip);
    }
  }

  function renderSourceFile(href) {
    const item = sources[href];
    if (!item) return;
    currentFileHref = href;

    const lineCount = item.content.replace(/\n$/, '').split('\n').length;
    if (codeModalTitle) codeModalTitle.textContent = item.path;
    if (codeModalMeta) codeModalMeta.textContent = `${item.lang} · ${lineCount} บรรทัด`;
    if (codeModalDesc) codeModalDesc.textContent = item.description;
    if (codeMobileSelect) codeMobileSelect.value = href;

    for (const [key, btn] of treeButtons.entries()) {
      btn.classList.toggle('is-active', key === href);
    }

    renderCodeBody(item);
    if (codeViewport && (!codeFindInput || !codeFindInput.value.trim())) {
      codeViewport.scrollTop = 0;
      codeViewport.scrollLeft = 0;
    }
    renderRelatedCommands(href);
  }

  function openCodeViewer(href, triggerEl = null) {
    if (!codeModal || !Object.keys(sources).length) return;
    const targetHref = sources[href] ? href : currentFileHref;
    lastModalTrigger = triggerEl;
    if (codeFindInput) codeFindInput.value = '';
    renderSourceFile(targetHref);
    codeModal.hidden = false;
    document.body.classList.add('modal-open');
    const activeTreeBtn = treeButtons.get(targetHref);
    if (activeTreeBtn) activeTreeBtn.scrollIntoView({ block: 'nearest' });
    if (codeCloseBtn) codeCloseBtn.focus({ preventScroll: true });
  }

  function closeCodeViewer(restoreFocus = true) {
    if (!codeModal || codeModal.hidden) return;
    codeModal.hidden = true;
    document.body.classList.remove('modal-open');
    if (restoreFocus && lastModalTrigger instanceof HTMLElement) {
      lastModalTrigger.focus({ preventScroll: true });
    }
  }

  buildFileExplorer();

  // Decorate and intercept all local code links across the entire page
  document.querySelectorAll('a[href]').forEach((anchor) => {
    const rawHref = anchor.getAttribute('href');
    if (rawHref && sources[rawHref]) {
      anchor.title = `เปิดดูโค้ด ${sources[rawHref].path} บนหน้าเว็บทันที`;
    }
  });

  document.addEventListener('click', (event) => {
    const anchor = event.target instanceof Element ? event.target.closest('a[href]') : null;
    if (!anchor) return;
    const rawHref = anchor.getAttribute('href');
    if (rawHref && sources[rawHref]) {
      event.preventDefault();
      openCodeViewer(rawHref, anchor);
    }
  });

  if (headerCodeTrigger) {
    headerCodeTrigger.addEventListener('click', () => openCodeViewer(currentFileHref, headerCodeTrigger));
  }
  if (codeCloseBtn) {
    codeCloseBtn.addEventListener('click', () => closeCodeViewer(true));
  }
  if (codeModalBackdrop) {
    codeModalBackdrop.addEventListener('click', () => closeCodeViewer(true));
  }
  if (codeWrapBtn && codeViewport) {
    codeWrapBtn.addEventListener('click', () => {
      wrapLines = !wrapLines;
      codeViewport.classList.toggle('is-wrapped', wrapLines);
      codeWrapBtn.classList.toggle('is-active', wrapLines);
      codeWrapBtn.setAttribute('aria-pressed', String(wrapLines));
    });
  }
  if (codeCopyBtn) {
    codeCopyBtn.addEventListener('click', () => {
      const item = sources[currentFileHref];
      if (item) copyTextToClipboard(item.content, codeCopyBtn, 'คัดลอกทั้งไฟล์');
    });
  }
  if (codeFindInput) {
    codeFindInput.addEventListener('input', () => {
      const item = sources[currentFileHref];
      if (item) renderCodeBody(item);
    });
    codeFindInput.addEventListener('keydown', (event) => {
      if (event.key === 'Enter') {
        event.preventDefault();
        stepFindHit(event.shiftKey ? -1 : 1);
      }
    });
  }
  if (codeFindPrev) codeFindPrev.addEventListener('click', () => stepFindHit(-1));
  if (codeFindNext) codeFindNext.addEventListener('click', () => stepFindHit(1));

  renderGroupFilters();
  update();
  updateScrollState();
})();
