(() => {
  const note = document.querySelector('.visit-note');
  const now = Date.now();
  const startsAt = Date.parse('2026-12-04T00:00:00+08:00');
  const endsAt = Date.parse('2026-12-05T19:40:00+08:00');
  if (!note?.showModal || now < startsAt || now >= endsAt) return;

  const storageKey = 'openlab-2026-visit-note';
  try {
    if (sessionStorage.getItem(storageKey)) return;
  } catch {
    // The reminder still works when browser storage is unavailable.
  }

  note.showModal();
  try {
    sessionStorage.setItem(storageKey, 'seen');
  } catch {
    // The dialog remains dismissible with storage disabled.
  }
})();
