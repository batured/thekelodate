// Frontend JS to handle signup, login, profile, swiping and matches.
// This is a minimal client that uses the backend API at /api/*
// It stores JWT in localStorage under 'tk_token'.

const api = (path, opts={})=>{
  const token = localStorage.getItem('tk_token');
  const headers = opts.headers || {};
  if(token) headers['Authorization'] = 'Bearer '+token;
  return fetch('/api'+path, {...opts, headers}).then(r=>r.json());
};

// Signup
const signupForm = document.getElementById('signupForm');
if(signupForm){
  signupForm.addEventListener('submit', async e=>{
    e.preventDefault();
    const form = new FormData();
    form.append('name', document.getElementById('name').value);
    form.append('email', document.getElementById('email').value);
    form.append('password', document.getElementById('password').value);
    form.append('gender', document.getElementById('gender').value);
    form.append('dob', document.getElementById('dob').value);
    form.append('bio', document.getElementById('bio').value);
    const avatar = document.getElementById('avatar').files[0];
    if(avatar) form.append('avatar', avatar);
    const res = await fetch('/api/auth/signup',{method:'POST',body:form});
    const json = await res.json();
    if(res.ok && json.token){ localStorage.setItem('tk_token', json.token); location.href='/frontend/profile.html' }
    else alert(json.message||'Signup failed');
  });
}

// Login
const loginForm = document.getElementById('loginForm');
if(loginForm){
  loginForm.addEventListener('submit', async e=>{
    e.preventDefault();
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const res = await fetch('/api/auth/login',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email,password})});
    const json = await res.json();
    if(res.ok && json.token){ localStorage.setItem('tk_token', json.token); location.href='/frontend/profile.html' }
    else alert(json.message||'Login failed');
  });
}

// Profile page load & save
const profileForm = document.getElementById('profileForm');
if(profileForm){
  async function loadProfile(){
    const json = await api('/users/me');
    if(json.user){
      document.getElementById('name').value = json.user.name || '';
      document.getElementById('bio').value = json.user.bio || '';
    } else if(json.message==='Unauthenticated') location.href='/frontend/login.html';
  }
  loadProfile();
  profileForm.addEventListener('submit', async e=>{
    e.preventDefault();
    const form = new FormData();
    form.append('name', document.getElementById('name').value);
    form.append('bio', document.getElementById('bio').value);
    const avatar = document.getElementById('avatar').files[0];
    if(avatar) form.append('avatar', avatar);
    const res = await fetch('/api/users/me',{method:'PUT',headers:{},body:form});
    const json = await res.json();
    if(res.ok) alert('Profile updated');
    else alert(json.message||'Update failed');
  });
}

// Logout buttons
['logoutBtn','logoutBtn2','logoutBtn3'].forEach(id=>{
  const el = document.getElementById(id);
  if(el) el.addEventListener('click', e=>{ e.preventDefault(); localStorage.removeItem('tk_token'); location.href='/frontend/login.html' })
});

// Load discover cards for profile page
const cardsEl = document.getElementById('cards');
if(cardsEl){
  async function loadDiscover(){
    const json = await api('/users/discover');
    cardsEl.innerHTML = '';
    if(json.users && json.users.length){
      json.users.forEach(u=>{
        const d = document.createElement('div');
        d.className='card';
        d.innerHTML = `<img src="${u.avatar||'/assets/img/default.png'}" style="width:100%;height:140px;object-fit:cover;border-radius:8px"/><h4>${u.name||'No name'}</h4><p>${u.bio||''}</p>
          <button data-id="${u._id}" class="like">Like</button> <button data-id="${u._id}" class="dis">Nope</button>`;
        cardsEl.appendChild(d);
      });
      cardsEl.addEventListener('click',async e=>{
        if(e.target.matches('.like')){
          const id = e.target.dataset.id;
          await api('/users/like/'+id,{method:'POST'});
          e.target.textContent='Liked';
        } else if(e.target.matches('.dis')){
          const id = e.target.dataset.id;
          await api('/users/dislike/'+id,{method:'POST'});
          e.target.textContent='Skipped';
        }
      });
    } else cardsEl.innerHTML = '<p>No users found</p>';
  }
  loadDiscover();
}

// Matches page
const matchesGrid = document.getElementById('matchesGrid');
if(matchesGrid){
  (async ()=>{
    const json = await api('/matches');
    matchesGrid.innerHTML = '';
    if(json.matches && json.matches.length){
      json.matches.forEach(m=>{
        const other = m.users.find(u=>u._id!==json.meId) || m.users[0];
        const div = document.createElement('div');
        div.className='card';
        div.innerHTML = `<img src="${other.avatar||'/assets/img/default.png'}" style="width:100%;height:140px;object-fit:cover;border-radius:8px"/><h4>${other.name}</h4><p>${other.bio||''}</p><a class="btn" href="/frontend/chat.html?match=${m._id}">Chat</a>`;
        matchesGrid.appendChild(div);
      });
    } else matchesGrid.innerHTML='<p>No matches yet</p>';
  })();
}
