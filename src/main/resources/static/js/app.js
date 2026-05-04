// Initialize App State
window.appState = JSON.parse(sessionStorage.getItem('bhoorakshaState')) || {
    lands: [
        { id: 1, user: "Ramu Tribal", title: "Forest Plot A - Godavari Region", area: "4.5 Acres", status: "APPROVED", coords: [] },
        { id: 2, user: "Sita Tribal", title: "Agricultural Patch B", area: "2.1 Acres", status: "PENDING", coords: [] }
    ],
    stats: { total: 1245, approved: 890, pending: 355 } // Base historic stats
};
window.saveState = function () {
    sessionStorage.setItem('bhoorakshaState', JSON.stringify(window.appState));
};

document.addEventListener('DOMContentLoaded', () => {
    // Auth UI Toggle
    const showSignup = document.getElementById('showSignup');
    const showLogin = document.getElementById('showLogin');
    const loginCard = document.getElementById('loginCard');
    const signupCard = document.getElementById('signupCard');

    if (showSignup) {
        showSignup.addEventListener('click', (e) => {
            e.preventDefault();
            loginCard.style.display = 'none';
            signupCard.style.display = 'block';
        });
    }

    if (showLogin) {
        showLogin.addEventListener('click', (e) => {
            e.preventDefault();
            signupCard.style.display = 'none';
            loginCard.style.display = 'block';
        });
    }

    // Demo Mode Auto Login
    const demoBtn = document.getElementById('demoModeBtn');
    if (demoBtn) {
        demoBtn.addEventListener('click', async () => {
            try {
                const response = await fetch('/api/auth/login', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ username: 'demo_user', password: 'demo123' })
                });
                if (response.ok) {
                    const userData = await response.json();
                    sessionStorage.setItem('isDemo', 'true');
                    sessionStorage.setItem('userName', userData.fullName || 'Demo User');
                    sessionStorage.setItem('userId', userData.id);
                    sessionStorage.setItem('role', userData.role);
                    window.location.href = 'dashboard.html';
                } else {
                    alert('Demo user not found in database.');
                }
            } catch (e) {
                alert('Backend not reachable');
            }
        });
    }

    // Login Tabs logic
    const tabUser = document.getElementById('tabUser');
    const tabAdmin = document.getElementById('tabAdmin');
    if (tabUser && tabAdmin) {
        tabUser.addEventListener('click', () => {
            tabUser.classList.add('active');
            tabAdmin.classList.remove('active');
            document.getElementById('username').value = 'demo_user';
            document.getElementById('password').value = 'demo123';
        });
        tabAdmin.addEventListener('click', () => {
            tabAdmin.classList.add('active');
            tabUser.classList.remove('active');
            document.getElementById('username').value = 'admin';
            document.getElementById('password').value = 'admin123';
        });
    }

    // Password Toggle
    const togglePassword = document.getElementById('togglePassword');
    const passwordInput = document.getElementById('password');
    if (togglePassword && passwordInput) {
        togglePassword.addEventListener('click', () => {
            const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
            passwordInput.setAttribute('type', type);
            if (type === 'text') {
                togglePassword.classList.replace('fa-eye', 'fa-eye-slash');
            } else {
                togglePassword.classList.replace('fa-eye-slash', 'fa-eye');
            }
        });
    }

    // Login Form
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const user = document.getElementById('username').value;
            const pass = document.getElementById('password').value;

            try {
                const response = await fetch('/api/auth/login', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ username: user, password: pass })
                });

                if (response.ok) {
                    const userData = await response.json();
                    sessionStorage.setItem('isDemo', 'false');
                    sessionStorage.setItem('userName', userData.fullName || user);
                    sessionStorage.setItem('userId', userData.id);
                    sessionStorage.setItem('role', userData.role);
                    window.location.href = 'dashboard.html';
                } else {
                    alert('Invalid credentials. Please try again.');
                }
            } catch (error) {
                console.warn("Backend connection error", error);
                alert("Could not connect to the backend server.");
            }
        });
    }

    // Signup Form API Integration
    const signupForm = document.getElementById('signupForm');
    if (signupForm) {
        signupForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const fullName = document.getElementById('signupFullName').value.trim();
            const username = document.getElementById('signupUsername').value.trim();
            const password = document.getElementById('signupPassword').value;
            const idType = document.getElementById('signupIdType').value;
            const idNumber = document.getElementById('signupIdNumber').value.trim();

            if (!fullName || !username || !password || !idType || !idNumber) {
                alert('Please fill in all fields.');
                return;
            }

            const userObj = {
                username: username,
                password: password,
                fullName: fullName,
                identityType: idType,
                identityNumber: idNumber
            };

            try {
                const response = await fetch('/api/auth/register', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(userObj)
                });
                if (response.ok) {
                    alert(`✅ Account created successfully!nnYour login credentials:n👤 Username: ${username}n🔑 Password: ${password}nnPlease login with these credentials.`);
                    signupForm.reset();
                    document.getElementById('showLogin').click();
                    // Pre-fill login fields
                    document.getElementById('username').value = username;
                    document.getElementById('password').value = password;
                } else {
                    const errorText = await response.text();
                    alert('Registration failed: ' + errorText);
                }
            } catch (error) {
                alert('Could not connect to the backend server.');
            }
        });
    }

    // Signup Password Toggle
    const toggleSignupPw = document.getElementById('toggleSignupPassword');
    const signupPwInput = document.getElementById('signupPassword');
    if (toggleSignupPw && signupPwInput) {
        toggleSignupPw.addEventListener('click', () => {
            const type = signupPwInput.getAttribute('type') === 'password' ? 'text' : 'password';
            signupPwInput.setAttribute('type', type);
            if (type === 'text') {
                toggleSignupPw.classList.replace('fa-eye', 'fa-eye-slash');
            } else {
                toggleSignupPw.classList.replace('fa-eye-slash', 'fa-eye');
            }
        });
    }

    // Theme Toggle
    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) {
        const icon = themeToggle.querySelector('i');
        // Check saved theme
        if (localStorage.getItem('theme') === 'dark') {
            document.documentElement.setAttribute('data-theme', 'dark');
            if (icon) icon.className = 'fas fa-sun';
        }

        themeToggle.addEventListener('click', () => {
            let currentTheme = document.documentElement.getAttribute('data-theme');
            if (currentTheme === 'dark') {
                document.documentElement.removeAttribute('data-theme');
                localStorage.setItem('theme', 'light');
                if (icon) icon.className = 'fas fa-moon';
            } else {
                document.documentElement.setAttribute('data-theme', 'dark');
                localStorage.setItem('theme', 'dark');
                if (icon) icon.className = 'fas fa-sun';
            }
        });
    }

    // Navigation Active State
    const navLinks = document.querySelectorAll('.nav-links li');
    const sections = document.querySelectorAll('.content-section');

    if (navLinks.length > 0) {
        navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                const targetId = link.getAttribute('data-target');
                if (!targetId) return; // Allow normal navigation for Logout

                e.preventDefault();
                // Remove active class
                navLinks.forEach(l => l.classList.remove('active'));
                sections.forEach(s => s.classList.add('hidden'));

                // Add active class
                link.classList.add('active');
                document.getElementById(targetId).classList.remove('hidden');

                // Update Header Title
                const sectionTitle = document.getElementById('sectionTitle');
                const navSpan = link.querySelector('span');
                if (sectionTitle && navSpan) {
                    sectionTitle.textContent = navSpan.textContent;
                    if (navSpan.hasAttribute('data-i18n')) {
                        sectionTitle.setAttribute('data-i18n', navSpan.getAttribute('data-i18n'));
                    }
                }

                // If map section, resize map to fix Leaflet rendering issue in hidden divs
                if (targetId === 'mapSection' && window.bhoorakshaMap) {
                    setTimeout(() => {
                        window.bhoorakshaMap.invalidateSize();
                    }, 100);
                }
            });
        });
    }

    // Admin Check
    const role = sessionStorage.getItem('role');
    const adminNav = document.getElementById('adminNav');
    if (role === 'ADMIN' && adminNav) {
        adminNav.classList.remove('hidden');
    }

    // Document Upload Logic
    const dropZone = document.getElementById('dropZone');
    const fileInput = document.getElementById('fileInput');
    const fileList = document.getElementById('fileList');

    if (dropZone && fileInput) {
        dropZone.addEventListener('click', () => fileInput.click());
        fileInput.addEventListener('change', async (e) => {
            const userId = sessionStorage.getItem('userId');
            if (!userId || userId === '99') return alert('Please login first to upload documents.');

            let uploadedAny = false;
            for (let file of e.target.files) {
                const formData = new FormData();
                formData.append('file', file);
                formData.append('userId', userId);

                try {
                    const res = await fetch('/api/documents/upload', {
                        method: 'POST',
                        body: formData
                    });
                    if (res.ok) {
                        uploadedAny = true;
                    } else {
                        alert('Failed to upload ' + file.name);
                    }
                } catch (error) {
                    console.error('Upload error', error);
                }
            }
            if (uploadedAny) {
                if (typeof window.renderUserDocuments === 'function') {
                    window.renderUserDocuments();
                }
                alert('Documents securely uploaded for verification! Waiting for Admin Approval.');
            }
        });
    }
});

// --- Dashboard Real-Time Logic ---
window.handleStatClick = function (type) {
    const role = sessionStorage.getItem('role') || 'USER';

    if (role === 'ADMIN') {
        if (type === 'total') {
            const searchNav = document.querySelector('[data-target="searchSection"]');
            if (searchNav) searchNav.click();
        } else if (type === 'approved') {
            const adminNav = document.querySelector('[data-target="adminSection"]');
            if (adminNav) adminNav.click();
            setTimeout(() => document.getElementById('approvedLandsSection')?.scrollIntoView({ behavior: 'smooth' }), 150);
        } else if (type === 'pending') {
            const adminNav = document.querySelector('[data-target="adminSection"]');
            if (adminNav) adminNav.click();
            setTimeout(() => document.getElementById('pendingLandsSection')?.scrollIntoView({ behavior: 'smooth' }), 150);
        }
    } else {
        // Normal user logic
        const mapNav = document.querySelector('[data-target="mapSection"]');
        if (mapNav) mapNav.click();
    }
};

window.updateDashboardStats = async function () {
    if (!window.statusChartInstance || !window.trendChartInstance) return;

    const role = sessionStorage.getItem('role');
    const userId = sessionStorage.getItem('userId');
    const isDemo = sessionStorage.getItem('isDemo') === 'true';
    if (!userId && !isDemo) return;
    
    let fetchUrl = role === 'ADMIN' ? '/api/lands/all' : `/api/lands/user/${userId}`;
    let lands = [];

    try {
        if (!isDemo) {
            const res = await fetch(fetchUrl);
            if (res.ok) {
                lands = await res.json();
            }
        }
    } catch (e) {
        console.warn('Backend fetch failed, using local state');
    }

    // Fallback to local state if fetch failed or in demo mode
    if (lands.length === 0) {
        const currentUser = sessionStorage.getItem('userName') || "Demo User";
        if (role === 'ADMIN') {
            lands = window.appState.lands;
        } else {
            lands = window.appState.lands.filter(l => l.user === currentUser || l.user === "Ramu Tribal" || l.user === "Sita Tribal");
        }
    }

    let approved = lands.filter(l => l.status === 'APPROVED').length;
    let pending = lands.filter(l => l.status === 'PENDING').length;
    let rejected = lands.filter(l => l.status === 'REJECTED').length;
    let total = lands.length;

    // Update Stats DOM
    const statCards = document.querySelectorAll('.stat-info p');
    if (statCards.length >= 3) {
        statCards[0].textContent = total.toLocaleString();
        statCards[1].textContent = approved.toLocaleString();
        statCards[2].textContent = pending.toLocaleString();
    }

    // Update Charts
    window.statusChartInstance.data.datasets[0].data = [approved, pending, rejected];
    window.statusChartInstance.update();

    window.trendChartInstance.data.datasets[0].data = [65, 80, 120, 150, 130, 180, 180 + (total * 5)];
    window.trendChartInstance.update();
};

window.renderAdminTable = async function () {
    const tbody = document.getElementById('adminTableBody');
    if (!tbody) return;
    tbody.innerHTML = '<tr><td colspan="4">Loading...</td></tr>';

    try {
        const res = await fetch('/api/lands/all');
        if (!res.ok) return;
        const lands = await res.json();
        const pendingLands = lands.filter(l => l.status === 'PENDING');

        if (pendingLands.length === 0) {
            tbody.innerHTML = '<tr><td colspan="4" style="text-align:center; padding:20px; color:#888;">No pending land applications.</td></tr>';
            return;
        }

        tbody.innerHTML = '';
        pendingLands.forEach(land => {
            const userName = land.user ? land.user.username : 'Unknown';
            tbody.innerHTML += `
                <tr>
                    <td style="padding:15px; border-bottom:1px solid var(--border-color);">${userName}</td>
                    <td style="padding:15px; border-bottom:1px solid var(--border-color);">${land.title}</td>
                    <td style="padding:15px; border-bottom:1px solid var(--border-color);">${land.area}</td>
                    <td style="padding:15px; border-bottom:1px solid var(--border-color);">
                        <div style="display:flex; gap:5px;">
                            <span class="action-icon action-edit" title="Edit Details" onclick="window.openAdminEditModal(${land.id})"><i class="fas fa-edit"></i></span>
                            <span class="action-icon action-approve" title="Approve" onclick="approveLand(${land.id})"><i class="fas fa-check"></i></span>
                            <span class="action-icon action-reject" title="Reject" onclick="rejectLand(${land.id})"><i class="fas fa-times"></i></span>
                        </div>
                    </td>
                </tr>
            `;
        });
    } catch (e) {
        console.error("Failed to load admin lands", e);
    }
};

window.renderAdminDocTable = async function () {
    const tbody = document.getElementById('adminDocTableBody');
    if (!tbody) return;
    tbody.innerHTML = '<tr><td colspan="4">Loading...</td></tr>';

    try {
        const res = await fetch('/api/documents/all');
        if (!res.ok) return;
        const docs = await res.json();
        const pendingDocs = docs.filter(d => d.status === 'PENDING');

        if (pendingDocs.length === 0) {
            tbody.innerHTML = '<tr><td colspan="4" style="text-align:center; padding:20px; color:#888;">No pending document applications.</td></tr>';
            return;
        }

        tbody.innerHTML = '';
        pendingDocs.forEach(doc => {
            tbody.innerHTML += `
                <tr>
                    <td style="padding:15px; border-bottom:1px solid var(--border-color);">${doc.userName}</td>
                    <td style="padding:15px; border-bottom:1px solid var(--border-color);"><a href="/api/documents/download/${doc.id}" target="_blank" style="color:var(--primary-green); text-decoration:underline;">${doc.fileName}</a></td>
                    <td style="padding:15px; border-bottom:1px solid var(--border-color);">${doc.status}</td>
                    <td style="padding:15px; border-bottom:1px solid var(--border-color);">
                        <button class="btn btn-primary" style="padding:5px 10px; font-size:12px; width:auto; display:inline-block;" onclick="approveDocument(${doc.id})">Approve</button>
                        <button class="btn btn-demo" style="padding:5px 10px; font-size:12px; width:auto; display:inline-block; margin-top:0; background:#D32F2F;" onclick="rejectDocument(${doc.id})">Reject</button>
                    </td>
                </tr>
            `;
        });
    } catch (e) {
        console.error("Failed to load admin docs", e);
    }
};

window.renderUserDocuments = async function () {
    const userId = sessionStorage.getItem('userId');
    const role = sessionStorage.getItem('role');
    if (!userId || role === 'ADMIN') return;

    const fileList = document.getElementById('fileList');
    if (!fileList) return;

    try {
        const res = await fetch(`/api/documents/user/${userId}`);
        if (!res.ok) return;
        const docs = await res.json();
        fileList.innerHTML = '';
        docs.forEach(doc => {
            let statusColor = doc.status === 'APPROVED' ? 'var(--success)' : (doc.status === 'REJECTED' ? 'var(--danger)' : 'var(--warning)');
            fileList.innerHTML += `
                <div style="background:var(--card-bg); padding:15px; border-radius:10px; border:1px solid var(--border-color); display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
                    <span><i class="fas fa-file" style="color:#1976D2; margin-right:10px;"></i> <a href="/api/documents/download/${doc.id}" target="_blank" style="color:var(--text-dark);">${doc.fileName}</a></span>
                    <span style="color:${statusColor}; font-weight:bold; font-size:12px;">${doc.status}</span>
                </div>
            `;
        });
    } catch (e) {
        console.error('Error fetching user documents', e);
    }
}

window.approveLand = async function (id) {
    try {
        await fetch(`/api/lands/status/${id}?status=APPROVED`, { method: 'PUT' });
        window.renderAdminTable();
        window.updateDashboardStats();
        if (typeof window.renderUserLands === 'function') window.renderUserLands();
        if (typeof window.renderApprovedLandsTable === 'function') window.renderApprovedLandsTable();
        alert('Land Approved successfully! The User Dashboard is now updated.');
    } catch (e) { alert('Error approving land'); }
};

window.rejectLand = async function (id) {
    try {
        await fetch(`/api/lands/status/${id}?status=REJECTED`, { method: 'PUT' });
        window.renderAdminTable();
        window.updateDashboardStats();
        if (typeof window.renderUserLands === 'function') window.renderUserLands();
        if (typeof window.renderApprovedLandsTable === 'function') window.renderApprovedLandsTable();
        alert('Land application Rejected.');
    } catch (e) { alert('Error rejecting land'); }
};

window.approveDocument = async function (id) {
    try {
        await fetch(`/api/documents/status/${id}?status=APPROVED`, { method: 'PUT' });
        window.renderAdminDocTable();
        alert('Document Approved successfully!');
    } catch (e) { alert('Error approving document'); }
};

window.rejectDocument = async function (id) {
    try {
        await fetch(`/api/documents/status/${id}?status=REJECTED`, { method: 'PUT' });
        window.renderAdminDocTable();
        alert('Document Rejected successfully!');
    } catch (e) { alert('Error rejecting document'); }
};

// --- SEARCH LANDS FEATURE ---
let searchMiniMapInstance = null;
let searchMiniMapLayer = null;
let currentSearchResults = [];

window.performLandSearch = async function () {
    const input = document.getElementById('landSearchInput');
    const keyword = input ? input.value.trim() : '';
    if (!keyword) {
        alert('Please enter a search keyword.');
        return;
    }

    const role = sessionStorage.getItem('role') || 'USER';
    const userId = sessionStorage.getItem('userId');
    let url = `/api/lands/search?keyword=${encodeURIComponent(keyword)}&role=${role}`;
    if (role !== 'ADMIN' && userId) {
        url += `&userId=${userId}`;
    }

    const resultsList = document.getElementById('searchResultsList');
    const emptyState = document.getElementById('searchEmptyState');
    const detailPanel = document.getElementById('landDetailPanel');

    // Hide detail panel, show results
    if (detailPanel) detailPanel.style.display = 'none';

    // Show loading
    if (resultsList) {
        resultsList.style.display = 'flex';
        resultsList.innerHTML = '<div style="text-align:center; padding:40px; color:#888;"><i class="fas fa-spinner fa-spin" style="font-size:32px; margin-bottom:10px; display:block;"></i>Searching...</div>';
    }
    if (emptyState) emptyState.style.display = 'none';

    try {
        const res = await fetch(url);
        if (!res.ok) throw new Error('Search failed');
        const lands = await res.json();
        currentSearchResults = lands;

        if (lands.length === 0) {
            resultsList.innerHTML = '';
            resultsList.style.display = 'none';
            emptyState.style.display = 'block';
            emptyState.innerHTML = `
                <i class="fas fa-search" style="font-size:64px; color:var(--border-color); margin-bottom:20px; display:block;"></i>
                <h3 style="color:var(--text-dark); font-weight:600;">No results found</h3>
                <p style="margin-top:8px;">No lands match "<strong>${keyword}</strong>". Try a different keyword.</p>
            `;
            return;
        }

        resultsList.innerHTML = '';
        lands.forEach((land, idx) => {
            const statusClass = land.status || 'PENDING';
            const ownerName = land.user ? (land.user.fullName || land.user.username) : 'Unknown';
            const docCount = land.documents ? land.documents.length : 0;

            const card = document.createElement('div');
            card.className = 'search-result-card anim-fade-up';
            card.style.animationDelay = `${idx * 0.08}s`;
            card.innerHTML = `
                <div class="result-info" style="flex:1;">
                    <h4><i class="fas fa-map-marker-alt" style="color:var(--primary-green); margin-right:8px;"></i>${land.title}</h4>
                    <p><i class="fas fa-user" style="margin-right:5px;"></i>Owner: ${ownerName} &nbsp;|&nbsp; <i class="fas fa-expand-arrows-alt" style="margin-right:5px;"></i>Area: ${land.area || 'N/A'} &nbsp;|&nbsp; <i class="fas fa-file" style="margin-right:5px;"></i>${docCount} Document${docCount !== 1 ? 's' : ''}</p>
                </div>
                <div class="result-meta">
                    <span class="search-status-badge ${statusClass}">${statusClass}</span>
                    <span style="font-size:12px; color:var(--primary-green); font-weight:600;"><i class="fas fa-arrow-right"></i> View Details</span>
                </div>
            `;
            card.addEventListener('click', () => window.showLandDetail(land));
            resultsList.appendChild(card);
        });

    } catch (e) {
        console.error('Search error', e);
        resultsList.innerHTML = '<div style="text-align:center; padding:40px; color:#D32F2F;"><i class="fas fa-exclamation-triangle" style="font-size:32px; margin-bottom:10px; display:block;"></i>Search failed. Please try again.</div>';
    }
};

window.showLandDetail = function (land) {
    const resultsList = document.getElementById('searchResultsList');
    const emptyState = document.getElementById('searchEmptyState');
    const detailPanel = document.getElementById('landDetailPanel');
    const searchResults = document.getElementById('searchResults');

    if (resultsList) resultsList.style.display = 'none';
    if (emptyState) emptyState.style.display = 'none';
    if (searchResults) searchResults.style.display = 'none';
    if (detailPanel) detailPanel.style.display = 'block';

    // Fill in details
    document.getElementById('detailTitle').textContent = land.title;
    document.getElementById('detailArea').textContent = land.area || 'N/A';
    document.getElementById('detailOwner').textContent = land.user ? (land.user.fullName || land.user.username) : 'Unknown';
    document.getElementById('detailDescription').textContent = land.description || 'No description available.';

    const badge = document.getElementById('detailStatusBadge');
    badge.textContent = land.status;
    badge.className = '';
    badge.style.cssText = 'padding:6px 14px; border-radius:20px; font-size:12px; font-weight:600;';
    if (land.status === 'APPROVED') {
        badge.style.background = 'rgba(56,142,60,0.12)';
        badge.style.color = '#388E3C';
    } else if (land.status === 'PENDING') {
        badge.style.background = 'rgba(255,160,0,0.12)';
        badge.style.color = '#F57C00';
    } else {
        badge.style.background = 'rgba(211,47,47,0.12)';
        badge.style.color = '#D32F2F';
    }

    // Documents
    const docContainer = document.getElementById('detailDocuments');
    if (land.documents && land.documents.length > 0) {
        docContainer.innerHTML = '';
        land.documents.forEach(doc => {
            const docStatusColor = doc.status === 'APPROVED' ? '#388E3C' : (doc.status === 'REJECTED' ? '#D32F2F' : '#F57C00');
            const fileIcon = doc.fileType && doc.fileType.includes('pdf') ? 'fa-file-pdf' : 'fa-file-image';
            docContainer.innerHTML += `
                <div class="detail-doc-item">
                    <div style="display:flex; align-items:center; gap:12px;">
                        <i class="fas ${fileIcon}" style="font-size:20px; color:#1976D2;"></i>
                        <div>
                            <a href="/api/documents/download/${doc.id}" target="_blank" style="color:var(--text-dark); font-weight:500; text-decoration:none;">${doc.fileName}</a>
                            <p style="font-size:11px; color:#888; margin:2px 0 0 0;">${doc.fileType || 'Unknown type'}</p>
                        </div>
                    </div>
                    <span style="color:${docStatusColor}; font-weight:600; font-size:12px;">${doc.status}</span>
                </div>
            `;
        });
    } else {
        docContainer.innerHTML = '<p style="color:#888; font-size:14px; text-align:center; padding:20px;">No documents uploaded for this land owner yet.</p>';
    }

    // Mini Map
    setTimeout(() => {
        initSearchMiniMap(land);
    }, 200);

    // Store current land for "Open Full Map" button
    window._currentDetailLand = land;
};

function initSearchMiniMap(land) {
    const mapContainer = document.getElementById('searchMiniMap');
    if (!mapContainer) return;

    // Destroy old map if exists
    if (searchMiniMapInstance) {
        searchMiniMapInstance.remove();
        searchMiniMapInstance = null;
    }

    searchMiniMapInstance = L.map('searchMiniMap').setView([17.66, 81.01], 14);

    const googleHybrid = L.tileLayer('https://{s}.google.com/vt/lyrs=s,h&x={x}&y={y}&z={z}', {
        maxZoom: 20,
        subdomains: ['mt0', 'mt1', 'mt2', 'mt3'],
        attribution: 'Map data &copy; Google'
    }).addTo(searchMiniMapInstance);

    // Try to parse GeoJSON and draw polygon
    if (land.geojsonCoordinates && land.geojsonCoordinates !== '{}') {
        try {
            const geojson = JSON.parse(land.geojsonCoordinates);
            if (geojson.geometry && geojson.geometry.coordinates) {
                const coords = geojson.geometry.coordinates[0].map(c => [c[1], c[0]]); // GeoJSON is [lng, lat], Leaflet needs [lat, lng]
                const polygon = L.polygon(coords, {
                    color: land.status === 'APPROVED' ? '#388E3C' : '#F57C00',
                    fillColor: land.status === 'APPROVED' ? '#388E3C' : '#F57C00',
                    fillOpacity: 0.4,
                    weight: 3
                }).addTo(searchMiniMapInstance);

                polygon.bindPopup(`<b>${land.title}</b><br>Area: ${land.area}<br>Status: ${land.status}`).openPopup();
                searchMiniMapInstance.fitBounds(polygon.getBounds(), { padding: [40, 40] });
                searchMiniMapLayer = polygon;
            }
        } catch (e) {
            console.warn('Could not parse GeoJSON for mini map', e);
        }
    }
}

window.closeDetailPanel = function () {
    const detailPanel = document.getElementById('landDetailPanel');
    const searchResults = document.getElementById('searchResults');
    const resultsList = document.getElementById('searchResultsList');

    if (detailPanel) detailPanel.style.display = 'none';
    if (searchResults) searchResults.style.display = 'block';
    if (resultsList && currentSearchResults.length > 0) {
        resultsList.style.display = 'flex';
    }
};

window.openInMainMap = function () {
    // Switch to the Map View tab and zoom to the land
    const navLinks = document.querySelectorAll('.nav-links li');
    const sections = document.querySelectorAll('.content-section');

    navLinks.forEach(l => l.classList.remove('active'));
    sections.forEach(s => s.classList.add('hidden'));

    const mapNav = document.querySelector('[data-target="mapSection"]');
    if (mapNav) {
        mapNav.classList.add('active');
        const sectionTitle = document.getElementById('sectionTitle');
        const navSpan = mapNav.querySelector('span');
        if (sectionTitle && navSpan) {
            sectionTitle.textContent = navSpan.textContent;
            if (navSpan.hasAttribute('data-i18n')) {
                sectionTitle.setAttribute('data-i18n', navSpan.getAttribute('data-i18n'));
            }
        }
    }
    document.getElementById('mapSection').classList.remove('hidden');

    if (window.bhoorakshaMap) {
        setTimeout(() => {
            window.bhoorakshaMap.invalidateSize();
            if (window._currentDetailLand && window._currentDetailLand.geojsonCoordinates && window._currentDetailLand.geojsonCoordinates !== '{}') {
                try {
                    const geojson = JSON.parse(window._currentDetailLand.geojsonCoordinates);
                    if (geojson.geometry && geojson.geometry.coordinates) {
                        const coords = geojson.geometry.coordinates[0].map(c => [c[1], c[0]]);
                        const polygon = L.polygon(coords, {
                            color: '#2E7D32',
                            fillColor: '#2E7D32',
                            fillOpacity: 0.5,
                            weight: 3
                        }).addTo(window.bhoorakshaMap);
                        polygon.bindPopup(`<b>${window._currentDetailLand.title}</b><br>Area: ${window._currentDetailLand.area}`).openPopup();
                        window.bhoorakshaMap.fitBounds(polygon.getBounds(), { padding: [40, 40] });
                    }
                } catch (e) {
                    console.warn('Could not parse GeoJSON for main map', e);
                }
            }
        }, 200);
    }
};

// --- APPROVED LANDS TABLE FOR ADMIN ---
let allApprovedLands = [];

window.renderApprovedLandsTable = async function () {
    const tbody = document.getElementById('approvedLandsTableBody');
    const countBadge = document.getElementById('approvedLandsCount');
    if (!tbody) return;

    tbody.innerHTML = '<tr><td colspan="6" style="text-align:center; padding:40px; color:#888;"><i class="fas fa-spinner fa-spin" style="font-size:24px; margin-bottom:10px; display:block;"></i>Loading approved lands...</td></tr>';

    try {
        const res = await fetch('/api/lands/all');
        if (!res.ok) return;
        const lands = await res.json();
        allApprovedLands = lands.filter(l => l.status === 'APPROVED');
        renderFilteredApprovedLands(allApprovedLands);
    } catch (e) {
        console.error("Failed to load approved lands", e);
        tbody.innerHTML = '<tr><td colspan="6" style="text-align:center; padding:40px; color:#D32F2F;"><i class="fas fa-exclamation-triangle" style="font-size:24px; margin-bottom:10px; display:block;"></i>Failed to load approved lands.</td></tr>';
    }
};

function renderFilteredApprovedLands(lands) {
    const tbody = document.getElementById('approvedLandsTableBody');
    const countBadge = document.getElementById('approvedLandsCount');
    if (!tbody) return;

    if (countBadge) {
        countBadge.textContent = `${lands.length} Record${lands.length !== 1 ? 's' : ''}`;
    }

    if (lands.length === 0) {
        const searchVal = document.getElementById('approvedLandSearchInput')?.value?.trim();
        if (searchVal) {
            tbody.innerHTML = `<tr><td colspan="6" style="text-align:center; padding:40px; color:#888;">
                <i class="fas fa-search" style="font-size:36px; color:var(--border-color); margin-bottom:12px; display:block;"></i>
                <p style="font-weight:600; color:var(--text-dark);">No results for "${searchVal}"</p>
                <p style="font-size:13px; margin-top:5px;">Try a different keyword</p>
            </td></tr>`;
        } else {
            tbody.innerHTML = '<tr><td colspan="6" style="text-align:center; padding:40px; color:#888;"><i class="fas fa-check-circle" style="font-size:36px; color:var(--border-color); margin-bottom:12px; display:block;"></i>No approved lands yet.</td></tr>';
        }
        return;
    }

    tbody.innerHTML = '';
    lands.forEach((land, idx) => {
        const userName = land.user ? (land.user.fullName || land.user.username) : 'Unknown';
        const tr = document.createElement('tr');
        tr.className = 'approved-land-row';
        tr.style.cssText = 'transition: all 0.3s; cursor:default;';
        tr.innerHTML = `
            <td style="padding:14px 10px; border-bottom:1px solid var(--border-color); font-weight:600; color:#888; font-size:13px;">${idx + 1}</td>
            <td style="padding:14px 10px; border-bottom:1px solid var(--border-color);">
                <div style="display:flex; align-items:center; gap:10px;">
                    <div style="width:32px; height:32px; border-radius:50%; background:linear-gradient(135deg, var(--primary-orange), #E65100); color:white; display:flex; align-items:center; justify-content:center; font-size:13px; font-weight:700; flex-shrink:0;">${userName.charAt(0).toUpperCase()}</div>
                    <span style="font-weight:500;">${userName}</span>
                </div>
            </td>
            <td style="padding:14px 10px; border-bottom:1px solid var(--border-color); font-weight:500;">
                <i class="fas fa-map-marker-alt" style="color:var(--primary-green); margin-right:6px; font-size:12px;"></i>${land.title}
            </td>
            <td style="padding:14px 10px; border-bottom:1px solid var(--border-color); color:var(--text-dark); font-weight:500;">${land.area || 'N/A'}</td>
            <td style="padding:14px 10px; border-bottom:1px solid var(--border-color);">
                <span style="background:rgba(56,142,60,0.12); color:#388E3C; padding:4px 12px; border-radius:20px; font-size:11px; font-weight:700; text-transform:uppercase; letter-spacing:0.5px;">Approved</span>
            </td>
            <td style="padding:14px 10px; border-bottom:1px solid var(--border-color);">
                <button class="btn btn-primary" style="padding:6px 14px; font-size:12px; width:auto; display:inline-block; border-radius:10px;" onclick="window.viewApprovedLandDetail(${land.id})">
                    <i class="fas fa-eye" style="margin-right:4px;"></i>View
                </button>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

window.viewApprovedLandDetail = function (landId) {
    // Navigate to the search section and trigger a detail view
    const navLinks = document.querySelectorAll('.nav-links li');
    const sections = document.querySelectorAll('.content-section');

    navLinks.forEach(l => l.classList.remove('active'));
    sections.forEach(s => s.classList.add('hidden'));

    const searchNav = document.querySelector('[data-target="searchSection"]');
    if (searchNav) {
        searchNav.classList.add('active');
        const sectionTitle = document.getElementById('sectionTitle');
        const navSpan = searchNav.querySelector('span');
        if (sectionTitle && navSpan) {
            sectionTitle.textContent = navSpan.textContent;
            if (navSpan.hasAttribute('data-i18n')) {
                sectionTitle.setAttribute('data-i18n', navSpan.getAttribute('data-i18n'));
            }
        }
    }
    document.getElementById('searchSection').classList.remove('hidden');

    // Fetch land detail and show it
    fetch(`/api/lands/${landId}`)
        .then(res => res.json())
        .then(land => {
            if (typeof window.showLandDetail === 'function') {
                window.showLandDetail(land);
            }
        })
        .catch(err => console.error('Error loading land detail', err));
};

function filterApprovedLands() {
    const input = document.getElementById('approvedLandSearchInput');
    const clearBtn = document.getElementById('approvedSearchClear');
    const keyword = input ? input.value.trim().toLowerCase() : '';

    // Show/hide clear button
    if (clearBtn) {
        clearBtn.style.display = keyword.length > 0 ? 'block' : 'none';
    }

    if (!keyword) {
        renderFilteredApprovedLands(allApprovedLands);
        return;
    }

    const filtered = allApprovedLands.filter(land => {
        const userName = land.user ? (land.user.fullName || land.user.username || '') : '';
        const title = land.title || '';
        const area = land.area || '';
        return userName.toLowerCase().includes(keyword) ||
            title.toLowerCase().includes(keyword) ||
            area.toLowerCase().includes(keyword);
    });

    renderFilteredApprovedLands(filtered);
}

// Initial renders
document.addEventListener('DOMContentLoaded', () => {
    if (document.getElementById('adminTableBody')) {
        window.renderAdminTable();
    }
    if (document.getElementById('adminDocTableBody')) {
        window.renderAdminDocTable();
    }
    if (document.getElementById('fileList')) {
        window.renderUserDocuments();
    }
    // Render approved lands table for admin
    if (document.getElementById('approvedLandsTableBody')) {
        window.renderApprovedLandsTable();
    }

    // Approved Lands search bar listeners
    const approvedSearchInput = document.getElementById('approvedLandSearchInput');
    const approvedSearchClear = document.getElementById('approvedSearchClear');
    if (approvedSearchInput) {
        approvedSearchInput.addEventListener('input', () => filterApprovedLands());
        approvedSearchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') filterApprovedLands();
        });
    }
    if (approvedSearchClear) {
        approvedSearchClear.addEventListener('click', () => {
            const input = document.getElementById('approvedLandSearchInput');
            if (input) input.value = '';
            approvedSearchClear.style.display = 'none';
            renderFilteredApprovedLands(allApprovedLands);
        });
    }

    // Search bar listeners
    const searchBtn = document.getElementById('landSearchBtn');
    const searchInput = document.getElementById('landSearchInput');
    if (searchBtn) {
        searchBtn.addEventListener('click', () => window.performLandSearch());
    }
    if (searchInput) {
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') window.performLandSearch();
        });
    }

    // Initialize Rights
    if (document.getElementById('rightsGrid')) {
        window.renderRights();
    }

    const rightsSearchInput = document.getElementById('rightsSearchInput');
    if (rightsSearchInput) {
        rightsSearchInput.addEventListener('input', () => window.filterRights());
    }
});

// --- ADVANCED RIGHTS SECTION ---
;(function () {
    const bases = [
        { e: 'Forest Rights Act', h: 'वन अधिकार अधिनियम', t: 'అటవీ హక్కుల చట్టం', icon: 'fa-tree', color: '#2E7D32' },
        { e: 'PESA Act', h: 'पेसा अधिनियम', t: 'పెసా చట్టం', icon: 'fa-users', color: '#F57C00' },
        { e: 'Wildlife Protection Act', h: 'वन्यजीव संरक्षण अधिनियम', t: 'వన్యప్రాణి సంరక్షణ చట్టం', icon: 'fa-paw', color: '#1976D2' },
        { e: 'SC/ST Atrocities Act', h: 'एससी/एसटी अत्याचार निवारण अधिनियम', t: 'ఎస్సీ/ఎస్టీ అట్రాసిటీ చట్టం', icon: 'fa-balance-scale', color: '#8E24AA' },
        { e: 'Right to Education', h: 'शिक्षा का अधिकार', t: 'విద్యా హక్కు', icon: 'fa-book', color: '#0097A7' },
        { e: 'Right to Information', h: 'सूचना का अधिकार', t: 'సమాచార জ্ঞ', icon: 'fa-info-circle', color: '#D32F2F' },
        { e: 'National Rural Employment Guarantee', h: 'राष्ट्रीय ग्रामीण रोजगार गारंटी', t: 'జాతీయ గ్రామీణ ఉపాధి హామీ', icon: 'fa-hard-hat', color: '#795548' },
        { e: 'Land Acquisition Act', h: 'भूमि अधिग्रहण अधिनियम', t: 'భూ సేకరణ చట్టం', icon: 'fa-map', color: '#C2185B' },
        { e: 'Biological Diversity Act', h: 'जैविक विविधता अधिनियम', t: 'జీవ వైవిధ్య చట్టం', icon: 'fa-leaf', color: '#4CAF50' },
        { e: 'Gram Sabha Empowerment', h: 'ग्राम सभा सशक्तिकरण', t: 'గ్రామ సభ సాధికారత', icon: 'fa-landmark', color: '#FF9800' }
    ];

    const modifiers = [
        { e: 'Section A: General Provisions', h: 'खंड ए: सामान्य प्रावधान', t: 'విభాగం A: సాధారణ నిబంధనలు' },
        { e: 'Section B: Protection Guidelines', h: 'खंड बी: सुरक्षा दिशानिर्देश', t: 'విభాగం B: రక్షణ మార్గదర్శకాలు' },
        { e: 'Section C: Enforcement Rules', h: 'खंड सी: प्रवर्तन नियम', t: 'విభాగం C: అమలు నియమాలు' },
        { e: 'Clause 1: Tribal Focus', h: 'खंड 1: जनजातीय फोकस', t: 'క్లాజ్ 1: గిరిజన దృష్టి' },
        { e: 'Clause 2: Land Allocation', h: 'खंड 2: भूमि आवंटन', t: 'క్లాజ్ 2: భూమి కేటాయింపు' },
        { e: 'Amendment 2012', h: 'संशोधन 2012', t: 'సవరణ 2012' },
        { e: 'Amendment 2018', h: 'संशोधन 2018', t: 'సవరణ 2018' },
        { e: 'Part IV: Penalties', h: 'भाग IV: दंड', t: 'పార్ట్ IV: జరిమానాలు' },
        { e: 'Schedule I: Exemptions', h: 'अनुसूची I: छूट', t: 'షెడ్యూల్ I: మినహాయింపులు' },
        { e: 'Chapter 3: Directives', h: 'अध्याय 3: निर्देश', t: 'అధ్యాయం 3: ఆదేశాలు' }
    ];

    const desc_e = 'This right focuses on the continuous development and protection of fundamental liberties. It guarantees a structured mechanism to enforce laws that safeguard individuals from historical injustices and marginalization.';
    const desc_h = 'यह अधिकार मौलिक स्वतंत्रता के निरंतर विकास और संरक्षण पर केंद्रित है। यह ऐतिहासिक अन्यायों और हाशिए से व्यक्तियों की सुरक्षा करने वाले कानूनों को लागू करने के लिए एक संरचित तंत्र की गारंटी देता है।';
    const desc_t = 'ఈ హక్కు ప్రాథమిక స్వేచ్ఛల నిరంతర అభివృద్ధి మరియు రక్షణపై దృష్టి పెడుతుంది. ఇది చారిత్రక అన్యాయాలు మరియు అట్టడుగున ఉన్న వ్యక్తులను రక్షించే చట్టాలను అమలు చేయడానికి నిర్మాణాత్మక యంత్రాంగానికి హామీ ఇస్తుంది.';

    const sugg_e = 'Ensure proper documentation and approach the local Gram Sabha for resolution. Keep track of application numbers. Consult a local paralegal worker if the claim is unjustly delayed.';
    const sugg_h = 'उचित दस्तावेज़ीकरण सुनिश्चित करें और समाधान के लिए स्थानीय ग्राम सभा से संपर्क करें। आवेदन संख्या पर नज़र रखें। यदि दावे में अनुचित रूप से देरी होती है, तो स्थानीय पैरालीगल कार्यकर्ता से परामर्श लें।';
    const sugg_t = 'సరైన డాక్యుమెంటేషన్‌ను నిర్ధారించుకోండి మరియు పరిష్కారం కోసం స్థానిక గ్రామ సభను ఆశ్రయించండి. అప్లికేషన్ నంబర్‌లను ట్రాక్ చేయండి. దావా అన్యాయంగా ఆలస్యం అయితే స్థానిక పారాలీగల్ వర్కర్‌ను సంప్రదించండి.';

    const ex_e = 'For instance, claiming community forest rights over non-timber forest produce or challenging an illegal eviction order from traditional homelands.';
    const ex_h = 'उदाहरण के लिए, गैर-इमारती लकड़ी के वनोपज पर सामुदायिक वन अधिकारों का दावा करना या पारंपरिक मातृभूमि से अवैध बेदखली के आदेश को चुनौती देना।';
    const ex_t = 'ఉదాహరణకు, కలప రహిత అటవీ ఉత్పత్తులపై కమ్యూనిటీ అటవీ హక్కులను క్లెయిమ్ చేయడం లేదా సాంప్రదాయ మాతృభూమిల నుండి చట్టవిరుద్ధమైన తొలగింపు ఉత్తర్వును సవాలు చేయడం.';

    const prob_e = 'Problem: Lack of awareness often leads to exploitation. Solution: Regular legal literacy camps and utilizing the Bhooraksha digital portal for transparent tracking.';
    const prob_h = 'समस्या: जागरूकता की कमी अक्सर शोषण की ओर ले जाती है। समाधान: नियमित विधिक साक्षरता शिविर और पारदर्शी ट्रैकिंग के लिए भूरक्षा डिजिटल पोर्टल का उपयोग।';
    const prob_t = 'సమస్య: అవగాహన లేకపోవడం తరచుగా దోపిడీకి దారితీస్తుంది. పరిష్కారం: రెగ్యులర్ లీగల్ అక్షరాస్యత శిబిరాలు మరియు పారదర్శక ట్రాకింగ్ కోసం భూరక్ష డిజిటల్ పోర్టల్‌ని ఉపయోగించడం.';

    const impact_e = 'Proposed in the late 20th century, it has empowered millions by democratizing resource management and providing legal standing to marginalized groups.';
    const impact_h = '20वीं सदी के अंत में प्रस्तावित, इसने संसाधन प्रबंधन का लोकतंत्रीकरण करके और हाशिए के समूहों को कानूनी मान्यता प्रदान करके लाखों लोगों को सशक्त बनाया है।';
    const impact_t = '20వ శతాబ్దం చివరలో ప్రతిపాదించబడిన ఇది, వనరుల నిర్వహణను ప్రజాస్వామ్యీకరించడం ద్వారా మరియు అట్టడుగు వర్గాలకు చట్టబద్ధమైన స్థానం కల్పించడం ద్వారా లక్షలాది మందికి సాధికారత కల్పించింది.';

    const rights = [];
    let count = 1;

    bases.forEach((b, bIdx) => {
        modifiers.forEach((m, mIdx) => {
            const date = 1970 + (bIdx * 5) + (mIdx % 5);
            rights.push({
                id: 'right_' + count,
                icon: b.icon,
                color: b.color,
                date: date,
                en: {
                    title: `${b.e} - ${m.e}`,
                    short: `Key provisions under ${b.e} specifically dealing with ${m.e.toLowerCase()}.`,
                    desc: desc_e,
                    sugg: sugg_e,
                    ex: ex_e,
                    prob: prob_e,
                    impact: impact_e
                },
                hi: {
                    title: `${b.h} - ${m.h}`,
                    short: `${b.h} के तहत मुख्य प्रावधान जो विशेष रूप से ${m.h} से संबंधित हैं।`,
                    desc: desc_h,
                    sugg: sugg_h,
                    ex: ex_h,
                    prob: prob_h,
                    impact: impact_h
                },
                te: {
                    title: `${b.t} - ${m.t}`,
                    short: `${b.t} కింద ముఖ్యమైన నిబంధనలు ${m.t} తో వ్యవహరిస్తాయి.`,
                    desc: desc_t,
                    sugg: sugg_t,
                    ex: ex_t,
                    prob: prob_t,
                    impact: impact_t
                }
            });
            count++;
        });
    });

    window.rightsData = rights;
})();

let currentOpenedRightId = null;

window.renderRights = function (filterText = '') {
    const grid = document.getElementById('rightsGrid');
    if (!grid || !window.rightsData) return;

    const lang = localStorage.getItem('lang') || 'en';
    const keyword = filterText.toLowerCase();

    grid.innerHTML = '';

    let count = 0;
    window.rightsData.forEach((right, index) => {
        const langData = right[lang] || right['en'];
        const title = langData.title || '';
        const short = langData.short || '';

        if (keyword && !title.toLowerCase().includes(keyword) && !short.toLowerCase().includes(keyword)) {
            return;
        }

        count++;
        const delay = (count % 10) * 0.1;

        const card = document.createElement('div');
        card.className = 'stat-card anim-pop-in';
        card.style.cssText = `flex-direction:column; align-items:flex-start; cursor:pointer; padding:25px; transition:transform 0.3s, box-shadow 0.3s; animation-delay: ${delay}s; border:1px solid rgba(0,0,0,0.05);`;
        card.onmouseover = () => { card.style.transform = 'translateY(-5px)'; card.style.boxShadow = '0 15px 30px rgba(0,0,0,0.1)'; };
        card.onmouseout = () => { card.style.transform = 'none'; card.style.boxShadow = 'var(--shadow)'; };
        card.onclick = () => window.openRightDetail(right.id);

        card.innerHTML = `
            <div style="display:flex; justify-content:space-between; width:100%; align-items:center; margin-bottom:15px;">
                <div style="width:40px; height:40px; border-radius:12px; background:rgba(0,0,0,0.05); display:flex; align-items:center; justify-content:center; color:${right.color}; font-size:20px;">
                    <i class="fas ${right.icon}"></i>
                </div>
                <span style="font-size:12px; font-weight:700; color:#888; background:var(--bg-light); padding:4px 10px; border-radius:20px;">${right.date}</span>
            </div>
            <h3 style="color:var(--text-dark); font-size:18px; margin-bottom:8px; line-height:1.3;">${title}</h3>
            <p style="font-size:14px; margin-top:5px; font-weight:normal; line-height:1.5; color:#666;">${short}</p>
        `;
        grid.appendChild(card);
    });

    if (count === 0) {
        grid.innerHTML = `<div style="grid-column: 1 / -1; text-align:center; padding:50px; color:#888;">
            <i class="fas fa-search" style="font-size:40px; margin-bottom:15px; color:var(--border-color);"></i>
            <h3>No rights found</h3>
            <p>Try adjusting your search terms.</p>
        </div>`;
    }
};

window.filterRights = function() {
    const input = document.getElementById('rightsSearchInput');
    if (input) {
        window.renderRights(input.value);
    }
};

window.openRightDetail = function(rightId) {
    currentOpenedRightId = rightId;
    window.updateRightModalLanguage();
    
    const gridContainer = document.getElementById('legalGridContainer');
    const detailContainer = document.getElementById('rightDetailContainer');
    
    if(gridContainer && detailContainer) {
        gridContainer.style.opacity = '0';
        gridContainer.style.transform = 'translateX(-50px)';
        
        setTimeout(() => {
            gridContainer.style.display = 'none';
            detailContainer.style.display = 'block';
            
            // Force reflow
            void detailContainer.offsetWidth;
            
            detailContainer.style.opacity = '1';
            detailContainer.style.transform = 'translateX(0)';
            
            document.getElementById('legalSection').scrollIntoView({behavior: 'smooth', block: 'start'});
        }, 300);
    }
};

window.closeRightDetail = function() {
    currentOpenedRightId = null;
    
    const gridContainer = document.getElementById('legalGridContainer');
    const detailContainer = document.getElementById('rightDetailContainer');
    
    if(gridContainer && detailContainer) {
        detailContainer.style.opacity = '0';
        detailContainer.style.transform = 'translateX(50px)';
        
        setTimeout(() => {
            detailContainer.style.display = 'none';
            gridContainer.style.display = 'block';
            
            // Force reflow
            void gridContainer.offsetWidth;
            
            gridContainer.style.opacity = '1';
            gridContainer.style.transform = 'translateX(0)';
            
            document.getElementById('legalSection').scrollIntoView({behavior: 'smooth', block: 'start'});
        }, 300);
    }
};

window.updateRightModalLanguage = function() {
    if (!currentOpenedRightId || !window.rightsData) return;
    const right = window.rightsData.find(r => r.id === currentOpenedRightId);
    if (!right) return;

    const lang = localStorage.getItem('lang') || 'en';
    const langData = right[lang] || right['en'];

    const titleEl = document.getElementById('modalRightTitle');
    if(titleEl) titleEl.innerHTML = `<i class="fas ${right.icon}" style="color:${right.color};"></i> ${langData.title}`;
    
    const dateEl = document.getElementById('modalRightDate');
    if(dateEl) dateEl.textContent = `Est. ${right.date}`;

    const descEl = document.getElementById('modalRightDesc');
    if(descEl) descEl.textContent = langData.desc;

    const suggEl = document.getElementById('modalRightSuggestions');
    if(suggEl) suggEl.textContent = langData.sugg;

    const exEl = document.getElementById('modalRightExamples');
    if(exEl) exEl.textContent = langData.ex;

    const probEl = document.getElementById('modalRightProbSol');
    if(probEl) probEl.textContent = langData.prob;

    const impactEl = document.getElementById('modalRightImpact');
    if(impactEl) impactEl.textContent = langData.impact;
};
window.openAdminEditModal = async function(id) {
    try {
        const res = await fetch(`/api/lands/${id}`);
        if(!res.ok) return;
        const land = await res.json();
        
        document.getElementById('editLandId').value = land.id;
        document.getElementById('editLandTitle').value = land.title;
        document.getElementById('editLandArea').value = land.area.replace(' Acres', '');
        document.getElementById('editLandDesc').value = land.description || '';
        document.getElementById('editLandStatus').value = land.status;
        
        document.getElementById('adminEditModal').classList.remove('hidden');
    } catch(e) {
        console.error("Error loading land for edit", e);
    }
};

window.closeAdminEditModal = function() {
    document.getElementById('adminEditModal').classList.add('hidden');
};

document.getElementById('updateLandBtn')?.addEventListener('click', async () => {
    const id = document.getElementById('editLandId').value;
    const title = document.getElementById('editLandTitle').value.trim();
    const area = document.getElementById('editLandArea').value.trim() + " Acres";
    const desc = document.getElementById('editLandDesc').value.trim();
    const status = document.getElementById('editLandStatus').value;
    
    try {
        // Update land details via save endpoint (it supports updates if ID is present)
        // We need to fetch the existing land first to keep geojson coordinates
        const getRes = await fetch(`/api/lands/${id}`);
        const landData = await getRes.json();
        
        landData.title = title;
        landData.area = area;
        landData.description = desc;
        landData.status = status;
        
        const res = await fetch(`/api/lands/save?userId=${landData.user.id}`, {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify(landData)
        });
        
        if(res.ok) {
            alert("Land updated successfully!");
            window.closeAdminEditModal();
            window.renderAdminTable();
            window.renderApprovedLandsTable();
            window.updateDashboardStats();
        }
    } catch(e) {
        console.error("Error updating land", e);
        alert("Failed to update land details.");
    }
});
