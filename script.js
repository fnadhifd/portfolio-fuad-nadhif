function uploadPhoto(inputId, imgId, storageKey){
  document.getElementById(inputId).click();
}
function previewImage(e, imgId, storageKey){
  const file = e.target.files && e.target.files[0];
  if(!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    const img = document.getElementById(imgId);
    img.src = reader.result;
    try{ localStorage.setItem(storageKey, reader.result); }catch(err){}
  };
  reader.readAsDataURL(file);
}
function loadImages(){
  const map = {
    profilePhotoLS:'profilePhoto',
    proj1LS:'proj1Photo',
    proj2LS:'proj2Photo',
    proj3LS:'proj3Photo',
    proj4LS:'proj4Photo',
    certLS:'certPhoto'
  };
  Object.keys(map).forEach(key=>{
    const val = localStorage.getItem(key);
    if(val){
      const el = document.getElementById(map[key]);
      if(el) el.src = val;
    }
  });
}
function onScrollReveal(){
  const els = document.querySelectorAll('.fade-up');
  const trig = window.innerHeight * 0.9;
  els.forEach(el=>{
    const r = el.getBoundingClientRect();
    if(r.top < trig) el.classList.add('visible');
  });
}
window.addEventListener('scroll', onScrollReveal);
window.addEventListener('load', ()=>{ loadImages(); onScrollReveal(); });
