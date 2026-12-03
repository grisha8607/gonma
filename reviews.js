(() => {
  const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const stars = value => '★'.repeat(Math.max(0, Math.min(5, Number(value) || 0)));
  const dateLabel = value => {
    if (!value) return '';
    const d = new Date(`${value}T12:00:00`);
    const language = localStorage.getItem('gonma-language') || localStorage.getItem('gonma-lang') || 'ru';
    const locale = ({ru:'ru-RU',en:'en-GB',hy:'hy-AM'})[language] || 'ru-RU';
    return Number.isNaN(d.getTime()) ? value : d.toLocaleDateString(locale, {day:'numeric', month:'long', year:'numeric'});
  };
  const api = (...args) => window.api(...args);
  const style = document.createElement('style');
  style.textContent = `
    .gonma-review-grid{display:grid;gap:12px}.gonma-review-card{padding:16px;border:1px solid var(--line,#e8e6ed);border-radius:18px;background:var(--card,#fff);box-shadow:0 8px 22px #30244a0a}.gonma-review-head{display:flex;align-items:center;justify-content:space-between;gap:12px}.gonma-review-person{display:flex;align-items:center;gap:10px;min-width:0}.gonma-review-person>span:last-child{display:grid;gap:3px}.gonma-review-person small,.gonma-review-meta{color:var(--muted,#85808d);font-size:12px}.gonma-review-stars{color:#f2a900;letter-spacing:2px;font-size:20px;white-space:nowrap}.gonma-review-comment{margin:10px 0 0;line-height:1.55;white-space:pre-wrap}.gonma-review-compose{display:grid;gap:10px;margin-top:12px;padding-top:12px;border-top:1px solid var(--line,#e8e6ed)}.gonma-review-rating{display:flex;gap:6px}.gonma-review-rating button{border:0;background:transparent;color:#cbc7d0;font-size:29px;line-height:1;padding:2px}.gonma-review-rating button.selected{color:#f2a900}.gonma-review-compose textarea{width:100%;min-height:78px;border:1px solid var(--line,#e8e6ed);border-radius:13px;padding:11px;background:var(--card,#fff);color:var(--ink,#25222c);font:inherit;resize:vertical}.gonma-review-section-title{margin:20px 0 10px;font-size:16px}.gonma-review-empty{padding:14px;color:var(--muted,#85808d);background:#7771; border-radius:14px}.gonma-review-summary{display:flex;align-items:center;gap:10px;padding:14px 16px;margin-bottom:12px;border-radius:16px;background:linear-gradient(120deg,#fff8dc,#f7edff)}.gonma-review-summary b{font-size:25px}.gonma-review-admin-row{display:flex;align-items:center;gap:12px;padding:10px 0;border-top:1px solid var(--line,#e8e6ed)}.gonma-review-admin-row>div:first-child{flex:1;min-width:0}.gonma-review-admin-row .btn{white-space:nowrap}.gonma-review-switch{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:13px 0;border-top:1px solid var(--line,#e8e6ed)}.gonma-review-switch span{display:grid;gap:3px}.gonma-review-switch small{color:var(--muted,#85808d)}
    .specialist-photo-control{display:flex;align-items:center;gap:10px}.specialist-photo-control select{min-width:0;flex:1}.specialist-photo-button{width:44px;height:44px;flex:none;padding:0;border:2px solid #fff;border-radius:50%;overflow:hidden;background:linear-gradient(145deg,#e7e0fa,#d8f4eb);box-shadow:0 3px 12px #3b2d5a27}.specialist-photo-button[hidden]{display:none}.specialist-photo-button img{width:100%;height:100%;object-fit:cover;display:block}.specialist-photo-modal{position:fixed;inset:0;z-index:10000;display:grid;place-items:center;padding:22px;background:#100e18c9;backdrop-filter:blur(7px)}.specialist-photo-dialog{position:relative;width:min(440px,88vw);padding:12px;border-radius:24px;background:#fff;box-shadow:0 24px 90px #0007}.specialist-photo-large{display:block;width:100%;max-height:78vh;aspect-ratio:1/1;object-fit:cover;border-radius:17px}.specialist-photo-close{position:absolute;z-index:1;top:20px;right:20px;width:42px;height:42px;border:0;border-radius:50%;background:#17151dcc;color:#fff;font-size:28px;line-height:1;box-shadow:0 3px 14px #0005}.specialist-photo-name{text-align:center;font-weight:700;padding:10px 4px 2px}
    @media(max-width:600px){.gonma-review-card{padding:14px}.gonma-review-admin-row{flex-wrap:wrap}.gonma-review-admin-row>div:first-child{flex-basis:calc(100% - 60px)}}
  `;
  document.head.append(style);

  function showPhoto(url, name) {
    if (!url) return;
    document.querySelector('.specialist-photo-modal')?.remove();
    const modal = document.createElement('div');
    modal.className = 'specialist-photo-modal';
    modal.innerHTML = `<div class="specialist-photo-dialog" role="dialog" aria-modal="true" aria-label="Фото специалиста"><button class="specialist-photo-close" type="button" aria-label="Закрыть">×</button><img class="specialist-photo-large" src="${esc(url)}" alt="${esc(name)}"><div class="specialist-photo-name">${esc(name)}</div></div>`;
    document.body.append(modal);
    const close = () => { modal.remove(); document.removeEventListener('keydown', key); };
    const key = e => { if (e.key === 'Escape') close(); };
    modal.querySelector('button').onclick = close;
    modal.onclick = e => { if (e.target === modal) close(); };
    document.addEventListener('keydown', key);
  }

  function enhanceSpecialistSelect(select) {
    if (!select || select.dataset.photoEnhanced === '1') return;
    select.dataset.photoEnhanced = '1';
    const field = select.closest('.field') || select.parentElement;
    const row = document.createElement('div');
    row.className = 'specialist-photo-control';
    select.parentNode.insertBefore(row, select);
    row.append(select);
    const button = document.createElement('button');
    button.type = 'button'; button.className = 'specialist-photo-button'; button.hidden = true;
    button.setAttribute('aria-label', 'Открыть фото специалиста');
    row.append(button);
    const sync = () => {
      let people = [];
      try { if (typeof catalog !== 'undefined') people = catalog?.staff || []; } catch {}
      const person = people.find(p => String(p.id) === String(select.value));
      if (!person?.photo_url) { button.hidden = true; button.replaceChildren(); return; }
      button.hidden = false;
      button.innerHTML = `<img src="${esc(person.photo_url)}" alt="">`;
      button.onclick = () => showPhoto(person.photo_url, person.name || 'Специалист');
    };
    select.addEventListener('change', sync);
    new MutationObserver(sync).observe(select, {childList:true, subtree:true});
    sync();
    if (field) field.classList.add('has-specialist-photo');
  }
  function scanSpecialistSelects() {
    document.querySelectorAll('#specialist, #bookform select[name="staff_id"]').forEach(enhanceSpecialistSelect);
  }
  new MutationObserver(scanSpecialistSelects).observe(document.documentElement, {childList:true,subtree:true});
  scanSpecialistSelects();

  function reviewCard(review, admin = false) {
    const status = admin ? `<span class="label">${review.deleted_at ? 'Удалён' : review.is_visible ? 'Опубликован' : 'Скрыт'}</span>` : '';
    return `<article class="gonma-review-card"><div class="gonma-review-head"><div class="gonma-review-person"><span><b data-native-language>${esc(review.staff_name || '')}</b><small data-native-language>${esc(review.specialty || review.service_name || '')}</small></span></div><div class="gonma-review-stars" aria-label="Оценка ${Number(review.rating)} из 5">${stars(review.rating)}</div></div><div class="gonma-review-meta"><span data-native-language>${esc(review.customer_label || review.customer_name || 'Клиент')}</span> · <span data-native-language>${esc(review.salon_name || '')}</span>${review.booking_date ? ` · ${dateLabel(review.booking_date)}` : ''}${review.created_at ? ` · ${dateLabel(String(review.created_at).slice(0,10))}` : ''} ${status}</div>${review.comment ? `<p class="gonma-review-comment" data-native-language>${esc(review.comment)}</p>` : '<p class="gonma-review-meta">Без комментария</p>'}${admin && !review.deleted_at ? `<div class="appt-actions"><button class="btn alt small" data-review-visible="${review.id}" data-visible="${review.is_visible ? '0':'1'}">${review.is_visible ? 'Скрыть':'Показать'}</button><button class="btn alt small" data-review-delete="${review.id}" style="color:#d22">Удалить</button></div>` : ''}</article>`;
  }
  function visitCard(visit) {
    const existing = visit.review_id;
    return `<article class="gonma-review-card"><div class="gonma-review-head"><div class="gonma-review-person"><span><b data-native-language>${esc(visit.staff_name)}</b><small><span data-native-language>${esc(visit.specialty || visit.service_name)}</span> · <span data-native-language>${esc(visit.salon_name)}</span></small></span></div>${existing ? `<div class="gonma-review-stars">${stars(visit.review_rating)}</div>` : ''}</div><div class="gonma-review-meta"><span data-native-language>${esc(visit.service_name)}</span> · ${dateLabel(visit.booking_date)} · ${esc(visit.booking_time)}</div>${existing ? `<p class="gonma-review-comment"${visit.review_comment?' data-native-language':''}>${visit.review_deleted_at ? 'Отзыв удалён модератором.' : visit.review_visible ? (visit.review_comment ? esc(visit.review_comment) : 'Ваш отзыв опубликован.') : 'Отзыв скрыт модератором.'}</p>` : visit.can_review ? `<form class="gonma-review-compose" data-review-form="${visit.booking_id}"><b>Оцените посещение</b><div class="gonma-review-rating" role="radiogroup" aria-label="Оценка от 1 до 5">${[1,2,3,4,5].map(n=>`<button type="button" data-rating="${n}" aria-label="${n} звёзд" aria-pressed="false">★</button>`).join('')}</div><textarea name="comment" maxlength="2000" placeholder="Комментарий (необязательно)"></textarea><button class="btn" type="submit">Опубликовать отзыв</button></form>` : '<p class="gonma-review-meta">Отзыв можно оставить после завершённого и оплаченного посещения.</p>'}</article>`;
  }

  function ratingBinding(container, onSubmit) {
    container.querySelectorAll('[data-review-form]').forEach(form => {
      let rating = 0;
      const buttons = [...form.querySelectorAll('[data-rating]')];
      const paint = n => buttons.forEach(b => { const active = Number(b.dataset.rating) <= n; b.classList.toggle('selected', active); b.setAttribute('aria-pressed', String(Number(b.dataset.rating) === n)); });
      buttons.forEach(b => { b.onclick = () => { rating = Number(b.dataset.rating); paint(rating); }; b.onmouseenter = () => paint(Number(b.dataset.rating)); b.onmouseleave = () => paint(rating); });
      form.onsubmit = async e => { e.preventDefault(); if (!rating) { window.alert('Выберите оценку от 1 до 5 звёзд.'); return; } const submit = form.querySelector('[type=submit]'); submit.disabled = true; try { await onSubmit(Number(form.dataset.reviewForm), rating, form.elements.comment.value); } catch (err) { (window.showError || window.say || window.alert)(err.message, true); submit.disabled = false; } };
    });
  }

  async function customerReviewsMobile() {
    currentMobilePage = 'reviews'; window.setMobileBack?.(null);
    window.shell('Отзывы специалистов', 'Оценки после посещения и мнения клиентов');
    nav(customerNav, 'reviews');
    const content = document.getElementById('content');
    content.innerHTML = '<div class="gonma-review-empty">Загружаю отзывы…</div>';
    try {
      const result = await api('/api/my/reviews');
      content.innerHTML = `<h2 class="gonma-review-section-title">Мои посещения</h2><div class="gonma-review-grid">${result.visits.length ? result.visits.map(visitCard).join('') : '<div class="gonma-review-empty">Завершённых посещений пока нет. После визита здесь можно будет оставить отзыв.</div>'}</div><h2 class="gonma-review-section-title">Отзывы клиентов</h2><div class="gonma-review-grid">${result.reviews.length ? result.reviews.map(r=>reviewCard(r)).join('') : '<div class="gonma-review-empty">Пока нет опубликованных отзывов.</div>'}</div>`;
      ratingBinding(content, async (booking_id, rating, comment) => { await api('/api/my/reviews','POST',{booking_id,rating,comment}); await customerReviewsMobile(); });
    } catch (e) { content.innerHTML = `<div class="gonma-review-empty">${esc(e.message)}</div>`; }
  }

  async function staffReviewsMobile() {
    currentMobilePage = 'reviews'; window.setMobileBack?.(null);
    window.shell('Отзывы обо мне', 'Оценки клиентов после посещений');
    nav(staffNav, 'reviews');
    const content = document.getElementById('content'); content.innerHTML = '<div class="gonma-review-empty">Загружаю отзывы…</div>';
    try {
      const result = await api('/api/staff/reviews');
      content.innerHTML = `<div class="gonma-review-summary"><b>${result.summary.average_rating ?? '—'}</b><span><span class="gonma-review-stars">${stars(Math.round(Number(result.summary.average_rating)||0))}</span><br>${Number(result.summary.review_count||0)} отзывов</span></div><div class="gonma-review-grid">${result.reviews.length ? result.reviews.map(r=>reviewCard(r)).join('') : '<div class="gonma-review-empty">Пока нет опубликованных отзывов о вас.</div>'}</div>`;
    } catch (e) { content.innerHTML = `<div class="gonma-review-empty">${esc(e.message)}</div>`; }
  }

  function addMobileNav() {
    if (typeof customerNav !== 'undefined' && !customerNav.some(x=>x[0]==='reviews')) customerNav.splice(2,0,['reviews','⭐','Отзывы']);
    if (typeof staffNav !== 'undefined' && !staffNav.some(x=>x[0]==='reviews')) { const index=staffNav.findIndex(x=>x[0]==='messages'); staffNav.splice(index<0?2:index+1,0,['reviews','⭐','Отзывы']); }
    if (typeof nav === 'function' && !window.__gonmaReviewsNavWrapped) {
      const previousNav=nav;
      window.nav=function(items,active){previousNav(items,active);const button=[...document.querySelectorAll('#nav button')].find(x=>x.getAttribute('onclick')==="go('reviews')");if(button){const icon=button.querySelector('b');if(icon)icon.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="m12 3 2.7 5.5 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9Z" stroke-linejoin="round"/></svg>'}};
      window.__gonmaReviewsNavWrapped=true;
    }
    if (typeof go === 'function' && !window.__gonmaReviewsGoWrapped) {
      const previous = go;
      window.go = function(id) { if (id === 'reviews') return mode === 'staff' ? staffReviewsMobile() : mode === 'customer' ? customerReviewsMobile() : previous(id); return previous(id); };
      window.__gonmaReviewsGoWrapped = true;
    }
  }

  async function customerReviewsWeb() {
    const content = document.getElementById('clientcontent'); if (!content) return;
    content.innerHTML = '<div class="gonma-review-empty">Загружаю отзывы…</div>';
    try {
      const result = await api('/api/my/reviews');
      content.innerHTML = `<h2 class="gonma-review-section-title">Мои посещения</h2><div class="gonma-review-grid">${result.visits.length ? result.visits.map(visitCard).join('') : '<div class="gonma-review-empty">Завершённых посещений пока нет.</div>'}</div><h2 class="gonma-review-section-title">Отзывы клиентов</h2><div class="gonma-review-grid">${result.reviews.length ? result.reviews.map(r=>reviewCard(r)).join('') : '<div class="gonma-review-empty">Пока нет опубликованных отзывов.</div>'}</div>`;
      ratingBinding(content, async (booking_id,rating,comment)=>{ await api('/api/my/reviews','POST',{booking_id,rating,comment}); await customerReviewsWeb(); });
    } catch(e) { content.innerHTML=`<div class="gonma-review-empty">${esc(e.message)}</div>`; }
  }
  function ensureWebReviewTab() {
    const tabs = document.querySelector('#root .tabs');
    if (!tabs || !tabs.querySelector('[data-client]') || tabs.querySelector('[data-client="reviews"]')) return;
    const button = document.createElement('button'); button.className='tab'; button.dataset.client='reviews'; button.textContent='Отзывы';
    button.onclick=()=>{tabs.querySelectorAll('[data-client]').forEach(x=>x.classList.toggle('active',x===button)); customerReviewsWeb();};
    tabs.append(button);
  }
  if (document.querySelector('#root')) new MutationObserver(ensureWebReviewTab).observe(document.querySelector('#root'),{childList:true,subtree:true});

  async function adminReviewsSettings() {
    if (typeof me === 'undefined' || (me?.role !== 'admin' && me?.role !== 'owner')) return;
    const content=document.querySelector('#content'); if(!content) return;
    try {
      const [{settings},team,reviewData]=await Promise.all([api('/api/admin/settings'),api('/api/admin/staff'),api('/api/admin/reviews')]);
      const people=team.staff||team.team||[];
      content.insertAdjacentHTML('beforeend',`<section class="settings-group" id="gonma-review-settings"><h3>Отзывы</h3><p>Настройте публикацию отзывов и доступ специалистов.</p><div class="gonma-review-switch"><span><b>Отзывы от клиентов</b><small>Клиенты могут оценить завершённый визит и оставить комментарий</small></span><button class="ios-switch ${settings.customer_reviews_enabled?'is-on':'is-off'}" role="switch" aria-checked="${!!settings.customer_reviews_enabled}" data-review-setting="customer_reviews_enabled"><i></i></button></div><div class="gonma-review-switch"><span><b>Просмотр отзывов сотрудниками</b><small>Специалисты видят отзывы о себе в мобильном кабинете</small></span><button class="ios-switch ${settings.staff_reviews_enabled?'is-on':'is-off'}" role="switch" aria-checked="${!!settings.staff_reviews_enabled}" data-review-setting="staff_reviews_enabled"><i></i></button></div><h4>Доступ по специалистам</h4>${people.map(p=>`<div class="gonma-review-switch"><span><b>${esc(p.name)}</b><small>${esc(p.specialty||'Специалист')} · ${p.reviews_enabled?'отзывы открыты':'отзывы закрыты'}</small></span><button class="ios-switch ${p.reviews_enabled?'is-on':'is-off'}" role="switch" aria-checked="${!!p.reviews_enabled}" data-review-staff="${p.id}"><i></i></button></div>`).join('')||'<div class="gonma-review-empty">Сотрудников пока нет.</div>'}<div class="settings-saved" id="gonma-review-settings-status" aria-live="polite"></div></section><section class="settings-group"><h3>Модерация отзывов</h3><p>Скрывайте отзывы, которые не должны быть видны клиентам, или удаляйте их.</p><div class="gonma-review-grid">${reviewData.reviews.length?reviewData.reviews.map(r=>reviewCard(r,true)).join(''):'<div class="gonma-review-empty">Отзывов пока нет.</div>'}</div></section>`);
      const host=document.querySelector('#gonma-review-settings');
      host.querySelectorAll('[data-review-setting]').forEach(button=>button.onclick=async()=>{const key=button.dataset.reviewSetting,value=button.getAttribute('aria-checked')!=='true',status=host.querySelector('#gonma-review-settings-status');button.disabled=true;try{await api('/api/admin/settings','PATCH',{[key]:value});button.setAttribute('aria-checked',String(value));button.classList.toggle('is-on',value);button.classList.toggle('is-off',!value);status.textContent='Настройка сохранена.'}catch(e){status.textContent=`Не удалось сохранить: ${e.message}`}finally{button.disabled=false}});
      host.querySelectorAll('[data-review-staff]').forEach(button=>button.onclick=async()=>{const id=button.dataset.reviewStaff,value=button.getAttribute('aria-checked')!=='true',status=host.querySelector('#gonma-review-settings-status');button.disabled=true;try{await api(`/api/admin/staff/${id}/reviews`,'PATCH',{enabled:value});button.setAttribute('aria-checked',String(value));button.classList.toggle('is-on',value);button.classList.toggle('is-off',!value);status.textContent='Доступ специалиста сохранён.'}catch(e){status.textContent=`Не удалось сохранить: ${e.message}`}finally{button.disabled=false}});
    } catch(e) { content.insertAdjacentHTML('beforeend',`<div class="notice error">Настройки отзывов не загрузились: ${esc(e.message)}</div>`); }
    content.querySelectorAll('[data-review-visible]').forEach(button=>button.onclick=async()=>{try{await api(`/api/admin/reviews/${button.dataset.reviewVisible}`,'PATCH',{is_visible:button.dataset.visible==='1'}); await refreshAdminReviews()}catch(e){window.say?.(e.message,true)}});
    content.querySelectorAll('[data-review-delete]').forEach(button=>button.onclick=async()=>{if(!window.confirm('Удалить этот отзыв? Его не будет видно клиентам и сотруднику.'))return;try{await api(`/api/admin/reviews/${button.dataset.reviewDelete}`,'DELETE');await refreshAdminReviews()}catch(e){window.say?.(e.message,true)}});
  }
  async function refreshAdminReviews(){const old=document.querySelector('#gonma-review-settings')?.nextElementSibling;if(old?.classList.contains('settings-group'))old.remove();document.querySelector('#gonma-review-settings')?.remove();await adminReviewsSettings();}
  if (typeof renderOrgSettings === 'function' && !window.__gonmaReviewsSettingsWrapped) {
    const previous=renderOrgSettings;
    window.renderOrgSettings=async function(){await previous();await adminReviewsSettings();};
    window.__gonmaReviewsSettingsWrapped=true;
  }

  addMobileNav();
  document.addEventListener('DOMContentLoaded',()=>{addMobileNav();scanSpecialistSelects();ensureWebReviewTab();});
})();
