(() => {
 const dialog = document.getElementById('finals-dialog');
 const challengeFrame = document.getElementById('challenge-frame');
 const results = document.getElementById('finals');
 if (!dialog || !results || typeof dialog.showModal !== 'function') return;

 const enteredFromResults = location.hash === '#finals';
 let jumpToResults = false;

 const copy = results.content.cloneNode(true);
 copy.querySelectorAll('[id]').forEach(element => element.removeAttribute('id'));
 copy.querySelectorAll('[aria-labelledby]').forEach(element => element.removeAttribute('aria-labelledby'));
 document.getElementById('finals-dialog-content').append(copy);

 const open = () => {
  if (!dialog.open) dialog.showModal();
 };
 document.getElementById('jump-to-finalists').addEventListener('click', event => {
  event.preventDefault();
  jumpToResults = true;
  dialog.close();
  challengeFrame?.contentWindow?.postMessage({type:'openlab-show-finals'}, 'https://openlab-ai-build-challenge.davincwc.workers.dev');
 });
 dialog.addEventListener('click', event => {
  if (event.target !== dialog) return;
  const bounds = dialog.getBoundingClientRect();
  const outside = event.clientX < bounds.left || event.clientX > bounds.right ||
   event.clientY < bounds.top || event.clientY > bounds.bottom;
  if (outside) dialog.close();
 });
 dialog.addEventListener('close', () => {
  if (jumpToResults) {
   jumpToResults = false;
   return;
  }
  challengeFrame?.focus({preventScroll: true});
 });
 if (enteredFromResults) {
  history.replaceState(null, '', location.pathname + location.search);
  window.scrollTo(0, 0);
  open();
 } else if (!location.hash) {
  try {
   const key = 'openlab-2026-finals-seen';
   if (!sessionStorage.getItem(key)) {
    open();
    sessionStorage.setItem(key, '1');
   }
  } catch {
   // The header link still opens results when session storage is unavailable.
  }
 }
})();
