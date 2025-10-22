// Chat frontend using socket.io
const socket = io();
const matchesList = document.getElementById('matchesList');
const messagesEl = document.getElementById('messages');
const messageForm = document.getElementById('messageForm');
const messageInput = document.getElementById('messageInput');

async function loadMatches(){
  const res = await fetch('/api/matches');
  const json = await res.json();
  matchesList.innerHTML = '';
  if(json.matches){
    json.matches.forEach(m=>{
      const li = document.createElement('li');
      const other = m.users.find(u=>u._id!==json.meId) || m.users[0];
      li.innerHTML = `<a href="#" data-id="${m._id}">${other.name}</a>`;
      matchesList.appendChild(li);
    });
    matchesList.addEventListener('click', async e=>{
      if(e.target.tagName==='A'){
        e.preventDefault();
        const matchId = e.target.dataset.id;
        loadMessages(matchId);
        socket.emit('join', {matchId});
        messageForm.dataset.match = matchId;
      }
    });
  }
}

async function loadMessages(matchId){
  const res = await fetch('/api/messages/'+matchId);
  const json = await res.json();
  messagesEl.innerHTML = '';
  json.messages.forEach(m=>{
    const div = document.createElement('div');
    div.className = 'msg '+(m.fromSelf ? 'me':'them');
    div.textContent = m.text;
    messagesEl.appendChild(div);
  });
  messagesEl.scrollTop = messagesEl.scrollHeight;
}

messageForm && messageForm.addEventListener('submit', async e=>{
  e.preventDefault();
  const text = messageInput.value.trim();
  const matchId = messageForm.dataset.match;
  if(!text || !matchId) return alert('Select a match and type a message');
  await fetch('/api/messages/'+matchId,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({text})});
  socket.emit('message',{matchId,text});
  messageInput.value='';
  loadMessages(matchId);
});

socket.on('newMessage', data=>{
  // If current match is same, append
  const matchId = messageForm.dataset.match;
  if(matchId===data.matchId){
    const div = document.createElement('div');
    div.className='msg them';
    div.textContent = data.text;
    messagesEl.appendChild(div);
    messagesEl.scrollTop = messagesEl.scrollHeight;
  }
});

loadMatches();
