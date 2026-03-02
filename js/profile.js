/*
  profile.js - 个人中心页专用脚本
  包含：个人信息、我的发布、订单、收藏、Tab标签页切换
*/

function renderProfile(){
  // ----- 个人信息 -----
  qs('#profile-name').textContent = DATA.user.name;
  qs('#profile-avatar').src = DATA.user.avatar;

  // ----- 我的发布管理 -----
  const mine = DATA.products.filter(p=>p.id % 2 === 1);
  const pubWrap = qs('#my-list');
  mine.forEach(p=>{
    const el = document.createElement('div'); 
    el.className='list-item';
    el.innerHTML = `
      <img src="${p.images[0]}" alt="">
      <div>
        <div style="font-weight:700">${p.name}</div>
        <div style="color:var(--muted)">¥${p.price} · ${p.createdAt}</div>
      </div>
      <div class="controls">
        <button class="btn">编辑</button>
        <button class="btn" style="background:#fff;border:1px solid rgba(0,0,0,0.06)">下架</button>
      </div>
    `;
    pubWrap.appendChild(el);
  });

  // ----- 订单与收藏 Tab -----
  const bought = DATA.products.filter(p=>p.views>300).slice(0,4);
  const fav = DATA.products.filter(p=>p.views>100 && p.views<400).slice(0,4);
  
  const renderList = (wrapId, list)=>{
    const wrap = qs(wrapId); 
    wrap.innerHTML='';
    list.forEach(p=>{
      const it=document.createElement('div');
      it.className='list-item';
      it.innerHTML=`
        <img src="${p.images[0]}" alt="">
        <div>
          <div style="font-weight:700">${p.name}</div>
          <div style="color:var(--muted)">¥${p.price}</div>
        </div>
      `;
      wrap.appendChild(it);
    });
  }
  
  renderList('#bought-list', bought);
  renderList('#fav-list', fav);

  // ----- Tab 切换逻辑（增强版：支持键盘导航和ARIA） -----
  qsa('.tab button').forEach((btn, index, buttons)=>{
    btn.addEventListener('click',(e)=>{
      // 移除所有active状态
      qsa('.tab button').forEach(b=>{
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      qsa('.tab-content').forEach(c=>{
        c.classList.remove('active');
        c.style.display='none';
      });
      
      // 激活当前标签
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');
      const target = btn.dataset.target;
      const content = qs(target);
      content.style.display='block';
      setTimeout(()=>content.classList.add('active'), 10);
    });
    
    // 键盘导航支持
    btn.addEventListener('keydown', (e)=>{
      let newIndex = index;
      if(e.key === 'ArrowLeft' || e.key === 'ArrowUp'){
        e.preventDefault();
        newIndex = index > 0 ? index - 1 : buttons.length - 1;
      } else if(e.key === 'ArrowRight' || e.key === 'ArrowDown'){
        e.preventDefault();
        newIndex = index < buttons.length - 1 ? index + 1 : 0;
      }
      if(newIndex !== index){
        buttons[newIndex].focus();
        buttons[newIndex].click();
      }
    });
  });
}

// 页面加载完成后执行
document.addEventListener('DOMContentLoaded', renderProfile);
