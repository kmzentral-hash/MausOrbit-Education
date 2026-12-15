// Serialized into the existing opaque iframe before game scripts use it.
export function initializeEducationPictures(pictures) {
  function put(container, id, variant = 'tile') {
    if (!container || !id || !Object.hasOwn(pictures, id)) return false;
    const url = pictures[id];
    if (typeof url !== 'string' || !url.startsWith('data:image/png;base64,')) return false;
    const img = document.createElement('img');
    img.alt = '';
    img.setAttribute('aria-hidden', 'true');
    img.dataset.educationPicture = id;
    img.className = 'education-picture education-picture-' + variant;
    img.decoding = 'async';
    const fallback = Array.from(container.childNodes);
    const priorHidden = container.hidden;
    img.addEventListener(
      'error',
      () => {
        if (img.parentNode !== container) return;
        container.replaceChildren(...fallback);
        container.hidden = priorHidden;
      },
      { once: true },
    );
    container.replaceChildren(img);
    container.hidden = false;
    img.src = url;
    return true;
  }
  function slot(anchor) {
    const box = document.createElement('div');
    box.className = 'education-picture-slot';
    box.hidden = true;
    anchor.after(box);
    return box;
  }
  function clear(container) {
    if (!container) return;
    container.replaceChildren();
    container.hidden = true;
  }
  window.MausOrbitPictures = Object.freeze({ put, slot, clear });
  document.addEventListener(
    'DOMContentLoaded',
    () => {
      document.querySelectorAll('[data-education-context]').forEach((box) => {
        put(box, box.dataset.educationContext, 'context');
      });
    },
    { once: true },
  );
}

export const educationPictureStyle =
  '<style>.education-picture{display:block;object-fit:contain;max-inline-size:100%;margin-inline:auto;pointer-events:none}.education-picture-tile{inline-size:min(100%,7rem);block-size:7rem}.education-picture-memory{inline-size:100%;block-size:min(10vw,4.5rem);min-block-size:2rem}.education-picture-context{inline-size:min(100%,11rem);block-size:5.5rem}.education-picture-story{inline-size:min(100%,18rem);block-size:clamp(7rem,22vmin,11rem)}.education-picture-slot{margin:.25rem auto;text-align:center}.education-picture-slot[hidden]{display:none}</style>';

export function educationPictureBootstrap(pictures) {
  const json = JSON.stringify(pictures).replaceAll('<', '\\u003c');
  return (
    educationPictureStyle +
    '<script>(' +
    initializeEducationPictures.toString() +
    ')(' +
    json +
    ');</script>'
  );
}
