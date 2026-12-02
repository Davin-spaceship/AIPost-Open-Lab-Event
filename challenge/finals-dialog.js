(() => {
 const dialog = document.getElementById('finals-dialog');
 const trigger = document.getElementById('open-finals');
 const results = document.getElementById('finals');
 if (!dialog || !trigger || !results || typeof dialog.showModal !== 'function') return;

 const copy = results.cloneNode(true);
 copy.removeAttribute('id');
 copy.querySelectorAll('[id]').forEach(element => element.removeAttribute('id'));
 copy.querySelectorAll('[aria-labelledby]').forEach(element => element.removeAttribute('aria-labelledby'));
 document.getElementById('finals-dialog-content').append(copy);

 const open = () => {
  if (!dialog.open) dialog.showModal();
 };
 trigger.hidden = false;
 trigger.addEventListener('click', open);
 document.getElementById('jump-to-finalists').addEventListener('click', event => {
  event.preventDefault();
  dialog.close();
  if (location.hash !== '#finals') history.replaceState(null, '', '#finals');
  results.scrollIntoView();
 });
 dialog.addEventListener('click', event => {
  if (event.target !== dialog) return;
  const bounds = dialog.getBoundingClientRect();
  const outside = event.clientX < bounds.left || event.clientX > bounds.right ||
   event.clientY < bounds.top || event.clientY > bounds.bottom;
  if (outside) dialog.close();
 });
 if (location.hash === '#finals') {
  open();
 } else if (!location.hash) {
  try {
   const key = 'openlab-2026-finals-seen';
   if (!sessionStorage.getItem(key)) {
    open();
    sessionStorage.setItem(key, '1');
   }
  } catch {
   // The visible trigger remains available when session storage is unavailable.
  }
 }
})();
