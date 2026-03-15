// ==============================
// Digital Wellbeing - Main JS
// Shared across all pages
// ==============================

const API_BASE = '';

// ── Navbar scroll effect ──
window.addEventListener('scroll', () => {
  const navbar = document.getElementById('navbar');
  if (navbar) {
    navbar.classList.toggle('scrolled', window.scrollY > 20);
  }
});

// ── Mobile nav toggle ──
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });

  // Close when clicking a link
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
    });
  });
}

// ── Auth state management ──
function updateNavAuth() {
  const navAuth = document.getElementById('navAuth');
  if (!navAuth) return;

  const token = localStorage.getItem('dw_token');
  const user = JSON.parse(localStorage.getItem('dw_user') || '{}');

  if (token && user.name) {
    const initial = user.name.charAt(0).toUpperCase();
    navAuth.innerHTML = `
      <div class="user-menu">
        <button class="user-btn" id="userBtn">
          <div class="user-avatar">${initial}</div>
          <span>${user.name.split(' ')[0]}</span>
        </button>
        <div class="user-dropdown" id="userDropdown">
          <a href="/dashboard">📊 Dashboard</a>
          <a href="/tracker">📱 Track Screen Time</a>
          <button class="logout" onclick="logout()">🚪 Log Out</button>
        </div>
      </div>
    `;

    // Toggle dropdown
    const userBtn = document.getElementById('userBtn');
    const dropdown = document.getElementById('userDropdown');
    userBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      dropdown.classList.toggle('open');
    });

    document.addEventListener('click', () => {
      dropdown.classList.remove('open');
    });

    // Update hero CTA if exists
    const heroBtn = document.getElementById('heroGetStarted');
    if (heroBtn) {
      heroBtn.textContent = 'Go to Dashboard';
      heroBtn.href = '/dashboard';
    }
  } else {
    navAuth.innerHTML = `
      <a href="/login" class="btn btn-secondary btn-sm">Log In</a>
      <a href="/signup" class="btn btn-primary btn-sm">Sign Up</a>
    `;
  }
}

function logout() {
  localStorage.removeItem('dw_token');
  localStorage.removeItem('dw_user');
  window.location.href = '/';
}

// ── Toast notifications ──
function showToast(message, type = 'success') {
  const toast = document.getElementById('toast');
  if (!toast) return;
  
  toast.textContent = message;
  toast.className = `toast toast-${type} show`;

  setTimeout(() => {
    toast.classList.remove('show');
  }, 3500);
}

// ── Initialize ──
document.addEventListener('DOMContentLoaded', () => {
  updateNavAuth();
});
