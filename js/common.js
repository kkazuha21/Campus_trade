/*
  common.js - 全站公共脚本
  包含：数据定义、工具函数、汉堡菜单、模态弹窗、Lightbox
*/

// ----- 模拟数据 -----
const DATA = {
  // 使用 images 文件夹中的本地横幅图
  banners: [
    'images/banner1.png',
    'images/banner2.png',
    'images/banner3.png'
  ],
  products: [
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

// 显示购买成功模态并绑定关闭行为
function showPurchaseModal(){
  const modal = qs('#purchase-modal');
  if(!modal) return;
  modal.classList.add('active');
  
  const closeBtn = qs('.modal-close', modal);
  const closeBtn2 = qs('#modal-close-btn', modal);
  
  function handleClose(){
    modal.classList.remove('active');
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
  
  const close = ()=>{ 
    lb.classList.remove('active'); 
    lbImg.src=''; 
    document.removeEventListener('keydown', onKey); 
  };
  
  const onKey = (e)=>{ if(e.key === 'Escape') close(); };
  document.addEventListener('keydown', onKey);
  
  qs('#lightbox-close').onclick = close;
  lb.onclick = (e)=>{ if(e.target === lb) close(); };
}

// ----- 初始化入口 -----
document.addEventListener('DOMContentLoaded',()=>{
  initHamburgerMenu();
});
