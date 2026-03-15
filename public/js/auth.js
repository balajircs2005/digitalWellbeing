// ==============================
// Digital Wellbeing - Auth JS
// Login & Signup handlers
// ==============================

const API_BASE = '';

// ── Login ──
const loginForm = document.getElementById('loginForm');
if (loginForm) {
  loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;
    const btn = document.getElementById('loginBtn');
    const errorEl = document.getElementById('loginError');
    const successEl = document.getElementById('loginSuccess');

    // Reset alerts
    errorEl.style.display = 'none';
    successEl.style.display = 'none';

    // Validate
    if (!email || !password) {
      errorEl.textContent = 'Please fill in all fields.';
      errorEl.style.display = 'block';
      return;
    }

    // Loading state
    btn.innerHTML = '<span class="spinner"></span> Logging in...';
    btn.disabled = true;

    try {
      const res = await fetch(`${API_BASE}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });

      const data = await res.json();

      if (res.ok) {
        // Save token & user
        localStorage.setItem('dw_token', data.token);
        localStorage.setItem('dw_user', JSON.stringify(data.user));
        
        successEl.textContent = '✅ ' + data.message;
        successEl.style.display = 'block';

        // Redirect to dashboard
        setTimeout(() => {
          window.location.href = '/dashboard';
        }, 1000);
      } else {
        errorEl.textContent = data.message || 'Login failed. Please try again.';
        errorEl.style.display = 'block';
        btn.innerHTML = 'Log In';
        btn.disabled = false;
      }
    } catch (err) {
      errorEl.textContent = 'Connection error. Please check if the server is running.';
      errorEl.style.display = 'block';
      btn.innerHTML = 'Log In';
      btn.disabled = false;
    }
  });
}

// ── Signup ──
const signupForm = document.getElementById('signupForm');
if (signupForm) {
  signupForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    const btn = document.getElementById('signupBtn');
    const errorEl = document.getElementById('signupError');
    const successEl = document.getElementById('signupSuccess');

    // Reset alerts
    errorEl.style.display = 'none';
    successEl.style.display = 'none';

    // Validate
    if (!name || !email || !password || !confirmPassword) {
      errorEl.textContent = 'Please fill in all fields.';
      errorEl.style.display = 'block';
      return;
    }

    if (password.length < 6) {
      errorEl.textContent = 'Password must be at least 6 characters.';
      errorEl.style.display = 'block';
      return;
    }

    if (password !== confirmPassword) {
      errorEl.textContent = 'Passwords do not match.';
      errorEl.style.display = 'block';
      return;
    }

    // Loading state
    btn.innerHTML = '<span class="spinner"></span> Creating account...';
    btn.disabled = true;

    try {
      const res = await fetch(`${API_BASE}/api/auth/signup`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password })
      });

      const data = await res.json();

      if (res.ok) {
        // Save token & user
        localStorage.setItem('dw_token', data.token);
        localStorage.setItem('dw_user', JSON.stringify(data.user));
        
        successEl.textContent = '✅ ' + data.message;
        successEl.style.display = 'block';

        // Redirect to dashboard
        setTimeout(() => {
          window.location.href = '/dashboard';
        }, 1200);
      } else {
        errorEl.textContent = data.message || 'Signup failed. Please try again.';
        errorEl.style.display = 'block';
        btn.innerHTML = 'Create Account';
        btn.disabled = false;
      }
    } catch (err) {
      errorEl.textContent = 'Connection error. Please check if the server is running.';
      errorEl.style.display = 'block';
      btn.innerHTML = 'Create Account';
      btn.disabled = false;
    }
  });
}

// Redirect if already logged in
if (localStorage.getItem('dw_token')) {
  window.location.href = '/dashboard';
}
