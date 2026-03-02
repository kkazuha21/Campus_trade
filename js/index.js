/*
  index.js - 首页专用脚本
  包含：轮播图功能、新鲜发布渲染、热门急售渲染
*/

function renderIndex(){
  const paramsIdx = getQueryParams();
  const currentCategory = paramsIdx.category || '';
  
  // ----- 轮播图 -----
  const carousel = qs('.carousel');
  const slides = qs('.carousel .slides');
  
  DATA.banners.forEach(url=>{
    const d = document.createElement('div'); 
    d.className='slide'; 
    d.style.backgroundImage=`url(${url})`; 
    slides.appendChild(d);
  });
  
  // dots
  const dotsWrap = qs('.carousel .dots');
  DATA.banners.forEach((_,i)=>{
    const dot=document.createElement('div');
    dot.className='dot'; 
    if(i===0)dot.classList.add('active');
    dot.addEventListener('click',()=>goSlide(i));
    dotsWrap.appendChild(dot);
  });
  
  let cur=0; 
  function goSlide(i){
    cur=i; 
    slides.style.transform=`translateX(-${i*100}%)`;
    qsa('.carousel .dot').forEach((d,idx)=>d.classList.toggle('active', idx===i));
  }
  
  const autoPlay = setInterval(()=>{
    cur=(cur+1)%DATA.banners.length; 
    goSlide(cur);
  },4000);
  
  // Touch事件处理 - 支持触摸滑动切换轮播图
  let touchStartX = 0, touchEndX = 0, touchStartTime = 0;
  const minSwipeDistance = 50;
  const maxSwipeTime = 500;
  
  carousel.addEventListener('touchstart', (e)=>{
    touchStartX = e.touches[0].clientX;
    touchStartTime = Date.now();
    clearInterval(autoPlay);
  }, {passive: true});
  
  carousel.addEventListener('touchend', (e)=>{
    touchEndX = e.changedTouches[0].clientX;
    const touchTime = Date.now() - touchStartTime;
    const swipeDistance = touchEndX - touchStartX;
    
    if(Math.abs(swipeDistance) > minSwipeDistance && touchTime < maxSwipeTime){
      if(swipeDistance > 0){
        cur = cur > 0 ? cur - 1 : DATA.banners.length - 1;
      } else {
        cur = cur < DATA.banners.length - 1 ? cur + 1 : 0;
      }
      goSlide(cur);
    }
  }, {passive: true});

  // ----- 新鲜发布区 -----
  const grid = qs('#new-grid');
  let newest = DATA.products.slice(0,8);
  if(currentCategory){ 
    newest = DATA.products.filter(p=>p.category===currentCategory).slice(0,8); 
  }
  
  newest.forEach(p=>{
    const card=document.createElement('div');
    card.className='card';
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
    card.addEventListener('click',()=>{location.href=`detail.html?id=${p.id}`});
    grid.appendChild(card);
  });

  // ----- 热门急售 -----
  const hotWrap = qs('#hot-list');
  let hotSource = DATA.products;
  if(currentCategory) hotSource = DATA.products.filter(p=>p.category===currentCategory);
  
  const hot = [...hotSource].sort((a,b)=>b.views-a.views).slice(0,4);
  hot.forEach(p=>{
    const item=document.createElement('div');
    item.className='hot-item';
    item.innerHTML = `
      <img src="${p.images[0]}" alt="${p.name}">
      <div>
        <div style="display:flex;gap:8px;align-items:center">
          <strong>${p.name}</strong>
          <span class="tag-hot">Hot</span>
        </div>
        <div style="color:var(--muted);font-size:13px">浏览 ${p.views} · ${p.createdAt}</div>
        <div style="margin-top:8px" class="price">¥${p.price}</div>
      </div>
    `;
    item.addEventListener('click',()=>{location.href=`detail.html?id=${p.id}`});
    hotWrap.appendChild(item);
  });
}

// 页面加载完成后执行
document.addEventListener('DOMContentLoaded', renderIndex);
