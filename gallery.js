const tabs = [...document.querySelectorAll('.thumbs a')];
let current = 0;
function select(i) {
  current = (i + tabs.length) % tabs.length;
  const tab = tabs[current];
  tabs.forEach(item => item.removeAttribute('aria-current'));
  tab.setAttribute('aria-current','true');
  const scene = document.querySelector('#scene');
  scene.src = tab.href;
  scene.alt = tab.querySelector('img').alt;
  document.querySelector('#sceneTitle').textContent = tab.textContent;
  document.querySelector('#description').textContent = tab.dataset.detail;
}
tabs.forEach((tab,i) => tab.onclick = event => {
  if (event.metaKey || event.ctrlKey || event.shiftKey) return;
  event.preventDefault();
  select(i);
});
document.querySelector('.controls').hidden = false;
document.querySelector('#prev').onclick = () => select(current - 1);
document.querySelector('#next').onclick = () => select(current + 1);
const modal = document.querySelector('dialog');
const video = modal.querySelector('video');
if (modal.showModal) {
  const jumps = [...modal.querySelectorAll('[data-jump]')];
  modal.querySelector('.chapters').hidden = false;
  function playAt(time) {
    if (!modal.open) modal.showModal();
    video.currentTime = time;
    video.play().catch(() => {});
  }
  for (const link of document.querySelectorAll('#play, [data-play]')) {
    link.onclick = event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey) return;
      event.preventDefault();
      playAt(Number(link.dataset.play || 0));
    };
  }
  jumps.forEach(button => button.onclick = () => playAt(Number(button.dataset.jump)));
  function pointToChapter() {
    const selected = jumps.filter(item => Number(item.dataset.jump) <= video.currentTime).pop();
    for (const button of jumps) {
      if (button === selected) button.setAttribute('aria-current', 'true');
      else button.removeAttribute('aria-current');
    }
  }
  video.addEventListener('timeupdate', pointToChapter);
  video.addEventListener('seeked', pointToChapter);
  modal.onclose = () => video.pause();
  modal.onclick = event => { if (event.target === modal) modal.close(); };
}
