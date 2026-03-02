/*
  detail.js - 商品详情页专用脚本
  包含：商品详情渲染、图片画廊、卖家信息、评论、推荐商品
*/

function renderDetail(){
  const params = getQueryParams();
  const id = parseInt(params.id) || DATA.products[0].id;
  const product = DATA.products.find(p=>p.id===id);
  if(!product) return;
  
  // ----- Gallery 画廊 -----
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
    const img = document.createElement('img'); 
    img.src=src; 
    if(idx===0)img.classList.add('active');
    img.addEventListener('click',()=>{
      qs('#main-img').src=src; 
      qsa('.thumbs img').forEach(i=>i.classList.remove('active')); 
      img.classList.add('active');
    });
    thumbs.appendChild(img);
  });

  // ----- 商品信息 -----
  qs('.detail-info h2').textContent = product.name;
  qs('.detail-info .price').textContent = '¥' + product.price;
  qs('.detail-info .condition').textContent = product.condition;
  qs('.seller .name').textContent = product.seller.name;
  qs('.seller img').src = product.seller.avatar;

  // ----- 评论 -----
  const comWrap = qs('#comments');
  const cmts = DATA.comments.filter(c=>c.productId===product.id);
  cmts.forEach(c=>{
    const el = document.createElement('div'); 
    el.className='comment';
    el.innerHTML = `<div class="role">${c.author} · ${c.role}</div><div>${c.text}</div>`;
    if(c.reply){ 
      el.innerHTML += `<div style="margin-top:8px;padding-left:8px;border-left:3px solid rgba(0,0,0,0.05)">
        <div class="role">${c.reply.author}（卖家）</div>
        <div>${c.reply.text}</div>
      </div>`
    }
    comWrap.appendChild(el);
  });

  // ----- 推荐商品 -----
  const recWrap = qs('#recommend');
  const recs = DATA.products.filter(p=>p.id!==product.id).slice(0,4);
  recs.forEach(r=>{
    const c = document.createElement('div'); 
    c.className='h-card';
    c.innerHTML=`
      <img src="${r.images[0]}" style="width:100%;height:100px;object-fit:cover;border-radius:8px">
      <div style="margin-top:8px">${r.name}</div>
      <div class="price">¥${r.price}</div>
    `;
    c.addEventListener('click',()=>location.href=`detail.html?id=${r.id}`);
    recWrap.appendChild(c);
  });

  // ----- 绑定立即购买按钮 -----
  const buyBtn = qs('.btn.buy');
  if(buyBtn){
    buyBtn.addEventListener('click',()=>{
      showPurchaseModal();
    });
  }
}

// 页面加载完成后执行
document.addEventListener('DOMContentLoaded', renderDetail);
