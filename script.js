const modal=document.getElementById('modal');
const player=document.getElementById('player');
const title=document.getElementById('modalTitle');
const note=document.getElementById('videoNote');
document.querySelectorAll('.seat').forEach(btn=>{
  btn.addEventListener('click',()=>{
    title.textContent=btn.dataset.title;
    player.src=btn.dataset.video;
    note.textContent='動画ファイル（'+btn.dataset.video+'）を置くと、ここで再生されます。';
    modal.hidden=false;
    player.play().catch(()=>{});
  });
});
function closeModal(){player.pause();player.removeAttribute('src');player.load();modal.hidden=true;}
document.getElementById('close').addEventListener('click',closeModal);
modal.addEventListener('click',e=>{if(e.target===modal)closeModal();});
