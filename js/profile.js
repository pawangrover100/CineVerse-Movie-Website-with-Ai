document.addEventListener('DOMContentLoaded',()=>{
  const u=get('user',null);
  if(!u){ location.href='login.html'; return; }
  const name=u.name||'Demo User';
  const initials=name.split(' ').map(x=>x[0]).slice(0,2).join('').toUpperCase();
  document.querySelector('#profileName').textContent=name;
  document.querySelector('#profileEmail').textContent=u.email||'';
  document.querySelector('#avatar').textContent=initials;
  document.querySelector('#watchCount').textContent=get('watchlist').length;
  document.querySelector('#watchedCount').textContent=Object.keys(get('progress',{})).length;
  document.querySelector('#reviewCount').textContent=Object.values(get('reviews',{})).flat().length;
  document.querySelector('#memberSince').textContent=u.createdAt?new Date(u.createdAt).toLocaleDateString():'Today';
  document.querySelector('#logout')?.addEventListener('click',()=>{
    localStorage.removeItem('user');
    localStorage.removeItem('rememberLogin');
    toast('Logged out successfully');
    setTimeout(()=>location.href='index.html',500);
  });
});
