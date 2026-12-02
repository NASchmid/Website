document.querySelectorAll('[data-publication]').forEach(article => {
  const data = window.researchResources?.[article.dataset.publication] || {};
  const details = article.querySelector('details');
  if (!details) return;
  const summary = details.querySelector('summary');
  let pinned = false;
  let hovered = false;
  if (data.abstract?.trim()) article.querySelector('.publication-abstract').textContent = data.abstract;
  const downloads = article.querySelector('.publication-downloads');
  downloads.replaceChildren();
  for (const [key, label] of [['code','Code ZIP'],['instances','Instances ZIP'],['results','Results ZIP']]) {
    let url;
    try { if (data[key]) { const candidate = new URL(data[key], location.href); if (candidate.origin === location.origin && candidate.pathname.toLowerCase().endsWith('.zip')) url = candidate; } } catch {}
    const element = document.createElement(url ? 'a' : 'button');
    const icon = document.createElement('span');
    icon.className = 'download-icon';
    icon.setAttribute('aria-hidden','true');
    icon.innerHTML = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12m-4-4 4 4 4-4M5 16v5h14v-5"/></svg>';
    element.append(icon, document.createTextNode(label));
    if (url) { element.href = url.href; element.setAttribute('download',''); }
    else {
      element.type = 'button';
      element.className = 'download-pending';
      element.setAttribute('aria-disabled','true');
      element.setAttribute('aria-label',label + ' — coming soon');
      const hint = document.createElement('span');
      hint.className = 'download-tooltip';
      hint.id = 'pending-' + article.dataset.publication + '-' + key;
      hint.setAttribute('role', 'tooltip');
      hint.textContent = 'I am currently collecting all files for timely publication';
      element.setAttribute('aria-describedby', hint.id);
      element.append(hint);
      element.addEventListener('pointerenter', () => element.classList.remove('tooltip-dismissed'));
      element.addEventListener('focus', () => element.classList.remove('tooltip-dismissed'));
      element.addEventListener('keydown', event => { if (event.key === 'Escape') { element.classList.add('tooltip-dismissed'); event.stopPropagation(); } });
      element.addEventListener('click', event => event.preventDefault());
    }
    downloads.append(element);
  }
  article.addEventListener('pointerenter', event => { if (event.pointerType === 'mouse') { hovered = true; details.open = true; } });
  article.addEventListener('pointerleave', () => { hovered = false; if (!pinned && !article.contains(document.activeElement)) details.open = false; });
  summary.addEventListener('click', event => { event.preventDefault(); pinned = !pinned; details.open = pinned; });
  article.addEventListener('focusout', () => { setTimeout(() => { if (!pinned && !hovered && !article.contains(document.activeElement)) details.open = false; },0); });
  article.addEventListener('keydown', event => { if (event.key === 'Escape') { pinned = false; details.open = false; if (article.contains(document.activeElement)) summary.focus(); } });
});
