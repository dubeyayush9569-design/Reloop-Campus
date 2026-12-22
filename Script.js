/* =========================================================
   ReUse Campus — Full Interactive Application Logic
   ========================================================= */

const STORAGE_KEYS = {
  USERS: 'reuse_campus_users_v1',
  CURRENT_USER: 'reuse_campus_current_user_v1',
  ITEMS: 'reuse_campus_items_v1',
  REQUESTS: 'reuse_campus_requests_v1',
  NOTIFICATIONS: 'reuse_campus_notifications_v1',
  ACTIVITIES: 'reuse_campus_activities_v1'
};

const CATEGORY_WEIGHTS_KG = {
  'Books & Notes': 1.4,
  'Electronics': 2.8,
  'Stationery': 0.5,
  'Clothing': 0.9,
  'Sports Equipment': 2.2,
  'Event Decorations': 1.8,
  'Hostel Items': 3.5,
  'Others': 1.2
};

// Generate crisp SVG/PNG fallback data-URI for ReUse Campus Logo if logo.png is absent
function generateBrandLogoDataURI() {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="120" height="120" viewBox="0 0 120 120">
    <defs>
      <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#059669"/>
        <stop offset="100%" stop-color="#0284c7"/>
      </linearGradient>
    </defs>
    <rect width="120" height="120" rx="28" fill="url(#g)"/>
    <circle cx="60" cy="60" r="40" fill="none" stroke="#ffffff" stroke-width="5" stroke-dasharray="175 40"/>
    <path d="M44 74 C44 48, 76 42, 78 44 C80 62, 66 80, 44 74 Z" fill="#bbf7d0"/>
    <path d="M44 74 L69 53" stroke="#064e3b" stroke-width="4" stroke-linecap="round"/>
  </svg>`;
  return 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);
}

function getCategoryPresetImage(category) {
  const colors = {
    'Books & Notes': ['#059669', '#0284c7', 'BOOKS'],
    'Electronics': ['#0284c7', '#0f766e', 'TECH'],
    'Stationery': ['#10b981', '#38bdf8', 'STUDY'],
    'Clothing': ['#047857', '#0369a1', 'WEAR'],
    'Sports Equipment': ['#059669', '#0ea5e9', 'SPORT'],
    'Event Decorations': ['#0d9488', '#0284c7', 'EVENT'],
    'Hostel Items': ['#065f46', '#0284c7', 'HOSTEL'],
    'Others': ['#10b981', '#0284c7', 'REUSE']
  };
  const [c1, c2, tag] = colors[category] || colors['Others'];
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="360" viewBox="0 0 600 360">
    <defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${c1}"/><stop offset="100%" stop-color="${c2}"/>
    </linearGradient></defs>
    <rect width="600" height="360" fill="url(#bg)"/>
    <circle cx="510" cy="70" r="95" fill="rgba(255,255,255,0.12)"/>
    <circle cx="90" cy="300" r="110" fill="rgba(255,255,255,0.10)"/>
    <text x="50%" y="48%" dominant-baseline="middle" text-anchor="middle" fill="#ffffff" font-family="sans-serif" font-weight="800" font-size="34" letter-spacing="4">${tag}</text>
    <text x="50%" y="61%" dominant-baseline="middle" text-anchor="middle" fill="#e0f2fe" font-family="sans-serif" font-weight="600" font-size="16">ReUse Campus Verified Item</text>
  </svg>`;
  return 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);
}

function daysFromToday(offset) {
  const d = new Date();
  d.setDate(d.getDate() + offset);
  return d.toISOString().split('T')[0];
}

// Seed Initial Campus Data
function seedInitialData() {
  if (!localStorage.getItem(STORAGE_KEYS.USERS)) {
    const users = [
      {
        id: 'u1',
        fullName: 'Aarav Sharma',
        studentId: 'STU2026104',
        email: 'aarav.sharma@campus.edu',
        department: 'Computer Science & Engineering',
        password: 'Password123'
      },
      {
        id: 'u2',
        fullName: 'Ananya Nair',
        studentId: 'STU2026118',
        email: 'ananya.nair@campus.edu',
        department: 'Electronics & Communication',
        password: 'Password123'
      },
      {
        id: 'u3',
        fullName: 'Rohan Das',
        studentId: 'STU2026142',
        email: 'rohan.das@campus.edu',
        department: 'Mechanical Engineering',
        password: 'Password123'
      }
    ];
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
    localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(users[0]));
  }

  if (!localStorage.getItem(STORAGE_KEYS.ITEMS)) {
    const items = [
      {
        id: 'item1',
        name: 'Casio fx-991EX Scientific Calculator',
        category: 'Electronics',
        condition: 'Like New',
        description: 'Solar-powered engineering calculator with protective slide case. Ideal for semester exams.',
        ownerId: 'u2',
        ownerName: 'Ananya Nair',
        ownerEmail: 'ananya.nair@campus.edu',
        sharingType: 'Lend',
        availableFrom: daysFromToday(-5),
        returnDate: daysFromToday(14),
        status: 'Available',
        image: getCategoryPresetImage('Electronics'),
        createdAt: Date.now() - 500000
      },
      {
        id: 'item2',
        name: 'Mobile chargers',
        category: 'Electronics',
        condition: 'Like New',
        description: 'Accessing e-books, PDFs, notes and online study materials.',
        ownerId: 'u2',
        ownerName: 'Aarav Sharma',
        ownerEmail: 'aarav.sharma@campus.edu',
        sharingType: 'Lend',
        availableFrom: daysFromToday(-5),
        returnDate: daysFromToday(14),
        status: 'Available',
        image: getCategoryPresetImage('Electronics'),
        createdAt: Date.now() - 500000
      },
      {
        id: 'item3',
        name: 'Micro USB cables',
        category: 'Electronics',
        condition: 'Like New',
        description: 'Transferring assignments, PDFs, notes and documents from mobile to computer.',
        ownerId: 'u2',
        ownerName: 'Sneha Paul',
        ownerEmail: 'sneha.paul@campus.edu',
        sharingType: 'Lend',
        availableFrom: daysFromToday(-5),
        returnDate: daysFromToday(14),
        status: 'Available',
        image: getCategoryPresetImage('Electronics'),
        createdAt: Date.now() - 500000
      },
      {
        id: 'item4',
        name: 'Wireless earphones',
        category: 'Electronics',
        condition: 'Like New',
        description: 'Watching study tutorials and study-related videos.',
        ownerId: 'u2',
        ownerName: 'Pratik Dey',
        ownerEmail: 'pratik.dey@campus.edu',
        sharingType: 'Lend',
        availableFrom: daysFromToday(-5),
        returnDate: daysFromToday(14),
        status: 'Available',
        image: getCategoryPresetImage('Electronics'),
        createdAt: Date.now() - 500000
      },
      {
        id: 'item5',
        name: 'External hard drives',
        category: 'Electronics',
        condition: 'Like New',
        description: 'Keeping PowerPoint presentations and seminar materials.',
        ownerId: 'u2',
        ownerName: 'Diya Mondal',
        ownerEmail: 'diya.mondal@campus.edu',
        sharingType: 'Lend',
        availableFrom: daysFromToday(-5),
        returnDate: daysFromToday(14),
        status: 'Available',
        image: getCategoryPresetImage('Electronics'),
        createdAt: Date.now() - 500000
      },
      
      {
        id: 'item6',
        name: 'Data Structures & Algorithms in C++ (4th Ed.)',
        category: 'Books & Notes',
        condition: 'Good',
        description: 'Clean textbook with handwritten exam revision sticky notes included.',
        ownerId: 'u1',
        ownerName: 'Aarav Sharma',
        ownerEmail: 'aarav.sharma@campus.edu',
        sharingType: 'Exchange',
        availableFrom: daysFromToday(-3),
        returnDate: '',
        status: 'Available',
        image: getCategoryPresetImage('Books & Notes'),
        createdAt: Date.now() - 400000
      },
      {
        id: 'item7',
        name: 'Electric Kettle 1.5L Stainless Steel',
        category: 'Hostel Items',
        condition: 'Like New',
        description: 'Auto shut-off hostel kettle, great for late-night study sessions.',
        ownerId: 'u3',
        ownerName: 'Rohan Das',
        ownerEmail: 'rohan.das@campus.edu',
        sharingType: 'Lend',
        availableFrom: daysFromToday(-10),
        returnDate: daysFromToday(7),
        status: 'Borrowed',
        image: getCategoryPresetImage('Hostel Items'),
        createdAt: Date.now() - 300000
      },
      {
        id: 'item8',
        name: 'Badminton Racket Pair & Shuttle Tube',
        category: 'Sports Equipment',
        condition: 'Good',
        description: 'Two lightweight graphite rackets ready for evening court matches.',
        ownerId: 'u2',
        ownerName: 'Ananya Nair',
        ownerEmail: 'ananya.nair@campus.edu',
        sharingType: 'Lend',
        availableFrom: daysFromToday(-1),
        returnDate: daysFromToday(10),
        status: 'Available',
        image: getCategoryPresetImage('Sports Equipment'),
        createdAt: Date.now() - 200000
      },
      {
        id: 'item9',
        name: 'White Chemistry Lab Coat (Size M)',
        category: 'Clothing',
        condition: 'Like New',
        description: 'Freshly laundered cotton lab coat free for first-year students.',
        ownerId: 'u1',
        ownerName: 'Aarav Sharma',
        ownerEmail: 'aarav.sharma@campus.edu',
        sharingType: 'Donate',
        availableFrom: daysFromToday(-2),
        returnDate: '',
        status: 'Available',
        image: getCategoryPresetImage('Clothing'),
        createdAt: Date.now() - 150000
      },
      {
        id: 'item10',
        name: 'LED Fairy Lights & Eco Paper Banners',
        category: 'Event Decorations',
        condition: 'Like New',
        description: 'Warm white string lights and reusable fest banners for club events.',
        ownerId: 'u3',
        ownerName: 'Rohan Das',
        ownerEmail: 'rohan.das@campus.edu',
        sharingType: 'Exchange',
        availableFrom: daysFromToday(0),
        returnDate: '',
        status: 'Available',
        image: getCategoryPresetImage('Event Decorations'),
        createdAt: Date.now() - 100000
      }
    ];
    localStorage.setItem(STORAGE_KEYS.ITEMS, JSON.stringify(items));
  }

  if (!localStorage.getItem(STORAGE_KEYS.REQUESTS)) {
    const requests = [
      {
        id: 'req1',
        itemId: 'item3',
        itemName: 'Electric Kettle 1.5L Stainless Steel',
        itemCategory: 'Hostel Items',
        sharingType: 'Lend',
        ownerId: 'u3',
        ownerName: 'Rohan Das',
        requesterId: 'u1',
        requesterName: 'Aarav Sharma',
        borrowDate: daysFromToday(-8),
        returnDate: daysFromToday(-1), // Intentionally 1 day past due to demonstrate Overdue tracking!
        note: 'Need it for hostel room this week.',
        status: 'Borrowed'
      },
      {
        id: 'req2',
        itemId: 'item2',
        itemName: 'Data Structures & Algorithms in C++ (4th Ed.)',
        itemCategory: 'Books & Notes',
        sharingType: 'Exchange',
        ownerId: 'u1',
        ownerName: 'Aarav Sharma',
        requesterId: 'u2',
        requesterName: 'Ananya Nair',
        borrowDate: daysFromToday(0),
        returnDate: daysFromToday(12),
        note: 'Can swap with Digital Logic Design book!',
        status: 'Pending'
      },
      {
        id: 'req3',
        itemId: 'item4',
        itemName: 'Badminton Racket Pair & Shuttle Tube',
        itemCategory: 'Sports Equipment',
        sharingType: 'Lend',
        ownerId: 'u2',
        ownerName: 'Ananya Nair',
        requesterId: 'u1',
        requesterName: 'Aarav Sharma',
        borrowDate: daysFromToday(-15),
        returnDate: daysFromToday(-8),
        note: 'Weekend inter-hostel tournament.',
        status: 'Returned'
      }
    ];
    localStorage.setItem(STORAGE_KEYS.REQUESTS, JSON.stringify(requests));
  }

  if (!localStorage.getItem(STORAGE_KEYS.ACTIVITIES)) {
    localStorage.setItem(STORAGE_KEYS.ACTIVITIES, JSON.stringify([
      { text: 'Ananya Nair requested to exchange "Data Structures & Algorithms in C++"', time: '15 mins ago' },
      { text: 'Returned "Badminton Racket Pair & Shuttle Tube" on time (+2.2 kg waste saved)', time: '2 days ago' },
      { text: 'Aarav Sharma listed "White Chemistry Lab Coat" for Donation', time: '3 days ago' }
    ]));
  }
}

// State Helpers
const getUsers = () => JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS) || '[]');
const saveUsers = (u) => localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(u));
const getCurrentUser = () => JSON.parse(localStorage.getItem(STORAGE_KEYS.CURRENT_USER) || 'null');
const setCurrentUser = (u) => localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(u));
const getItems = () => JSON.parse(localStorage.getItem(STORAGE_KEYS.ITEMS) || '[]');
const saveItems = (i) => localStorage.setItem(STORAGE_KEYS.ITEMS, JSON.stringify(i));
const getRequests = () => JSON.parse(localStorage.getItem(STORAGE_KEYS.REQUESTS) || '[]');
const saveRequests = (r) => localStorage.setItem(STORAGE_KEYS.REQUESTS, JSON.stringify(r));
const getActivities = () => JSON.parse(localStorage.getItem(STORAGE_KEYS.ACTIVITIES) || '[]');

function logActivity(text) {
  const list = getActivities();
  list.unshift({ text, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) });
  localStorage.setItem(STORAGE_KEYS.ACTIVITIES, JSON.stringify(list.slice(0, 15)));
}

function showToast(message) {
  const stack = document.getElementById('toastStack');
  const el = document.createElement('div');
  el.className = 'toast';
  el.innerHTML = `<i class="fa-solid fa-circle-check"></i> <span>${message}</span>`;
  stack.appendChild(el);
  setTimeout(() => el.remove(), 3400);
}

// Automatic Overdue Check & Dynamic Notifications
function syncOverdueStatuses() {
  const today = daysFromToday(0);
  const requests = getRequests();
  let changed = false;

  requests.forEach((req) => {
    if ((req.status === 'Borrowed' || req.status === 'Approved') && req.returnDate && req.returnDate < today) {
      req.status = 'Overdue';
      changed = true;
    }
  });
  if (changed) saveRequests(requests);
}

function buildNotifications() {
  const user = getCurrentUser();
  const requests = getRequests();
  const stored = JSON.parse(localStorage.getItem(STORAGE_KEYS.NOTIFICATIONS) || '[]');
  const dynamic = [];

  if (user) {
    requests.forEach((r) => {
      if (r.ownerId === user.id && r.status === 'Pending') {
        dynamic.push({ id: 'dyn_in_' + r.id, text: `New request from ${r.requesterName} for "${r.itemName}"`, time: 'Action needed', unread: true });
      }
      if (r.requesterId === user.id && r.status === 'Overdue') {
        dynamic.push({ id: 'dyn_ov_' + r.id, text: `Overdue alert: "${r.itemName}" was due on ${r.returnDate}`, time: 'Overdue', unread: true });
      }
      if (r.requesterId === user.id && (r.status === 'Approved' || r.status === 'Borrowed')) {
        dynamic.push({ id: 'dyn_due_' + r.id, text: `Upcoming return reminder: "${r.itemName}" due ${r.returnDate}`, time: 'Reminder', unread: false });
      }
    });
  }

  return [...dynamic, ...stored];
}

function pushNotification(text) {
  const stored = JSON.parse(localStorage.getItem(STORAGE_KEYS.NOTIFICATIONS) || '[]');
  stored.unshift({
    id: 'n_' + Date.now(),
    text,
    time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    unread: true
  });
  localStorage.setItem(STORAGE_KEYS.NOTIFICATIONS, JSON.stringify(stored.slice(0, 20)));
  renderNotifications();
}

function renderNotifications() {
  const list = buildNotifications();
  const unreadCount = list.filter((n) => n.unread).length;
  document.getElementById('notifBadge').textContent = unreadCount;

  const container = document.getElementById('notifList');
  if (!list.length) {
    container.innerHTML = `<div class="notif-item"><p>All caught up! No new notifications.</p></div>`;
    return;
  }
  container.innerHTML = list.map((n) => `
    <div class="notif-item ${n.unread ? 'unread' : ''}">
      <i class="fa-solid fa-leaf" style="color:var(--green-600);margin-top:3px;"></i>
      <div>
        <div>${n.text}</div>
        <small>${n.time}</small>
      </div>
    </div>
  `).join('');
}

// Navigation & Page Switching
function navigateTo(sectionId) {
  document.querySelectorAll('.page-section').forEach((sec) => sec.classList.remove('active'));
  const target = document.getElementById(sectionId) || document.getElementById('home');
  target.classList.add('active');

  document.querySelectorAll('.nav-link').forEach((link) => {
    link.classList.toggle('active', link.dataset.nav === sectionId);
  });
  document.getElementById('navLinks').classList.remove('open');
  window.scrollTo({ top: 0, behavior: 'smooth' });

  refreshAllViews();
}

// Render Home & Reuse Impact Calculator
function renderHomeAndImpact() {
  const items = getItems();
  const requests = getRequests();
  const users = getUsers();

  const activeListings = items.filter((i) => i.status === 'Available').length;
  const completedRequests = requests.filter((r) => ['Returned', 'Approved', 'Borrowed', 'Overdue'].includes(r.status));
  const successfulExchanges = requests.filter((r) => r.sharingType === 'Exchange' && r.status !== 'Rejected').length;
  const successfulBorrowings = requests.filter((r) => r.sharingType === 'Lend' && ['Borrowed', 'Returned', 'Approved'].includes(r.status)).length;
  const totalDonated = items.filter((i) => i.sharingType === 'Donate').length;

  const totalReused = completedRequests.length + totalDonated;
  const wasteReducedKg = items.reduce((acc, item) => {
    const isReused = item.sharingType === 'Donate' || requests.some((r) => r.itemId === item.id && r.status !== 'Rejected');
    return acc + (isReused ? (CATEGORY_WEIGHTS_KG[item.category] || 1.2) : 0);
  }, 0);

  // Home Strip
  document.getElementById('homeTotalReused').textContent = totalReused;
  document.getElementById('homeActiveListings').textContent = activeListings;
  document.getElementById('homeRegisteredStudents').textContent = users.length;
  document.getElementById('homeSuccessfulExchanges').textContent = successfulExchanges;

  // Impact Calculator Counters
  document.getElementById('impactTotalReused').textContent = totalReused;
  document.getElementById('impactTotalDonated').textContent = totalDonated;
  document.getElementById('impactTotalExchanges').textContent = successfulExchanges;
  document.getElementById('impactTotalBorrowings').textContent = successfulBorrowings;
  document.getElementById('impactWasteKg').textContent = wasteReducedKg.toFixed(1);

  // Progress Bars
  const reusePct = Math.min(100, Math.round((totalReused / 25) * 100));
  const wastePct = Math.min(100, Math.round((wasteReducedKg / 50) * 100));
  const donatePct = Math.min(100, Math.round((totalDonated / 10) * 100));

  document.getElementById('goalReusePct').textContent = reusePct + '%';
  document.getElementById('goalReuseBar').style.width = reusePct + '%';
  document.getElementById('goalWastePct').textContent = wastePct + '%';
  document.getElementById('goalWasteBar').style.width = wastePct + '%';
  document.getElementById('goalDonatePct').textContent = donatePct + '%';
  document.getElementById('goalDonateBar').style.width = donatePct + '%';

  // Category Chart
  const categories = Object.keys(CATEGORY_WEIGHTS_KG);
  const maxCount = Math.max(1, ...categories.map((c) => items.filter((i) => i.category === c).length));
  document.getElementById('impactCategoryChart').innerHTML = categories.map((cat) => {
    const count = items.filter((i) => i.category === cat).length;
    const widthPct = Math.round((count / maxCount) * 100);
    return `
      <div class="chart-row">
        <span>${cat.split(' ')[0]}</span>
        <div class="chart-bar-bg"><div class="chart-bar-fill" style="width:${widthPct}%"></div></div>
        <strong>${count}</strong>
      </div>
    `;
  }).join('');
}

// Build Product Card HTML
function createItemCardHTML(item, allowOwnerActions = false) {
  const user = getCurrentUser();
  const isOwner = user && user.id === item.ownerId;
  const actionLabel = item.sharingType === 'Exchange' ? 'Propose Exchange' : item.sharingType === 'Donate' ? 'Claim Donation' : 'Request Borrow';

  return `
    <article class="card item-card">
      <div class="item-img-wrap">
        <img src="${item.image}" alt="${item.name}" />
        <span class="status-badge status-${item.status}">${item.status}</span>
        <span class="type-chip">${item.sharingType}</span>
      </div>
      <div class="item-body">
        <div class="item-meta-top">
          <span>${item.category}</span>
          <span>Condition: ${item.condition}</span>
        </div>
        <h3>${item.name}</h3>
        <p class="item-desc">${item.description}</p>
        <div class="item-owner">
          <span><i class="fa-solid fa-user"></i> ${item.ownerName}</span>
          <span><i class="fa-regular fa-calendar"></i> ${item.availableFrom}</span>
        </div>
        <div class="item-actions">
          ${isOwner ? `
            <button class="btn btn-outline btn-sm" onclick="startEditItem('${item.id}')"><i class="fa-solid fa-pen"></i> Edit</button>
            <button class="btn btn-danger btn-sm" onclick="deleteItem('${item.id}')"><i class="fa-solid fa-trash"></i> Delete</button>
          ` : `
            <button class="btn btn-primary btn-sm btn-block" ${item.status !== 'Available' ? 'disabled style="opacity:0.55;cursor:not-allowed;"' : ''} onclick="openRequestModal('${item.id}')">
              <i class="fa-solid fa-handshake"></i> ${item.status === 'Available' ? actionLabel : 'Unavailable'}
            </button>
          `}
        </div>
      </div>
    </article>
  `;
}

// Render Browse Items
function renderBrowseItems() {
  const search = document.getElementById('browseSearch').value.trim().toLowerCase();
  const category = document.getElementById('browseCategory').value;
  const status = document.getElementById('browseStatus').value;
  const sort = document.getElementById('browseSort').value;

  let items = getItems().filter((item) => {
    const matchSearch = !search ||
      item.name.toLowerCase().includes(search) ||
      item.description.toLowerCase().includes(search) ||
      item.ownerName.toLowerCase().includes(search);
    const matchCat = category === 'All' || item.category === category;
    const matchStatus = status === 'All' || item.status === status;
    return matchSearch && matchCat && matchStatus;
  });

  if (sort === 'newest') items.sort((a, b) => b.createdAt - a.createdAt);
  if (sort === 'oldest') items.sort((a, b) => a.createdAt - b.createdAt);
  if (sort === 'name-asc') items.sort((a, b) => a.name.localeCompare(b.name));
  if (sort === 'available') items.sort((a, b) => (a.status === 'Available' ? -1 : 1));

  const grid = document.getElementById('browseItemsGrid');
  grid.innerHTML = items.length
    ? items.map((item) => createItemCardHTML(item)).join('')
    : `<div class="card" style="padding:28px;grid-column:1/-1;text-align:center;">No reusable items matched your current filters.</div>`;
}

// 9. Smart Item Matching System
document.getElementById('smartMatchForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const kw = document.getElementById('matchKeyword').value.trim().toLowerCase();
  const cat = document.getElementById('matchCategory').value;
  const type = document.getElementById('matchType').value;

  const available = getItems().filter((i) => i.status === 'Available');
  const scored = available.map((item) => {
    let score = 0;
    if (cat !== 'All' && item.category === cat) score += 3;
    if (type !== 'All' && item.sharingType === type) score += 2;
    if (kw) {
      if (item.name.toLowerCase().includes(kw)) score += 4;
      if (item.description.toLowerCase().includes(kw)) score += 2;
      if (item.category.toLowerCase().includes(kw)) score += 2;
    } else if (cat === 'All' && type === 'All') {
      score = 1;
    }
    return { item, score };
  }).filter((entry) => entry.score > 0).sort((a, b) => b.score - a.score);

  const banner = document.getElementById('smartMatchBanner');
  const resultsEl = document.getElementById('smartMatchResults');
  banner.classList.remove('hidden');

  if (scored.length > 0) {
    banner.innerHTML = `<i class="fa-solid fa-circle-check"></i> Great! We found ${scored.length} item${scored.length > 1 ? 's' : ''} matching your request.`;
    resultsEl.innerHTML = scored.map(({ item }) => createItemCardHTML(item)).join('');
  } else {
    const similar = available.slice(0, 2);
    banner.innerHTML = `<i class="fa-solid fa-lightbulb"></i> No exact match yet—here are ${similar.length} available campus items you might find helpful:`;
    resultsEl.innerHTML = similar.map((item) => createItemCardHTML(item)).join('');
  }
});

// 8. List / Edit / Delete Item
let uploadedImageData = '';
document.getElementById('itemImageFile').addEventListener('change', (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    uploadedImageData = reader.result;
    const prev = document.getElementById('itemImagePreview');
    prev.src = uploadedImageData;
    prev.classList.remove('hidden');
  };
  reader.readAsDataURL(file);
});

document.getElementById('itemSharingType').addEventListener('change', (e) => {
  const showReturn = e.target.value === 'Lend' || e.target.value === 'Borrow';
  document.getElementById('returnDateGroup').style.display = showReturn ? 'flex' : 'none';
});

document.getElementById('listItemForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const user = getCurrentUser();
  if (!user) {
    showToast('Please login first to list an item.');
    navigateTo('auth');
    return;
  }

  const name = document.getElementById('itemName').value.trim();
  const category = document.getElementById('itemCategory').value;
  const condition = document.getElementById('itemCondition').value;
  const sharingType = document.getElementById('itemSharingType').value;
  const availableFrom = document.getElementById('itemAvailableFrom').value;
  const returnDate = document.getElementById('itemReturnDate').value;
  const description = document.getElementById('itemDescription').value.trim();
  const editId = document.getElementById('editItemId').value;

  if (!name || !category || !condition || !availableFrom || !description) {
    showToast('Please fill in all required item fields.');
    return;
  }

  const items = getItems();
  if (editId) {
    const idx = items.findIndex((i) => i.id === editId);
    if (idx !== -1) {
      items[idx] = {
        ...items[idx],
        name,
        category,
        condition,
        sharingType,
        availableFrom,
        returnDate,
        description,
        image: uploadedImageData || items[idx].image
      };
      saveItems(items);
      logActivity(`Updated listing "${name}"`);
      showToast('Item updated successfully!');
    }
  } else {
    const newItem = {
      id: 'item_' + Date.now(),
      name,
      category,
      condition,
      description,
      ownerId: user.id,
      ownerName: user.fullName,
      ownerEmail: user.email,
      sharingType,
      availableFrom,
      returnDate,
      status: 'Available',
      image: uploadedImageData || getCategoryPresetImage(category),
      createdAt: Date.now()
    };
    items.unshift(newItem);
    saveItems(items);
    logActivity(`${user.fullName} listed "${name}" (${sharingType})`);
    pushNotification(`New item listed: "${name}" is now available in ${category}.`);
    showToast('Item listed and added to Browse Items!');
  }

  resetItemForm();
  navigateTo('browse');
});

function resetItemForm() {
  document.getElementById('listItemForm').reset();
  document.getElementById('editItemId').value = '';
  document.getElementById('listFormHeading').textContent = 'List a Reusable Item';
  document.getElementById('submitItemBtn').innerHTML = '<i class="fa-solid fa-paper-plane"></i> Submit Item';
  document.getElementById('cancelEditBtn').classList.add('hidden');
  document.getElementById('itemImagePreview').classList.add('hidden');
  uploadedImageData = '';
}

document.getElementById('cancelEditBtn').addEventListener('click', resetItemForm);

window.startEditItem = function (itemId) {
  const item = getItems().find((i) => i.id === itemId);
  if (!item) return;
  document.getElementById('editItemId').value = item.id;
  document.getElementById('itemName').value = item.name;
  document.getElementById('itemCategory').value = item.category;
  document.getElementById('itemCondition').value = item.condition;
  document.getElementById('itemSharingType').value = item.sharingType;
  document.getElementById('itemAvailableFrom').value = item.availableFrom;
  document.getElementById('itemReturnDate').value = item.returnDate || '';
  document.getElementById('itemDescription').value = item.description;
  document.getElementById('listFormHeading').textContent = 'Edit Listed Item';
  document.getElementById('submitItemBtn').innerHTML = '<i class="fa-solid fa-check"></i> Save Changes';
  document.getElementById('cancelEditBtn').classList.remove('hidden');
  navigateTo('list-item');
};

window.deleteItem = function (itemId) {
  const items = getItems();
  const target = items.find((i) => i.id === itemId);
  if (!target) return;
  saveItems(items.filter((i) => i.id !== itemId));
  logActivity(`Removed listing "${target.name}"`);
  showToast('Item listing deleted.');
  refreshAllViews();
};

// 10. Borrowing & Return Management
window.openRequestModal = function (itemId) {
  const user = getCurrentUser();
  if (!user) {
    showToast('Please login to send a borrow or exchange request.');
    navigateTo('auth');
    return;
  }
  const item = getItems().find((i) => i.id === itemId);
  if (!item) return;

  document.getElementById('modalItemId').value = item.id;
  document.getElementById('modalItemTitle').textContent = `${item.sharingType}: ${item.name}`;
  document.getElementById('modalItemMeta').textContent = `Owner: ${item.ownerName} (${item.ownerEmail}) • Condition: ${item.condition}`;
  document.getElementById('reqBorrowDate').value = daysFromToday(0);
  document.getElementById('reqReturnDate').value = item.returnDate || daysFromToday(7);
  document.getElementById('reqReturnDateWrap').style.display = item.sharingType === 'Donate' ? 'none' : 'flex';
  document.getElementById('requestModal').classList.remove('hidden');
};

document.getElementById('closeModalBtn').addEventListener('click', () => document.getElementById('requestModal').classList.add('hidden'));
document.getElementById('cancelModalBtn').addEventListener('click', () => document.getElementById('requestModal').classList.add('hidden'));

document.getElementById('borrowRequestForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const user = getCurrentUser();
  const itemId = document.getElementById('modalItemId').value;
  const item = getItems().find((i) => i.id === itemId);
  if (!user || !item) return;

  const newReq = {
    id: 'req_' + Date.now(),
    itemId: item.id,
    itemName: item.name,
    itemCategory: item.category,
    sharingType: item.sharingType,
    ownerId: item.ownerId,
    ownerName: item.ownerName,
    requesterId: user.id,
    requesterName: user.fullName,
    borrowDate: document.getElementById('reqBorrowDate').value,
    returnDate: document.getElementById('reqReturnDate').value,
    note: document.getElementById('reqNote').value.trim(),
    status: 'Pending'
  };

  const requests = getRequests();
  requests.unshift(newReq);
  saveRequests(requests);

  logActivity(`${user.fullName} requested "${item.name}" from ${item.ownerName}`);
  pushNotification(`Borrow request sent for "${item.name}".`);
  document.getElementById('requestModal').classList.add('hidden');
  showToast('Request sent! Track status in My Requests.');
  refreshAllViews();
});

window.updateRequestStatus = function (reqId, newStatus) {
  const requests = getRequests();
  const items = getItems();
  const req = requests.find((r) => r.id === reqId);
  if (!req) return;

  req.status = newStatus;
  const item = items.find((i) => i.id === req.itemId);

  if (item) {
    if (newStatus === 'Approved' || newStatus === 'Borrowed') {
      item.status = 'Borrowed';
    } else if (newStatus === 'Returned' || newStatus === 'Rejected') {
      item.status = 'Available';
    }
  }

  saveRequests(requests);
  saveItems(items);
  logActivity(`Request for "${req.itemName}" marked as ${newStatus}`);
  pushNotification(`Update: "${req.itemName}" request is now ${newStatus}.`);
  showToast(`Status updated to ${newStatus}`);
  refreshAllViews();
};

function renderRequests() {
  syncOverdueStatuses();
  const user = getCurrentUser();
  const requests = getRequests();

  const outgoing = user ? requests.filter((r) => r.requesterId === user.id && r.status !== 'Returned') : [];
  const incoming = user ? requests.filter((r) => r.ownerId === user.id && r.status !== 'Returned') : [];
  const history = user ? requests.filter((r) => (r.requesterId === user.id || r.ownerId === user.id) && (r.status === 'Returned' || r.status === 'Rejected')) : [];

  document.getElementById('countOutgoing').textContent = outgoing.length;
  document.getElementById('countIncoming').textContent = incoming.length;
  document.getElementById('countHistory').textContent = history.length;

  document.getElementById('reqTabOutgoing').innerHTML = outgoing.length ? outgoing.map((r) => `
    <div class="card req-card">
      <div>
        <h4>${r.itemName} <span class="status-badge status-${r.status}" style="position:static;margin-left:8px;">${r.status}</span></h4>
        <p style="font-size:0.86rem;color:var(--slate-500);">Owner: <strong>${r.ownerName}</strong> • Borrow: ${r.borrowDate} • Return Due: <strong>${r.returnDate || 'N/A'}</strong></p>
      </div>
      <div>
        ${['Approved', 'Borrowed', 'Overdue'].includes(r.status) ? `
          <button class="btn btn-primary btn-sm" onclick="updateRequestStatus('${r.id}', 'Returned')"><i class="fa-solid fa-rotate-left"></i> Mark as Returned</button>
        ` : `<span style="font-size:0.82rem;color:var(--slate-500);">Awaiting owner response</span>`}
      </div>
    </div>
  `).join('') : `<div class="card" style="padding:22px;">No active outgoing borrow requests.</div>`;

  document.getElementById('reqTabIncoming').innerHTML = incoming.length ? incoming.map((r) => `
    <div class="card req-card">
      <div>
        <h4>${r.itemName} <span class="status-badge status-${r.status}" style="position:static;margin-left:8px;">${r.status}</span></h4>
        <p style="font-size:0.86rem;color:var(--slate-500);">Requested by: <strong>${r.requesterName}</strong> • Dates: ${r.borrowDate} to ${r.returnDate || 'N/A'}</p>
        ${r.note ? `<small style="color:var(--blue-700);">Note: "${r.note}"</small>` : ''}
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;">
        ${r.status === 'Pending' ? `
          <button class="btn btn-primary btn-sm" onclick="updateRequestStatus('${r.id}', 'Approved')"><i class="fa-solid fa-check"></i> Accept</button>
          <button class="btn btn-danger btn-sm" onclick="updateRequestStatus('${r.id}', 'Rejected')"><i class="fa-solid fa-xmark"></i> Reject</button>
        ` : ''}
        ${['Approved', 'Borrowed', 'Overdue'].includes(r.status) ? `
          <button class="btn btn-outline btn-sm" onclick="updateRequestStatus('${r.id}', 'Returned')"><i class="fa-solid fa-check-double"></i> Confirm Returned</button>
        ` : ''}
      </div>
    </div>
  `).join('') : `<div class="card" style="padding:22px;">No incoming requests for your items yet.</div>`;

  document.getElementById('reqTabHistory').innerHTML = history.length ? history.map((r) => `
    <div class="card req-card">
      <div>
        <h4>${r.itemName} <span class="status-badge status-${r.status}" style="position:static;margin-left:8px;">${r.status}</span></h4>
        <p style="font-size:0.86rem;color:var(--slate-500);">${r.requesterName} ↔ ${r.ownerName} • ${r.borrowDate} to ${r.returnDate || 'Completed'}</p>
      </div>
    </div>
  `).join('') : `<div class="card" style="padding:22px;">No completed or returned history records yet.</div>`;
}

// 11. Student Dashboard
function renderDashboard() {
  const user = getCurrentUser();
  const items = getItems();
  const requests = getRequests();

  if (!user) {
    document.getElementById('dashStudentName').textContent = 'Guest Student View';
    document.getElementById('dashStudentMeta').textContent = 'Login or register to track your personal items and requests.';
    return;
  }

  document.getElementById('dashStudentName').textContent = `Welcome, ${user.fullName}!`;
  document.getElementById('dashStudentMeta').textContent = `${user.department} • ID: ${user.studentId} • ${user.email}`;

  const myItems = items.filter((i) => i.ownerId === user.id);
  const myBorrowed = requests.filter((r) => r.requesterId === user.id && ['Borrowed', 'Approved', 'Overdue'].includes(r.status));
  const myLent = requests.filter((r) => r.ownerId === user.id && ['Borrowed', 'Approved', 'Returned', 'Overdue'].includes(r.status));
  const myDonated = myItems.filter((i) => i.sharingType === 'Donate');
  const myReturns = requests.filter((r) => (r.requesterId === user.id || r.ownerId === user.id) && r.status === 'Returned');

  document.getElementById('dashItemsListed').textContent = myItems.length;
  document.getElementById('dashItemsBorrowed').textContent = myBorrowed.length;
  document.getElementById('dashItemsLent').textContent = myLent.length;
  document.getElementById('dashItemsDonated').textContent = myDonated.length;
  document.getElementById('dashSuccessfulReturns').textContent = myReturns.length;

  document.getElementById('dashMyListedItems').innerHTML = myItems.length
    ? myItems.map((i) => `<div class="mini-row"><span><strong>${i.name}</strong> (${i.sharingType})</span><span class="status-badge status-${i.status}" style="position:static;">${i.status}</span></div>`).join('')
    : '<p style="font-size:0.86rem;color:var(--slate-500);">You have not listed any items yet.</p>';

  const reminders = requests.filter((r) => (r.requesterId === user.id || r.ownerId === user.id) && ['Borrowed', 'Approved', 'Overdue'].includes(r.status));
  document.getElementById('dashReturnReminders').innerHTML = reminders.length
    ? reminders.map((r) => `<div class="mini-row"><span><strong>${r.itemName}</strong> — Due ${r.returnDate}</span><span class="status-badge status-${r.status}" style="position:static;">${r.status}</span></div>`).join('')
    : '<p style="font-size:0.86rem;color:var(--slate-500);">No upcoming return deadlines.</p>';

  const myOutgoing = requests.filter((r) => r.requesterId === user.id);
  document.getElementById('dashMyBorrowRequests').innerHTML = myOutgoing.length
    ? myOutgoing.slice(0, 4).map((r) => `<div class="mini-row"><span>${r.itemName}</span><span class="status-badge status-${r.status}" style="position:static;">${r.status}</span></div>`).join('')
    : '<p style="font-size:0.86rem;color:var(--slate-500);">No borrow requests submitted yet.</p>';

  const pendingIn = requests.filter((r) => r.ownerId === user.id);
  document.getElementById('dashLendingActivities').innerHTML = pendingIn.length
    ? pendingIn.slice(0, 4).map((r) => `<div class="mini-row"><span>${r.requesterName} → ${r.itemName}</span><span class="status-badge status-${r.status}" style="position:static;">${r.status}</span></div>`).join('')
    : '<p style="font-size:0.86rem;color:var(--slate-500);">No lending requests yet.</p>';

  document.getElementById('dashRecentActivities').innerHTML = getActivities().map((a) => `
    <div class="activity-item"><i class="fa-solid fa-leaf" style="color:var(--green-600);"></i><span>${a.text}</span><small style="margin-left:auto;color:var(--slate-500);">${a.time}</small></div>
  `).join('');
}

// 6. User Authentication & Profile
function renderProfileAndNav() {
  const user = getCurrentUser();
  const profileBox = document.getElementById('profileContent');
  const authNav = document.getElementById('navAuthLink');

  if (user) {
    authNav.innerHTML = `<i class="fa-solid fa-right-from-bracket"></i> Switch / Logout`;
    profileBox.innerHTML = `
      <div class="profile-header">
        <div class="avatar-circle">${user.fullName.charAt(0)}</div>
        <div>
          <h2>${user.fullName}</h2>
          <p style="color:var(--slate-500);">${user.department} • Student ID: <strong>${user.studentId}</strong></p>
          <span class="eyebrow" style="margin-top:6px;">Verified Campus Member</span>
        </div>
      </div>
      <div class="form-grid" style="margin-bottom:20px;">
        <div class="mini-row"><span>College Email</span><strong>${user.email}</strong></div>
        <div class="mini-row"><span>Student ID</span><strong>${user.studentId}</strong></div>
      </div>
      <button class="btn btn-danger" id="logoutBtn"><i class="fa-solid fa-right-from-bracket"></i> Logout</button>
    `;
    document.getElementById('logoutBtn').addEventListener('click', () => {
      localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
      showToast('Logged out successfully.');
      refreshAllViews();
      navigateTo('auth');
    });
  } else {
    authNav.innerHTML = `<i class="fa-solid fa-right-to-bracket"></i> Login / Register`;
    profileBox.innerHTML = `
      <h2>You are not logged in</h2>
      <p style="margin:10px 0 18px;color:var(--slate-500);">Sign in or register with your student credentials to view your campus profile.</p>
      <button class="btn btn-primary" onclick="navigateTo('auth')">Go to Login / Register</button>
    `;
  }
}

document.getElementById('showLoginTab').addEventListener('click', () => {
  document.getElementById('showLoginTab').classList.add('active');
  document.getElementById('showRegisterTab').classList.remove('active');
  document.getElementById('loginForm').classList.remove('hidden');
  document.getElementById('registerForm').classList.add('hidden');
});

document.getElementById('showRegisterTab').addEventListener('click', () => {
  document.getElementById('showRegisterTab').classList.add('active');
  document.getElementById('showLoginTab').classList.remove('active');
  document.getElementById('registerForm').classList.remove('hidden');
  document.getElementById('loginForm').classList.add('hidden');
});

document.getElementById('loginForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const email = document.getElementById('loginEmail').value.trim().toLowerCase();
  const pass = document.getElementById('loginPassword').value;
  const user = getUsers().find((u) => u.email.toLowerCase() === email && u.password === pass);

  if (!user) {
    showToast('Invalid college email or password.');
    return;
  }
  setCurrentUser(user);
  showToast(`Welcome back, ${user.fullName}!`);
  navigateTo('dashboard');
});

document.getElementById('registerForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const fullName = document.getElementById('regFullName').value.trim();
  const studentId = document.getElementById('regStudentId').value.trim();
  const email = document.getElementById('regEmail').value.trim().toLowerCase();
  const department = document.getElementById('regDepartment').value;
  const password = document.getElementById('regPassword').value;
  const confirm = document.getElementById('regConfirmPassword').value;

  if (!fullName || !studentId || !email.includes('@') || !department || password.length < 6) {
    showToast('Please complete all registration fields (password min 6 chars).');
    return;
  }
  if (password !== confirm) {
    showToast('Passwords do not match.');
    return;
  }

  const users = getUsers();
  if (users.some((u) => u.email.toLowerCase() === email)) {
    showToast('An account with this college email already exists.');
    return;
  }

  const newUser = { id: 'u_' + Date.now(), fullName, studentId, email, department, password };
  users.push(newUser);
  saveUsers(users);
  setCurrentUser(newUser);
  logActivity(`${fullName} (${department}) joined ReUse Campus`);
  showToast('Registration complete! Welcome to ReUse Campus.');
  navigateTo('dashboard');
});

function refreshAllViews() {
  syncOverdueStatuses();
  renderHomeAndImpact();
  renderBrowseItems();
  renderRequests();
  renderDashboard();
  renderProfileAndNav();
  renderNotifications();
}

// Event Listeners Setup
document.addEventListener('DOMContentLoaded', () => {
  // Attach Brand Logo PNG fallback if local logo.png is missing
  const fallbackLogo = generateBrandLogoDataURI();
  ['brandLogoImg', 'footerLogoImg'].forEach((id) => {
    const img = document.getElementById(id);
    img.onerror = () => { img.src = fallbackLogo; };
  });

  seedInitialData();

  document.querySelectorAll('[data-nav]').forEach((el) => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      navigateTo(el.dataset.nav);
    });
  });

  document.getElementById('hamburgerBtn').addEventListener('click', () => {
    document.getElementById('navLinks').classList.toggle('open');
  });

  document.getElementById('notifBellBtn').addEventListener('click', () => {
    document.getElementById('notifDropdown').classList.toggle('open');
  });

  document.getElementById('markAllReadBtn').addEventListener('click', () => {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEYS.NOTIFICATIONS) || '[]').map((n) => ({ ...n, unread: false }));
    localStorage.setItem(STORAGE_KEYS.NOTIFICATIONS, JSON.stringify(stored));
    renderNotifications();
  });

  // Browse Filters
  ['browseSearch', 'browseCategory', 'browseStatus', 'browseSort'].forEach((id) => {
    document.getElementById(id).addEventListener('input', renderBrowseItems);
    document.getElementById(id).addEventListener('change', renderBrowseItems);
  });

  document.querySelectorAll('#categoryPills .pill').forEach((pill) => {
    pill.addEventListener('click', () => {
      document.querySelectorAll('#categoryPills .pill').forEach((p) => p.classList.remove('active'));
      pill.classList.add('active');
      document.getElementById('browseCategory').value = pill.dataset.cat;
      renderBrowseItems();
    });
  });

  // Requests Tabs
  document.querySelectorAll('.tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.tab-btn').forEach((b) => b.classList.remove('active'));
      document.querySelectorAll('.req-panel').forEach((p) => p.classList.remove('active'));
      btn.classList.add('active');
      const map = { outgoing: 'reqTabOutgoing', incoming: 'reqTabIncoming', history: 'reqTabHistory' };
      document.getElementById(map[btn.dataset.reqTab]).classList.add('active');
    });
  });

  refreshAllViews();
});