const loginTab = document.getElementById('login-tab');
const signupTab = document.getElementById('signup-tab');
const loginForm = document.getElementById('login-form');
const signupForm = document.getElementById('signup-form');
const authCard = document.getElementById('auth-card');
const profileCard = document.getElementById('profile-card');
const messageEl = document.getElementById('message');
const profileInfo = document.getElementById('profile-info');
const fetchSecretBtn = document.getElementById('fetch-secret');
const logoutBtn = document.getElementById('logout');
const secretResult = document.getElementById('secret-result');

function showMessage(text, isError = false) {
  messageEl.textContent = text;
  messageEl.style.background = isError ? '#fee2e2' : '#ecfdf5';
  messageEl.style.color = isError ? '#991b1b' : '#064e3b';
  messageEl.style.borderColor = isError ? '#fecaca' : '#d1fae5';
}

function clearMessage() {
  messageEl.textContent = '';
}

function showProfile(user) {
  profileInfo.innerHTML = `
    <p><strong>Name:</strong> ${user.name}</p>
    <p><strong>Email:</strong> ${user.email}</p>
  `;
  authCard.classList.add('hidden');
  profileCard.classList.remove('hidden');
  clearMessage();
}

function showAuth() {
  authCard.classList.remove('hidden');
  profileCard.classList.add('hidden');
}

loginTab.addEventListener('click', () => {
  loginTab.classList.add('active');
  signupTab.classList.remove('active');
  loginForm.classList.remove('hidden');
  signupForm.classList.add('hidden');
  clearMessage();
});

signupTab.addEventListener('click', () => {
  signupTab.classList.add('active');
  loginTab.classList.remove('active');
  signupForm.classList.remove('hidden');
  loginForm.classList.add('hidden');
  clearMessage();
});

async function request(path, data) {
  const res = await fetch(path, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  return res.json().then((body) => {
    if (!res.ok) {
      throw new Error(body.error || 'Request failed');
    }
    return body;
  });
}

loginForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  const email = document.getElementById('login-email').value;
  const password = document.getElementById('login-password').value;

  try {
    const data = await request('/api/login', { email, password });
    showProfile(data.user);
  } catch (error) {
    showMessage(error.message, true);
  }
});

signupForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  const name = document.getElementById('signup-name').value;
  const email = document.getElementById('signup-email').value;
  const password = document.getElementById('signup-password').value;

  try {
    const data = await request('/api/signup', { name, email, password });
    showProfile(data.user);
  } catch (error) {
    showMessage(error.message, true);
  }
});

fetchSecretBtn.addEventListener('click', async () => {
  secretResult.textContent = 'Loading protected content...';
  try {
    const res = await fetch('/api/secret');
    const body = await res.json();
    if (!res.ok) throw new Error(body.error || 'Unable to load secret');
    secretResult.textContent = body.message;
    secretResult.style.borderColor = '#d1fae5';
  } catch (error) {
    secretResult.textContent = error.message;
    secretResult.style.borderColor = '#fecaca';
  }
});

logoutBtn.addEventListener('click', async () => {
  await fetch('/api/logout', { method: 'POST' });
  showAuth();
  showMessage('You have logged out successfully.');
});

async function loadProfile() {
  try {
    const res = await fetch('/api/profile');
    const body = await res.json();
    if (!res.ok) {
      showAuth();
      return;
    }
    showProfile(body.user);
  } catch (err) {
    showAuth();
  }
}

loadProfile();
