/* CampusConnect Core Javascript Controller */

document.addEventListener('DOMContentLoaded', () => {

  // ================= STATE MANAGEMENT =================
  const state = {
    currentUser: {
      username: '',
      name: '',
      role: '', // 'student' or 'admin'
      avatar: ''
    },
    
    // Seeded data that gets synchronized to LocalStorage
    registeredEvents: [],
    appointments: [],
    enrolledClasses: [],
    waitlistedClasses: [], // New waitlist tracking array
    joinedClubs: [],
    
    // Static catalogs
    eventsCatalog: [
      { id: 1, title: "Fall Career Fair 2026", date: "Aug 5, 2026", time: "10:00 AM - 3:00 PM", location: "Student Union Hall A", category: "Career", seatsLeft: 15, maxSeats: 100, speaker: "Various Employers" },
      { id: 2, title: "AI in Project Management", date: "Aug 12, 2026", time: "2:00 PM - 3:30 PM", location: "Science Center Room 102", category: "Academic", seatsLeft: 8, maxSeats: 50, speaker: "Dr. Susan Walker" },
      { id: 3, title: "Welcome Club Social", date: "Aug 1, 2026", time: "6:00 PM - 8:00 PM", location: "Campus Quad", category: "Social", seatsLeft: 45, maxSeats: 200, speaker: "Student Clubs Board" },
      { id: 4, title: "Campus Run/Walk 5K", date: "Aug 8, 2026", time: "8:00 AM - 10:00 AM", location: "Athletic Field", category: "Sports", seatsLeft: 120, maxSeats: 300, speaker: "BTU Athletics" },
      { id: 5, title: "Python Programming Boot Camp", date: "Aug 10, 2026", time: "9:00 AM - 12:00 PM", location: "Engineering Lab 3", category: "Academic", seatsLeft: 2, maxSeats: 20, speaker: "Kevin Wong" },
      { id: 6, title: "Resume Writing Workshop", date: "Aug 14, 2026", time: "1:00 PM - 2:30 PM", location: "Career Services Suite B", category: "Career", seatsLeft: 0, maxSeats: 30, speaker: "Sarah Jenkins" }
    ],

    classesCatalog: [
      { code: "CS101", title: "Introduction to Computer Science", credits: 3, instructor: "Prof. Alan Turing", schedule: "Mon/Wed 10:00 AM", seatsLeft: 12, maxSeats: 30, department: "CS" },
      { code: "BUS200", title: "Principles of Management", credits: 3, instructor: "Prof. David Chen", schedule: "Tue/Thu 1:00 PM", seatsLeft: 25, maxSeats: 40, department: "BUS" },
      { code: "DATA301", title: "Introduction to Data Analytics", credits: 4, instructor: "Prof. Grace Hopper", schedule: "Wed/Fri 11:00 AM", seatsLeft: 0, maxSeats: 25, department: "DATA" }, // Full class for waitlist testing
      { code: "CS202", title: "Data Structures & Algorithms", credits: 3, instructor: "Prof. Helen Davis", schedule: "Mon/Wed 10:00 AM", seatsLeft: 15, maxSeats: 30, department: "CS" }, // Schedule conflict with CS101
      { code: "BUS302", title: "Financial Accounting", credits: 3, instructor: "Prof. Sarah Jenkins", schedule: "Tue/Thu 9:00 AM", seatsLeft: 18, maxSeats: 35, department: "BUS" },
      { code: "CS405", title: "Advanced Software Engineering", credits: 4, instructor: "Prof. Alan Turing", schedule: "Mon/Wed 2:00 PM", seatsLeft: 10, maxSeats: 25, department: "CS" },
      { code: "BUS450", title: "Strategic Corporate Leadership", credits: 3, instructor: "Prof. David Chen", schedule: "Fri 1:00 PM", seatsLeft: 14, maxSeats: 30, department: "BUS" }
    ],

    clubsCatalog: [
      { name: "Robotics Club", category: "Technology", members: 42, description: "Building autonomous aerial drone systems and arm mechanisms for local battles." },
      { name: "Chess Club", category: "Social", members: 28, description: "Open play evenings and championship rank brackets for novice and grandmasters alike." },
      { name: "Finance Society", category: "Academic", members: 65, description: "Networking circles, resume revisions, and simulated case studies for financial careers." },
      { name: "Outdoor Adventure Club", category: "Social", members: 110, description: "Weekend hiking treks, camping under the stars, and mountain climbing expeditions." },
      { name: "Creative Writing Guild", category: "Academic", members: 19, description: "Weekly sharing circles, peer critique review blocks, and publishing guidance." }
    ],

    // Calendar Availability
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

    // Administrative KPI Values (Guaranteed valid numerical metrics to prevent undefined% bug)
    metrics: {
      activeStudents: 1420,
      attendanceRate: 94.2,
      utilizationRate: 88.5,
      slaUptime: 99.9,
      projectRoi: 142.5,
      studentSat: 94.8,
      cpuUsage: 24,
      memoryUsage: 48,
      apiConnections: 12,
      aiQueries: 890
    },

    // Burndown sprint values
    burndownData: [
      { sprint: "Sprint 1", remaining: 80, budget: 1200 },
      { sprint: "Sprint 2", remaining: 55, budget: 2400 },
      { sprint: "Sprint 3", remaining: 30, budget: 3500 },
      { sprint: "Sprint 4", remaining: 5, budget: 4200 }
    ],

    // IT System logs
    systemLogs: [
      { timestamp: "2026-08-01 12:14:02", level: "INFO", message: "SSO Gateway handshake completed for emily.chen@bluesky.edu." },
      { timestamp: "2026-08-01 12:15:33", level: "INFO", message: "Class registration sync: CS101 enrollment successful." },
      { timestamp: "2026-08-01 12:18:11", level: "WARN", message: "API connection limit reached for Career Gateway. Queue active." },
      { timestamp: "2026-08-01 12:20:45", level: "ERROR", message: "Failed connection to legacy Advising Portal database (Timeout)." },
      { timestamp: "2026-08-01 12:21:02", level: "INFO", message: "Fallback mock dataset activated for legacy portal systems." },
      { timestamp: "2026-08-01 12:24:50", level: "INFO", message: "FERPA audit log file synchronized to Priya Patel's console." }
    ],

    // Audit logs
    auditLogs: [
      { timestamp: "2026-08-01 12:14:05", user: "Emily Chen (Student)", action: "Access Advisor Calendar", resource: "Advising Records", status: "Compliant" },
      { timestamp: "2026-08-01 12:15:35", user: "Emily Chen (Student)", action: "Register CS101", resource: "Student Enrollments", status: "Compliant" },
      { timestamp: "2026-08-01 12:19:22", user: "Kevin Wong (IT Director)", action: "Backup Registry Database", resource: "System Databases", status: "Compliant" },
      { timestamp: "2026-08-01 12:24:51", user: "Priya Patel (Security)", action: "Verify SSL Certificate", resource: "Network Firewall", status: "Compliant" }
    ],

    // IT PII Audit logs for AI Security Monitor
    piiAuditLogs: [
      { timestamp: "2026-08-01 12:14:02", user: "EC-9843 (Emily)", query: "Who is my advisor?", action: "Anonymized student email and ID locally", leakBlocked: "Yes (Blocked email upload)" },
      { timestamp: "2026-08-01 12:15:33", user: "EC-9843 (Emily)", query: "Register CS101 course schedule", action: "Matched locally to course catalog", leakBlocked: "Yes (Blocked student ID)" },
      { timestamp: "2026-08-01 12:19:10", user: "adv-1 (Helen Davis)", query: "Check advisor appointments list", action: "Masked all student record identifiers", leakBlocked: "Yes (Blocked PII upload)" },
      { timestamp: "2026-08-01 12:22:05", user: "EC-9843 (Emily)", query: "When is my tuition payment due?", action: "Evaluated billing policy locally", leakBlocked: "Yes (Blocked bank details)" }
    ],

    tempBooking: null
  };

  // Preset personas
  const personas = {
    emily: { username: 'emily.chen@bluesky.edu', name: 'Emily Chen', role: 'Student', avatar: 'EC', alert: 'Reminder: Academic Advisor Meeting Tomorrow at 2:00 PM (Prof. Helen Davis)' },
    susan: { username: 'susan.walker@bluesky.edu', name: 'Dr. Susan Walker', role: 'VP Student Affairs', avatar: 'SW', alert: 'Notice: Board of Trustees Meeting in 14 Days. Review CampusConnect visuals.' },
    david: { username: 'david.chen@bluesky.edu', name: 'David Chen', role: 'Chief Financial Officer', avatar: 'DC', alert: 'Budget Check: Project costs strictly at $3,500 against $5,000 baseline cap.' },
    itsec: { username: 'wong.patel@bluesky.edu', name: 'K. Wong & P. Patel', role: 'IT & Security Officers', avatar: 'KP', alert: 'FERPA Shield: Active. All database integrations are fully simulated locally.' }
  };

  // Chatbot policy & rules database
  const chatbotBrain = {
    "when does class registration start?": "Fall 2026 Class Registration begins on August 10, 2026. You can register via the 'Class Register' tab!",
    "add drop deadline?": "The Add/Drop deadline for Fall 2026 is September 4, 2026.",
    "tuition due date?": "Tuition payments are due by August 17, 2026. Contact the CFO office for financial aid options.",
    "library hours?": "Main Library is open Mon-Fri 7AM-10PM, Sat-Sun 9AM-6PM.",
    "campus shuttle schedule?": "🚌 The campus shuttle runs every 15 minutes between the Main Campus, North Dorms, and Science Center from 6:00 AM to 11:30 PM daily.",
    
    "registration rules": "Fall 2026 Enrollment Rules: Students are limited to a maximum of 18 credits per semester. Prerequisite courses must be completed with a C- or better before enrolling. Academic Advisor approval is required for credit overloads up to 21 credits.",
    "credit limit": "The maximum enrollment limit is 18 credits per semester. Overloads up to 21 credits require a signature from your Academic Advisor.",
    "max credit": "The maximum enrollment limit is 18 credits per semester. Overloads up to 21 credits require a signature from your Academic Advisor.",
    "prerequisite": "Prerequisite constraints check: All student records are checked before registration. Prerequisite courses must be completed with a grade of C- or higher to enroll.",
    "prerequisites": "Prerequisite constraints check: All student records are checked before registration. Prerequisite courses must be completed with a grade of C- or higher to enroll.",

    "refund policy": "Refund Policy: Drops completed before Sept 4, 2026 receive a 100% refund. Drops completed between Sept 5 and Sept 18 receive a 50% refund. No refunds are issued for withdrawals after September 18, 2026.",
    "refund": "Refund Policy: Drops completed before Sept 4, 2026 receive a 100% refund. Drops completed between Sept 5 and Sept 18 receive a 50% refund. No refunds are issued for withdrawals after September 18, 2026.",
    "withdrawal": "Class Withdrawal Procedures: To drop a class, select 'Drop' in the 'Class Register' tab. Drops after Sept 4 are recorded as official withdrawals, require Academic Advisor signature approval, and result in a 'W' grade on transcripts.",
    "drop class": "Class Withdrawal Procedures: To drop a class, select 'Drop' in the 'Class Register' tab. Drops after Sept 4 are recorded as official withdrawals, require Academic Advisor signature approval, and result in a 'W' grade on transcripts.",
    "drop procedures": "Class Withdrawal Procedures: To drop a class, select 'Drop' in the 'Class Register' tab. Drops after Sept 4 are recorded as official withdrawals, require Academic Advisor signature approval, and result in a 'W' grade on transcripts.",
    "last enrollment date": "The last day to register or add classes for the Fall 2026 semester is August 28, 2026 (the end of the first week of classes).",
    "last date to enroll": "The last day to register or add classes for the Fall 2026 semester is August 28, 2026 (the end of the first week of classes).",

    "ferpa": "🔒 FERPA Shield: CampusConnect operates entirely on mock datasets. No actual student Personally Identifiable Information (PII) is transferred over the network, ensuring 100% compliance with Priya Patel's security guidelines.",
    "budget": "💰 Budget Ledger: CFO David Chen's cost-cap of $5,000 is perfectly met. Our client-side SPA structure incurs $0 in hosting or database subscription costs. Total dev costs stand at $3,500.",
    "board": "📆 Trustees Deadline: The presentation is scheduled for August 15. The demo includes functional Student Login, Class/Event RSVP, Scheduling, and AI Chatbot simulation.",
    "susan": "🎓 VP Susan Walker's primary objective is ensuring a stellar user experience. This high-fidelity UI features custom HSL color-styling, responsive cards, and clean typography."
  };

  // ================= TOAST NOTIFICATION UTILITIES =================
  function showToast(message, type = 'info') {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    
    let icon = `
      <svg class="w-5 h-5 text-blue-800 flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <circle cx="12" cy="12" r="10" /><line x1="12" y1="16" x2="12" y2="12" /><line x1="12" y1="8" x2="12.01" y2="8" />
      </svg>
    `;
    if (type === 'success') {
      icon = `
        <svg class="w-5 h-5 text-emerald-600 flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <polyline points="20 6 9 17 4 12" />
        </svg>
      `;
    } else if (type === 'warning') {
      icon = `
        <svg class="w-5 h-5 text-red-600 flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/>
          <line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>
        </svg>
      `;
    }

    toast.innerHTML = `
      ${icon}
      <div class="text-xs font-semibold text-slate-700 flex-1 leading-normal">${message}</div>
      <button class="text-slate-400 hover:text-slate-650 text-base font-bold outline-none">&times;</button>
    `;

    container.appendChild(toast);
    
    setTimeout(() => {
      toast.classList.add('show');
    }, 10);

    const dismiss = () => {
      toast.classList.remove('show');
      toast.addEventListener('transitionend', () => toast.remove());
    };

    const timer = setTimeout(dismiss, 4000);

    toast.querySelector('button').addEventListener('click', () => {
      clearTimeout(timer);
      dismiss();
    });
  }

  // ================= LOCALSTORAGE PERSISTENCE =================
  function loadState() {
    // 1. Authenticated session check
    if (localStorage.getItem('cc_logged_in') !== 'true') {
      window.location.href = 'login.html';
      return;
    }

    // 2. Load active role
    const activePersonaKey = localStorage.getItem('cc_persona') || 'emily';
    const p = personas[activePersonaKey] || personas.emily;
    state.currentUser = {
      username: p.username,
      name: p.name,
      role: activePersonaKey === 'emily' ? 'student' : 'admin',
      avatar: p.avatar,
      key: activePersonaKey
    };

    // 3. Load registered events
    const savedEvents = localStorage.getItem('cc_registered_events');
    if (savedEvents) {
      state.registeredEvents = JSON.parse(savedEvents);
    } else {
      state.registeredEvents = [
        { id: 1, title: "Fall Career Fair 2026", date: "Aug 5, 2026", location: "Student Union Hall A", category: "Career" },
        { id: 2, title: "AI in Project Management", date: "Aug 12, 2026", location: "Science Center Room 102", category: "Academic" }
      ];
      saveState();
    }

    // 4. Load appointments
    const savedAppts = localStorage.getItem('cc_appointments');
    if (savedAppts) {
      state.appointments = JSON.parse(savedAppts);
    } else {
      state.appointments = [
        { id: 101, advisor: "Prof. Helen Davis", role: "Academic Advisor", date: "2026-08-03", time: "2:00 PM", location: "Advising Building R12" },
        { id: 102, advisor: "Sarah Jenkins", role: "Career Counselor", date: "2026-08-06", time: "10:00 AM", location: "Career Services Suite B" }
      ];
      saveState();
    }

    // 5. Load classes & waitlists
    const savedClasses = localStorage.getItem('cc_enrolled_classes');
    state.enrolledClasses = savedClasses ? JSON.parse(savedClasses) : [];

    const savedWaitlist = localStorage.getItem('cc_waitlisted_classes');
    state.waitlistedClasses = savedWaitlist ? JSON.parse(savedWaitlist) : [];

    // 6. Load clubs
    const savedClubs = localStorage.getItem('cc_joined_clubs');
    state.joinedClubs = savedClubs ? JSON.parse(savedClubs) : [];

    // 7. Load custom parsed metrics (Prevent undefined% bug by merging with default metric keys)
    const savedMetrics = localStorage.getItem('cc_metrics');
    if (savedMetrics) {
      try {
        state.metrics = Object.assign({
          activeStudents: 1420,
          attendanceRate: 94.2,
          utilizationRate: 88.5,
          slaUptime: 99.9,
          projectRoi: 142.5,
          studentSat: 94.8,
          cpuUsage: 24,
          memoryUsage: 48,
          apiConnections: 12,
          aiQueries: 890
        }, JSON.parse(savedMetrics));
      } catch(e) {
        console.error("Metrics parse fallback", e);
      }
    }

    const savedBurndown = localStorage.getItem('cc_burndown');
    if (savedBurndown) {
      state.burndownData = JSON.parse(savedBurndown);
    }

    // Initialize UI Elements
    updatePersonaHeaderUI(activePersonaKey);
    renderDashboard();
    renderClasses();
    renderEventsCatalog();
    initScheduler();
    renderClubs();
  }

  function saveState() {
    localStorage.setItem('cc_registered_events', JSON.stringify(state.registeredEvents));
    localStorage.setItem('cc_appointments', JSON.stringify(state.appointments));
    localStorage.setItem('cc_enrolled_classes', JSON.stringify(state.enrolledClasses));
    localStorage.setItem('cc_waitlisted_classes', JSON.stringify(state.waitlistedClasses));
    localStorage.setItem('cc_joined_clubs', JSON.stringify(state.joinedClubs));
    localStorage.setItem('cc_metrics', JSON.stringify(state.metrics));
    localStorage.setItem('cc_burndown', JSON.stringify(state.burndownData));
  }

  // ================= HELPER UTILITIES: CREDITS & CONFLICTS =================

  // 1. Total Enrolled Credits Calculator
  function getTotalEnrolledCredits() {
    return state.enrolledClasses.reduce((sum, code) => {
      const cls = state.classesCatalog.find(c => c.code === code);
      return sum + (cls ? cls.credits : 0);
    }, 0);
  }

  // 2. Schedule Parser & Conflict Detector
  function parseSchedule(scheduleStr) {
    if (!scheduleStr) return { days: [], time: '' };
    const parts = scheduleStr.trim().split(' ');
    if (parts.length < 2) return { days: [], time: '' };
    const days = parts[0].split('/'); // e.g. ["Mon", "Wed"]
    const time = parts.slice(1).join(' '); // e.g. "10:00 AM"
    return { days, time };
  }

  function checkScheduleConflict(targetCode) {
    const targetCourse = state.classesCatalog.find(c => c.code === targetCode);
    if (!targetCourse) return null;
    const targetSched = parseSchedule(targetCourse.schedule);

    for (let code of state.enrolledClasses) {
      if (code === targetCode) continue;
      const enrolledCourse = state.classesCatalog.find(c => c.code === code);
      if (!enrolledCourse) continue;
      const enrolledSched = parseSchedule(enrolledCourse.schedule);

      // Check if days overlap AND time matches
      const dayOverlap = targetSched.days.some(d => enrolledSched.days.includes(d));
      if (dayOverlap && targetSched.time === enrolledSched.time) {
        return enrolledCourse; // Return conflicting enrolled course object
      }
    }
    return null;
  }

  // ================= PERSONA SELECTION CONTROL =================
  const dropdownTrigger = document.getElementById('persona-trigger');
  const dropdownMenu = document.getElementById('persona-dropdown-menu');

  if (dropdownTrigger && dropdownMenu) {
    dropdownTrigger.addEventListener('click', (e) => {
      e.stopPropagation();
      dropdownMenu.classList.toggle('hidden');
    });

    document.addEventListener('click', () => {
      dropdownMenu.classList.add('hidden');
    });

    dropdownMenu.querySelectorAll('button').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const pKey = btn.getAttribute('data-persona');
        localStorage.setItem('cc_persona', pKey);
        dropdownMenu.classList.add('hidden');
        
        loadState();
        showToast(`Switched view to simulated role: ${personas[pKey].name}`, "success");
      });
    });
  }

  function updatePersonaHeaderUI(pKey) {
    const p = personas[pKey];
    if (!p) return;

    document.getElementById('header-avatar').textContent = p.avatar;
    document.getElementById('header-persona-name').textContent = p.name;
    document.getElementById('header-persona-role').textContent = p.role;
    
    const studentTabs = document.querySelectorAll('.student-only');
    const adminTab = document.getElementById('nav-admin');

    if (pKey === 'emily') {
      studentTabs.forEach(tab => tab.classList.remove('hidden'));
      if (adminTab) adminTab.classList.add('hidden');
      
      document.getElementById('student-dashboard-content').classList.remove('hidden');
      document.getElementById('admin-dashboard-fallback').classList.add('hidden');
    } else {
      studentTabs.forEach(tab => tab.classList.add('hidden'));
      if (adminTab) {
        adminTab.classList.remove('hidden');
        adminTab.classList.add('flex');
      }

      document.getElementById('student-dashboard-content').classList.add('hidden');
      document.getElementById('admin-dashboard-fallback').classList.remove('hidden');

      renderAdminDashboardInContainer('admin-dashboard-fallback', pKey);
    }

    renderAdminDashboardInContainer('admin-view-dispatcher', pKey);
  }

  // ================= TAB MANAGEMENT =================
  const tabs = document.querySelectorAll('.nav-tab');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const target = tab.getAttribute('data-target');
      switchTab(target);
    });
  });

  window.switchTab = function(viewId) {
    tabs.forEach(t => {
      if (t.getAttribute('data-target') === viewId) {
        t.classList.add('bg-navy-800', 'text-white');
        t.classList.remove('text-blue-100');
      } else {
        t.classList.remove('bg-navy-800', 'text-white');
        t.classList.add('text-blue-100');
      }
    });

    document.querySelectorAll('.view-panel').forEach(p => {
      if (p.id === viewId) {
        p.classList.remove('hidden');
        p.classList.add('block');
      } else {
        p.classList.add('hidden');
        p.classList.remove('block');
      }
    });
  };

  // Close Banner Button
  const dismissAlertBtn = document.getElementById('dismiss-alert-btn');
  if (dismissAlertBtn) {
    dismissAlertBtn.addEventListener('click', () => {
      document.getElementById('dashboard-advisor-alert').classList.add('hidden');
      document.getElementById('dashboard-advisor-alert').classList.remove('flex');
    });
  }

  // ================= VIEW: STUDENT DASHBOARD RENDERING =================
  function renderDashboard() {
    // 1. Appointments list
    const apptContainer = document.getElementById('dash-appointments-list');
    document.getElementById('badge-appt-count').textContent = `${state.appointments.length} Active`;
    
    if (state.appointments.length === 0) {
      apptContainer.innerHTML = `
        <div class="text-center py-6 text-slate-400 text-xs font-semibold">
          No scheduled appointments.
        </div>
      `;
    } else {
      apptContainer.innerHTML = state.appointments.map(appt => `
        <div class="bg-slate-50 border border-slate-200 rounded-xl p-4 flex flex-col gap-3">
          <div class="flex justify-between items-start">
            <div>
              <h4 class="font-bold text-slate-800 text-sm">${appt.advisor}</h4>
              <p class="text-xs text-slate-500">${appt.role}</p>
            </div>
            <span class="bg-emerald-50 text-emerald-600 border border-emerald-200 text-[10px] px-2 py-0.5 rounded font-bold uppercase tracking-wider">Confirmed</span>
          </div>
          <div class="grid grid-cols-2 gap-2 text-xs text-slate-500">
            <div class="flex items-center gap-1.5">
              <span>📅</span> <span>${appt.date}</span>
            </div>
            <div class="flex items-center gap-1.5">
              <span>🕒</span> <span>${appt.time}</span>
            </div>
            <div class="flex items-center gap-1.5 col-span-2">
              <span>📍</span> <span>${appt.location}</span>
            </div>
          </div>
          <div class="flex justify-end gap-2 border-t border-slate-200/60 pt-3">
            <button class="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-lg text-[10px] font-bold" onclick="rescheduleAppointment(${appt.id})">Reschedule</button>
            <button class="px-3 py-1.5 bg-red-50 hover:bg-red-100 text-red-600 rounded-lg text-[10px] font-bold" onclick="cancelAppointment(${appt.id})">Cancel</button>
          </div>
        </div>
      `).join('');
    }

    // 2. Registered Events list
    const eventContainer = document.getElementById('dash-events-list');
    document.getElementById('badge-events-count').textContent = `${state.registeredEvents.length} RSVPs`;

    if (state.registeredEvents.length === 0) {
      eventContainer.innerHTML = `
        <div class="text-center py-6 text-slate-400 text-xs font-semibold">
          No registered events.
        </div>
      `;
    } else {
      eventContainer.innerHTML = state.registeredEvents.map(evt => `
        <div class="bg-slate-50 border border-slate-200 rounded-xl p-4 flex flex-col justify-between">
          <div class="flex justify-between items-center mb-2">
            <h4 class="font-bold text-slate-800 text-sm">${evt.title}</h4>
            <span class="bg-blue-50 text-blue-600 text-[9px] px-2 py-0.5 rounded font-bold">${evt.category}</span>
          </div>
          <div class="text-xs text-slate-500 space-y-1">
            <div>📅 Date: ${evt.date}</div>
            <div>📍 Location: ${evt.location}</div>
          </div>
          <div class="flex justify-end mt-3 border-t border-slate-200/60 pt-2.5">
            <button class="text-red-500 hover:text-red-700 text-[10px] font-bold" onclick="cancelRSVP(${evt.id})">Cancel RSVP</button>
          </div>
        </div>
      `).join('');
    }

    // 3. Enrolled Classes list (Divided into Enrolled vs Waitlisted)
    const classContainer = document.getElementById('dash-schedule-list');
    const totalCount = state.enrolledClasses.length + state.waitlistedClasses.length;
    document.getElementById('badge-class-count').textContent = `${state.enrolledClasses.length} Enrolled, ${state.waitlistedClasses.length} Waitlist`;

    if (totalCount === 0) {
      classContainer.innerHTML = `
        <div class="text-center py-6 text-slate-400 text-xs font-semibold bg-slate-50 rounded-xl border border-slate-200">
          Not enrolled in any classes yet. Click "Class Register" tab to enroll.
        </div>
      `;
    } else {
      let html = '';

      // Enrolled Section
      if (state.enrolledClasses.length > 0) {
        html += `<div class="text-[11px] font-extrabold uppercase tracking-wider text-slate-400 mb-1">Enrolled Courses</div>`;
        html += state.enrolledClasses.map(code => {
          const cls = state.classesCatalog.find(c => c.code === code);
          if (!cls) return '';
          return `
            <div class="bg-slate-50 border border-slate-200 rounded-xl p-3 flex justify-between items-center">
              <div>
                <span class="font-bold text-xs bg-navy-900 text-white px-2 py-0.5 rounded mr-2 font-mono">${cls.code}</span>
                <strong class="text-xs text-slate-800">${cls.title}</strong>
                <div class="text-[10px] text-slate-500 mt-0.5">${cls.schedule} | Instructor: ${cls.instructor} (${cls.credits} Credits)</div>
              </div>
              <button class="text-red-500 hover:text-red-700 text-[10px] font-bold" onclick="dropClass('${cls.code}')">Drop</button>
            </div>
          `;
        }).join('');
      }

      // Waitlisted Section
      if (state.waitlistedClasses.length > 0) {
        html += `<div class="text-[11px] font-extrabold uppercase tracking-wider text-amber-600 mt-3 mb-1">Waitlisted Courses</div>`;
        html += state.waitlistedClasses.map(code => {
          const cls = state.classesCatalog.find(c => c.code === code);
          if (!cls) return '';
          return `
            <div class="bg-amber-50/60 border border-amber-200 rounded-xl p-3 flex justify-between items-center">
              <div>
                <span class="font-bold text-xs bg-amber-500 text-white px-2 py-0.5 rounded mr-2 font-mono">${cls.code}</span>
                <strong class="text-xs text-slate-800">${cls.title}</strong>
                <div class="text-[10px] text-amber-700 mt-0.5">${cls.schedule} | Pos #1 on Waitlist</div>
              </div>
              <button class="text-amber-700 hover:text-amber-900 text-[10px] font-bold" onclick="toggleEnroll('${cls.code}')">Leave Waitlist</button>
            </div>
          `;
        }).join('');
      }

      classContainer.innerHTML = html;
    }

    // 4. Joined Clubs list
    const clubContainer = document.getElementById('dash-clubs-list');
    document.getElementById('badge-club-count').textContent = `${state.joinedClubs.length} Clubs`;

    if (state.joinedClubs.length === 0) {
      clubContainer.innerHTML = `
        <div class="text-center py-6 text-slate-400 text-xs font-semibold bg-slate-50 rounded-xl border border-slate-200">
          You haven't joined any clubs. Click "Club Browser" tab to browse.
        </div>
      `;
    } else {
      clubContainer.innerHTML = state.joinedClubs.map(name => {
        const club = state.clubsCatalog.find(c => c.name === name);
        if (!club) return '';
        return `
          <div class="bg-slate-50 border border-slate-200 rounded-xl p-3 flex justify-between items-center">
            <div>
              <strong class="text-xs text-slate-800">${club.name}</strong>
              <span class="text-[10px] bg-slate-200/80 text-slate-500 px-1.5 py-0.5 rounded ml-2">${club.category}</span>
            </div>
            <button class="text-red-500 hover:text-red-700 text-[10px] font-bold" onclick="leaveClub('${club.name}')">Leave</button>
          </div>
        `;
      }).join('');
    }

    renderClassScheduleQuicklist();
  }

  // Dashboard Callbacks
  window.cancelAppointment = function(id) {
    state.appointments = state.appointments.filter(a => a.id !== id);
    saveState();
    renderDashboard();
    showToast("Advisor consultation cancelled successfully.", "warning");
  };

  window.rescheduleAppointment = function(id) {
    showToast("Redirecting to Calendar Grid. Pick an alternate time slot.", "info");
    switchTab('view-scheduler');
  };

  window.cancelRSVP = function(id) {
    state.registeredEvents = state.registeredEvents.filter(e => e.id !== id);
    const evt = state.eventsCatalog.find(e => e.id === id);
    if (evt) evt.seatsLeft++;
    
    saveState();
    renderDashboard();
    renderEventsCatalog();
    showToast("RSVP registration cancelled.", "warning");
  };

  // ================= VIEW: CLASS REGISTER =================
  const classSearch = document.getElementById('class-search');
  if (classSearch) {
    classSearch.addEventListener('input', renderClasses);
  }

  const classFilterBtns = document.querySelectorAll('.class-filter-btn');
  classFilterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      classFilterBtns.forEach(b => b.classList.remove('bg-navy-900', 'text-white', 'active'));
      classFilterBtns.forEach(b => b.classList.add('bg-slate-100', 'text-slate-600'));
      
      btn.classList.add('bg-navy-900', 'text-white', 'active');
      btn.classList.remove('bg-slate-100', 'text-slate-600');
      
      renderClasses();
    });
  });

  function renderClasses() {
    const searchVal = classSearch ? classSearch.value.toLowerCase() : '';
    const activeBtn = document.querySelector('.class-filter-btn.active');
    const deptFilter = activeBtn ? activeBtn.getAttribute('data-dept') : 'all';

    const container = document.getElementById('classes-catalog-grid');
    if (!container) return;

    // Update Credit Limit Status Banner
    const totalCredits = getTotalEnrolledCredits();
    const creditBadge = document.getElementById('credit-limit-badge');
    const creditBar = document.getElementById('credit-progress-bar');
    
    if (creditBadge) {
      creditBadge.textContent = `${totalCredits} / 18 Credits`;
      if (totalCredits > 18) {
        creditBadge.className = "bg-red-600 text-white text-xs font-extrabold px-3 py-1.5 rounded-full font-mono shadow-sm animate-pulse";
      } else if (totalCredits >= 15) {
        creditBadge.className = "bg-amber-500 text-white text-xs font-extrabold px-3 py-1.5 rounded-full font-mono shadow-sm";
      } else {
        creditBadge.className = "bg-navy-900 text-white text-xs font-extrabold px-3 py-1.5 rounded-full font-mono shadow-sm";
      }
    }

    if (creditBar) {
      const pct = Math.min((totalCredits / 18) * 100, 100);
      creditBar.style.width = `${pct}%`;
      if (totalCredits > 18) {
        creditBar.className = "bg-red-600 h-full rounded-full transition-all duration-300";
      } else if (totalCredits >= 15) {
        creditBar.className = "bg-amber-500 h-full rounded-full transition-all duration-300";
      } else {
        creditBar.className = "bg-navy-900 h-full rounded-full transition-all duration-300";
      }
    }

    const filtered = state.classesCatalog.filter(c => {
      const matchSearch = c.code.toLowerCase().includes(searchVal) || 
                          c.title.toLowerCase().includes(searchVal) ||
                          c.instructor.toLowerCase().includes(searchVal);
      const matchDept = deptFilter === 'all' || c.department === deptFilter;
      return matchSearch && matchDept;
    });

    if (filtered.length === 0) {
      container.innerHTML = `
        <div class="col-span-full bg-white border border-slate-200 rounded-xl p-8 text-center text-slate-400 text-sm">
          No courses match search criteria.
        </div>
      `;
      return;
    }

    container.innerHTML = filtered.map(cls => {
      const isEnrolled = state.enrolledClasses.includes(cls.code);
      const isWaitlisted = state.waitlistedClasses.includes(cls.code);
      const conflictingCourse = checkScheduleConflict(cls.code);
      const isFull = cls.seatsLeft === 0;

      let btnText = "Register Class";
      let btnClass = "bg-navy-900 hover:bg-navy-800 text-white";
      let statusBadge = `<span class="bg-blue-50 text-navy-900 text-[10px] font-bold px-2 py-0.5 rounded">Open Seat</span>`;

      if (isEnrolled) {
        btnText = "✓ Enrolled (Click to Drop)";
        btnClass = "bg-emerald-600 hover:bg-emerald-700 text-white font-bold";
        statusBadge = `<span class="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2 py-0.5 rounded">Enrolled</span>`;
      } else if (isWaitlisted) {
        btnText = "Waitlisted (Pos #1) - Leave";
        btnClass = "bg-amber-500 hover:bg-amber-600 text-white font-bold";
        statusBadge = `<span class="bg-amber-100 text-amber-800 text-[10px] font-bold px-2 py-0.5 rounded">Waitlisted</span>`;
      } else if (conflictingCourse) {
        btnText = `⚠️ Conflict with ${conflictingCourse.code}`;
        btnClass = "bg-red-50 hover:bg-red-100 text-red-700 border border-red-300 font-bold";
        statusBadge = `<span class="bg-red-100 text-red-800 text-[10px] font-bold px-2 py-0.5 rounded">Schedule Conflict</span>`;
      } else if (isFull) {
        btnText = "Join Waitlist";
        btnClass = "bg-blue-600 hover:bg-blue-700 text-white font-bold";
        statusBadge = `<span class="bg-slate-200 text-slate-700 text-[10px] font-bold px-2 py-0.5 rounded">Class Full</span>`;
      }

      return `
        <div class="bg-white border border-slate-200 rounded-xl p-5 shadow-sm flex flex-col justify-between hover:shadow-md transition">
          <div>
            <div class="flex justify-between items-start mb-3">
              <span class="bg-blue-50 text-navy-900 text-xs font-bold font-mono px-2 py-0.5 rounded">${cls.code}</span>
              ${statusBadge}
            </div>
            <h3 class="font-extrabold text-slate-800 text-sm mb-1">${cls.title}</h3>
            <p class="text-xs text-slate-400 mb-4">Instructor: ${cls.instructor} | ${cls.credits} Credits</p>
            <div class="border-t border-slate-100 pt-3 space-y-1.5 text-xs text-slate-500 mb-4">
              <div class="flex items-center gap-1.5">📅 ${cls.schedule}</div>
              <div class="flex items-center gap-1.5">🪑 ${cls.seatsLeft} / ${cls.maxSeats} Seats remaining</div>
            </div>
          </div>
          <button class="w-full py-2 rounded-lg font-bold text-xs transition duration-150 ${btnClass}" onclick="toggleEnroll('${cls.code}')">
            ${btnText}
          </button>
        </div>
      `;
    }).join('');

    renderClassScheduleQuicklist();
  }

  function renderClassScheduleQuicklist() {
    const list = document.getElementById('classes-schedule-quicklist');
    const indicator = document.getElementById('quick-class-indicator');
    
    if (!list) return;

    indicator.textContent = `${state.enrolledClasses.length} Enrolled`;

    const totalItems = state.enrolledClasses.length + state.waitlistedClasses.length;

    if (totalItems === 0) {
      list.innerHTML = `<p class="text-blue-200/70 text-center py-4">No enrolled courses.</p>`;
      return;
    }

    let html = '';

    // Enrolled Items
    state.enrolledClasses.forEach(code => {
      const cls = state.classesCatalog.find(c => c.code === code);
      if (cls) {
        html += `
          <div class="bg-navy-800 border border-navy-700/50 rounded-lg p-2.5">
            <div class="font-bold font-mono text-[10px] text-yellow-300">${cls.code} (Enrolled)</div>
            <div class="font-semibold text-white truncate text-[11px] mt-0.5">${cls.title}</div>
            <div class="text-[10px] text-blue-200/70 mt-1">📅 ${cls.schedule} | ${cls.credits} Cr</div>
          </div>
        `;
      }
    });

    // Waitlisted Items
    state.waitlistedClasses.forEach(code => {
      const cls = state.classesCatalog.find(c => c.code === code);
      if (cls) {
        html += `
          <div class="bg-amber-900/40 border border-amber-600/50 rounded-lg p-2.5">
            <div class="font-bold font-mono text-[10px] text-amber-400">${cls.code} (Waitlist #1)</div>
            <div class="font-semibold text-amber-100 truncate text-[11px] mt-0.5">${cls.title}</div>
            <div class="text-[10px] text-amber-200/70 mt-1">📅 ${cls.schedule}</div>
          </div>
        `;
      }
    });

    list.innerHTML = html;
  }

  // ================= REFACTORED COURSE SELECTION ENGINE =================
  window.toggleEnroll = function(code) {
    const cls = state.classesCatalog.find(c => c.code === code);
    if (!cls) return;

    // 1. Check if already enrolled -> Drop course if clicked
    if (state.enrolledClasses.includes(code)) {
      dropClass(code);
      return;
    }

    // 2. Check if already waitlisted -> Remove from waitlist if clicked
    if (state.waitlistedClasses.includes(code)) {
      state.waitlistedClasses = state.waitlistedClasses.filter(c => c !== code);
      saveState();
      renderClasses();
      renderDashboard();
      showToast(`Removed ${code} from waitlist.`, "warning");
      return;
    }

    // 3. Run checkScheduleConflict(code) -> If true, trigger Toast warning and return
    const conflictingCourse = checkScheduleConflict(code);
    if (conflictingCourse) {
      showToast(`⚠️ Schedule Conflict: Conflicts with your enrolled class ${conflictingCourse.code} (${conflictingCourse.schedule}).`, "warning");
      return;
    }

    // 4. Check if seatsLeft === 0 -> Add to waitlistedClasses, trigger Toast, save state, and return
    if (cls.seatsLeft === 0) {
      state.waitlistedClasses.push(code);
      saveState();
      renderClasses();
      renderDashboard();
      showToast("Added to Waitlist (Position #1)", "info");
      return;
    }

    // 5. Check credit limit (getTotalEnrolledCredits() + course.credits) > 18 -> If true, trigger Toast warning and return
    const currentCredits = getTotalEnrolledCredits();
    if ((currentCredits + cls.credits) > 18) {
      showToast("⚠️ Credit Limit Exceeded: Maximum 18 credits allowed per semester (Advisor approval required).", "warning");
      return;
    }

    // 6. Process valid enrollment -> Add to enrolledClasses, decrement seatsLeft, save state, and refresh UI
    state.enrolledClasses.push(code);
    cls.seatsLeft--;
    saveState();
    renderClasses();
    renderDashboard();
    showToast(`Enrolled in ${cls.code} (${cls.credits} credits) successfully!`, "success");
  };

  window.dropClass = function(code) {
    state.enrolledClasses = state.enrolledClasses.filter(c => c !== code);
    const cls = state.classesCatalog.find(c => c.code === code);
    if (cls) cls.seatsLeft++;
    saveState();
    renderClasses();
    renderDashboard();
    showToast(`Dropped class: ${code}.`, "warning");
  };

  // ================= VIEW: CLUB BROWSER =================
  function renderClubs() {
    const container = document.getElementById('clubs-catalog-grid');
    if (!container) return;

    container.innerHTML = state.clubsCatalog.map(club => {
      const isJoined = state.joinedClubs.includes(club.name);
      const btnText = isJoined ? "Joined (Leave)" : "Join Club";
      const btnClass = isJoined 
        ? "bg-slate-200 hover:bg-slate-300 text-slate-700" 
        : "bg-navy-900 hover:bg-navy-800 text-white";

      return `
        <div class="bg-white border border-slate-200 rounded-xl p-5 shadow-sm flex flex-col justify-between hover:shadow-md transition">
          <div>
            <div class="flex justify-between items-center mb-3">
              <span class="bg-purple-50 text-purple-700 text-xs font-bold px-2 py-0.5 rounded-full">${club.category}</span>
              <span class="text-xs font-semibold text-slate-400">${club.members} Members</span>
            </div>
            <h3 class="font-extrabold text-slate-800 text-sm mb-2">${club.name}</h3>
            <p class="text-xs text-slate-500 leading-relaxed mb-4">${club.description}</p>
          </div>
          <button class="w-full py-2 rounded-lg font-bold text-xs transition duration-150 ${btnClass}" onclick="toggleClub('${club.name}')">
            ${btnText}
          </button>
        </div>
      `;
    }).join('');
  }

  window.toggleClub = function(name) {
    if (state.joinedClubs.includes(name)) {
      leaveClub(name);
    } else {
      state.joinedClubs.push(name);
      const club = state.clubsCatalog.find(c => c.name === name);
      if (club) club.members++;
      saveState();
      renderClubs();
      renderDashboard();
      showToast(`Joined student club: ${name}!`, "success");
    }
  };

  window.leaveClub = function(name) {
    state.joinedClubs = state.joinedClubs.filter(c => c !== name);
    const club = state.clubsCatalog.find(c => c.name === name);
    if (club) club.members--;
    saveState();
    renderClubs();
    renderDashboard();
    showToast(`Left student club: ${name}.`, "warning");
  };

  // ================= VIEW: EVENT DIRECTORY =================
  const eventSearch = document.getElementById('event-search-bar');
  if (eventSearch) {
    eventSearch.addEventListener('input', renderEventsCatalog);
  }

  const eventFilterTags = document.querySelectorAll('.event-filter-tag');
  eventFilterTags.forEach(tag => {
    tag.addEventListener('click', () => {
      eventFilterTags.forEach(t => t.classList.remove('bg-navy-900', 'text-white', 'active'));
      eventFilterTags.forEach(t => t.classList.add('bg-slate-100', 'text-slate-600'));
      
      tag.classList.add('bg-navy-900', 'text-white', 'active');
      tag.classList.remove('bg-slate-100', 'text-slate-600');
      
      renderEventsCatalog();
    });
  });

  function renderEventsCatalog() {
    const searchVal = eventSearch ? eventSearch.value.toLowerCase() : '';
    const activeTag = document.querySelector('.event-filter-tag.active');
    const categoryFilter = activeTag ? activeTag.getAttribute('data-category') : 'all';

    const container = document.getElementById('events-catalog-grid');
    if (!container) return;

    const filtered = state.eventsCatalog.filter(e => {
      const matchSearch = e.title.toLowerCase().includes(searchVal) || 
                          e.location.toLowerCase().includes(searchVal) ||
                          e.speaker.toLowerCase().includes(searchVal);
      const matchCategory = categoryFilter === 'all' || e.category === categoryFilter;
      return matchSearch && matchCategory;
    });

    if (filtered.length === 0) {
      container.innerHTML = `
        <div class="col-span-full bg-white border border-slate-200 rounded-xl p-8 text-center text-slate-400 text-sm">
          No events match the keyword filters.
        </div>
      `;
      return;
    }

    container.innerHTML = filtered.map(evt => {
      const isRegistered = state.registeredEvents.some(re => re.id === evt.id);
      const isSoldOut = evt.seatsLeft === 0;

      let btnHtml = `<button class="w-full py-2 bg-navy-900 hover:bg-navy-800 text-white font-bold rounded-lg text-xs transition duration-150" onclick="registerEvent(${evt.id})">One-click RSVP</button>`;
      if (isRegistered) {
        btnHtml = `<button class="w-full py-2 bg-slate-100 border border-slate-300 hover:bg-slate-200 text-slate-600 font-bold rounded-lg text-xs transition duration-150" onclick="cancelRSVP(${evt.id})">✓ RSVP'd (Cancel)</button>`;
      } else if (isSoldOut) {
        btnHtml = `<button class="w-full py-2 bg-slate-100 text-slate-350 font-semibold rounded-lg text-xs cursor-not-allowed border border-slate-200" disabled>Fully Booked</button>`;
      }

      const categoryBg = evt.category === 'Academic' ? 'bg-blue-50 text-blue-700' 
                       : evt.category === 'Social' ? 'bg-purple-50 text-purple-700'
                       : evt.category === 'Career' ? 'bg-emerald-50 text-emerald-700'
                       : 'bg-amber-50 text-amber-700';

      return `
        <div class="bg-white border border-slate-200 rounded-xl p-5 shadow-sm flex flex-col justify-between hover:shadow-md transition">
          <div>
            <div class="flex justify-between items-center mb-3">
              <span class="text-[10px] font-bold px-2 py-0.5 rounded-full ${categoryBg}">${evt.category}</span>
              <span class="text-slate-500 text-[10px] font-semibold">${evt.seatsLeft} / ${evt.maxSeats} seats left</span>
            </div>
            <h3 class="font-extrabold text-slate-800 text-sm mb-3">${evt.title}</h3>
            
            <div class="space-y-1.5 text-xs text-slate-500 mb-4 border-t border-slate-100 pt-3">
              <div>🕒 ${evt.time}</div>
              <div>📅 ${evt.date}</div>
              <div>📍 ${evt.location}</div>
              <div>🗣️ Speaker: ${evt.speaker}</div>
            </div>
          </div>
          <div>
            ${btnHtml}
          </div>
        </div>
      `;
    }).join('');
  }

  window.registerEvent = function(id) {
    const evt = state.eventsCatalog.find(e => e.id === id);
    if (!evt || evt.seatsLeft === 0) return;

    state.registeredEvents.push({
      id: evt.id,
      title: evt.title,
      date: evt.date,
      location: evt.location,
      category: evt.category
    });

    evt.seatsLeft--;
    saveState();
    renderDashboard();
    renderEventsCatalog();
    showToast(`RSVP confirmed for: ${evt.title}!`, "success");
  };

  // ================= VIEW: APPOINTMENT SCHEDULER =================
  const radioCards = document.querySelectorAll('.selection-radio-card');
  radioCards.forEach(card => {
    card.addEventListener('click', () => {
      radioCards.forEach(c => c.classList.remove('active', 'border-navy-900', 'bg-blue-50/40'));
      card.classList.add('active', 'border-navy-900', 'bg-blue-50/40');
    });
  });

  const deptRadios = document.getElementsByName('scheduler-category');
  deptRadios.forEach(radio => {
    radio.addEventListener('change', (e) => {
      initAdvisorPicker(e.target.value);
    });
  });

  function initScheduler() {
    initAdvisorPicker('advising');
  }

  function initAdvisorPicker(category) {
    const list = state.advisors[category] || [];
    const container = document.getElementById('advisor-picker-list');
    
    document.getElementById('calendar-view-title').textContent = `Schedule Grid: ${
      category === 'advising' ? 'Academic Advising' : category === 'career' ? 'Career Services' : 'IT Help Desk'
    }`;

    if (!container) return;

    container.innerHTML = list.map((adv, idx) => `
      <div class="advisor-item flex items-center gap-3 p-2.5 rounded-lg border border-transparent hover:bg-slate-50 cursor-pointer transition duration-150 ${idx === 0 ? 'bg-slate-100/80 border-slate-200 active' : ''}" data-advisor-id="${adv.id}" onclick="selectAdvisor('${category}', '${adv.id}')">
        <div class="w-8 h-8 rounded-full bg-slate-200 text-slate-700 font-extrabold text-xs flex items-center justify-center">${adv.name.split(' ').map(n => n[0]).join('')}</div>
        <div class="flex flex-col">
          <strong class="text-xs text-slate-800 font-bold">${adv.name}</strong>
          <span class="text-[9px] text-slate-450">${adv.role}</span>
        </div>
      </div>
    `).join('');

    if (list.length > 0) {
      renderCalendarSlots(category, list[0].id);
    }
  }

  window.selectAdvisor = function(category, advisorId) {
    document.querySelectorAll('.advisor-item').forEach(item => {
      if (item.getAttribute('data-advisor-id') === advisorId) {
        item.classList.add('bg-slate-100/80', 'border-slate-200', 'active');
      } else {
        item.classList.remove('bg-slate-100/80', 'border-slate-200', 'active');
      }
    });

    renderCalendarSlots(category, advisorId);
  };

  function renderCalendarSlots(category, advisorId) {
    const dateVal = document.getElementById('calendar-date').value;
    const slotsGrid = document.getElementById('calendar-slots-container');
    if (!slotsGrid) return;

    const slots = [
      { time: "09:00 AM", status: "available" },
      { time: "10:00 AM", status: "booked" },
      { time: "11:00 AM", status: "available" },
      { time: "01:00 PM", status: "available" },
      { time: "02:00 PM", status: "disabled" },
      { time: "03:00 PM", status: "available" },
      { time: "04:00 PM", status: "available" }
    ];

    slotsGrid.innerHTML = slots.map(slot => {
      let label = "Available";
      let btnClass = "bg-white hover:bg-blue-50 border-slate-200 text-slate-700 hover:border-navy-900";
      let attr = "";

      if (slot.status === "booked") {
        label = "Booked Out";
        btnClass = "bg-slate-100 border-slate-200 text-slate-400 cursor-not-allowed";
        attr = "disabled";
      } else if (slot.status === "disabled") {
        label = "Unavailable";
        btnClass = "bg-slate-100 border-slate-200 text-slate-350 cursor-not-allowed";
        attr = "disabled";
      }

      return `
        <button class="border p-3 rounded-xl flex flex-col items-center gap-1 transition ${btnClass}" ${attr} onclick="triggerBooking('${category}', '${advisorId}', '${slot.time}', '${dateVal}')">
          <strong class="text-xs font-bold block">${slot.time}</strong>
          <span class="text-[9px] font-semibold text-emerald-500 uppercase tracking-wider block status-txt">${label}</span>
        </button>
      `;
    }).join('');
  }

  document.getElementById('calendar-date').addEventListener('change', () => {
    const category = document.querySelector('input[name="scheduler-category"]:checked').value;
    const activeAdv = document.querySelector('.advisor-item.active').getAttribute('data-advisor-id');
    renderCalendarSlots(category, activeAdv);
  });

  window.triggerBooking = function(category, advisorId, time, date) {
    const advisor = state.advisors[category].find(a => a.id === advisorId);
    if (!advisor) return;

    state.tempBooking = { category, advisorId, advisorName: advisor.name, role: advisor.role, time, date };

    const modal = document.getElementById('booking-modal');
    const details = document.getElementById('booking-modal-details');

    details.innerHTML = `
      <div class="space-y-4">
        <div class="bg-blue-50 text-navy-900 border-l-4 border-navy-900 p-4 rounded-lg text-xs leading-normal">
          <strong>Advisor:</strong> ${advisor.name} (${advisor.role})
        </div>
        <div class="grid grid-cols-2 gap-4 text-xs text-slate-700">
          <div><strong>Date:</strong> ${date}</div>
          <div><strong>Timeslot:</strong> ${time}</div>
        </div>
        <div class="text-xs text-slate-650">
          <strong>Type:</strong> ${
            category === 'advising' ? 'Academic Program Review' : category === 'career' ? 'Internship Mock Interview' : 'IT Service Configuration'
          }
        </div>
        <p class="text-[10px] text-slate-450 leading-normal">🔒 Student records database transactions comply with U.S. Family Educational Rights and Privacy Act (FERPA) regulations.</p>
      </div>
    `;

    modal.classList.remove('hidden');
    modal.classList.add('flex');
  };

  const hideBookingModal = () => {
    document.getElementById('booking-modal').classList.add('hidden');
    document.getElementById('booking-modal').classList.remove('flex');
    state.tempBooking = null;
  };

  document.getElementById('close-booking-modal-btn').addEventListener('click', hideBookingModal);
  document.getElementById('cancel-booking-btn').addEventListener('click', hideBookingModal);

  document.getElementById('confirm-booking-btn').addEventListener('click', () => {
    if (!state.tempBooking) return;
    const b = state.tempBooking;

    let loc = "Advising Building Suite B";
    if (b.category === 'career') loc = "Career Services Hub";
    if (b.category === 'it') loc = "University Tech Support Room 204";

    state.appointments.push({
      id: Date.now(),
      advisor: b.advisorName,
      role: b.role,
      date: b.date,
      time: b.time,
      location: loc
    });

    state.metrics.activeStudents++;
    
    saveState();
    hideBookingModal();
    renderDashboard();
    
    const category = document.querySelector('input[name="scheduler-category"]:checked').value;
    const activeAdv = document.querySelector('.advisor-item.active').getAttribute('data-advisor-id');
    renderCalendarSlots(category, activeAdv);

    showToast(`Advisor session scheduled successfully.`, "success");
    
    setTimeout(() => {
      switchTab('view-dashboard');
    }, 400);
  });

  // ================= DYNAMIC ADMIN DASHBOARD POPULATION =================
  function renderAdminDashboardInContainer(containerId, pKey) {
    const container = document.getElementById(containerId);
    if (!container) return;

    // Formatting fallback values to prevent undefined% bug
    const roiVal = (state.metrics.projectRoi !== undefined && state.metrics.projectRoi !== null) ? state.metrics.projectRoi : 142.5;
    const satVal = (state.metrics.studentSat !== undefined && state.metrics.studentSat !== null) ? state.metrics.studentSat : 94.8;

    if (pKey === 'susan' || pKey === 'david') {
      // CFO / VP Sponsor Executive Dashboard
      container.innerHTML = `
        <div class="space-y-6">
          <div>
            <h1 class="text-2xl font-extrabold tracking-tight text-slate-900">Steering Committee Executive Dashboard</h1>
            <p class="text-sm text-slate-500 mt-1">Real-time business status updates for BlueSky Trustees. Manage project deliverables and expenditures.</p>
          </div>

          <!-- KPI STAT CARDS (Guaranteed Valid Metrics Formatting) -->
          <div class="grid grid-cols-2 lg:grid-cols-6 gap-4">
            <div class="bg-white border border-slate-200 rounded-xl p-4 shadow-sm">
              <span class="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Active Students</span>
              <strong class="text-2xl font-extrabold text-slate-900 block mt-1">${(state.metrics.activeStudents || 1420).toLocaleString()}</strong>
              <span class="text-[9px] text-emerald-500 block mt-1">🟢 Peak Activity</span>
            </div>
            
            <div class="bg-white border border-slate-200 rounded-xl p-4 shadow-sm">
              <span class="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Attendance Rate</span>
              <strong class="text-2xl font-extrabold text-slate-900 block mt-1">${state.metrics.attendanceRate || 94.2}%</strong>
              <span class="text-[9px] text-blue-500 block mt-1">📊 Class Registers</span>
            </div>

            <div class="bg-white border border-slate-200 rounded-xl p-4 shadow-sm">
              <span class="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Advisor Util.</span>
              <strong class="text-2xl font-extrabold text-slate-900 block mt-1">${state.metrics.utilizationRate || 88.5}%</strong>
              <span class="text-[9px] text-indigo-500 block mt-1">🎓 Advisor Booking</span>
            </div>

            <div class="bg-white border border-slate-200 rounded-xl p-4 shadow-sm">
              <span class="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Project SLA</span>
              <strong class="text-2xl font-extrabold text-emerald-600 block mt-1">${state.metrics.slaUptime || 99.9}%</strong>
              <span class="text-[9px] text-emerald-500 block mt-1">🛡️ System Uptime</span>
            </div>

            <!-- Core KPI: Project ROI (Fixed undefined% bug with fallback binding) -->
            <div class="bg-white border border-slate-200 rounded-xl p-4 shadow-sm">
              <span class="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Project ROI</span>
              <strong class="text-2xl font-extrabold text-purple-600 block mt-1">${roiVal}%</strong>
              <span class="text-[9px] text-purple-500 block mt-1">📈 Efficiency Yield</span>
            </div>

            <!-- Core KPI: Student Satisfaction (Fixed undefined% bug with fallback binding) -->
            <div class="bg-white border border-slate-200 rounded-xl p-4 shadow-sm">
              <span class="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Student Sat.</span>
              <strong class="text-2xl font-extrabold text-blue-700 block mt-1">${satVal}%</strong>
              <span class="text-[9px] text-blue-500 block mt-1">😊 Survey Index</span>
            </div>
          </div>

          <!-- Upgraded Budget Status & Milestone Progress Rows -->
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
            
            <!-- Project Budget Status Widget -->
            <div class="bg-white border border-slate-200 rounded-xl p-5 shadow-sm space-y-4">
              <div class="pb-3 border-b border-slate-100 flex justify-between items-center">
                <h3 class="font-extrabold text-slate-800 text-sm">Project Budget & Expenditure Status</h3>
                <span class="text-xs font-semibold text-slate-500">Target Cap: $5,000</span>
              </div>
              <div class="grid grid-cols-3 gap-2.5 text-center bg-slate-50 border border-slate-200 rounded-xl p-3">
                <div>
                  <span class="text-[10px] text-slate-400 block">Total Budget</span>
                  <strong class="text-base font-extrabold text-slate-800 block mt-0.5">$5,000</strong>
                </div>
                <div>
                  <span class="text-[10px] text-slate-400 block">Burn Rate (Spent)</span>
                  <strong class="text-base font-extrabold text-red-600 block mt-0.5">$3,500</strong>
                </div>
                <div>
                  <span class="text-[10px] text-slate-400 block">Remaining Balance</span>
                  <strong class="text-base font-extrabold text-emerald-600 block mt-0.5">$1,500</strong>
                </div>
              </div>
              <div class="space-y-2">
                <span class="text-xs font-bold text-slate-650 block">Expenditure Category Breakdowns:</span>
                <div class="space-y-1.5 text-xs text-slate-600">
                  <div class="flex justify-between"><span>Design & UX Research:</span> <span class="font-semibold text-slate-800">$1,200 (100% used)</span></div>
                  <div class="flex justify-between"><span>Frontend Development & Setup:</span> <span class="font-semibold text-slate-800">$1,500 (100% used)</span></div>
                  <div class="flex justify-between"><span>AI & Mock Integrations:</span> <span class="font-semibold text-slate-800">$800 (100% used)</span></div>
                  <div class="flex justify-between border-t border-slate-100 pt-1 text-slate-400 font-medium"><span>Project Contingency:</span> <span class="font-semibold text-slate-500">$1,500 (0% used)</span></div>
                </div>
              </div>
            </div>

            <!-- Project Milestones & Completion Percentages Widget -->
            <div class="bg-white border border-slate-200 rounded-xl p-5 shadow-sm space-y-4">
              <div class="pb-3 border-b border-slate-100 flex justify-between items-center">
                <h3 class="font-extrabold text-slate-800 text-sm">Project Milestones & Exec Report</h3>
                <span class="text-xs text-emerald-600 font-semibold bg-emerald-50 px-2 py-0.5 rounded-full font-mono">On Track</span>
              </div>
              <div class="space-y-3">
                <div>
                  <div class="flex justify-between text-xs font-bold text-slate-700 mb-1">
                    <span>Core Architecture Setup</span>
                    <span>100%</span>
                  </div>
                  <div class="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                    <div class="bg-navy-900 h-full rounded-full" style="width: 100%"></div>
                  </div>
                </div>
                <div>
                  <div class="flex justify-between text-xs font-bold text-slate-700 mb-1">
                    <span>Dynamic Observability Dashboards</span>
                    <span>100%</span>
                  </div>
                  <div class="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                    <div class="bg-navy-900 h-full rounded-full" style="width: 100%"></div>
                  </div>
                </div>
                <div>
                  <div class="flex justify-between text-xs font-bold text-slate-700 mb-1">
                    <span>Student Portal Integration</span>
                    <span>100%</span>
                  </div>
                  <div class="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                    <div class="bg-navy-900 h-full rounded-full" style="width: 100%"></div>
                  </div>
                </div>
                <div>
                  <div class="flex justify-between text-xs font-bold text-slate-700 mb-1">
                    <span>Final Board UAT Hardening & Launch</span>
                    <span>75%</span>
                  </div>
                  <div class="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                    <div class="bg-navy-900 h-full rounded-full" style="width: 75%"></div>
                  </div>
                </div>
              </div>
            </div>

          </div>

          <!-- Timeline & Burndown Charts Grid -->
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div class="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
              <div class="flex justify-between items-center pb-3 border-b border-slate-100 mb-4">
                <h3 class="font-extrabold text-slate-800">Sprint Progress Burndown Chart</h3>
                <span class="text-xs font-semibold text-slate-450">Tasks Remaining vs Sprints</span>
              </div>
              <div class="flex justify-between items-end h-48 border-b border-l border-slate-200/80 px-4 pb-1 pt-4 gap-6 burndown-chart-target">
              </div>
              <div class="flex justify-between px-4 mt-2 text-[10px] font-bold text-slate-400">
                <span>Sprint 1</span>
                <span>Sprint 2</span>
                <span>Sprint 3</span>
                <span>Sprint 4 (Due 8/15)</span>
              </div>
            </div>

            <div class="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
              <div class="pb-3 border-b border-slate-100 mb-4">
                <h3 class="font-extrabold text-slate-855 text-sm">Board Release Timeline</h3>
              </div>
              <div class="space-y-3.5">
                <div class="flex justify-between items-center text-xs">
                  <div>
                    <strong class="font-bold text-slate-800 block">Sprint 1: System Baseline & Design</strong>
                    <span class="text-slate-450 block text-[10px] mt-0.5">Core grid style guide & template configurations</span>
                  </div>
                  <span class="bg-slate-150 text-slate-600 font-bold px-2 py-0.5 rounded text-[10px] uppercase">Past</span>
                </div>
                <div class="flex justify-between items-center text-xs">
                  <div>
                    <strong class="font-bold text-slate-800 block">Sprint 2: Unified Login & Calendars</strong>
                    <span class="text-slate-450 block text-[10px] mt-0.5">Advisor slots & Event Register databases</span>
                  </div>
                  <span class="bg-slate-150 text-slate-600 font-bold px-2 py-0.5 rounded text-[10px] uppercase">Past</span>
                </div>
                <div class="flex justify-between items-center text-xs">
                  <div>
                    <strong class="font-bold text-navy-900 block">Sprint 3: AI chatbot & Dynamic KPI</strong>
                    <span class="text-slate-450 block text-[10px] mt-0.5">Expanded prompt engine & CFO reporting metrics</span>
                  </div>
                  <span class="bg-blue-100 text-blue-700 font-bold px-2 py-0.5 rounded text-[10px] uppercase">Current</span>
                </div>
                <div class="flex justify-between items-center text-xs">
                  <div>
                    <strong class="font-bold text-slate-850 block">Sprint 4: Acceptance Audit & Trustees Launch</strong>
                    <span class="text-slate-450 block text-[10px] mt-0.5">FERPA certification audit & Board demo</span>
                  </div>
                  <span class="bg-amber-50 text-amber-600 font-bold px-2 py-0.5 rounded text-[10px] uppercase">Future</span>
                </div>
              </div>
            </div>
          </div>

          <!-- CSV Uploader Panel -->
          <div class="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
            <h3 class="font-extrabold text-slate-850 text-sm mb-2">Upload Metrics CSV</h3>
            <p class="text-xs text-slate-400 mb-4">Select a spreadsheet file matching <code>dashboard_metrics_template.csv</code> or custom burndown rows to load new KPI variables.</p>
            
            <div class="border-2 border-dashed border-slate-200 rounded-xl p-6 text-center hover:bg-slate-50 transition duration-150 relative">
              <label class="cursor-pointer block">
                <span class="text-navy-900 font-bold text-xs hover:underline block mb-1">Select CSV file</span>
                <span class="text-[10px] text-slate-400 block">Supports comma-separated student and sprint metrics</span>
              </label>
              <input type="file" class="csv-upload-input absolute inset-0 opacity-0 cursor-pointer w-full h-full">
            </div>
            
            <div class="flex gap-2 mt-4 text-[10px]">
              <span class="text-slate-400 font-bold">Inject Mock CSVs:</span>
              <button class="text-navy-900 hover:underline font-semibold" onclick="injectMockCSV('students', '${containerId}')">Load Student Activity CSV</button>
              <span class="text-slate-200">|</span>
              <button class="text-navy-900 hover:underline font-semibold" onclick="injectMockCSV('burndown', '${containerId}')">Load Sprint Burndown CSV</button>
            </div>
          </div>
        </div>
      `;

      renderBurndownChartInContainer(container);

      const csvInput = container.querySelector('.csv-upload-input');
      if (csvInput) {
        csvInput.addEventListener('change', (e) => handleCSVUploadInContainer(e, containerId));
      }

    } else if (pKey === 'itsec') {
      // IT Director / Cybersecurity Observability Dashboard
      container.innerHTML = `
        <div class="space-y-6">
          <div>
            <h1 class="text-2xl font-extrabold tracking-tight text-slate-900">IT & Security Observability Dashboard</h1>
            <p class="text-sm text-slate-500 mt-1">Monitor real-time system performance, query metrics, and FERPA access audit logs.</p>
          </div>

          <!-- SYSTEM METRICS METERS -->
          <div class="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div class="bg-white border border-slate-200 rounded-xl p-5 shadow-sm space-y-3">
              <div class="flex justify-between items-center text-xs">
                <span class="font-bold text-slate-800">CPU Usage</span>
                <span class="font-bold text-navy-900">${state.metrics.cpuUsage}%</span>
              </div>
              <div class="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden">
                <div class="bg-navy-900 h-2.5 rounded-full transition-all duration-500" style="width: ${state.metrics.cpuUsage}%"></div>
              </div>
            </div>
            
            <div class="bg-white border border-slate-200 rounded-xl p-5 shadow-sm space-y-3">
              <div class="flex justify-between items-center text-xs">
                <span class="font-bold text-slate-800">Memory Load</span>
                <span class="font-bold text-purple-600">${state.metrics.memoryUsage}%</span>
              </div>
              <div class="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden">
                <div class="bg-purple-600 h-2.5 rounded-full transition-all duration-500" style="width: ${state.metrics.memoryUsage}%"></div>
              </div>
            </div>

            <div class="bg-white border border-slate-200 rounded-xl p-5 shadow-sm space-y-3">
              <div class="flex justify-between items-center text-xs">
                <span class="font-bold text-slate-800">Active API Connections</span>
                <span class="font-bold text-emerald-600">${state.metrics.apiConnections} / 50</span>
              </div>
              <div class="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden">
                <div class="bg-emerald-600 h-2.5 rounded-full transition-all duration-500" style="width: ${(state.metrics.apiConnections/50)*100}%"></div>
              </div>
            </div>
          </div>

          <!-- AI DATA PRIVACY & PII SECURITY MONITOR -->
          <div class="bg-white border border-slate-200 rounded-xl p-5 shadow-sm space-y-4">
            <div class="flex flex-col sm:flex-row justify-between sm:items-center gap-3 pb-3 border-b border-slate-150">
              <div>
                <h3 class="font-extrabold text-slate-850 text-sm">AI Data Privacy & PII Security Monitor</h3>
                <p class="text-[10px] text-slate-400 mt-0.5">Scans queries sent to chatbot system for student Personally Identifiable Information (PII) leak attempts.</p>
              </div>
              <span class="bg-emerald-50 text-emerald-600 border border-emerald-200 rounded-full px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider block">
                FERPA & AI Compliance Status: 100% Secured
              </span>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-4 bg-slate-50 border border-slate-200 rounded-xl p-4 text-xs">
              <div class="flex justify-between items-center py-1">
                <span class="font-medium text-slate-500">External AI Model Data Traffic:</span>
                <span class="font-bold text-slate-800 text-sm bg-slate-200/80 px-2.5 py-0.5 rounded font-mono">0% Sent (All queries local)</span>
              </div>
              <div class="flex justify-between items-center py-1">
                <span class="font-medium text-slate-500">Student PII Anonymization Index:</span>
                <span class="font-bold text-emerald-600 text-sm bg-emerald-50 border border-emerald-100 px-2.5 py-0.5 rounded font-mono">100% Anonymized</span>
              </div>
            </div>

            <div class="overflow-x-auto mt-2">
              <table class="w-full text-left border-collapse text-xs">
                <thead>
                  <tr class="text-slate-450 border-b border-slate-100 font-semibold text-[10px] uppercase">
                    <th class="pb-2.5">Access Timestamp</th>
                    <th class="pb-2.5">Simulated User</th>
                    <th class="pb-2.5">User Chat Query</th>
                    <th class="pb-2.5">PII Masking / Guardrail Action</th>
                    <th class="pb-2.5">Data Leak Blocked?</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-150/60 font-sans">
                  ${state.piiAuditLogs.map(pLog => `
                    <tr class="hover:bg-slate-50/50">
                      <td class="py-2.5 text-[11px] text-slate-450 font-mono">${pLog.timestamp}</td>
                      <td class="py-2.5 font-bold text-slate-700">${pLog.user}</td>
                      <td class="py-2.5 italic text-slate-500">"${pLog.query}"</td>
                      <td class="py-2.5 text-slate-650">${pLog.action}</td>
                      <td class="py-2.5"><span class="bg-red-50 text-red-600 border border-red-150 rounded px-1.5 py-0.5 text-[9px] font-bold uppercase">${pLog.leakBlocked}</span></td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          </div>

          <!-- SYSTEM LOGS TABLE & FILTER PILLS -->
          <div class="bg-white border border-slate-200 rounded-xl p-5 shadow-sm space-y-4">
            <div class="flex flex-col sm:flex-row justify-between sm:items-center gap-3 pb-3 border-b border-slate-150">
              <h3 class="font-extrabold text-slate-850 text-sm">Real-time Log Stream</h3>
              
              <div class="flex items-center gap-1.5 log-filters-wrap">
                <button class="log-filter-btn px-2.5 py-1 bg-navy-900 text-white rounded-lg text-[10px] font-bold active" data-level="all">All Logs</button>
                <button class="log-filter-btn px-2.5 py-1 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-lg text-[10px] font-bold" data-level="INFO">INFO</button>
                <button class="log-filter-btn px-2.5 py-1 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-lg text-[10px] font-bold" data-level="WARN">WARN</button>
                <button class="log-filter-btn px-2.5 py-1 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-lg text-[10px] font-bold" data-level="ERROR">ERROR</button>
              </div>
            </div>

            <div class="overflow-x-auto">
              <table class="w-full text-left border-collapse text-[11px]">
                <thead>
                  <tr class="text-slate-450 border-b border-slate-100 font-bold">
                    <th class="pb-2 w-32">Timestamp</th>
                    <th class="pb-2 w-16">Level</th>
                    <th class="pb-2">Log Message</th>
                  </tr>
                </thead>
                <tbody class="system-logs-body-target font-mono">
                </tbody>
              </table>
            </div>
          </div>

          <!-- FERPA SECURITY AUDIT LOG TRACKER -->
          <div class="bg-white border border-slate-200 rounded-xl p-5 shadow-sm space-y-4">
            <div class="pb-3 border-b border-slate-150">
              <h3 class="font-extrabold text-slate-855 text-sm">FERPA Security Audit Log Tracker</h3>
              <p class="text-[10px] text-slate-400 mt-0.5">Logging data access, changes, and compliance statuses of sandbox mock registries.</p>
            </div>

            <div class="overflow-x-auto">
              <table class="w-full text-left border-collapse text-xs">
                <thead>
                  <tr class="text-slate-450 border-b border-slate-100 font-semibold text-[10px] uppercase">
                    <th class="pb-2.5">Access Timestamp</th>
                    <th class="pb-2.5">User ID</th>
                    <th class="pb-2.5">Action Trigger</th>
                    <th class="pb-2.5">Target Resource</th>
                    <th class="pb-2.5">FERPA Status</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-100">
                  ${state.auditLogs.map(audit => `
                    <tr class="hover:bg-slate-50/50">
                      <td class="py-2.5 text-[11px] text-slate-450 font-mono">${audit.timestamp}</td>
                      <td class="py-2.5 font-bold text-slate-700">${audit.user}</td>
                      <td class="py-2.5 text-slate-650">${audit.action}</td>
                      <td class="py-2.5 text-slate-650">${audit.resource}</td>
                      <td class="py-2.5"><span class="bg-emerald-50 text-emerald-600 border border-emerald-200 rounded px-1.5 py-0.5 text-[9px] font-bold uppercase">${audit.status}</span></td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      `;

      initLogsFiltersInContainer(container);
      renderLogsInContainer(container);
    }
  }

  function renderBurndownChartInContainer(container) {
    const chart = container.querySelector('.burndown-chart-target');
    if (!chart) return;

    chart.innerHTML = state.burndownData.map(b => {
      const heightPct = Math.min((b.remaining / 100) * 100, 100);
      const budgetPct = Math.min((b.budget / 5000) * 100, 100);

      return `
        <div class="flex flex-col items-center h-full justify-end flex-1 max-w-[80px] gap-2">
          <div class="w-full flex items-end justify-center gap-1.5 h-full relative">
            <div class="bg-slate-200 w-4 rounded-t-sm burndown-bar relative group" style="height: ${budgetPct}%" title="Spent: $${b.budget}">
              <div class="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-1.5 bg-slate-900 text-white text-[9px] px-1.5 py-0.5 rounded opacity-0 group-hover:opacity-100 pointer-events-none transition font-mono z-10">$${b.budget}</div>
            </div>
            <div class="bg-navy-900 w-4 rounded-t-sm burndown-bar relative group" style="height: ${heightPct}%" title="Tasks Left: ${b.remaining}">
              <div class="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-1.5 bg-navy-900 text-white text-[9px] px-1.5 py-0.5 rounded opacity-0 group-hover:opacity-100 pointer-events-none transition font-mono z-10">${b.remaining}</div>
            </div>
          </div>
        </div>
      `;
    }).join('');
  }

  function initLogsFiltersInContainer(container) {
    const btns = container.querySelectorAll('.log-filter-btn');
    btns.forEach(btn => {
      btn.addEventListener('click', () => {
        btns.forEach(b => b.classList.remove('bg-navy-900', 'text-white', 'active'));
        btns.forEach(b => b.classList.add('bg-slate-100', 'text-slate-600'));
        
        btn.classList.add('bg-navy-900', 'text-white', 'active');
        btn.classList.remove('bg-slate-100', 'text-slate-600');

        renderLogsInContainer(container);
      });
    });
  }

  function renderLogsInContainer(container) {
    const tbody = container.querySelector('.system-logs-body-target');
    if (!tbody) return;

    const activeFilterBtn = container.querySelector('.log-filter-btn.active');
    const levelFilter = activeFilterBtn ? activeFilterBtn.getAttribute('data-level') : 'all';
    
    const filtered = state.systemLogs.filter(log => levelFilter === 'all' || log.level === levelFilter);

    if (filtered.length === 0) {
      tbody.innerHTML = `<tr><td colspan="3" class="text-center py-4 text-slate-450 italic">No logs available in buffer.</td></tr>`;
      return;
    }

    tbody.innerHTML = filtered.map(log => {
      let levelColor = 'text-blue-600 bg-blue-50';
      if (log.level === 'WARN') levelColor = 'text-amber-600 bg-amber-50';
      if (log.level === 'ERROR') levelColor = 'text-red-600 bg-red-50';

      return `
        <tr class="hover:bg-slate-50/50">
          <td class="py-1.5 text-slate-450">${log.timestamp}</td>
          <td class="py-1.5"><span class="font-bold px-1.5 py-0.5 rounded text-[9px] uppercase ${levelColor}">${log.level}</span></td>
          <td class="py-1.5 text-slate-700 font-sans">${log.message}</td>
        </tr>
      `;
    }).join('');
  }

  // ================= CSV PARSER LOGIC =================
  function handleCSVUploadInContainer(e, containerId) {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = function(evt) {
      const csvText = evt.target.result;
      parseCSVData(csvText, containerId);
    };
    reader.readAsText(file);
  }

  function parseCSVData(text, containerId) {
    try {
      const lines = text.split('\n').map(l => l.trim()).filter(l => l.length > 0);
      if (lines.length < 2) throw new Error("File empty or insufficient rows.");

      const headers = lines[0].split(',').map(h => h.trim().toLowerCase());
      let parsedSuccessfully = false;

      if (headers.includes('metric') && headers.includes('value')) {
        lines.slice(1).forEach(line => {
          const parts = line.split(',');
          if (parts.length >= 2) {
            const key = parts[0].trim();
            const val = parseFloat(parts[1].trim());
            
            if (key.toLowerCase().includes('active students')) state.metrics.activeStudents = Math.round(val);
            if (key.toLowerCase().includes('attendance')) state.metrics.attendanceRate = val;
            if (key.toLowerCase().includes('utilization')) state.metrics.utilizationRate = val;
            if (key.toLowerCase().includes('uptime')) state.metrics.slaUptime = val;
            if (key.toLowerCase().includes('roi')) state.metrics.projectRoi = val;
            if (key.toLowerCase().includes('satisfaction') || key.toLowerCase().includes('sat')) state.metrics.studentSat = val;
          }
        });
        parsedSuccessfully = true;

      } else if (headers.includes('sprint') && headers.includes('tasksremaining')) {
        const newBurndown = [];
        lines.slice(1).forEach(line => {
          const parts = line.split(',');
          if (parts.length >= 2) {
            const sprintName = parts[0].trim();
            const remainingVal = parseInt(parts[1].trim());
            const budgetVal = parts[2] ? parseInt(parts[2].trim()) : 0;
            
            newBurndown.push({
              sprint: sprintName,
              remaining: remainingVal,
              budget: budgetVal
            });
          }
        });

        if (newBurndown.length > 0) {
          state.burndownData = newBurndown;
          parsedSuccessfully = true;
        }
      }

      if (parsedSuccessfully) {
        saveState();
        
        const activePersonaKey = localStorage.getItem('cc_persona') || 'emily';
        renderAdminDashboardInContainer('admin-dashboard-fallback', activePersonaKey);
        renderAdminDashboardInContainer('admin-view-dispatcher', activePersonaKey);

        showToast("CSV Metrics uploaded & charts updated successfully!", "success");
        
        state.auditLogs.unshift({
          timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
          user: personas[activePersonaKey].name + " (Executive)",
          action: "Parse Metrics CSV",
          resource: "Admin KPI Dashboards",
          status: "Compliant"
        });
      } else {
        throw new Error("Invalid columns in CSV.");
      }
    } catch(err) {
      showToast(`CSV Parse Error: ${err.message}`, "warning");
    }
  }

  window.injectMockCSV = function(type, containerId) {
    let mockContent = "";
    if (type === 'students') {
      mockContent = "Metric,Value\nActive Students,1540\nAttendance Rate,96.8\nAppointment Utilization,90.2\nSystem SLA Uptime,99.99\nProject ROI,155.0\nStudent Satisfaction,96.5";
    } else if (type === 'burndown') {
      mockContent = "Sprint,TasksRemaining,SprintBudget\nSprint 1,75,1000\nSprint 2,40,2100\nSprint 3,22,3100\nSprint 4,2,4050";
    }
    parseCSVData(mockContent, containerId);
  };

  // ================= AI CAMPUS ASSISTANT CHAT BOT =================
  const aiTrigger = document.getElementById('ai-chat-trigger');
  const aiPanel = document.getElementById('ai-chat-panel');
  const aiMinBtn = document.getElementById('ai-chat-minimize-btn');
  const aiForm = document.getElementById('ai-chat-form');
  const aiInput = document.getElementById('ai-message-input');
  const aiHistory = document.getElementById('ai-chat-history');
  
  const dashTrigger = document.getElementById('dashboard-chat-trigger');

  if (aiTrigger && aiPanel) {
    const showChat = () => {
      aiPanel.classList.remove('hidden');
      aiTrigger.classList.add('hidden');
      aiInput.focus();
    };

    const hideChat = () => {
      aiPanel.classList.add('hidden');
      aiTrigger.classList.remove('hidden');
    };

    aiTrigger.addEventListener('click', showChat);
    aiMinBtn.addEventListener('click', hideChat);
    
    if (dashTrigger) {
      dashTrigger.addEventListener('click', showChat);
    }
  }

  document.querySelectorAll('.chat-pill').forEach(pill => {
    pill.addEventListener('click', () => {
      const question = pill.getAttribute('data-question');
      triggerBotQuestion(question);
    });
  });

  if (aiForm) {
    aiForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const query = aiInput.value.trim();
      if (!query) return;

      aiInput.value = '';
      triggerBotQuestion(query);
    });
  }

  function triggerBotQuestion(userQuery) {
    appendChatBubble(userQuery, 'user');
    
    state.metrics.aiQueries++;
    saveState();
    
    const typing = showTypingIndicator();

    setTimeout(() => {
      typing.remove();

      const queryNormalized = userQuery.toLowerCase().trim();
      
      const allowedKeywords = [
        "class", "course", "register", "advising", "schedule", "event", "club", "tuition", "library", "shuttle", 
        "ferpa", "budget", "walker", "susan", "turing", "hopper", "davis", "jenkins", "wong", "patel", "refund", 
        "withdraw", "prerequisite", "credit", "calendar", "help", "hello", "hi", "how to", "who is", "when does", 
        "what is", "where is", "add drop", "deadline", "procedure", "enroll", "waitlist"
      ];
      
      let isOutOfScope = true;
      for (let kw of allowedKeywords) {
        if (queryNormalized.includes(kw)) {
          isOutOfScope = false;
          break;
        }
      }

      let replyText = "";
      
      if (isOutOfScope) {
        replyText = "This assistant only supports campus-related questions. Please ask about classes, enrollment, campus events, or university policies.😊";
      } else {
        replyText = "I'm sorry, I couldn't find a direct match for that request. Try asking about class registration, library hours, or tuition deadlines!";
        
        if (chatbotBrain[queryNormalized]) {
          replyText = chatbotBrain[queryNormalized];
        } else {
          for (let keyword in chatbotBrain) {
            if (queryNormalized.includes(keyword)) {
              replyText = chatbotBrain[keyword];
              break;
            }
          }
        }
      }

      appendChatBubble(replyText, 'bot');
    }, 600);
  }

  function appendChatBubble(text, sender) {
    const msg = document.createElement('div');
    if (sender === 'user') {
      msg.className = "bg-navy-900 text-white rounded-xl rounded-br-none px-3.5 py-2.5 text-xs max-w-[85%] ml-auto shadow-sm leading-relaxed";
    } else {
      msg.className = "bg-white border border-slate-200 text-slate-800 rounded-xl rounded-bl-none px-3.5 py-2.5 text-xs max-w-[85%] shadow-sm leading-relaxed";
    }
    msg.innerHTML = text;
    aiHistory.appendChild(msg);
    aiHistory.scrollTop = aiHistory.scrollHeight;
  }

  function showTypingIndicator() {
    const bubble = document.createElement('div');
    bubble.className = "bg-white border border-slate-200 text-slate-400 rounded-xl rounded-bl-none px-3.5 py-2.5 text-xs max-w-[85%] shadow-sm flex gap-1 items-center";
    bubble.innerHTML = `
      <span class="w-1.5 h-1.5 bg-slate-400 rounded-full inline-block typing-dot"></span>
      <span class="w-1.5 h-1.5 bg-slate-400 rounded-full inline-block typing-dot" style="animation-delay:0.2s"></span>
      <span class="w-1.5 h-1.5 bg-slate-400 rounded-full inline-block typing-dot" style="animation-delay:0.4s"></span>
    `;
    aiHistory.appendChild(bubble);
    aiHistory.scrollTop = aiHistory.scrollHeight;
    return bubble;
  }

  // ================= LOG OUT ACTION =================
  const logoutBtn = document.getElementById('logout-btn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', () => {
      localStorage.setItem('cc_logged_in', 'false');
      window.location.href = 'login.html';
    });
  }

  // Run initial state loading
  loadState();

});
