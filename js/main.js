(function(){
  const menuBtn=document.getElementById('menuBtn'),nav=document.getElementById('nav');
  menuBtn.addEventListener('click',()=>{
    const open=nav.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded',String(open));
  });
  nav.addEventListener('click',e=>{if(e.target.closest('a')){nav.classList.remove('open');menuBtn.setAttribute('aria-expanded','false');}});

  const toast=document.getElementById('toast');let timer;
  function showToast(msg){toast.textContent=msg;toast.classList.add('show');clearTimeout(timer);timer=setTimeout(()=>toast.classList.remove('show'),2400);}
  function playDemo(){showToast('演示按章节展示，可点击右侧章节快速了解。');}
  document.getElementById('playBtn').addEventListener('click',playDemo);
  document.getElementById('playBtn').addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();playDemo();}});
  document.getElementById('videoStage').addEventListener('click',e=>{if(!e.target.closest('.play'))playDemo();});

  const cap=document.getElementById('demoCap');
  document.querySelectorAll('.chip').forEach(chip=>{
    chip.addEventListener('click',()=>{
      document.querySelectorAll('.chip').forEach(c=>c.classList.remove('active'));
      chip.classList.add('active');
      const cn=chip.querySelector('.cn').textContent;
      cap.innerHTML='<b>'+cn+' · </b>'+chip.dataset.cap;
    });
  });

  document.querySelectorAll('a[href="#"]').forEach(a=>{
    a.addEventListener('click',e=>{e.preventDefault();showToast('资源链接');});
  });
})();
