/* ============================================
   NOTION+ — Complete Interactive Logic
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  // ========================================
  // ELEMENTS
  // ========================================
  const loginPage = document.getElementById('loginPage');
  const appLayout = document.getElementById('appLayout');
  const loginForm = document.getElementById('loginForm');
  const menuToggle = document.getElementById('menuToggle');
  const sidebar = document.getElementById('sidebar');
  const sidebarOverlay = document.getElementById('sidebarOverlay');
  const navItems = document.querySelectorAll('.nav-item[data-page]');
  const pages = document.querySelectorAll('.page');
  const breadcrumbCurrent = document.getElementById('breadcrumbCurrent');
  const notifBtn = document.getElementById('notifBtn');
  const notifPanel = document.getElementById('notifPanel');
  const closeNotifPanel = document.getElementById('closeNotifPanel');
  const globalSearch = document.getElementById('globalSearch');
  const searchResults = document.getElementById('searchResults');
  const searchResultsList = document.getElementById('searchResultsList');

  // Page names for breadcrumb
  const pageNames = {
    dashboard: 'Dashboard',
    subjects: 'Subject Hub',
    notes: 'Notes',
    tasks: 'Task Assistant',
    deadlines: 'Deadline Tracker',
    planner: 'Study Planner',
    profile: 'Profile',
    settings: 'Settings'
  };

  // ========================================
  // SEARCHABLE DATA
  // ========================================
  const searchableItems = [
    { type: 'note', icon: '📝', title: 'UX Research Notes', desc: 'UXD • Research', page: 'notes' },
    { type: 'note', icon: '📝', title: 'Persona Analysis', desc: 'UXD • Persona', page: 'notes' },
    { type: 'note', icon: '📝', title: 'Database Revision — Normalization', desc: 'Database • Revision', page: 'notes' },
    { type: 'note', icon: '📝', title: 'Java OOP Concepts', desc: 'Java • OOP', page: 'notes' },
    { type: 'note', icon: '📝', title: 'User Journey Mapping', desc: 'UXD • Journey Map', page: 'notes' },
    { type: 'note', icon: '📝', title: 'CSS Grid & Flexbox', desc: 'Web Dev • CSS', page: 'notes' },
    { type: 'note', icon: '📝', title: 'SQL JOIN Operations', desc: 'Database • SQL', page: 'notes' },
    { type: 'note', icon: '📝', title: 'Network Fundamentals', desc: 'ICT • Networking', page: 'notes' },
    { type: 'note', icon: '📝', title: 'Java Collections Framework', desc: 'Java • Collections', page: 'notes' },
    { type: 'subject', icon: '🎨', title: 'User Experience Design', desc: 'BIIT 2301 • 8 Notes', page: 'subjects' },
    { type: 'subject', icon: '💻', title: 'ICT', desc: 'BIIT 1201 • 6 Notes', page: 'subjects' },
    { type: 'subject', icon: '🗄️', title: 'Database Systems', desc: 'BIIT 2202 • 10 Notes', page: 'subjects' },
    { type: 'subject', icon: '☕', title: 'Java Programming', desc: 'BIIT 2103 • 12 Notes', page: 'subjects' },
    { type: 'subject', icon: '🌐', title: 'Web Development', desc: 'BIIT 2304 • 7 Notes', page: 'subjects' },
    { type: 'task', icon: '✅', title: 'UXD Assignment — Final Prototype', desc: 'Due Jun 12 • High', page: 'tasks' },
    { type: 'task', icon: '✅', title: 'Database Lab — ER Diagram', desc: 'Due Jun 10 • High', page: 'tasks' },
    { type: 'task', icon: '✅', title: 'Java Quiz — Exception Handling', desc: 'Due Jun 14 • Medium', page: 'tasks' },
    { type: 'task', icon: '✅', title: 'Web Dev — Responsive Portfolio', desc: 'Due Jun 18 • Medium', page: 'tasks' },
    { type: 'assignment', icon: '📋', title: 'UXD Final Prototype', desc: 'Deadline Jun 12 • In Progress', page: 'deadlines' },
    { type: 'assignment', icon: '📋', title: 'Database Project Submission', desc: 'Deadline Jun 15 • Upcoming', page: 'deadlines' },
    { type: 'assignment', icon: '📋', title: 'Java Final Assessment', desc: 'Deadline Jun 20 • Upcoming', page: 'deadlines' },
  ];

  // ========================================
  // LOGIN
  // ========================================
  loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = document.getElementById('loginBtn');
    btn.textContent = 'Signing in...';
    btn.style.pointerEvents = 'none';

    setTimeout(() => {
      loginPage.style.opacity = '0';
      loginPage.style.transition = 'opacity 0.5s ease';

      setTimeout(() => {
        loginPage.style.display = 'none';
        appLayout.style.display = 'flex';
        appLayout.style.opacity = '0';
        appLayout.style.transition = 'opacity 0.5s ease';

        requestAnimationFrame(() => {
          appLayout.style.opacity = '1';
        });

        animateProductivityRing();

        setTimeout(() => {
          showToast('✅ Welcome back, Muhammad Alif!');
        }, 800);
      }, 500);
    }, 1200);
  });

  // ========================================
  // NAVIGATION
  // ========================================
  function navigateTo(pageName) {
    // Update nav items
    navItems.forEach(item => item.classList.remove('active'));
    const activeNav = document.querySelector(`.nav-item[data-page="${pageName}"]`);
    if (activeNav) activeNav.classList.add('active');

    // Update pages
    pages.forEach(page => {
      page.classList.remove('active');
      page.style.animation = 'none';
    });

    const targetPage = document.getElementById(`page-${pageName}`);
    if (targetPage) {
      targetPage.classList.add('active');
      targetPage.style.animation = 'none';
      targetPage.offsetHeight;
      targetPage.style.animation = '';

      const animatedEls = targetPage.querySelectorAll('.slide-up');
      animatedEls.forEach(el => {
        el.style.animation = 'none';
        el.offsetHeight;
        el.style.animation = '';
      });
    }

    // Update breadcrumb
    breadcrumbCurrent.textContent = pageNames[pageName] || pageName;

    // Close sidebar on mobile
    closeSidebar();

    // Close search results
    if (searchResults) searchResults.style.display = 'none';

    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Page-specific animations
    if (pageName === 'dashboard') {
      animateProductivityRing();
      animateProgressBars();
    }
    if (pageName === 'subjects') {
      animateProgressFills();
    }
    if (pageName === 'planner') {
      updatePlannerPrayer();
    }
  }

  // Nav click handlers
  navItems.forEach(item => {
    item.addEventListener('click', () => {
      const page = item.getAttribute('data-page');
      navigateTo(page);
    });
  });

  // All clickable elements with data-page attribute
  document.addEventListener('click', (e) => {
    const pageLink = e.target.closest('[data-page]');
    if (pageLink && !pageLink.classList.contains('nav-item')) {
      e.preventDefault();
      const page = pageLink.getAttribute('data-page');
      navigateTo(page);
    }
  });

  // Settings button in top bar
  const settingsBtn = document.getElementById('settingsBtn');
  if (settingsBtn) {
    settingsBtn.addEventListener('click', () => {
      navigateTo('settings');
    });
  }

  // ========================================
  // SIDEBAR (Mobile)
  // ========================================
  function openSidebar() {
    sidebar.classList.add('open');
    sidebarOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeSidebar() {
    sidebar.classList.remove('open');
    sidebarOverlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  menuToggle.addEventListener('click', () => {
    if (sidebar.classList.contains('open')) {
      closeSidebar();
    } else {
      openSidebar();
    }
  });

  sidebarOverlay.addEventListener('click', closeSidebar);

  // ========================================
  // NOTIFICATION PANEL
  // ========================================
  notifBtn.addEventListener('click', () => {
    notifPanel.classList.toggle('open');
  });

  closeNotifPanel.addEventListener('click', () => {
    notifPanel.classList.remove('open');
  });

  document.addEventListener('click', (e) => {
    if (!notifPanel.contains(e.target) && !notifBtn.contains(e.target)) {
      notifPanel.classList.remove('open');
    }
  });

  // ========================================
  // TASK CHECKBOXES
  // ========================================
  document.addEventListener('click', (e) => {
    const checkbox = e.target.closest('.task-checkbox');
    if (checkbox) {
      checkbox.classList.toggle('checked');
      const taskCard = checkbox.closest('.task-list-card') || checkbox.closest('.task-item');
      if (taskCard) {
        if (checkbox.classList.contains('checked')) {
          taskCard.style.opacity = '0.5';
          showToast('✅ Task marked as completed!');
        } else {
          taskCard.style.opacity = '1';
        }
      }
    }
  });

  // ========================================
  // PRIORITY SELECTOR
  // ========================================
  document.querySelectorAll('.priority-selector').forEach(selector => {
    const options = selector.querySelectorAll('.priority-option');
    options.forEach(opt => {
      opt.addEventListener('click', () => {
        options.forEach(o => o.classList.remove('selected'));
        opt.classList.add('selected');
      });
    });
  });

  // ========================================
  // RECURRING OPTIONS + Custom Panel
  // ========================================
  document.querySelectorAll('.recurring-options').forEach(group => {
    const options = group.querySelectorAll('.recurring-option');
    options.forEach(opt => {
      opt.addEventListener('click', () => {
        options.forEach(o => o.classList.remove('selected'));
        opt.classList.add('selected');

        // Show/hide custom recurring panel
        const customPanel = document.getElementById('customRecurringPanel');
        if (customPanel) {
          const recurring = opt.getAttribute('data-recurring');
          customPanel.style.display = recurring === 'custom' ? 'block' : 'none';
        }
      });
    });
  });

  // ========================================
  // NOTES FILTER
  // ========================================
  const noteFilterBtns = document.querySelectorAll('.notes-toolbar .filter-btn');
  const noteCards = document.querySelectorAll('.note-card');

  noteFilterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      noteFilterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      noteCards.forEach(card => {
        if (filter === 'all') {
          card.style.display = '';
          card.style.animation = 'none';
          card.offsetHeight;
          card.style.animation = '';
        } else {
          const subject = card.getAttribute('data-subject');
          if (subject === filter) {
            card.style.display = '';
            card.style.animation = 'none';
            card.offsetHeight;
            card.style.animation = '';
          } else {
            card.style.display = 'none';
          }
        }
      });
    });
  });

  // Notes search
  const noteSearch = document.getElementById('noteSearch');
  if (noteSearch) {
    noteSearch.addEventListener('input', () => {
      const query = noteSearch.value.toLowerCase();
      noteCards.forEach(card => {
        const text = card.textContent.toLowerCase();
        card.style.display = text.includes(query) ? '' : 'none';
      });
    });
  }

  // ========================================
  // NOTE DELETE
  // ========================================
  document.addEventListener('click', (e) => {
    const deleteBtn = e.target.closest('.note-delete-btn');
    if (deleteBtn) {
      e.stopPropagation();
      const noteCard = deleteBtn.closest('.note-card');
      if (noteCard) {
        noteCard.style.transition = 'all 0.3s ease';
        noteCard.style.transform = 'scale(0.9)';
        noteCard.style.opacity = '0';
        setTimeout(() => {
          noteCard.remove();
          showToast('🗑️ Note deleted successfully!');
        }, 300);
      }
    }
  });

  // ========================================
  // DELETE PLANNER EVENT
  // ========================================
  window.deleteEvent = function(btn) {
    const event = btn.closest('.planner-event');
    if (event) {
      event.style.transition = 'all 0.3s ease';
      event.style.transform = 'scale(0.9)';
      event.style.opacity = '0';
      setTimeout(() => {
        event.remove();
        showToast('🗑️ Session deleted!');
      }, 300);
    }
  };

  // ========================================
  // DEADLINE FILTERS
  // ========================================
  const deadlineFilterBtns = document.querySelectorAll('.deadline-filter-btn');
  const deadlineCards = document.querySelectorAll('.deadline-card');

  deadlineFilterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      deadlineFilterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-dlfilter');

      deadlineCards.forEach(card => {
        if (filter === 'all') {
          card.style.display = '';
          card.style.animation = 'none';
          card.offsetHeight;
          card.style.animation = '';
        } else {
          const status = card.getAttribute('data-status');
          if (status === filter) {
            card.style.display = '';
            card.style.animation = 'none';
            card.offsetHeight;
            card.style.animation = '';
          } else {
            card.style.display = 'none';
          }
        }
      });
    });
  });

  // ========================================
  // MODALS
  // ========================================
  window.openModal = function(id) {
    const modal = document.getElementById(id);
    if (modal) {
      modal.classList.add('active');
      document.body.style.overflow = 'hidden';
    }
  };

  window.closeModal = function(id) {
    const modal = document.getElementById(id);
    if (modal) {
      modal.classList.remove('active');
      document.body.style.overflow = '';
    }
  };

  document.querySelectorAll('.modal-overlay').forEach(overlay => {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) {
        overlay.classList.remove('active');
        document.body.style.overflow = '';
      }
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      document.querySelectorAll('.modal-overlay.active').forEach(m => {
        m.classList.remove('active');
      });
      notifPanel.classList.remove('open');
      if (searchResults) searchResults.style.display = 'none';
      document.body.style.overflow = '';
    }
  });

  // ========================================
  // FORM SUBMISSIONS
  // ========================================

  // Note form
  const noteForm = document.getElementById('noteForm');
  if (noteForm) {
    noteForm.addEventListener('submit', (e) => {
      e.preventDefault();
      closeModal('noteModal');
      showToast('📝 Note created successfully!');
      noteForm.reset();
    });
  }

  // Task form (inline)
  const taskForm = document.getElementById('taskForm');
  if (taskForm) {
    taskForm.addEventListener('submit', (e) => {
      e.preventDefault();
      showToast('✅ Task created successfully!');

      const taskList = document.querySelector('.task-list-panel');
      const taskName = document.getElementById('taskName').value || 'New Task';
      const selectedPriority = document.querySelector('#taskForm .priority-option.selected');
      const priorityClass = selectedPriority ? selectedPriority.getAttribute('data-priority') : 'high';
      const priorityLabels = { high: 'High', medium: 'Med', low: 'Low' };
      const selectedRecurring = document.querySelector('#taskForm .recurring-option.selected');
      const recurringText = selectedRecurring ? selectedRecurring.textContent : 'None';

      const newCard = document.createElement('div');
      newCard.className = 'task-list-card slide-up';
      newCard.innerHTML = `
        <div class="task-checkbox" data-task="new"></div>
        <div class="task-list-content">
          <h4>${taskName}</h4>
          <div class="task-list-meta">
            <span class="meta-item">📋 New Task</span>
            <span class="meta-item">📅 Just Now</span>
            <span class="meta-item">🔁 ${recurringText}</span>
          </div>
        </div>
        <span class="priority-badge ${priorityClass}">${priorityLabels[priorityClass]}</span>
      `;
      taskList.insertBefore(newCard, taskList.firstChild);
      taskForm.reset();
    });
  }

  // Task modal form
  const taskModalForm = document.getElementById('taskModalForm');
  if (taskModalForm) {
    taskModalForm.addEventListener('submit', (e) => {
      e.preventDefault();
      closeModal('taskModal');
      showToast('✅ Task created successfully!');
      taskModalForm.reset();
    });
  }

  // Session form
  const sessionForm = document.getElementById('sessionForm');
  if (sessionForm) {
    sessionForm.addEventListener('submit', (e) => {
      e.preventDefault();
      closeModal('sessionModal');
      showToast('📅 Study session added!');
      sessionForm.reset();
    });
  }

  // Resource form
  const resourceForm = document.getElementById('resourceForm');
  if (resourceForm) {
    resourceForm.addEventListener('submit', (e) => {
      e.preventDefault();
      closeModal('resourceModal');
      showToast('📁 Resource added successfully!');
      resourceForm.reset();
    });
  }

  // ========================================
  // QUICK ACTIONS
  // ========================================
  document.getElementById('qaAddNote')?.addEventListener('click', () => {
    openModal('noteModal');
  });

  document.getElementById('qaAddAssignment')?.addEventListener('click', () => {
    openModal('taskModal');
  });

  document.getElementById('qaCreateTask')?.addEventListener('click', () => {
    navigateTo('tasks');
  });

  document.getElementById('qaOpenPlanner')?.addEventListener('click', () => {
    navigateTo('planner');
  });

  // ========================================
  // GLOBAL SEARCH — Live Results
  // ========================================
  if (globalSearch && searchResults && searchResultsList) {
    globalSearch.addEventListener('input', () => {
      const query = globalSearch.value.toLowerCase().trim();

      if (query.length < 2) {
        searchResults.style.display = 'none';
        return;
      }

      const results = searchableItems.filter(item =>
        item.title.toLowerCase().includes(query) ||
        item.desc.toLowerCase().includes(query) ||
        item.type.toLowerCase().includes(query)
      );

      if (results.length > 0) {
        searchResultsList.innerHTML = results.map(item => `
          <div class="search-result-item" data-search-page="${item.page}">
            <span class="search-result-icon">${item.icon}</span>
            <div class="search-result-info">
              <h4>${item.title}</h4>
              <span>${item.desc}</span>
            </div>
          </div>
        `).join('');
      } else {
        searchResultsList.innerHTML = '<div class="search-no-results">No results found</div>';
      }

      searchResults.style.display = 'block';
    });

    // Click search result
    searchResultsList.addEventListener('click', (e) => {
      const item = e.target.closest('.search-result-item');
      if (item) {
        const page = item.getAttribute('data-search-page');
        navigateTo(page);
        globalSearch.value = '';
        searchResults.style.display = 'none';
      }
    });

    // Enter key
    globalSearch.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        const query = globalSearch.value.toLowerCase().trim();
        if (!query) return;

        const result = searchableItems.find(item =>
          item.title.toLowerCase().includes(query)
        );

        if (result) {
          navigateTo(result.page);
          showToast(`🔍 Found: ${result.title}`);
        } else {
          showToast(`🔍 No results for "${globalSearch.value}"`);
        }
        globalSearch.value = '';
        searchResults.style.display = 'none';
      }
    });

    // Close on outside click
    document.addEventListener('click', (e) => {
      if (!e.target.closest('.top-bar-search')) {
        searchResults.style.display = 'none';
      }
    });
  }

  // ========================================
  // PRODUCTIVITY RING ANIMATION
  // ========================================
  function animateProductivityRing() {
    const ring = document.getElementById('productivityRing');
    if (ring) {
      const circumference = 2 * Math.PI * 54;
      const percent = 85;
      const offset = circumference - (percent / 100) * circumference;

      ring.style.strokeDasharray = circumference;
      ring.style.strokeDashoffset = circumference;

      setTimeout(() => {
        ring.style.transition = 'stroke-dashoffset 1.5s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
        ring.style.strokeDashoffset = offset;
      }, 500);
    }
  }

  // ========================================
  // PRAYER COUNTDOWN
  // ========================================
  function getPrayerInfo() {
    const now = new Date();
    const hours = now.getHours();
    const minutes = now.getMinutes();

    const prayers = [
      { name: 'Fajr', hour: 5, min: 45 },
      { name: 'Dhuhr', hour: 13, min: 15 },
      { name: 'Asr', hour: 16, min: 40 },
      { name: 'Maghrib', hour: 19, min: 25 },
      { name: 'Isha', hour: 20, min: 40 }
    ];

    const currentMinutes = hours * 60 + minutes;
    let nextPrayer = null;
    let minutesUntil = 0;

    for (const prayer of prayers) {
      const prayerMinutes = prayer.hour * 60 + prayer.min;
      if (prayerMinutes > currentMinutes) {
        nextPrayer = prayer;
        minutesUntil = prayerMinutes - currentMinutes;
        break;
      }
    }

    if (!nextPrayer) {
      nextPrayer = prayers[0];
      minutesUntil = (24 * 60 - currentMinutes) + (nextPrayer.hour * 60 + nextPrayer.min);
    }

    const h = Math.floor(minutesUntil / 60);
    const m = minutesUntil % 60;

    return { name: nextPrayer.name, countdown: `in ${h}h ${m}m`, minutesUntil };
  }

  function updatePrayerCountdown() {
    const info = getPrayerInfo();

    const nameEl = document.getElementById('nextPrayerName');
    const countdownEl = document.getElementById('prayerCountdown');

    if (nameEl) nameEl.textContent = info.name;
    if (countdownEl) countdownEl.textContent = info.countdown;

    // Highlight active prayer
    const prayerItems = document.querySelectorAll('.prayer-item');
    prayerItems.forEach(item => {
      item.classList.remove('active');
      const name = item.querySelector('.prayer-name')?.textContent;
      if (name === info.name) {
        item.classList.add('active');
      }
    });

    // Update suggestion
    const suggestion = document.querySelector('.prayer-suggestion');
    if (suggestion) {
      if (info.minutesUntil <= 30) {
        suggestion.innerHTML = `<span class="prayer-suggestion-icon">🧘</span>"Time for ${info.name} Prayer. Take a short break and return refreshed."`;
      } else {
        suggestion.innerHTML = `<span class="prayer-suggestion-icon">🧘</span>"Take a short break for prayer and return refreshed."`;
      }
    }

    // Update planner prayer widget
    updatePlannerPrayer();
  }

  function updatePlannerPrayer() {
    const info = getPrayerInfo();
    const plannerName = document.getElementById('plannerPrayerName');
    const plannerCountdown = document.getElementById('plannerPrayerCountdown');
    if (plannerName) plannerName.textContent = info.name;
    if (plannerCountdown) plannerCountdown.textContent = info.countdown;
  }

  updatePrayerCountdown();
  setInterval(updatePrayerCountdown, 60000);

  // ========================================
  // TOAST NOTIFICATIONS
  // ========================================
  window.showToast = function(message) {
    document.querySelectorAll('.toast').forEach(t => t.remove());

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    document.body.appendChild(toast);

    setTimeout(() => {
      toast.remove();
    }, 3200);
  };

  // ========================================
  // SIDEBAR USER CLICK
  // ========================================
  const sidebarUser = document.querySelector('.sidebar-user');
  if (sidebarUser) {
    sidebarUser.addEventListener('click', () => {
      navigateTo('profile');
    });
  }

  // ========================================
  // CARD ACTION LINKS
  // ========================================
  document.querySelectorAll('.card-action[data-page]').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const page = link.getAttribute('data-page');
      navigateTo(page);
    });
  });

  // ========================================
  // PROGRESS BAR ANIMATIONS
  // ========================================
  function animateProgressBars() {
    const bars = document.querySelectorAll('.progress-bar');
    bars.forEach((bar, i) => {
      const height = bar.style.height;
      bar.style.height = '0%';
      setTimeout(() => {
        bar.style.height = height;
      }, 200 + i * 100);
    });
  }

  // ========================================
  // SUBJECT PROGRESS FILL ANIMATION
  // ========================================
  function animateProgressFills() {
    const fills = document.querySelectorAll('.progress-fill');
    fills.forEach(fill => {
      const width = fill.style.width;
      fill.style.width = '0%';
      setTimeout(() => {
        fill.style.width = width;
      }, 300);
    });
  }

  // ========================================
  // KEYBOARD SHORTCUTS
  // ========================================
  document.addEventListener('keydown', (e) => {
    // Ctrl/Cmd + K for search
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
      e.preventDefault();
      globalSearch?.focus();
    }

    // Alt + 1-8 for pages
    if (e.altKey) {
      const pageKeys = {
        '1': 'dashboard',
        '2': 'subjects',
        '3': 'notes',
        '4': 'tasks',
        '5': 'deadlines',
        '6': 'planner',
        '7': 'profile',
        '8': 'settings'
      };
      if (pageKeys[e.key]) {
        e.preventDefault();
        navigateTo(pageKeys[e.key]);
      }
    }
  });

  // ========================================
  // TOGGLE SWITCHES (Settings page)
  // ========================================
  document.querySelectorAll('.toggle-switch input').forEach(toggle => {
    toggle.addEventListener('change', () => {
      const label = toggle.closest('.settings-item')?.querySelector('h4')?.textContent;
      if (toggle.checked) {
        showToast(`✅ ${label} enabled`);
      } else {
        showToast(`❌ ${label} disabled`);
      }
    });
  });

  // ========================================
  // INIT
  // ========================================
  const taskDueDate = document.getElementById('taskDueDate');
  if (taskDueDate) {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const dd = String(today.getDate()).padStart(2, '0');
    taskDueDate.value = `${yyyy}-${mm}-${dd}`;
  }

});
