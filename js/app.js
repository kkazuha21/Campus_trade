/*
  app.js - 共享脚本
  - 包含模拟 JSON 数据（商品、用户、留言）
  - 根据当前页面 id 调用对应的渲染函数：index / detail / profile
  - 使用原生 ES6+，注释详细便于学习
*/

// ----- 汉堡菜单功能 -----
function initHamburgerMenu() {
  const hamburger = document.querySelector('.hamburger');
  const menu = document.querySelector('.menu');
  
  if (hamburger && menu) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      menu.classList.toggle('active');
      const isExpanded = hamburger.classList.contains('active');
      hamburger.setAttribute('aria-expanded', isExpanded);
    });
    
    // 点击菜单项后关闭菜单
    menu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        menu.classList.remove('active');
        hamburger.setAttribute('aria-expanded', 'false');
      });
    });
  }
}

// ----- 模拟数据 -----
const DATA = {
  // 使用 images 文件夹中的本地横幅图
  banners: [
    'images/banner1.png',
    'images/banner2.png',
    'images/banner3.png'
  ],
  products: [
    // 每个商品包含 id, name, price, img, views, createdAt, condition, seller
    {id:1,name:'二手书：高等数学（含笔记）',price:12,images:['images/secondhand_book.png'],views:220,createdAt:'2小时前',condition:'9成新',category:'书籍',seller:{name:'晨光',avatar:'https://i.pravatar.cc/80?img=12'}},
    {id:2,name:'联想笔记本包（大号）',price:35,images:['images/computerbag.png'],views:150,createdAt:'1天前',condition:'8成新',category:'包袋',seller:{name:'小李',avatar:'https://i.pravatar.cc/80?img=5'}},
    {id:3,name:'吉他（民谣）',price:120,images:['images/gitar.png'],views:540,createdAt:'3天前',condition:'7成新',category:'乐器',seller:{name:'音乐人',avatar:'https://i.pravatar.cc/80?img=8'}},
    {id:4,name:'台灯（护眼）',price:25,images:['images/light.png'],views:90,createdAt:'5小时前',condition:'95成新',category:'生活用品',seller:{name:'晴天',avatar:'https://i.pravatar.cc/80?img=3'}},
    {id:5,name:'跑步鞋（男）',price:60,images:['images/runningshoes.png'],views:410,createdAt:'6天前',condition:'8成新',category:'服饰',seller:{name:'阿亮',avatar:'https://i.pravatar.cc/80?img=14'}},
    {id:6,name:'二手手机壳（一套）',price:8,images:['images/phone_cup.png'],views:30,createdAt:'3小时前',condition:'全新',category:'配件',seller:{name:'小王',avatar:'https://i.pravatar.cc/80?img=2'}},
    {id:7,name:'可折叠折叠椅',price:40,images:['images/chair.png'],views:310,createdAt:'2天前',condition:'9成新',category:'家具',seller:{name:'露露',avatar:'https://i.pravatar.cc/80?img=9'}},
    {id:8,name:'相机镜头盖',price:10,images:['images/carmar_cup.png'],views:15,createdAt:'7小时前',condition:'全新',category:'数码',seller:{name:'摄影师',avatar:'https://i.pravatar.cc/80?img=7'}},
    {id:9,name:'教材套装（计算机网络）',price:20,images:['images/computer_web_book.png'],views:75,createdAt:'8小时前',condition:'8成新',category:'书籍',seller:{name:'思源',avatar:'https://i.pravatar.cc/80?img=11'}},
    {id:10,name:'寝室装饰灯串',price:6,images:['images/light.png'],views:270,createdAt:'4天前',condition:'全新',category:'居家',seller:{name:'小美',avatar:'https://i.pravatar.cc/80?img=4'}},
    {id:11,name:'蓝牙耳机',price:45,images:['images/airpods.png'],views:480,createdAt:'9小时前',condition:'8成新',category:'数码',seller:{name:'阿浩',avatar:'https://i.pravatar.cc/80?img=1'}},
    {id:12,name:'台式显示器（27寸）',price:300,images:['images/27inchscreen.png'],views:610,createdAt:'12天前',condition:'7成新',category:'数码',seller:{name:'海波',avatar:'https://i.pravatar.cc/80?img=6'}}
  ],
  // 简单分类数据，用于分类页渲染
  categories: [
    {name:'书籍',icon:'images/secondhand_book.png'},
    {name:'数码',icon:'images/27inchscreen.png'},
    {name:'服饰',icon:'images/runningshoes.png'},
    {name:'乐器',icon:'images/gitar.png'},
    {name:'家具',icon:'images/chair.png'},
    {name:'生活用品',icon:'images/light.png'},
    {name:'配件',icon:'images/phone_cup.png'},
    {name:'包袋',icon:'images/computerbag.png'}
  ],
  comments: [
    {productId:1,author:'同学A',role:'用户',text:'请问书还有笔记吗？',reply:{author:'晨光',text:'有部分重要笔记，拍照可看'}},
    {productId:3,author:'同学B',role:'用户',text:'吉他弦新不新？',reply:{author:'音乐人',text:'刚换新的弦，保养好'}}
  ],
  user:{name:'校园用户',avatar:'https://i.pravatar.cc/100?img=15'}
};

// ----- 工具函数 -----
function qs(selector, root=document){return root.querySelector(selector)}
function qsa(selector, root=document){return Array.from(root.querySelectorAll(selector))}

// 解析 URL 参数
function getQueryParams(){
  const params = {};
  location.search.replace(/\?/,'').split('&').forEach(p=>{if(!p) return; const [k,v]=p.split('='); params[k]=decodeURIComponent(v||'');});
  return params;
}

// ----- 渲染首页 -----
function renderIndex(){
  // 轮播图
  const paramsIdx = getQueryParams();
  const currentCategory = paramsIdx.category || '';
  const carousel = qs('.carousel');
  const slides = qs('.carousel .slides');
  DATA.banners.forEach(url=>{
    const d = document.createElement('div'); d.className='slide'; d.style.backgroundImage=`url(${url})`; slides.appendChild(d);
  });
  // dots
  const dotsWrap = qs('.carousel .dots');
  DATA.banners.forEach((_,i)=>{const dot=document.createElement('div');dot.className='dot'; if(i===0)dot.classList.add('active');dot.addEventListener('click',()=>goSlide(i));dotsWrap.appendChild(dot)});
  let cur=0; 
  function goSlide(i){cur=i; slides.style.transform=`translateX(-${i*100}%)`; qsa('.carousel .dot').forEach((d,idx)=>d.classList.toggle('active', idx===i));}
  const autoPlay = setInterval(()=>{cur=(cur+1)%DATA.banners.length; goSlide(cur)},4000);
  
  // Touch事件处理 - 支持触摸滑动切换轮播图
  let touchStartX = 0, touchEndX = 0, touchStartTime = 0;
  const minSwipeDistance = 50; // 最小滑动距离
  const maxSwipeTime = 500; // 最大滑动时间(ms)
  
  carousel.addEventListener('touchstart', (e)=>{
    touchStartX = e.touches[0].clientX;
    touchStartTime = Date.now();
    clearInterval(autoPlay); // 触摸时暂停自动播放
  }, {passive: true});
  
  carousel.addEventListener('touchmove', (e)=>{
    // 可选：添加实时跟随效果
    const touchCurrentX = e.touches[0].clientX;
    const diff = touchCurrentX - touchStartX;
    // slides.style.transform = `translateX(calc(-${cur*100}% + ${diff}px))`;
  }, {passive: true});
  
  carousel.addEventListener('touchend', (e)=>{
    touchEndX = e.changedTouches[0].clientX;
    const touchTime = Date.now() - touchStartTime;
    const swipeDistance = touchEndX - touchStartX;
    
    // 判断是否为有效滑动
    if(Math.abs(swipeDistance) > minSwipeDistance && touchTime < maxSwipeTime){
      if(swipeDistance > 0){
        // 向右滑动 - 上一张
        cur = cur > 0 ? cur - 1 : DATA.banners.length - 1;
      } else {
        // 向左滑动 - 下一张
        cur = cur < DATA.banners.length - 1 ? cur + 1 : 0;
      }
      goSlide(cur);
    }
  }, {passive: true});

  // 新鲜发布区：取最新 8 个（按 id 简单模拟），若存在 category 参数则按分类过滤
  const grid = qs('#new-grid');
  let newest = DATA.products.slice(0,8);
  if(currentCategory){ newest = DATA.products.filter(p=>p.category===currentCategory).slice(0,8); }
  newest.forEach(p=>{
    const card=document.createElement('div');card.className='card';
    card.innerHTML = `
      <img src="${p.images[0]}" alt="${p.name}">
      <div class="meta">
        <div>
          <div class="name">${p.name}</div>
          <div class="muted">${p.createdAt}</div>
        </div>
        <div class="price">¥${p.price}</div>
      </div>
    `;
    // 点击跳转到详情页
    card.addEventListener('click',()=>{location.href=`detail.html?id=${p.id}`});
    grid.appendChild(card);
  });

  // 热门急售：按 views 排序，取 top 4（若存在 category 则先按分类过滤）
  const hotWrap = qs('#hot-list');
  let hotSource = DATA.products;
  if(currentCategory) hotSource = DATA.products.filter(p=>p.category===currentCategory);
  const hot = [...hotSource].sort((a,b)=>b.views-a.views).slice(0,4);
  hot.forEach(p=>{
    const item=document.createElement('div');item.className='hot-item';
    item.innerHTML = `
      <img src="${p.images[0]}" alt="${p.name}">
      <div>
        <div style="display:flex;gap:8px;align-items:center"><strong>${p.name}</strong><span class="tag-hot">Hot</span></div>
        <div style="color:var(--muted);font-size:13px">浏览 ${p.views} · ${p.createdAt}</div>
        <div style="margin-top:8px" class="price">¥${p.price}</div>
      </div>
    `;
    item.addEventListener('click',()=>{location.href=`detail.html?id=${p.id}`});
    hotWrap.appendChild(item);
  });
}

// ----- 渲染详情页 -----
function renderDetail(){
  const params = getQueryParams();
  const id = parseInt(params.id) || DATA.products[0].id;
  const product = DATA.products.find(p=>p.id===id);
  if(!product) return;
  // gallery
  qs('#main-img').src = product.images[0];
  // 点击主图可查看大图
  const mainImgEl = qs('#main-img');
  if(mainImgEl){
    mainImgEl.style.cursor = 'zoom-in';
    mainImgEl.addEventListener('click', ()=>{
      showLightbox(mainImgEl.src);
    });
  }
  const thumbs = qs('.thumbs');
  product.images.forEach((src, idx)=>{
    const img = document.createElement('img'); img.src=src; if(idx===0)img.classList.add('active');
    img.addEventListener('click',()=>{qs('#main-img').src=src; qsa('.thumbs img').forEach(i=>i.classList.remove('active')); img.classList.add('active')});
    thumbs.appendChild(img);
  });

  // info
  qs('.detail-info h2').textContent = product.name;
  qs('.detail-info .price').textContent = '¥' + product.price;
  qs('.detail-info .condition').textContent = product.condition;
  qs('.seller .name').textContent = product.seller.name;
  qs('.seller img').src = product.seller.avatar;

  // comments
  const comWrap = qs('#comments');
  const cmts = DATA.comments.filter(c=>c.productId===product.id);
  cmts.forEach(c=>{
    const el = document.createElement('div'); el.className='comment';
    el.innerHTML = `<div class="role">${c.author} · ${c.role}</div><div>${c.text}</div>`;
    if(c.reply){ el.innerHTML += `<div style="margin-top:8px;padding-left:8px;border-left:3px solid rgba(0,0,0,0.05)"><div class="role">${c.reply.author}（卖家）</div><div>${c.reply.text}</div></div>`}
    comWrap.appendChild(el);
  });

  // 推荐： 取同类（取前 4 个不同 id）
  const recWrap = qs('#recommend');
  const recs = DATA.products.filter(p=>p.id!==product.id).slice(0,4);
  recs.forEach(r=>{
    const c = document.createElement('div'); c.className='h-card';
    c.innerHTML=`<img src="${r.images[0]}" style="width:100%;height:100px;object-fit:cover;border-radius:8px"><div style="margin-top:8px">${r.name}</div><div class="price">¥${r.price}</div>`;
    c.addEventListener('click',()=>location.href=`detail.html?id=${r.id}`);
    recWrap.appendChild(c);
  });

  // 绑定立即购买按钮：打开模态
  const buyBtn = qs('.btn.buy');
  if(buyBtn){
    buyBtn.addEventListener('click',()=>{
      showPurchaseModal();
    });
  }
}

// 渲染分类页
function renderCategories(){
  const wrap = qs('#categories-grid');
  if(!wrap) return;
  DATA.categories.forEach(cat=>{
    const card = document.createElement('div'); card.className='card';
    card.innerHTML = `<img src="${cat.icon}" alt="${cat.name}"><div style="margin-top:8px;font-weight:700">${cat.name}</div>`;
    card.style.cursor='pointer';
    card.addEventListener('click',()=>{
      // 点击分类后跳转到首页并带上 category 参数，用于过滤
      location.href = `index.html?category=${encodeURIComponent(cat.name)}`;
    });
    wrap.appendChild(card);
  });
}

// ----- 渲染个人中心 -----
function renderProfile(){
  // 个人信息
  qs('#profile-name').textContent = DATA.user.name;
  qs('#profile-avatar').src = DATA.user.avatar;

  // 我的发布管理：展示用户发布的假定商品（这里取 products 的偶数 id 做示例）
  const mine = DATA.products.filter(p=>p.id % 2 === 1);
  const pubWrap = qs('#my-list');
  mine.forEach(p=>{
    const el = document.createElement('div'); el.className='list-item';
    el.innerHTML = `<img src="${p.images[0]}" alt=""><div><div style="font-weight:700">${p.name}</div><div style="color:var(--muted)">¥${p.price} · ${p.createdAt}</div></div><div class="controls"><button class="btn">编辑</button><button class="btn" style="background:#fff;border:1px solid rgba(0,0,0,0.06)">下架</button></div>`;
    pubWrap.appendChild(el);
  });

  // 订单与收藏 Tab: 我买到的 / 我收藏的
  const bought = DATA.products.filter(p=>p.views>300).slice(0,4);
  const fav = DATA.products.filter(p=>p.views>100 && p.views<400).slice(0,4);
  const renderList = (wrapId, list)=>{
    const wrap = qs(wrapId); wrap.innerHTML='';
    list.forEach(p=>{const it=document.createElement('div');it.className='list-item';it.innerHTML=`<img src="${p.images[0]}" alt=""><div><div style="font-weight:700">${p.name}</div><div style="color:var(--muted)">¥${p.price}</div></div>`;wrap.appendChild(it)});
  }
  renderList('#bought-list', bought);
  renderList('#fav-list', fav);

  // tab 切换逻辑（增强版：支持键盘导航和ARIA）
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

// ----- 初始化入口 -----
document.addEventListener('DOMContentLoaded',()=>{
  // 初始化汉堡菜单（所有页面通用）
  initHamburgerMenu();
  
  const page = document.body.dataset.page;
  if(page==='index') renderIndex();
  if(page==='detail') renderDetail();
  if(page==='profile') renderProfile();
  if(page==='categories') renderCategories();
});

// 显示购买成功模态并绑定关闭行为（关闭后跳转首页）
function showPurchaseModal(){
  const modal = qs('#purchase-modal');
  if(!modal) return;
  modal.classList.add('active');
  // 关闭按钮
  const closeBtn = qs('.modal-close', modal);
  const closeBtn2 = qs('#modal-close-btn', modal);
  function handleClose(){
    modal.classList.remove('active');
    // 模拟购买成功后返回首页
    setTimeout(()=>{ location.href = 'index.html'; }, 150);
  }
  if(closeBtn) closeBtn.onclick = handleClose;
  if(closeBtn2) closeBtn2.onclick = handleClose;
}

// Lightbox: 显示/关闭大图
function showLightbox(src){
  const lb = qs('#lightbox');
  const lbImg = qs('#lightbox-img');
  if(!lb || !lbImg) return;
  lbImg.src = src;
  lb.classList.add('active');
  // 点击关闭或 Esc
  const close = ()=>{ lb.classList.remove('active'); lbImg.src=''; document.removeEventListener('keydown', onKey); };
  const onKey = (e)=>{ if(e.key === 'Escape') close(); };
  document.addEventListener('keydown', onKey);
  qs('#lightbox-close').onclick = close;
  // 点击遮罩（但不包含内层图片）关闭
  lb.onclick = (e)=>{ if(e.target === lb) close(); };
}
