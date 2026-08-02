/* CampusConnect Application State and Logic */

document.addEventListener('DOMContentLoaded', () => {
  
  // ================= STATE MANAGEMENT =================
  const state = {
    currentUser: {
      username: 'emily.chen@bluesky.edu',
      name: 'Emily Chen',
      role: 'student',
      avatar: 'EC'
    },
    isLoggedIn: false, // Starts as false so login modal is shown
    
    // Seeded registered campus events (Default for Emily)
    registeredEvents: [
      { id: 1, title: "Fall Career Fair 2026", date: "Aug 5, 2026", location: "Student Union Hall A", category: "Career" },
      { id: 2, title: "AI in Project Management", date: "Aug 12, 2026", location: "Science Center Room 102", category: "Academic" }
    ],

    // Seeded upcoming appointments (Default for Emily)
    appointments: [
      { id: 101, advisor: "Prof. Helen Davis", role: "Academic Advisor", date: "2026-08-03", time: "2:00 PM", location: "Advising Building R12" },
      { id: 102, advisor: "Sarah Jenkins", role: "Career Counselor", date: "2026-08-06", time: "10:00 AM", location: "Career Services Suite B" }
    ],

    // All available Events in Catalog
    eventsCatalog: [
      { id: 1, title: "Fall Career Fair 2026", date: "Aug 5, 2026", time: "10:00 AM - 3:00 PM", location: "Student Union Hall A", category: "Career", seatsLeft: 15, maxSeats: 100, speaker: "Various Employers" },
      { id: 2, title: "AI in Project Management", date: "Aug 12, 2026", time: "2:00 PM - 3:30 PM", location: "Science Center Room 102", category: "Academic", seatsLeft: 8, maxSeats: 50, speaker: "Dr. Susan Walker" },
      { id: 3, title: "Welcome Club Social", date: "Aug 1, 2026", time: "6:00 PM - 8:00 PM", location: "Campus Quad", category: "Social", seatsLeft: 45, maxSeats: 200, speaker: "Student Clubs Board" },
      { id: 4, title: "Campus Run/Walk 5K", date: "Aug 8, 2026", time: "8:00 AM - 10:00 AM", location: "Athletic Field", category: "Sports", seatsLeft: 120, maxSeats: 300, speaker: "BTU Athletics" },
      { id: 5, title: "Python Programming Boot Camp", date: "Aug 10, 2026", time: "9:00 AM - 12:00 PM", location: "Engineering Lab 3", category: "Academic", seatsLeft: 2, maxSeats: 20, speaker: "Kevin Wong" },
      { id: 6, title: "Resume Writing Workshop", date: "Aug 14, 2026", time: "1:00 PM - 2:30 PM", location: "Career Services Suite B", category: "Career", seatsLeft: 0, maxSeats: 30, speaker: "Sarah Jenkins" }
    ],

    // Advisors listing by category
    advisors: {
      advising: [
        { id: 'adv-1', name: "Prof. Helen Davis", role: "Senior Academic Advisor" },
        { id: 'adv-2', name: "Dr. Alan Turing", role: "CS Department Head" },
        { id: 'adv-3', name: "Dr. Grace Hopper", role: "Engineering Advisor" }
      ],
      career: [
        { id: 'car-1', name: "Sarah Jenkins", role: "Career Development Lead" },
        { id: 'car-2', name: "Marcus Brody", role: "Internship Coordinator" }
      ],
      it: [
        { id: 'it-1', name: "Kevin Wong", role: "IT Services Director" },
        { id: 'it-2', name: "Priya Patel", role: "Cybersecurity Officer" }
      ]
    },

    // Administrative KPI Metrics (updated live)
    metrics: {
      wau: 1250,
      rsvps: 480,
      queries: 890,
      ferpa: 100
    },

    // Temporary storage for booking process
    tempBooking: null
  };

  // Personas Details
  const personas = {
    emily: {
      username: 'emily.chen@bluesky.edu',
      name: 'Emily Chen',
      role: 'Student',
      avatar: 'EC',
      alert: 'Reminder: Academic Advisor Meeting Tomorrow at 2:00 PM (Prof. Helen Davis)'
    },
    susan: {
      username: 'susan.walker@bluesky.edu',
      name: 'Dr. Susan Walker',
      role: 'VP Student Affairs',
      avatar: 'SW',
      alert: 'Notice: Board of Trustees Meeting in 14 Days. Review CampusConnect visuals.'
    },
    david: {
      username: 'david.chen@bluesky.edu',
      name: 'David Chen',
      role: 'Chief Financial Officer',
      avatar: 'DC',
      alert: 'Budget Check: Project costs strictly at $3,500 against $5,000 baseline cap.'
    },
    itsec: {
      username: 'wong.patel@bluesky.edu',
      name: 'Kevin & Priya',
      role: 'IT & Security Officers',
      avatar: 'KP',
      alert: 'FERPA Shield: Active. All database integrations are fully simulated locally.'
    }
  };

  // Chatbot responses database
  const chatbotBrain = {
    "library hours?": "🕒 The BlueSky Main Library is open Monday to Friday from 7:00 AM to 10:00 PM, and Saturday/Sunday from 9:00 AM to 6:00 PM. Group study rooms can be reserved online.",
    "how to register for events?": "📅 Under the 'Event Directory' tab, you can browse upcoming events and register with a single click. RSVPs will automatically show on your main Dashboard!",
    "who is my advisor?": "🎓 Your primary academic advisor is Prof. Helen Davis. You have a scheduled meeting with her tomorrow at 2:00 PM. Book or change meetings in 'Appointment Scheduler'.",
    "campus shuttle schedule?": "🚌 The campus shuttle runs every 15 minutes between the Main Campus, North Dorms, and Science Center from 6:00 AM to 11:30 PM daily.",
    
    // Keyword catches
    "ferpa": "🔒 FERPA Shield: CampusConnect operates entirely on mock datasets. No actual student Personally Identifiable Information (PII) is transferred over the network, ensuring 100% compliance with Priya Patel's security guidelines.",
    "budget": "💰 Budget Ledger: CFO David Chen's cost-cap of $5,000 is perfectly met. Our client-side SPA structure incurs $0 in hosting or database subscription costs. Total dev costs stand at $3,500.",
    "board": "📆 Trustees Deadline: The presentation is scheduled for August 15. The demo includes functional Student Login, Class/Event RSVP, Scheduling, and AI Chatbot simulation.",
    "susan": "🎓 VP Susan Walker's primary objective is ensuring a stellar user experience. This high-fidelity UI features custom HSL color-styling, responsive cards, and clean typography.",
    "kevin": "💻 IT Director Kevin Wong's concerns about codebase stability and hosting complexities are resolved by utilizing a lightweight static HTML/CSS/JS model with zero server-side dependencies."
  };

  // ================= DOM ELEMENTS =================
  const dom = {
    loginModal: document.getElementById('login-modal'),
    loginForm: document.getElementById('login-form'),
    forgotPasswordBtn: document.getElementById('forgot-password-btn'),
    appLayout: document.getElementById('app-layout'),
    logoutBtn: document.getElementById('logout-btn'),
    
    // Persona Trigger & Dropdown
    personaTrigger: document.getElementById('persona-trigger'),
    personaMenu: document.getElementById('persona-menu'),
    currentAvatar: document.getElementById('current-avatar'),
    currentPersonaName: document.getElementById('current-persona-name'),
    currentPersonaRole: document.getElementById('current-persona-role'),
    
    // Navigation Tabs
    navItems: document.querySelectorAll('.nav-item'),
    navAdmin: document.getElementById('nav-admin'),
    pageViews: document.querySelectorAll('.page-view'),
    
    // Dashboard Components
    dashboardWelcomeTitle: document.getElementById('dashboard-welcome-title'),
    dashboardAdvisorAlert: document.getElementById('dashboard-advisor-alert'),
    alertTextBody: document.getElementById('alert-text-body'),
    dismissAlertBtn: document.getElementById('dismiss-alert-btn'),
    apptsCount: document.getElementById('appts-count'),
    registeredEventsCount: document.getElementById('registered-events-count'),
    appointmentsContainer: document.getElementById('appointments-list-container'),
    registeredEventsContainer: document.getElementById('registered-events-list-container'),
    
    // Event Catalog Components
    eventSearchBar: document.getElementById('event-search-bar'),
    filterTags: document.querySelectorAll('.filter-tag'),
    eventsCatalogGrid: document.getElementById('events-catalog-grid'),
    
    // Appointment Scheduler Components
    schedulerCategoryRadio: document.getElementsByName('scheduler-category'),
    advisorPickerList: document.getElementById('advisor-picker-list'),
    calendarViewTitle: document.getElementById('calendar-view-title'),
    calendarDate: document.getElementById('calendar-date'),
    calendarSlotsContainer: document.getElementById('calendar-slots-container'),
    
    // Booking Confirmation Modal
    bookingModal: document.getElementById('booking-modal'),
    bookingModalDetails: document.getElementById('booking-modal-details'),
    cancelBookingBtn: document.getElementById('cancel-booking-btn'),
    confirmBookingBtn: document.getElementById('confirm-booking-btn'),
    closeBookingModalBtn: document.getElementById('close-booking-modal-btn'),
    
    // AI Campus Assistant Widget
    aiChatWidget: document.getElementById('ai-chat-widget'),
    aiChatTrigger: document.getElementById('ai-chat-trigger'),
    aiChatMinimizeBtn: document.getElementById('ai-chat-minimize-btn'),
    aiChatHistory: document.getElementById('ai-chat-history'),
    aiChatForm: document.getElementById('ai-chat-form'),
    aiMessageInput: document.getElementById('ai-message-input'),
    chatPills: document.querySelectorAll('.chat-pill'),
    quickActionAi: document.getElementById('quick-action-ai'),
    
    // Admin Dashboard Components
    resetDatabaseBtn: document.getElementById('reset-database-btn'),
    kpiWau: document.getElementById('kpi-wau'),
    kpiRegistrations: document.getElementById('kpi-registrations'),
    kpiQueries: document.getElementById('kpi-queries'),
    kpiFerpa: document.getElementById('kpi-ferpa'),
    
    // Toast Notification System
    toastContainer: document.getElementById('toast-container')
  };

  // ================= TOAST NOTIFICATIONS =================
  function showToast(message, type = 'info') {
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    
    // Define Toast Icons
    let icon = `
      <svg class="w-5 h-5 text-navy" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <circle cx="12" cy="12" r="10" />
        <line x1="12" y1="16" x2="12" y2="12" />
        <line x1="12" y1="8" x2="12.01" y2="8" />
      </svg>
    `;
    if (type === 'success') {
      icon = `
        <svg class="w-5 h-5 text-emerald" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <polyline points="20 6 9 17 4 12" />
        </svg>
      `;
    } else if (type === 'warning') {
      icon = `
        <svg class="w-5 h-5 text-red-warn" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/>
          <line x1="12" y1="9" x2="12" y2="13"/>
          <line x1="12" y1="17" x2="12.01" y2="17"/>
        </svg>
      `;
    }

    toast.innerHTML = `
      ${icon}
      <div class="toast-content">${message}</div>
      <button class="toast-close">&times;</button>
    `;

    dom.toastContainer.appendChild(toast);

    // Auto dismiss after 3 seconds
    const dismissTimer = setTimeout(() => {
      dismissToast(toast);
    }, 3000);

    // Click to dismiss
    toast.querySelector('.toast-close').addEventListener('click', () => {
      clearTimeout(dismissTimer);
      dismissToast(toast);
    });
  }

  function dismissToast(toast) {
    toast.style.animation = 'viewFadeIn 0.2s ease reverse forwards';
    toast.addEventListener('animationend', () => {
      toast.remove();
    });
  }

  // ================= LOGIN & AUTHENTICATION =================
  dom.loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Simulate Login success
    state.isLoggedIn = true;
    dom.loginModal.classList.remove('login-active');
    dom.appLayout.style.display = 'grid'; // Show main layout
    
    // Set custom username if typed
    const inputUser = document.getElementById('username').value.trim();
    if (inputUser) {
      state.currentUser.username = inputUser;
      // Extract name from email if possible
      if (inputUser.includes('@')) {
        const parts = inputUser.split('@')[0].split('.');
        state.currentUser.name = parts.map(p => p.charAt(0).toUpperCase() + p.slice(1)).join(' ');
      } else {
        state.currentUser.name = inputUser;
      }
    }
    
    // Initialise elements
    updateUserPersona('emily'); // Reset to default Student Emily Chen first
    renderDashboard();
    renderEventsCatalog();
    initScheduler();
    updateAdminMetrics();
    
    showToast(`SSO Authenticated. Welcome to CampusConnect!`, 'success');
  });

  dom.forgotPasswordBtn.addEventListener('click', (e) => {
    e.preventDefault();
    showToast("Password reset link sent to your university registered device.", "warning");
  });

  dom.logoutBtn.addEventListener('click', () => {
    state.isLoggedIn = false;
    dom.appLayout.style.display = 'none';
    dom.loginModal.classList.add('login-active');
    document.getElementById('password').value = '';
    showToast("Logged out from BlueSky University Secure SSO.", "info");
  });

  // ================= PERSONA SELECTION MENU =================
  dom.personaTrigger.addEventListener('click', (e) => {
    e.stopPropagation();
    dom.personaTrigger.parentElement.classList.toggle('open');
  });

  document.addEventListener('click', () => {
    dom.personaTrigger.parentElement.classList.remove('open');
    dom.personaMenu.classList.remove('open');
  });

  const menuItems = dom.personaMenu.querySelectorAll('.menu-item');
  menuItems.forEach(item => {
    item.addEventListener('click', (e) => {
      e.stopPropagation();
      const pKey = item.getAttribute('data-persona');
      
      // Update Menu Active UI
      menuItems.forEach(mi => mi.classList.remove('active'));
      item.classList.add('active');
      
      updateUserPersona(pKey);
      dom.personaTrigger.parentElement.classList.remove('open');
    });
  });

  function updateUserPersona(pKey) {
    const selected = personas[pKey];
    if (!selected) return;

    state.currentUser = {
      username: selected.username,
      name: selected.name,
      role: pKey === 'emily' ? 'student' : 'admin',
      avatar: selected.avatar
    };

    // Update Header UI
    dom.currentAvatar.textContent = selected.avatar;
    dom.currentAvatar.className = `avatar av-${pKey === 'itsec' ? 'it' : pKey === 'susan' ? 'sponsor' : pKey === 'david' ? 'cfo' : 'student'}`;
    dom.currentPersonaName.textContent = selected.name;
    dom.currentPersonaRole.textContent = selected.role;

    // Update Dashboard Welcome Banner
    dom.dashboardWelcomeTitle.textContent = `Welcome back, ${selected.name.split(' ')[0]}!`;
    
    // Update Advisor Alert Text dynamically based on persona
    if (selected.alert) {
      dom.dashboardAdvisorAlert.classList.remove('hidden');
      dom.alertTextBody.textContent = selected.alert;
    } else {
      dom.dashboardAdvisorAlert.classList.add('hidden');
    }

    // Toggle Admin Navigation Tab & Admin Access
    if (state.currentUser.role === 'admin') {
      dom.navAdmin.classList.remove('hidden');
      // Highlight admin badge/metrics
      showToast(`Switched simulation role to: ${selected.name} (${selected.role})`, 'info');
    } else {
      dom.navAdmin.classList.add('hidden');
      // If currently in Admin tab, bounce user back to dashboard
      const activeTab = document.querySelector('.nav-item.active');
      if (activeTab && activeTab.getAttribute('data-target') === 'view-admin') {
        switchTab('view-dashboard');
      }
    }

    // Re-render components with custom visibility
    renderDashboard();
    updateAdminMetrics();
  }

  // ================= TAB NAVIGATION =================
  dom.navItems.forEach(item => {
    item.addEventListener('click', () => {
      const targetView = item.getAttribute('data-target');
      switchTab(targetView);
    });
  });

  // Quick Action navigation shortcuts
  document.querySelectorAll('[data-action]').forEach(btn => {
    btn.addEventListener('click', () => {
      const action = btn.getAttribute('data-action');
      if (action === 'go-schedule') {
        switchTab('view-scheduler');
      } else if (action === 'go-events') {
        switchTab('view-events');
      }
    });
  });

  function switchTab(viewId) {
    // Nav Items Active styling
    dom.navItems.forEach(nav => {
      if (nav.getAttribute('data-target') === viewId) {
        nav.classList.add('active');
      } else {
        nav.classList.remove('active');
      }
    });

    // Page Views visibility
    dom.pageViews.forEach(view => {
      if (view.id === viewId) {
        view.classList.add('active');
      } else {
        view.classList.remove('active');
      }
    });
  }

  // Alert Banner Dismissal
  dom.dismissAlertBtn.addEventListener('click', () => {
    dom.dashboardAdvisorAlert.style.display = 'none';
    showToast("Alert banner dismissed.", "info");
  });

  // ================= RENDERING: STUDENT DASHBOARD =================
  function renderDashboard() {
    // Render Appointments
    dom.apptsCount.textContent = `${state.appointments.length} Active`;
    if (state.appointments.length === 0) {
      dom.appointmentsContainer.innerHTML = `
        <div class="empty-state">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="8" x2="12" y2="12" />
            <line x1="12" y1="16" x2="12.01" y2="16" />
          </svg>
          <p>No upcoming appointments found.</p>
          <button class="btn btn-outline btn-sm mt-4" onclick="document.querySelector('[data-target=view-scheduler]').click()">Schedule Now</button>
        </div>
      `;
    } else {
      dom.appointmentsContainer.innerHTML = state.appointments.map(appt => `
        <div class="appointment-card animate-fade-in" id="appt-card-${appt.id}">
          <div class="appt-info-row">
            <div>
              <span class="appt-title">${appt.advisor}</span>
              <div class="text-xs text-slate-400">${appt.role}</div>
            </div>
            <span class="appt-badge">Confirmed</span>
          </div>
          
          <div class="appt-details">
            <div class="appt-detail-item">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                <line x1="16" y1="2" x2="16" y2="6" />
                <line x1="8" y1="2" x2="8" y2="6" />
                <line x1="3" y1="10" x2="21" y2="10" />
              </svg>
              <span>${appt.date}</span>
            </div>
            <div class="appt-detail-item">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <circle cx="12" cy="12" r="10" />
                <polyline points="12 6 12 12 16 14" />
              </svg>
              <span>${appt.time}</span>
            </div>
            <div class="appt-detail-item">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path d="M12 2a8 8 0 0 0-8 8c0 5.25 8 12 8 12s8-6.75 8-12a8 8 0 0 0-8-8z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              <span>${appt.location}</span>
            </div>
          </div>

          <div class="appt-actions">
            <button class="btn btn-outline" onclick="rescheduleAppointment(${appt.id})">Reschedule</button>
            <button class="btn btn-danger" onclick="cancelAppointment(${appt.id})">Cancel</button>
          </div>
        </div>
      `).join('');
    }

    // Render Registered Events
    dom.registeredEventsCount.textContent = `${state.registeredEvents.length} RSVPs`;
    if (state.registeredEvents.length === 0) {
      dom.registeredEventsContainer.innerHTML = `
        <div class="empty-state">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
          </svg>
          <p>No registered events. Browse catalog to RSVP!</p>
          <button class="btn btn-outline btn-sm mt-4" onclick="document.querySelector('[data-target=view-events]').click()">Browse Events</button>
        </div>
      `;
    } else {
      dom.registeredEventsContainer.innerHTML = state.registeredEvents.map(evt => `
        <div class="event-dash-card animate-fade-in" id="dash-evt-card-${evt.id}">
          <div class="event-dash-header">
            <span class="event-dash-title">${evt.title}</span>
            <span class="event-dash-category">${evt.category}</span>
          </div>
          <div class="event-dash-details">
            <div>📅 ${evt.date}</div>
            <div>📍 ${evt.location}</div>
          </div>
          <div class="appt-actions mt-4">
            <button class="btn btn-danger btn-sm" onclick="cancelEventRegistration(${evt.id})">Cancel RSVP</button>
          </div>
        </div>
      `).join('');
    }
  }

  // Exposed Global Functions for inline onclick handlers on dynamic items
  window.cancelAppointment = function(apptId) {
    state.appointments = state.appointments.filter(appt => appt.id !== apptId);
    renderDashboard();
    showToast("Appointment canceled successfully.", "warning");
  };

  window.rescheduleAppointment = function(apptId) {
    showToast("Redirecting to Scheduler calendar view to pick a new date.", "info");
    switchTab('view-scheduler');
  };

  window.cancelEventRegistration = function(evtId) {
    state.registeredEvents = state.registeredEvents.filter(evt => evt.id !== evtId);
    
    // Add seats back to the catalog element
    const catalogItem = state.eventsCatalog.find(e => e.id === evtId);
    if (catalogItem) {
      catalogItem.seatsLeft++;
    }

    // Decrement Admin total RSVP count
    state.metrics.rsvps--;
    
    renderDashboard();
    renderEventsCatalog();
    updateAdminMetrics();
    showToast("Your RSVP has been removed.", "warning");
  };

  // ================= RENDERING: EVENTS CATALOG =================
  dom.eventSearchBar.addEventListener('input', renderEventsCatalog);

  dom.filterTags.forEach(tag => {
    tag.addEventListener('click', () => {
      dom.filterTags.forEach(t => t.classList.remove('active'));
      tag.classList.add('active');
      renderEventsCatalog();
    });
  });

  function renderEventsCatalog() {
    const query = dom.eventSearchBar.value.toLowerCase();
    const activeCategory = document.querySelector('.filter-tag.active').getAttribute('data-category');
    
    // Filter logic
    const filtered = state.eventsCatalog.filter(evt => {
      const matchesQuery = evt.title.toLowerCase().includes(query) || 
                           evt.location.toLowerCase().includes(query) ||
                           evt.speaker.toLowerCase().includes(query);
      
      const matchesCategory = activeCategory === 'all' || evt.category === activeCategory;
      
      return matchesQuery && matchesCategory;
    });

    if (filtered.length === 0) {
      dom.eventsCatalogGrid.innerHTML = `
        <div class="card empty-state" style="grid-column: 1 / -1;">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <h3>No events match your criteria</h3>
          <p>Try refining your search keyword or selecting a different category filter.</p>
        </div>
      `;
      return;
    }

    dom.eventsCatalogGrid.innerHTML = filtered.map(evt => {
      const isRegistered = state.registeredEvents.some(re => re.id === evt.id);
      const isSoldOut = evt.seatsLeft === 0;
      
      let buttonHtml = `<button class="btn btn-primary btn-block" onclick="registerForEvent(${evt.id})">One-click RSVP</button>`;
      if (isRegistered) {
        buttonHtml = `<button class="btn btn-outline btn-block" onclick="cancelEventRegistration(${evt.id})">✓ RSVP'd (Cancel)</button>`;
      } else if (isSoldOut) {
        buttonHtml = `<button class="btn btn-outline btn-block disabled" disabled style="opacity: 0.5; cursor: not-allowed;">Booked Out</button>`;
      }

      const seatsClass = evt.seatsLeft <= 5 ? 'seats-badge low' : 'seats-badge';
      const seatsText = isSoldOut ? 'Sold Out' : `${evt.seatsLeft} / ${evt.maxSeats} seats left`;

      return `
        <div class="card event-card ${evt.category} animate-scale-up">
          <div>
            <div class="event-top-info">
              <span class="event-category-badge">${evt.category}</span>
              <span class="${seatsClass}">${seatsText}</span>
            </div>
            <h3 class="event-title">${evt.title}</h3>
            
            <div class="event-details-block">
              <div class="event-detail-row">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12 6 12 12 16 14" />
                </svg>
                <span>${evt.time}</span>
              </div>
              <div class="event-detail-row">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                  <line x1="16" y1="2" x2="16" y2="6" />
                  <line x1="8" y1="2" x2="8" y2="6" />
                  <line x1="3" y1="10" x2="21" y2="10" />
                </svg>
                <span>${evt.date}</span>
              </div>
              <div class="event-detail-row">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path d="M12 2a8 8 0 0 0-8 8c0 5.25 8 12 8 12s8-6.75 8-12a8 8 0 0 0-8-8z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <span>${evt.location}</span>
              </div>
              <div class="event-detail-row">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                  <circle cx="12" cy="7" r="4" />
                </svg>
                <span>Speaker: ${evt.speaker}</span>
              </div>
            </div>
          </div>
          
          <div>
            ${buttonHtml}
          </div>
        </div>
      `;
    }).join('');
  }

  window.registerForEvent = function(evtId) {
    const evt = state.eventsCatalog.find(e => e.id === evtId);
    if (!evt || evt.seatsLeft === 0) return;

    // Check if already registered
    if (state.registeredEvents.some(re => re.id === evtId)) return;

    // Add to registered
    state.registeredEvents.push({
      id: evt.id,
      title: evt.title,
      date: evt.date,
      location: evt.location,
      category: evt.category
    });

    // Decrement seats
    evt.seatsLeft--;

    // Increment Admin total RSVP count
    state.metrics.rsvps++;

    renderDashboard();
    renderEventsCatalog();
    updateAdminMetrics();
    showToast(`Successfully RSVP'd for: ${evt.title}!`, "success");
  };

  // ================= APPOINTMENT SCHEDULER LOGIC =================
  // Listen for Category switches
  dom.schedulerCategoryRadio.forEach(radio => {
    radio.addEventListener('change', (e) => {
      // Toggle CSS visual state in selector radio list
      document.querySelectorAll('.radio-card').forEach(card => card.classList.remove('active'));
      e.target.closest('.radio-card').classList.add('active');

      const category = e.target.value;
      initAdvisorPicker(category);
    });
  });

  function initScheduler() {
    // Set default category to advising
    initAdvisorPicker('advising');
  }

  function initAdvisorPicker(category) {
    const list = state.advisors[category] || [];
    dom.calendarViewTitle.textContent = `Schedule Grid: ${category === 'advising' ? 'Academic Advising' : category === 'career' ? 'Career Services' : 'IT Help Desk'}`;
    
    dom.advisorPickerList.innerHTML = list.map((adv, idx) => `
      <div class="advisor-picker-item ${idx === 0 ? 'active' : ''}" data-advisor-id="${adv.id}" onclick="selectAdvisor('${category}', '${adv.id}')">
        <div class="advisor-avatar">${adv.name.split(' ').map(n => n[0]).join('')}</div>
        <div class="menu-info">
          <span class="advisor-name">${adv.name}</span>
          <span class="text-xs text-slate-500">${adv.role}</span>
        </div>
      </div>
    `).join('');

    // Load schedule for first advisor by default
    if (list.length > 0) {
      renderCalendarSlots(category, list[0].id);
    }
  }

  window.selectAdvisor = function(category, advisorId) {
    document.querySelectorAll('.advisor-picker-item').forEach(item => {
      if (item.getAttribute('data-advisor-id') === advisorId) {
        item.classList.add('active');
      } else {
        item.classList.remove('active');
      }
    });

    renderCalendarSlots(category, advisorId);
  };

  function renderCalendarSlots(category, advisorId) {
    const dateVal = dom.calendarDate.value;
    const advisor = state.advisors[category].find(a => a.id === advisorId);
    if (!advisor) return;

    // We generate time slots: 9 AM to 4 PM
    // Seed them deterministically so they look realistic but responsive to changes
    const timeSlots = [
      { time: "09:00 AM", status: "available" },
      { time: "10:00 AM", status: "booked" },
      { time: "11:00 AM", status: "available" },
      { time: "01:00 PM", status: "available" },
      { time: "02:00 PM", status: "disabled" },
      { time: "03:00 PM", status: "available" },
      { time: "04:00 PM", status: "available" }
    ];

    dom.calendarSlotsContainer.innerHTML = timeSlots.map(slot => {
      let statusText = "Available";
      let btnClass = "";
      let attr = "";

      if (slot.status === "booked") {
        statusText = "Booked Out";
        btnClass = "booked";
        attr = "disabled";
      } else if (slot.status === "disabled") {
        statusText = "Unavailable";
        btnClass = "disabled";
        attr = "disabled";
      }

      return `
        <button class="slot-button ${btnClass}" ${attr} onclick="openBookingConfirmation('${category}', '${advisorId}', '${slot.time}', '${dateVal}')">
          <span class="slot-time">${slot.time}</span>
          <span class="slot-status">${statusText}</span>
        </button>
      `;
    }).join('');
  }

  dom.calendarDate.addEventListener('change', () => {
    const category = document.querySelector('input[name="scheduler-category"]:checked').value;
    const activeAdv = document.querySelector('.advisor-picker-item.active');
    if (activeAdv) {
      const advId = activeAdv.getAttribute('data-advisor-id');
      renderCalendarSlots(category, advId);
    }
  });

  // Open confirmation modal
  window.openBookingConfirmation = function(category, advisorId, time, date) {
    const advisor = state.advisors[category].find(a => a.id === advisorId);
    if (!advisor) return;

    state.tempBooking = {
      category: category,
      advisorId: advisorId,
      advisorName: advisor.name,
      role: advisor.role,
      time: time,
      date: date
    };

    dom.bookingModalDetails.innerHTML = `
      <div style="display:flex; flex-direction:column; gap:1rem;">
        <div style="background-color:var(--navy-light); padding:1rem; border-radius:var(--radius-md); border-left:4px solid var(--navy-primary);">
          <strong>Consultant:</strong> ${advisor.name} (${advisor.role})
        </div>
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:1rem;">
          <div><strong>Date:</strong> ${date}</div>
          <div><strong>Time Slot:</strong> ${time}</div>
        </div>
        <div><strong>Type:</strong> ${category === 'advising' ? 'Academic Advising Review' : category === 'career' ? 'Career Guidance & Prep' : 'IT System Troubleshooting'}</div>
        <p style="font-size:0.75rem; color:var(--slate-500); line-height:1.4;">🔒 <strong>Privacy Assurance:</strong> Student advisor records are protected under FERPA data guidance rules. This booking details will not be indexed or shared with third parties.</p>
      </div>
    `;

    dom.bookingModal.classList.add('open');
  };

  dom.closeBookingModalBtn.addEventListener('click', () => {
    dom.bookingModal.classList.remove('open');
    state.tempBooking = null;
  });

  dom.cancelBookingBtn.addEventListener('click', () => {
    dom.bookingModal.classList.remove('open');
    state.tempBooking = null;
  });

  dom.confirmBookingBtn.addEventListener('click', () => {
    if (!state.tempBooking) return;
    const b = state.tempBooking;

    // Create a new appointment
    const newId = Date.now();
    let location = "Advising Center Suite A";
    if (b.category === 'career') location = "Career Hub Lounge";
    if (b.category === 'it') location = "Campus Library Tech Desk";

    state.appointments.push({
      id: newId,
      advisor: b.advisorName,
      role: b.role,
      date: b.date,
      time: b.time,
      location: location
    });

    // Update WAU metric for activity
    state.metrics.wau++;

    dom.bookingModal.classList.remove('open');
    state.tempBooking = null;
    
    renderDashboard();
    updateAdminMetrics();

    // Trigger re-render of scheduler slots to show booked status
    const category = document.querySelector('input[name="scheduler-category"]:checked').value;
    const activeAdv = document.querySelector('.advisor-picker-item.active').getAttribute('data-advisor-id');
    renderCalendarSlots(category, activeAdv);

    showToast(`Appointment scheduled with ${b.advisorName}!`, "success");
    
    // Jump user to Dashboard to see their booked slot
    setTimeout(() => {
      switchTab('view-dashboard');
    }, 500);
  });

  // ================= AI CAMPUS ASSISTANT CHAT BOT =================
  dom.aiChatTrigger.addEventListener('click', () => {
    dom.aiChatWidget.classList.add('open');
  });

  dom.aiChatMinimizeBtn.addEventListener('click', () => {
    dom.aiChatWidget.classList.remove('open');
  });

  // Chat shortcuts (Ask AI card on dashboard)
  dom.quickActionAi.addEventListener('click', () => {
    dom.aiChatWidget.classList.add('open');
    // auto focus input
    dom.aiMessageInput.focus();
  });

  // Pill question triggers
  dom.chatPills.forEach(pill => {
    pill.addEventListener('click', () => {
      const question = pill.getAttribute('data-question');
      askChatbot(question);
    });
  });

  dom.aiChatForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const query = dom.aiMessageInput.value.trim();
    if (!query) return;

    dom.aiMessageInput.value = '';
    askChatbot(query);
  });

  function askChatbot(userMessage) {
    // Append User Message to history
    appendChatMessage(userMessage, 'user');
    
    // Increment Admin Queries KPI
    state.metrics.queries++;
    updateAdminMetrics();

    // Trigger typing response
    const typingMsg = showBotTypingIndicator();
    
    // Process response after simulated thinking delay
    setTimeout(() => {
      typingMsg.remove();
      
      const normalizedQuery = userMessage.toLowerCase();
      let reply = "I'm sorry, I don't have instructions on that specific query yet. Try typing 'FERPA' for privacy policies or 'budget' for CFO reports.";

      // Search exact matches
      if (chatbotBrain[normalizedQuery]) {
        reply = chatbotBrain[normalizedQuery];
      } else {
        // Search keyword partial matches
        for (let key in chatbotBrain) {
          if (normalizedQuery.includes(key)) {
            reply = chatbotBrain[key];
            break;
          }
        }
      }

      appendChatMessage(reply, 'bot');
    }, 700);
  }

  function appendChatMessage(text, sender) {
    const msg = document.createElement('div');
    msg.className = `chat-message ${sender}-message animate-fade-in`;
    msg.innerHTML = `<p>${text}</p>`;
    dom.aiChatHistory.appendChild(msg);
    
    // Auto scroll chat history to bottom
    dom.aiChatHistory.scrollTop = dom.aiChatHistory.scrollHeight;
  }

  function showBotTypingIndicator() {
    const msg = document.createElement('div');
    msg.className = 'chat-message bot-message typing-indicator animate-pulse';
    msg.innerHTML = `
      <div style="display:flex; gap:3px;">
        <span style="width:6px; height:6px; background-color:var(--slate-500); border-radius:50%; display:inline-block; animation: typing-dots 1s infinite 0.1s;"></span>
        <span style="width:6px; height:6px; background-color:var(--slate-500); border-radius:50%; display:inline-block; animation: typing-dots 1s infinite 0.2s;"></span>
        <span style="width:6px; height:6px; background-color:var(--slate-500); border-radius:50%; display:inline-block; animation: typing-dots 1s infinite 0.3s;"></span>
      </div>
    `;
    dom.aiChatHistory.appendChild(msg);
    dom.aiChatHistory.scrollTop = dom.aiChatHistory.scrollHeight;
    return msg;
  }

  // CSS keyframe mock injection for typing dots
  const styleSheet = document.createElement("style");
  styleSheet.type = "text/css";
  styleSheet.innerText = `
    @keyframes typing-dots {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-4px); }
    }
  `;
  document.head.appendChild(styleSheet);

  // ================= ADMIN VIEW LOGIC =================
  function updateAdminMetrics() {
    if (dom.kpiWau) dom.kpiWau.textContent = state.metrics.wau.toLocaleString();
    if (dom.kpiRegistrations) dom.kpiRegistrations.textContent = state.metrics.rsvps.toLocaleString();
    if (dom.kpiQueries) dom.kpiQueries.textContent = state.metrics.queries.toLocaleString();
    if (dom.kpiFerpa) dom.kpiFerpa.textContent = `${state.metrics.ferpa}%`;
  }

  dom.resetDatabaseBtn.addEventListener('click', () => {
    // Reset state values
    state.registeredEvents = [
      { id: 1, title: "Fall Career Fair 2026", date: "Aug 5, 2026", location: "Student Union Hall A", category: "Career" },
      { id: 2, title: "AI in Project Management", date: "Aug 12, 2026", location: "Science Center Room 102", category: "Academic" }
    ];
    state.appointments = [
      { id: 101, advisor: "Prof. Helen Davis", role: "Academic Advisor", date: "2026-08-03", time: "2:00 PM", location: "Advising Building R12" },
      { id: 102, advisor: "Sarah Jenkins", role: "Career Counselor", date: "2026-08-06", time: "10:00 AM", location: "Career Services Suite B" }
    ];
    state.eventsCatalog.forEach(e => {
      if (e.id === 1) e.seatsLeft = 15;
      if (e.id === 2) e.seatsLeft = 8;
      if (e.id === 3) e.seatsLeft = 45;
      if (e.id === 4) e.seatsLeft = 120;
      if (e.id === 5) e.seatsLeft = 2;
      if (e.id === 6) e.seatsLeft = 0;
    });

    state.metrics = {
      wau: 1250,
      rsvps: 480,
      queries: 890,
      ferpa: 100
    };

    renderDashboard();
    renderEventsCatalog();
    initScheduler();
    updateAdminMetrics();
    showToast("Simulation database restored to defaults.", "warning");
  });
});
