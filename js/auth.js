const USERS_KEY='cineverse_users';
const CURRENT_USER_KEY='user';
const users=()=>get(USERS_KEY,[]);
const saveUsers=list=>set(USERS_KEY,list);
const currentUser=()=>get(CURRENT_USER_KEY,null);

function updateAccountLinks(){
  const u=currentUser();
  document.querySelectorAll('[data-account]').forEach(el=>{
    el.href=u?'profile.html':'login.html';
    el.textContent=u?`👤 ${u.name.split(' ')[0]}`:'Login';
  });
}

function validatePassword(password){
  return password && password.length>=6;
}

document.addEventListener('DOMContentLoaded',()=>{
  updateAccountLinks();
  const form=document.querySelector('#authForm');
  if(!form)return;
  const mode=form.dataset.mode;
  form.addEventListener('submit',e=>{
    e.preventDefault();
    const fd=new FormData(form);
    const email=String(fd.get('email')||'').trim().toLowerCase();
    const password=String(fd.get('password')||'');
    if(!email||!password)return toast('Please fill all required fields');
    if(!validatePassword(password))return toast('Password must be at least 6 characters');

    if(mode==='signup'){
      const name=String(fd.get('name')||'').trim();
      const confirm=String(fd.get('confirm')||'');
      if(name.length<2)return toast('Please enter your name');
      if(password!==confirm)return toast('Passwords do not match');
      const list=users();
      if(list.some(u=>u.email===email))return toast('An account with this email already exists');
      const user={id:Date.now(),name,email,password,createdAt:new Date().toISOString()};
      saveUsers([...list,user]);
      set(CURRENT_USER_KEY,{id:user.id,name:user.name,email:user.email});
      toast('Account created successfully');
      setTimeout(()=>location.href='profile.html',600);
    }else{
      const found=users().find(u=>u.email===email&&u.password===password);
      if(!found)return toast('Invalid email or password');
      set(CURRENT_USER_KEY,{id:found.id,name:found.name,email:found.email});
      if(fd.get('remember')) localStorage.setItem('rememberLogin','true');
      toast('Login successful');
      setTimeout(()=>location.href='profile.html',600);
    }
  });

  document.querySelector('#logout')?.addEventListener('click',()=>{
    localStorage.removeItem(CURRENT_USER_KEY);
    localStorage.removeItem('rememberLogin');
    toast('Logged out successfully');
    setTimeout(()=>location.href='index.html',500);
  });
});
