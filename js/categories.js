/*
  categories.js - 分类页专用脚本
  包含：分类列表渲染
*/

function renderCategories(){
  const wrap = qs('#categories-grid');
  if(!wrap) return;
  
  DATA.categories.forEach(cat=>{
    const card = document.createElement('div'); 
    card.className='card';
    card.innerHTML = `
      <img src="${cat.icon}" alt="${cat.name}">
      <div style="margin-top:8px;font-weight:700">${cat.name}</div>
    `;
    card.style.cursor='pointer';
    card.addEventListener('click',()=>{
      // 点击分类后跳转到首页并带上 category 参数
      location.href = `index.html?category=${encodeURIComponent(cat.name)}`;
    });
    wrap.appendChild(card);
  });
}

// 页面加载完成后执行
document.addEventListener('DOMContentLoaded', renderCategories);
