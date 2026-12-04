(() => {
  const note = document.querySelector('.visit-note');
  const openButton = document.querySelector('.visit-note-open');
  const now = Date.now();
  const startsAt = Date.parse('2026-12-04T00:00:00+08:00');
  const endsAt = Date.parse('2026-12-05T19:40:00+08:00');
  if (!note?.showModal || now < startsAt || now >= endsAt) return;

  const directLink = new URLSearchParams(location.search).get('guide') === '1';
  const compactScreen = matchMedia('(max-width: 767px), (hover: none) and (pointer: coarse)').matches;
  const preview = note.querySelector('.visit-note-preview');
  const body = note.querySelector('.visit-note-body');
  const expandButton = note.querySelector('.visit-note-expand');
  const showFullGuide = () => {
    preview.hidden = true;
    body.hidden = false;
  };
  expandButton.addEventListener('click', () => {
    showFullGuide();
    body.focus();
  });
  if (openButton) {
    openButton.hidden = false;
    openButton.addEventListener('click', () => {
      showFullGuide();
      note.showModal();
    });
  }
  if (compactScreen && !directLink) {
    preview.hidden = false;
    body.hidden = true;
  }

  const storageKey = 'openlab-2026-visit-note-v2';
  try {
    if (!directLink && sessionStorage.getItem(storageKey)) return;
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
