/* Interview Flow — 채용 담당자 화면 */
'use strict';
(function () {
const {esc, fmtTime, fmtDate, fmtDateFull, fmtDT, fmtRange, fmtShort, relTime, dateKey, parseKey, addDays, startOfDay, sameDay, toMin, minToT, pad} = IF;
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));

/* ---------- 아이콘 (단순 선 아이콘) ---------- */
const P = {
  overview:'<rect x="3" y="3" width="7" height="9" rx="1.5"/><rect x="14" y="3" width="7" height="5" rx="1.5"/><rect x="14" y="12" width="7" height="9" rx="1.5"/><rect x="3" y="16" width="7" height="5" rx="1.5"/>',
  users:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
  calendar:'<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
  mail:'<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>',
  chart:'<path d="M3 3v18h18"/><path d="M7 15l4-4 3 3 5-6"/>',
  settings:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>',
  info:'<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>',
  plus:'<path d="M12 5v14M5 12h14"/>', x:'<path d="M18 6 6 18M6 6l12 12"/>', check:'<path d="M20 6 9 17l-5-5"/>',
  search:'<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>', menu:'<path d="M3 12h18M3 6h18M3 18h18"/>',
  link:'<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
  copy:'<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
  ext:'<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14 21 3"/>',
  clock:'<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>', video:'<path d="m23 7-7 5 7 5V7z"/><rect x="1" y="5" width="15" height="14" rx="2"/>',
  pin:'<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>', bell:'<path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/>',
  alert:'<path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><path d="M12 9v4M12 17h.01"/>',
  left:'<path d="m15 18-6-6 6-6"/>', right:'<path d="m9 18 6-6-6-6"/>', trash:'<path d="M3 6h18M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6M10 11v6M14 11v6M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>',
  send:'<path d="m22 2-7 20-4-9-9-4 20-7z"/>', refresh:'<path d="M21 2v6h-6M3 12a9 9 0 0 1 15-6.7L21 8M3 22v-6h6M21 12a9 9 0 0 1-15 6.7L3 16"/>',
  shield:'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>', flow:'<path d="M5 12h14M13 6l6 6-6 6"/>', download:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>'
};
const I = (n, cls = '') => `<svg class="icon ${cls}" viewBox="0 0 24 24" aria-hidden="true">${P[n] || ''}</svg>`;
IF.I = I;
const statusBadge = s => `<span class="status ${IF.STATUS[s].cls}">${IF.STATUS[s].label}</span>`;
const initials = n => (n || '?').replace(/\(.*\)/, '').trim().slice(-2);
const avatar = iv => `<span class="avatar" style="background:${iv.color}" title="${esc(iv.name)}">${esc(initials(iv.name))}</span>`;
const avatarsOf = ivw => `<span class="avatars">${ivw.interviewerIds.map(id => IF.state.interviewers.find(x => x.id === id)).filter(Boolean).map(avatar).join('')}</span>`;
IF.statusBadge = statusBadge;

/* ---------- 토스트 / 모달 ---------- */
function toast(msg) {
  let box = $('.toasts'); if (!box) { box = document.createElement('div'); box.className = 'toasts'; document.body.appendChild(box); }
  const t = document.createElement('div'); t.className = 'toast'; t.textContent = msg; box.appendChild(t);
  setTimeout(() => t.remove(), 2600);
}
IF.toast = toast;
function modal({title, body, foot = '', size = '', onMount, onClose}) {
  const ov = document.createElement('div'); ov.className = 'overlay center';
  ov.innerHTML = `<div class="modal ${size}" role="dialog" aria-modal="true"><div class="modal-head"><h3>${title}</h3><button class="btn ghost icon-btn" data-close>${I('x')}</button></div><div class="modal-body">${body}</div>${foot ? `<div class="modal-foot">${foot}</div>` : ''}</div>`;
  const close = () => { if (!ov.isConnected) return; ov.remove(); document.removeEventListener('keydown', onKey); onClose && onClose(); };
  const onKey = e => { if (e.key === 'Escape') close(); };
  ov.addEventListener('click', e => { if (e.target === ov || e.target.closest('[data-close]')) close(); });
  document.addEventListener('keydown', onKey);
  document.body.appendChild(ov); if (onMount) onMount(ov, close);
  return {el: ov, close};
}
IF.modal = modal;
function confirmBox(title, text, okLabel, danger, onOk) {
  modal({title, size:'sm', body:`<p class="muted" style="line-height:1.65">${text}</p>`,
    foot:`<button class="btn" data-close>닫기</button><button class="btn ${danger ? 'danger' : 'primary'}" data-ok>${okLabel}</button>`,
    onMount:(el, close) => $('[data-ok]', el).onclick = () => { close(); onOk(); }});
}
IF.confirmBox = confirmBox;
async function copyText(t) { try { await navigator.clipboard.writeText(t); toast('링크를 복사했습니다'); } catch (e) { prompt('아래 링크를 복사하세요', t); } }
IF.copyText = copyText;

/* 이메일 미리보기 → 확인 후 발송 (Demo: 기록만 남김) */
function emailModal(iv, type, onSent, note, onCancel) {
  const mail = IF.buildEmail(iv, type); const dup = IF.recentDuplicate(iv.id, type); let sent = false;
  modal({onClose:() => { if (!sent && onCancel) onCancel(); },title:`${IF.TEMPLATE_META[type].name} · 미리보기`, body:`
    ${dup ? `<div class="notice warn mb">${I('alert')}<div>같은 안내 메일을 ${relTime(dup.at)}에 이미 보냈습니다. 중복 발송인지 확인해 주세요.</div></div>` : ''}
    ${note ? `<div class="notice info" style="margin-bottom:12px">${I('info')}<div>${note}</div></div>` : ''}
    <div class="field"><label>받는 사람</label><input class="input" value="${esc(mail.to)}" disabled></div>
    <div class="field mt12"><label>제목</label><input class="input" id="m-subj" value="${esc(mail.subject)}"></div>
    <div class="field mt12"><label>본문 <span class="faint small">(발송 전 직접 수정할 수 있습니다)</span></label><textarea class="input" id="m-body" rows="14">${esc(mail.body)}</textarea></div>
    <div class="notice warn mt12">${I('shield')}<div>Demo Mode입니다. 실제 이메일은 발송되지 않고 발송 기록만 남습니다.</div></div>`,
    foot:`<button class="btn" data-close>취소</button><button class="btn primary" data-send>${I('send')} ${dup ? '그래도 발송' : '발송하기'}</button>`,
    onMount:(el, close) => { $('[data-send]', el).onclick = () => {
      mail.subject = $('#m-subj', el).value; mail.body = $('#m-body', el).value;
      sent = true; IF.recordEmail(iv, type, mail, false); IF.save(); close(); toast('안내 메일 발송 기록을 남겼습니다 (데모)'); onSent && onSent();
    }; }
  });
}
IF.emailModal = emailModal;

/* ---------- 레이아웃 ---------- */
const NAV = [
  ['overview','Overview','overview'],['interviews','Interviews','users'],['calendar','Calendar','calendar'],['templates','Email Templates','mail'],
  ['insights','Insights','chart'],['settings','Settings','settings'],['about','About Project','info']
];
function shell() {
  const root = $('#root');
  root.innerHTML = `<div class="app">
    <aside class="sidebar" id="sidebar">
      <div class="brand"><div class="logo">${I('flow')}</div><div><div class="brand-name">Interview Flow</div><div class="brand-sub">Smart Interview Scheduling</div></div></div>
      <nav class="nav" id="nav"></nav>
      <div class="conn">
        <div class="conn-title">Connections</div>
        <div class="conn-item"><span class="dot off"></span>Google Calendar<span class="state">미연결</span></div>
        <div class="conn-item"><span class="dot off"></span>Gmail<span class="state">미연결</span></div>
        <div class="conn-item"><span class="dot demo"></span>Demo Mode<span class="state">사용 중</span></div>
      </div>
    </aside>
    <div class="main">
      <header class="topbar">
        <button class="btn ghost icon-btn menu-btn" id="menuBtn" aria-label="메뉴">${I('menu')}</button>
        <span class="title" id="pageTitle"></span>
        <span class="badge-demo hide-m">DEMO · 가상 데이터</span>
        <span class="grow"></span>
        <a class="btn primary" href="#/new">${I('plus')} New Interview</a>
      </header>
      <main class="content" id="view"></main>
    </div></div>`;
  $('#menuBtn').onclick = () => toggleMenu(true);
}
function toggleMenu(open) {
  const sb = $('#sidebar'); if (!sb) return; sb.classList.toggle('open', open);
  let sc = $('.scrim'); if (open && !sc) { sc = document.createElement('div'); sc.className = 'scrim'; sc.onclick = () => toggleMenu(false); document.body.appendChild(sc); }
  if (!open && sc) sc.remove();
}
function renderNav(active) {
  const st = IF.stats();
  const counts = {interviews: st.active.filter(i => ['draft','waiting','change'].includes(i.status)).length};
  $('#nav').innerHTML = `<div class="nav-label">Workspace</div>` + NAV.map(([k, label, ic], i) =>
    (i === 4 ? '<div class="nav-label">Project</div>' : '') +
    `<a href="#/${k}" class="${active === k ? 'active' : ''}">${I(ic)}${label}${counts[k] ? `<span class="count">${counts[k]}</span>` : ''}</a>`).join('');
}
const demoBanner = () => `<div class="demo-banner">${I('info')}<span><b>Demo Mode</b> · 모든 지원자·면접관·일정은 가상 데이터입니다. 실제 이메일 발송이나 Google Calendar 등록은 일어나지 않으며, 체험 내용은 이 브라우저에 저장됩니다.</span></div>`;

/* ---------- Overview ---------- */
function viewOverview(v) {
  const st = IF.stats();
  const kp = [
    ['전체 면접 대상자', st.total, '#/interviews', '등록된 전체 지원자'],
    ['일정 확정', st.confirmed, '#/interviews?status=confirmed', '진행 예정 면접'],
    ['지원자 응답 대기', st.waiting, '#/interviews?status=waiting', `48시간 이상 미응답 ${st.stale.length}건`],
    ['일정 조율 필요', st.needs, '#/interviews?status=needs', '조율 전 + 변경 요청'],
    ['오늘의 면접', st.today.length, '#/calendar', fmtDate(new Date())],
    ['이번 주 면접', st.week.length, '#/calendar?view=week', '월~일 기준']
  ];
  const item = iv => `<div class="list-item" data-open="${iv.id}">
      <div class="time-box">${fmtTime(iv.scheduled.start)}<small>${iv.duration}분</small></div>
      <div class="grow" style="min-width:0"><div class="cand-name">${esc(iv.candidate.name)} <span class="faint small">· ${esc(iv.stage)}</span></div><div class="cand-sub">${esc(iv.position)} · ${iv.mode === 'video' ? '화상' : '대면'}</div></div>
      ${avatarsOf(iv)}${statusBadge(iv.status)}</div>`;
  const weekItems = st.week.slice().sort((a, b) => new Date(a.scheduled.start) - new Date(b.scheduled.start));
  const acts = [];
  IF.state.interviews.forEach(iv => (iv.history || []).forEach(h => acts.push({iv, h})));
  acts.sort((a, b) => new Date(b.h.at) - new Date(a.h.at));
  const todos = [
    ...st.remind.map(iv => ({iv, tag:'<span class="tag info">리마인드</span>', text:`${fmtDT(iv.scheduled.start)} 면접 · 24시간 이내`, btn:`<button class="btn sm" data-remind="${iv.id}">${I('bell')} 리마인드</button>`})),
    ...st.stale.map(iv => ({iv, tag:'<span class="tag warn">미응답</span>', text:`안내 후 ${relTime(iv.lastEmailAt || iv.invitedAt)} · 응답 없음`, btn:`<button class="btn sm" data-nudge="${iv.id}">${I('send')} 재안내</button>`})),
    ...IF.state.interviews.filter(i => i.status === 'change').map(iv => ({iv, tag:'<span class="tag warn">변경 요청</span>', text:esc(iv.changeReason || '지원자가 일정 변경을 요청했습니다'), btn:`<button class="btn sm" data-open="${iv.id}">처리하기</button>`})),
    ...IF.state.interviews.filter(i => i.status === 'draft').map(iv => ({iv, tag:'<span class="tag">조율 전</span>', text:'일정 선택 링크를 아직 보내지 않았습니다', btn:`<button class="btn sm" data-open="${iv.id}">링크 보내기</button>`}))
  ];
  v.innerHTML = demoBanner() + `
  <div class="page-head"><div><h1>Overview</h1><p>오늘 ${fmtDateFull(new Date())} 기준 면접 일정 조율 현황입니다.</p></div></div>
  <div class="card card-body" style="margin-bottom:16px">
    <div class="row spread wrap" style="margin-bottom:12px"><h3>처음 오셨나요? 2분 체험 가이드</h3><span class="muted small">채용 담당자 → 지원자 → 다시 채용 담당자 순서로 체험해 보세요</span></div>
    <div class="guide-steps">
      <div class="guide-step"><b><span class="n">1</span>면접 등록</b>우측 상단 New Interview에서 지원자와 면접관을 입력합니다.</div>
      <div class="guide-step"><b><span class="n">2</span>공통 시간 계산</b>면접관 모두가 가능한 시간이 자동으로 추출됩니다.</div>
      <div class="guide-step"><b><span class="n">3</span>지원자 역할로 선택</b>생성된 링크를 열어 지원자처럼 시간을 고릅니다.</div>
      <div class="guide-step"><b><span class="n">4</span>결과 확인</b>상태·캘린더·안내 메일이 자동으로 반영됩니다.</div>
    </div>
    <div class="row mt12 wrap"><a class="btn primary sm" href="#/new">${I('plus')} 체험 시작하기</a><a class="btn sm" href="#/about">프로젝트 소개 보기</a></div>
  </div>
  <div class="kpis">${kp.map(k => `<a class="card kpi" href="${k[2]}" style="color:inherit;text-decoration:none"><div class="label">${k[0]}</div><div class="value">${k[1]}</div><div class="sub">${k[3]}</div></a>`).join('')}</div>
  <div class="grid g2">
    <div class="card"><div class="card-head"><h3>오늘의 면접</h3><span class="muted small">${fmtDate(new Date())}</span></div>
      <div class="list">${st.today.length ? st.today.sort((a, b) => new Date(a.scheduled.start) - new Date(b.scheduled.start)).map(item).join('') : '<div class="empty">오늘 예정된 면접이 없습니다</div>'}</div></div>
    <div class="card"><div class="card-head"><h3>확인이 필요한 일</h3><span class="muted small">${todos.length}건</span></div>
      <div class="list">${todos.length ? todos.slice(0, 7).map(t => `<div class="list-item" data-open="${t.iv.id}"><div class="grow" style="min-width:0"><div class="row">${t.tag}<span class="cand-name">${esc(t.iv.candidate.name)}</span><span class="faint small">${esc(t.iv.position)}</span></div><div class="cand-sub mt4">${t.text}</div></div>${t.btn}</div>`).join('') : '<div class="empty">처리할 일이 없습니다</div>'}</div></div>
    <div class="card"><div class="card-head"><h3>이번 주 면접</h3><a class="small" href="#/calendar?view=week">캘린더로 보기</a></div>
      <div class="list">${weekItems.length ? weekItems.map(iv => item(iv).replace('<div class="time-box">', `<div class="time-box" style="width:74px"><small style="color:var(--text-2);font-weight:600">${fmtDate(iv.scheduled.start).replace(/\d+월 /, '')}</small>`)).join('') : '<div class="empty">이번 주 면접이 없습니다</div>'}</div></div>
    <div class="card"><div class="card-head"><h3>최근 활동</h3><span class="muted small">자동 기록</span></div>
      <div class="list">${acts.slice(0, 8).map(a => `<div class="list-item" data-open="${a.iv.id}"><div class="grow" style="min-width:0"><div class="small"><b>${esc(a.iv.candidate.name)}</b> · ${esc(a.h.text)}</div><div class="faint small">${relTime(a.h.at)}</div></div></div>`).join('')}</div></div>
  </div>`;
  bindCommon(v);
}

/* ---------- Interviews ---------- */
let filt = {q:'', position:'', stage:'', status:'', date:''};
function viewInterviews(v, params) {
  if (params.status) filt.status = params.status;
  const positions = Array.from(new Set(IF.state.interviews.map(i => i.position))).sort();
  v.innerHTML = demoBanner() + `
  <div class="page-head"><div><h1>Interviews</h1><p>전체 면접 대상자와 진행 상태를 관리합니다. 행을 누르면 상세 정보와 처리 버튼이 열립니다.</p></div>
    <a class="btn primary" href="#/new">${I('plus')} 신규 면접 등록</a></div>
  <div class="card">
    <div class="toolbar">
      <div class="search">${I('search')}<input class="input" id="f-q" placeholder="지원자 이름, 이메일, 면접관 검색" value="${esc(filt.q)}"></div>
      <select class="select input" id="f-position"><option value="">전체 포지션</option>${positions.map(p => `<option ${filt.position === p ? 'selected' : ''}>${esc(p)}</option>`).join('')}</select>
      <select class="select input" id="f-stage"><option value="">전체 전형</option>${IF.STAGES.map(p => `<option ${filt.stage === p ? 'selected' : ''}>${p}</option>`).join('')}</select>
      <select class="select input" id="f-status"><option value="">전체 상태</option><option value="needs" ${filt.status === 'needs' ? 'selected' : ''}>조율 필요 (조율 전+변경 요청)</option>${Object.entries(IF.STATUS).map(([k, s]) => `<option value="${k}" ${filt.status === k ? 'selected' : ''}>${s.label}</option>`).join('')}</select>
      <input type="date" class="input" id="f-date" value="${filt.date}" title="면접 날짜">
      <button class="btn ghost sm" id="f-reset">초기화</button>
    </div>
    <div id="tbl"></div>
  </div>`;
  const draw = () => {
    const q = filt.q.trim().toLowerCase();
    const rows = IF.state.interviews.filter(iv => {
      if (filt.position && iv.position !== filt.position) return false;
      if (filt.stage && iv.stage !== filt.stage) return false;
      if (filt.status === 'needs' ? !['draft','change'].includes(iv.status) : (filt.status && iv.status !== filt.status)) return false;
      if (filt.date && (!iv.scheduled || dateKey(new Date(iv.scheduled.start)) !== filt.date)) return false;
      if (q) { const hay = [iv.candidate.name, iv.candidate.email, iv.position, ...IF.interviewerNames(iv)].join(' ').toLowerCase(); if (!hay.includes(q)) return false; }
      return true;
    }).sort((a, b) => {
      const order = {change:0, draft:1, waiting:2, confirmed:3, done:4, canceled:5};
      if (order[a.status] !== order[b.status]) return order[a.status] - order[b.status];
      return new Date(a.scheduled ? a.scheduled.start : a.createdAt) - new Date(b.scheduled ? b.scheduled.start : b.createdAt);
    });
    $('#tbl', v).innerHTML = rows.length ? `<div class="table-wrap"><table class="tbl"><thead><tr><th>지원자</th><th>지원 포지션</th><th>면접 전형</th><th>담당 면접관</th><th>면접 예정일</th><th>진행 상태</th><th>마지막 안내</th><th></th></tr></thead><tbody>
      ${rows.map(iv => `<tr data-open="${iv.id}">
        <td><div class="cand-name">${esc(iv.candidate.name)}</div><div class="cand-sub">${esc(iv.candidate.email)}</div></td>
        <td data-l="포지션">${esc(iv.position)}</td><td data-l="전형">${esc(iv.stage)}</td>
        <td data-l="면접관"><span class="small">${esc(IF.interviewerNames(iv).join(', '))}</span></td>
        <td data-l="예정일" class="nowrap">${iv.scheduled ? `${fmtDate(iv.scheduled.start)} <b>${fmtTime(iv.scheduled.start)}</b>` : `<span class="faint">${iv.status === 'waiting' ? `후보 ${IF.availableOffered(iv).length}개 제안` : '-'}</span>`}</td>
        <td data-l="상태">${statusBadge(iv.status)}${iv.status === 'waiting' && iv.expiresAt && new Date(iv.expiresAt) < new Date() ? ' <span class="tag warn">링크 만료</span>' : ''}</td>
        <td data-l="마지막 안내" class="small muted nowrap">${iv.lastEmailAt ? relTime(iv.lastEmailAt) : '-'}</td>
        <td><button class="btn sm" data-open="${iv.id}">관리</button></td></tr>`).join('')}
      </tbody></table></div><div class="small muted" style="padding:10px 14px">${rows.length}명 표시 / 전체 ${IF.state.interviews.length}명</div>` : '<div class="empty">조건에 맞는 면접 대상자가 없습니다</div>';
    bindCommon($('#tbl', v));
  };
  ['q','position','stage','status','date'].forEach(k => { const el = $('#f-' + k, v); el.addEventListener(k === 'q' ? 'input' : 'change', () => { filt[k] = el.value; draw(); }); });
  $('#f-reset', v).onclick = () => { filt = {q:'', position:'', stage:'', status:'', date:''}; location.hash = '#/interviews'; viewInterviews(v, {}); };
  draw();
}

/* ---------- 상세 Drawer ---------- */
let openId = null;
function openDetail(id) { openId = id; drawDetail(); }
IF.openDetail = openDetail;
function closeDetail() { openId = null; const d = $('#drawer'); if (d) d.remove(); }
function drawDetail() {
  const iv = IF.state.interviews.find(x => x.id === openId); if (!iv) return closeDetail();
  let ov = $('#drawer'); const keepScroll = ov ? $('.drawer', ov).scrollTop : 0;
  if (!ov) { ov = document.createElement('div'); ov.id = 'drawer'; ov.className = 'overlay'; ov.addEventListener('click', e => { if (e.target === ov) closeDetail(); }); document.body.appendChild(ov); }
  const link = IF.candidateLink(iv); const st = iv.status;
  const expired = st === 'waiting' && iv.expiresAt && new Date(iv.expiresAt) < new Date();
  const avail = st === 'waiting' ? IF.availableOffered(iv).length : 0;
  const ivers = iv.interviewerIds.map(id => IF.state.interviewers.find(x => x.id === id)).filter(Boolean);
  const actions = [];
  if (st === 'draft') actions.push(`<button class="btn primary" data-act="invite">${I('send')} 일정 선택 링크 보내기</button>`);
  if (st === 'waiting') actions.push(`<a class="btn primary" href="${link}" target="_blank" rel="noopener">${I('ext')} 지원자 화면 열기</a>`, `<button class="btn" data-act="nudge">${I('send')} 재안내 메일</button>`, `<button class="btn" data-act="extend">링크 7일 연장</button>`, `<button class="btn" data-act="reinvite">${I('refresh')} 가능 시간 다시 계산</button>`);
  if (st === 'change') actions.push(`<button class="btn primary" data-act="reinvite">${I('refresh')} 새 가능 시간으로 재안내</button>`, `<button class="btn" data-act="resched">직접 시간 지정</button>`);
  if (st === 'confirmed') actions.push(`<button class="btn" data-act="remind">${I('bell')} 리마인드 메일</button>`, `<button class="btn" data-act="resched">일정 변경</button>`, `<a class="btn" href="${link}" target="_blank" rel="noopener">${I('ext')} 지원자 화면</a>`, `<button class="btn" data-act="done">${I('check')} 면접 완료 처리</button>`);
  if (['draft','waiting','confirmed','change'].includes(st)) actions.push(`<button class="btn danger" data-act="cancel">면접 취소</button>`);
  ov.innerHTML = `<div class="drawer">
    <div class="drawer-head"><div class="grow"><div class="row wrap">${statusBadge(st)}<span class="tag">${esc(iv.stage)}</span>${iv.demo ? '<span class="tag">가상 데이터</span>' : ''}</div>
      <h2 class="mt8">${esc(iv.candidate.name)}</h2><div class="muted small">${esc(iv.position)} · ${esc(iv.candidate.email)}</div></div>
      <button class="btn ghost icon-btn" data-x>${I('x')}</button></div>
    <div class="drawer-body">
      ${st === 'change' ? `<div class="notice warn">${I('alert')}<div><b>지원자 변경 요청</b><br>${esc(iv.changeReason || '사유 미입력')}</div></div>` : ''}
      ${expired ? `<div class="notice err">${I('alert')}<div>일정 선택 링크가 ${fmtDate(iv.expiresAt)}에 만료되었습니다. 링크를 연장하거나 재안내해 주세요.</div></div>` : ''}
      ${st === 'waiting' && !avail && !expired ? `<div class="notice warn">${I('alert')}<div>제안한 시간이 모두 지났거나 다른 일정으로 채워졌습니다. 가능 시간을 다시 계산해 주세요.</div></div>` : ''}
      <div class="row wrap">${actions.join('')}</div>
      <div><div class="section-t">면접 정보</div><dl class="kv">
        <dt>면접 일시</dt><dd>${iv.scheduled ? fmtRange(iv.scheduled.start, iv.scheduled.end) : (st === 'waiting' ? `지원자 선택 대기 (선택 가능 ${avail}개)` : '미정')}</dd>
        <dt>소요시간</dt><dd>${iv.duration}분</dd>
        <dt>면접 방식</dt><dd>${iv.mode === 'video' ? '화상 (Google Meet)' : '대면'}</dd>
        <dt>${iv.mode === 'video' ? '미팅 링크' : '장소'}</dt><dd>${iv.mode === 'video' ? (iv.meetLink ? `${esc(iv.meetLink)} <span class="tag">데모 링크</span>` : '<span class="faint">확정 시 자동 생성</span>') : esc(iv.location || '-')}</dd>
        <dt>면접관</dt><dd><div class="row wrap">${ivers.map(x => `<span class="row" style="gap:5px">${avatar(x)}<span class="small">${esc(x.name)}</span></span>`).join('')}</div></dd>
        <dt>가능 기간</dt><dd>${fmtDate(parseKey(iv.rangeStart))} ~ ${fmtDate(parseKey(iv.rangeEnd))}</dd>
        <dt>링크 만료</dt><dd>${iv.expiresAt ? fmtDT(iv.expiresAt) : '-'}</dd>
      </dl></div>
      ${['waiting','confirmed','change'].includes(st) ? `<div><div class="section-t">지원자 전용 링크</div><div class="linkbox"><input class="input" readonly value="${esc(link)}"><button class="btn" data-act="copy">${I('copy')}</button></div>
        <div class="faint small mt4">추측하기 어려운 고유 토큰으로 만들어진 링크입니다. 이 지원자 정보만 볼 수 있습니다.</div></div>` : ''}
      <div><div class="section-t">진행 기록</div><div class="timeline-log">${(iv.history || []).map(h => `<div>${esc(h.text)}<small>${fmtShort(h.at)}</small></div>`).join('')}</div></div>
      <div><div class="section-t">발송 메일</div>${IF.state.emails.filter(e => e.interviewId === iv.id).map(e => `<div class="row small" style="padding:6px 0;border-bottom:1px solid var(--border)"><span class="tag ${e.auto ? 'info' : ''}">${e.auto ? '자동' : '수동'}</span><span class="grow">${esc(IF.TEMPLATE_META[e.type].name)}</span><span class="faint">${fmtShort(e.at)}</span></div>`).join('') || '<div class="faint small">없음</div>'}</div>
      <div style="border-top:1px solid var(--border);padding-top:14px"><button class="btn danger sm" data-act="purge">${I('trash')} 지원자 개인정보 삭제</button><div class="faint small mt4">이름·이메일·메일 본문을 지우고 통계용 기록만 남깁니다.</div></div>
    </div></div>`;
  $('.drawer', ov).scrollTop = keepScroll;
  $('[data-x]', ov).onclick = closeDetail;
  $$('[data-act]', ov).forEach(b => b.onclick = () => act(iv, b.dataset.act));
}
function refreshAll() { IF.save(); drawDetail(); IF.route(true); }
function prepareInvite(iv) {
  const days = IF.findSlots({interviewerIds:iv.interviewerIds, duration:iv.duration, from: iv.rangeStart < dateKey(new Date()) ? dateKey(new Date()) : iv.rangeStart, to:iv.rangeEnd, excludeId:iv.id});
  let slots = IF.pickSlots(days, IF.state.settings.maxSlots);
  if (!slots.length) { // 기간이 지났으면 오늘부터 10일로 자동 확장
    iv.rangeStart = dateKey(addDays(new Date(), 1)); iv.rangeEnd = dateKey(addDays(new Date(), 10));
    slots = IF.pickSlots(IF.findSlots({interviewerIds:iv.interviewerIds, duration:iv.duration, from:iv.rangeStart, to:iv.rangeEnd, excludeId:iv.id}), IF.state.settings.maxSlots);
  }
  return slots;
}
function act(iv, a) {
  const now = new Date().toISOString();
  if (a === 'copy') return copyText(IF.candidateLink(iv));
  if (a === 'invite' || a === 'reinvite') {
    const slots = prepareInvite(iv);
    if (!slots.length) return toast('면접관 공통 가능 시간이 없습니다. 기간이나 면접관을 조정해 주세요.');
    const type = a === 'invite' ? 'invite' : (iv.status === 'change' ? 'change' : 'nudge');
    const prev = {scheduled:iv.scheduled, offeredSlots:iv.offeredSlots, expiresAt:iv.expiresAt, rangeStart:iv.rangeStart, rangeEnd:iv.rangeEnd};
    iv.offeredSlots = slots; iv.expiresAt = addDays(new Date(), IF.state.settings.linkDays).toISOString();
    if (type === 'change') iv.scheduled = null;
    return emailModal(iv, type, () => {
      iv.status = 'waiting'; iv.invitedAt = iv.invitedAt || now;
      if (type === 'change') { iv.changeCount = (iv.changeCount || 0) + 1; log(iv, 'change', `기존 일정 해제 후 새 가능 시간 ${slots.length}개 제안`); }
      else log(iv, 'invite', `면접관 공통 가능 시간 ${slots.length}개로 일정 선택 링크 생성`);
      refreshAll();
    }, `면접관 공통 가능 시간 <b>${slots.length}개</b>를 찾았습니다. 발송하면 지원자 전용 링크가 활성화됩니다.`, () => { Object.assign(iv, prev); IF.save(); });
  }
  if (a === 'nudge') return emailModal(iv, 'nudge', refreshAll);
  if (a === 'remind') return emailModal(iv, 'reminder', () => { iv.reminderSent = true; refreshAll(); });
  if (a === 'extend') { iv.expiresAt = addDays(new Date(Math.max(Date.now(), new Date(iv.expiresAt || 0))), 7).toISOString(); log(iv, 'extend', '일정 선택 링크 유효기간 7일 연장'); toast('링크 유효기간을 7일 연장했습니다'); return refreshAll(); }
  if (a === 'done') return confirmBox('면접 완료 처리', `${esc(iv.candidate.name)}님의 ${esc(iv.stage)}을 완료로 표시할까요?`, '완료 처리', false, () => { iv.status = 'done'; log(iv, 'done', '담당자가 면접 완료 처리'); refreshAll(); });
  if (a === 'cancel') return confirmBox('면접 취소', `${esc(iv.candidate.name)}님의 면접을 취소합니다. 취소 후 지원자에게 보낼 안내 메일을 확인합니다.`, '취소 진행', true, () => {
    emailModal(iv, 'cancel', () => { iv.status = 'canceled'; log(iv, 'cancel', '담당자가 면접 취소 · 캘린더 일정 삭제 (데모)'); refreshAll(); }, '발송하면 면접이 취소되고 캘린더 일정도 삭제됩니다 (데모에서는 기록만 남음).');
  });
  if (a === 'resched') return slotPicker(iv);
  if (a === 'purge') return confirmBox('개인정보 삭제', '지원자 이름과 이메일, 발송 메일 본문을 삭제합니다. 되돌릴 수 없습니다.', '삭제', true, () => {
    iv.candidate = {name:'(삭제된 지원자)', email:'deleted@removed'}; iv.notes = ''; iv.changeReason = '';
    IF.state.emails.forEach(e => { if (e.interviewId === iv.id) { e.to = 'deleted@removed'; e.body = '(삭제됨)'; e.subject = '(삭제됨)'; } });
    log(iv, 'purge', '지원자 개인정보 삭제'); toast('개인정보를 삭제했습니다'); refreshAll();
  });
}
/* 담당자가 직접 새 시간 지정 */
function slotPicker(iv) {
  const from = dateKey(addDays(new Date(), 1)), to = dateKey(addDays(new Date(), 14));
  const days = IF.findSlots({interviewerIds:iv.interviewerIds, duration:iv.duration, from, to, excludeId:iv.id}).filter(d => d.slots.length);
  let pick = null;
  modal({title:'새 면접 시간 지정', body:`<p class="muted small" style="margin-bottom:12px">면접관 ${esc(IF.interviewerNames(iv).join(', '))} 모두 가능한 ${iv.duration}분 시간입니다 (향후 14일).</p>
    ${days.length ? days.slice(0, 8).map(d => `<div style="margin-bottom:12px"><div class="label-t" style="margin-bottom:6px">${fmtDate(parseKey(d.day))}</div><div class="chips">${d.slots.map(s => `<button class="slot" data-s="${s.start}|${s.end}">${fmtTime(s.start)}</button>`).join('')}</div></div>`).join('') : '<div class="empty">공통 가능 시간이 없습니다</div>'}`,
    foot:`<button class="btn" data-close>닫기</button><button class="btn primary" data-ok disabled>변경 안내 미리보기</button>`,
    onMount:(el, close) => {
      $$('.slot', el).forEach(b => b.onclick = () => { $$('.slot', el).forEach(x => x.classList.remove('on')); b.classList.add('on'); const [s, e] = b.dataset.s.split('|'); pick = {start:s, end:e}; $('[data-ok]', el).disabled = false; });
      $('[data-ok]', el).onclick = () => {
        close();
        const prev = {scheduled:iv.scheduled, status:iv.status};
        if (!IF.isSlotFree(iv, pick)) return toast('그 사이 다른 일정이 생겼습니다. 다시 선택해 주세요.');
        iv.scheduled = pick; if (iv.mode === 'video' && !iv.meetLink) iv.meetLink = IF.fakeMeet();
        emailModal(iv, 'change', () => {
          iv.status = 'confirmed'; iv.confirmedAt = new Date().toISOString(); iv.changeCount = (iv.changeCount || 0) + 1; iv.reminderSent = false;
          log(iv, 'change', `담당자가 일정을 ${fmtDT(pick.start)}로 변경 · 캘린더 반영 (데모)`); refreshAll();
        }, '발송하면 변경된 일정이 캘린더에 반영됩니다 (데모에서는 기록만 남음).', () => { iv.scheduled = prev.scheduled; iv.status = prev.status; });
      };
    }});
}
const log = IF.log;

function bindCommon(scope) {
  $$('[data-open]', scope).forEach(el => el.addEventListener('click', e => { if (e.target.closest('[data-remind],[data-nudge]')) return; e.stopPropagation(); openDetail(el.dataset.open); }));
  $$('[data-remind]', scope).forEach(b => b.onclick = e => { e.stopPropagation(); const iv = IF.state.interviews.find(x => x.id === b.dataset.remind); emailModal(iv, 'reminder', () => { iv.reminderSent = true; refreshAll(); }); });
  $$('[data-nudge]', scope).forEach(b => b.onclick = e => { e.stopPropagation(); const iv = IF.state.interviews.find(x => x.id === b.dataset.nudge); emailModal(iv, 'nudge', refreshAll); });
}

/* ---------- New Interview ---------- */
let nf = null, nfResult = null, nfSel = new Set();
function newForm() {
  const t = new Date();
  return {name:'', email:'', position:'', stage:IF.STAGES[0], interviewerIds:['iv1','iv2'], duration:60, from:dateKey(addDays(t, 1)), to:dateKey(addDays(t, 10)), mode:'video', location:'',
    workStart:IF.state.settings.workStart, workEnd:IF.state.settings.workEnd, lunch:IF.state.settings.lunch, weekends:IF.state.settings.weekends, buffer:IF.state.settings.buffer, days:IF.state.settings.days.slice()};
}
function viewNew(v) {
  if (!nf) nf = newForm();
  const ivs = IF.state.interviewers;
  v.innerHTML = demoBanner() + `
  <div class="page-head"><div><h1>New Interview</h1><p>지원자와 면접관을 입력하면 면접관 모두가 참석 가능한 시간을 자동으로 찾아 일정 선택 링크를 만듭니다.</p></div>
    <button class="btn sm" id="fillSample">${I('refresh')} 예시 지원자로 채우기</button></div>
  <div class="steps"><span class="step on"><b>1</b>면접 정보</span><span class="step ${nfResult ? 'on' : ''}"><b>2</b>공통 가능 시간</span><span class="step"><b>3</b>안내 메일 발송</span></div>
  <div class="grid" style="grid-template-columns:minmax(0,1fr)">
  <div class="card"><div class="card-head"><h3>면접 대상자 정보</h3></div><div class="card-body"><div class="form-grid">
    <div class="field"><label>지원자 이름 *</label><input class="input" data-k="name" value="${esc(nf.name)}" placeholder="예: 김지원"></div>
    <div class="field"><label>지원자 이메일 *</label><input class="input" type="email" data-k="email" value="${esc(nf.email)}" placeholder="예: applicant@example.com"></div>
    <div class="field"><label>지원 포지션 *</label><input class="input" data-k="position" value="${esc(nf.position)}" placeholder="예: HR 매니저 (채용)" list="poslist"><datalist id="poslist">${Array.from(new Set(IF.state.interviews.map(i => i.position))).map(p => `<option value="${esc(p)}">`).join('')}</datalist></div>
    <div class="field"><label>면접 전형</label><div class="seg" data-seg="stage">${IF.STAGES.map(s => `<button type="button" class="${nf.stage === s ? 'on' : ''}" data-v="${s}">${s}</button>`).join('')}</div></div>
    <div class="field full"><label>면접관 (복수 선택) *</label><div class="chips" id="ivChips">${ivs.map(x => `<span class="chip ${nf.interviewerIds.includes(x.id) ? 'on' : ''}" data-iv="${x.id}">${avatar(x)}${esc(x.name)} <span class="faint small">${esc(x.team)}</span></span>`).join('')}</div>
      <span class="hint">면접관의 기존 일정은 제목·내용 없이 '바쁨/가능' 여부만 사용합니다. 면접관 추가는 Settings에서 할 수 있습니다.</span></div>
    <div class="field"><label>면접 예상 소요시간</label><div class="seg" data-seg="duration">${IF.DURATIONS.map(d => `<button type="button" class="${nf.duration === d ? 'on' : ''}" data-v="${d}">${d}분</button>`).join('')}</div></div>
    <div class="field"><label>면접 방식</label><div class="seg" data-seg="mode"><button type="button" class="${nf.mode === 'video' ? 'on' : ''}" data-v="video">화상 (Google Meet)</button><button type="button" class="${nf.mode === 'onsite' ? 'on' : ''}" data-v="onsite">대면</button></div></div>
    <div class="field"><label>면접 가능 기간</label><div class="row"><input type="date" class="input grow" data-k="from" value="${nf.from}"><span class="muted">~</span><input type="date" class="input grow" data-k="to" value="${nf.to}"></div></div>
    <div class="field"><label>${nf.mode === 'video' ? '온라인 미팅' : '면접 장소'}</label>${nf.mode === 'video' ? '<input class="input" disabled value="일정 확정 시 Google Meet 링크 자동 생성">' : `<input class="input" data-k="location" value="${esc(nf.location)}" placeholder="예: 본사 8층 회의실 A">`}</div>
  </div>
  <details class="mt16" ${nfResult ? '' : 'open'}><summary class="label-t" style="cursor:pointer">일정 조건 설정</summary>
    <div class="form-grid mt12">
      <div class="field"><label>면접 가능 요일</label><div class="chips">${[1,2,3,4,5,6,0].map(d => `<span class="chip plain ${nf.days.includes(d) ? 'on' : ''}" data-day="${d}">${IF.DOW[d]}</span>`).join('')}</div></div>
      <div class="field"><label>면접 가능 시간</label><div class="row"><input type="time" class="input grow" data-k="workStart" value="${nf.workStart}" step="1800"><span class="muted">~</span><input type="time" class="input grow" data-k="workEnd" value="${nf.workEnd}" step="1800"></div></div>
      <div class="field"><label>면접 전후 여유시간</label><div class="seg" data-seg="buffer">${[0,10,15,30].map(b => `<button type="button" class="${nf.buffer === b ? 'on' : ''}" data-v="${b}">${b ? b + '분' : '없음'}</button>`).join('')}</div></div>
      <div class="field"><label>제외 조건</label><div class="row wrap" style="gap:16px;height:36px"><label class="check"><input type="checkbox" data-c="lunch" ${nf.lunch ? 'checked' : ''}>점심시간 제외 (${IF.state.settings.lunchStart}~${IF.state.settings.lunchEnd})</label><label class="check"><input type="checkbox" data-c="weekends" ${nf.weekends ? '' : 'checked'}>주말 제외</label></div></div>
    </div>
  </details>
  <div class="row mt16 wrap"><button class="btn primary lg" id="calc">${I('search')} 공통 가능 시간 찾기</button><span class="muted small" id="calcMsg">기존 일정과 겹치는 시간은 자동으로 제외됩니다.</span></div>
  </div></div>
  <div id="availBox"></div></div>`;
  const rerender = () => viewNew(v);
  $$('[data-k]', v).forEach(el => el.addEventListener('input', () => { nf[el.dataset.k] = el.value; }));
  $$('[data-seg]', v).forEach(seg => $$('button', seg).forEach(b => b.onclick = () => { const k = seg.dataset.seg; nf[k] = ['duration','buffer'].includes(k) ? Number(b.dataset.v) : b.dataset.v; nfResult = null; rerender(); }));
  $$('[data-iv]', v).forEach(c => c.onclick = () => { const id = c.dataset.iv; nf.interviewerIds = nf.interviewerIds.includes(id) ? nf.interviewerIds.filter(x => x !== id) : nf.interviewerIds.concat(id); nfResult = null; rerender(); });
  $$('[data-day]', v).forEach(c => c.onclick = () => { const d = Number(c.dataset.day); nf.days = nf.days.includes(d) ? nf.days.filter(x => x !== d) : nf.days.concat(d); if (d === 0 || d === 6) nf.weekends = nf.days.includes(0) || nf.days.includes(6); nfResult = null; rerender(); });
  $$('[data-c]', v).forEach(c => c.onchange = () => { if (c.dataset.c === 'lunch') nf.lunch = c.checked; else { nf.weekends = !c.checked; if (!nf.weekends) nf.days = nf.days.filter(d => d !== 0 && d !== 6); } nfResult = null; rerender(); });
  $('#fillSample', v).onclick = () => {
    const smp = [['김하늘','HR 매니저 (채용)'],['이도경','프로덕트 디자이너'],['박서진','데이터 분석가'],['최우림','백엔드 개발자']][Math.floor(Math.random() * 4)];
    Object.assign(nf, {name:smp[0] + '(체험)', email:`demo.applicant${Math.floor(Math.random() * 900 + 100)}@example.com`, position:smp[1], interviewerIds:['iv1','iv2'], duration:60});
    nfResult = null; rerender();
  };
  $('#calc', v).onclick = () => {
    const err = validateNew(); if (err) { $('#calcMsg', v).innerHTML = `<span style="color:var(--red)">${err}</span>`; return; }
    nfResult = IF.findSlots({interviewerIds:nf.interviewerIds, duration:nf.duration, from:nf.from, to:nf.to, days:nf.days, workStart:nf.workStart, workEnd:nf.workEnd, lunch:nf.lunch, weekends:nf.weekends, buffer:nf.buffer});
    nfSel = new Set(IF.pickSlots(nfResult, IF.state.settings.maxSlots).map(s => s.start));
    rerender(); setTimeout(() => { const b = $('#availBox'); b && b.scrollIntoView({behavior:'smooth', block:'start'}); }, 50);
  };
  if (nfResult) drawAvail($('#availBox', v));
}
function validateNew() {
  if (!nf.name.trim()) return '지원자 이름을 입력해 주세요.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(nf.email.trim())) return '올바른 지원자 이메일을 입력해 주세요.';
  if (!nf.position.trim()) return '지원 포지션을 입력해 주세요.';
  if (!nf.interviewerIds.length) return '면접관을 1명 이상 선택해 주세요.';
  if (!nf.from || !nf.to || nf.from > nf.to) return '면접 가능 기간을 확인해 주세요.';
  if (toMin(nf.workEnd) - toMin(nf.workStart) < nf.duration) return '면접 가능 시간이 소요시간보다 짧습니다.';
  if (!nf.days.length) return '면접 가능 요일을 선택해 주세요.';
  return '';
}
function drawAvail(box) {
  const ws = toMin(nf.workStart), we = toMin(nf.workEnd), span = we - ws;
  const pct = m => Math.max(0, Math.min(100, (m - ws) / span * 100));
  const ivs = nf.interviewerIds.map(id => IF.state.interviewers.find(x => x.id === id));
  const total = nfResult.reduce((a, d) => a + d.slots.length, 0);
  const s = IF.state.settings;
  const hours = []; for (let h = Math.ceil(ws / 60); h <= Math.floor(we / 60); h += 2) hours.push(h);
  box.innerHTML = `<div class="card" style="margin-top:16px">
    <div class="card-head"><div><h3>면접관 ${ivs.length}명 공통 가능 시간 · ${nf.duration}분</h3><div class="muted small mt4">총 ${total}개 시간대를 찾았습니다. 지원자에게 보여줄 시간을 선택하세요 (현재 <b id="selCnt">${nfSel.size}</b>개 선택).</div></div>
      <div class="legend"><span><i style="background:#98A2B3"></i>면접관 일정 있음</span><span><i style="background:#A4BCFD"></i>공통 가능</span>${nf.lunch ? '<span><i style="background:repeating-linear-gradient(45deg,#E4E7EC,#E4E7EC 3px,#F2F4F7 3px,#F2F4F7 6px)"></i>점심</span>' : ''}</div></div>
    <div class="row wrap" style="padding:10px 18px;border-bottom:1px solid var(--border);gap:6px"><button class="btn sm" id="selAll">전체 선택</button><button class="btn sm" id="selNone">선택 해제</button><button class="btn sm" id="selAuto">추천 ${s.maxSlots}개</button><span class="faint small">일정 제목·내용은 표시하지 않고 바쁨 여부만 사용합니다.</span></div>
    ${nfResult.length ? nfResult.map(d => {
      const free = IF.mergeBlocks(d.slots.map(sl => { const a = new Date(sl.start), b = new Date(sl.end); return [a.getHours()*60 + a.getMinutes(), b.getHours()*60 + b.getMinutes()]; }));
      return `<div class="avail-day"><div class="avail-head"><b>${fmtDate(parseKey(d.day))}</b><span class="tag ${d.slots.length ? 'ok' : ''}">${d.slots.length ? `${d.slots.length}개 가능` : '공통 가능 시간 없음'}</span></div>
      <div class="timeline">${ivs.map((x, i) => `<div class="tl-row"><span class="tl-name">${esc(x.name)}</span><div class="tl-track">${nf.lunch ? `<span class="tl-lunch" style="left:${pct(toMin(s.lunchStart))}%;width:${pct(toMin(s.lunchEnd)) - pct(toMin(s.lunchStart))}%"></span>` : ''}${d.busy[i].map(b => `<span class="tl-busy" style="left:${pct(b[0])}%;width:${pct(b[1]) - pct(b[0])}%"></span>`).join('')}</div></div>`).join('')}
        <div class="tl-row"><span class="tl-name" style="color:var(--primary-text);font-weight:600">공통 가능</span><div class="tl-track">${free.map(b => `<span class="tl-free" style="left:${pct(b[0])}%;width:${pct(b[1]) - pct(b[0])}%"></span>`).join('')}</div></div>
        <div class="tl-axis">${hours.map(h => `<span style="left:${pct(h * 60)}%">${h}시</span>`).join('')}</div></div>
      ${d.slots.length ? `<div class="chips">${d.slots.map(sl => `<button class="slot ${nfSel.has(sl.start) ? 'on' : ''}" data-st="${sl.start}">${fmtTime(sl.start)}</button>`).join('')}</div>` : ''}</div>`;
    }).join('') : '<div class="empty">선택한 기간에 해당하는 요일이 없습니다</div>'}
    <div class="card-body" style="border-top:1px solid var(--border)"><div class="row wrap spread"><span class="muted small">지원자는 선택된 시간 중 하나를 고르며, 확정 직전 중복 여부를 한 번 더 확인합니다.</span>
      <div class="row wrap"><button class="btn" id="saveDraft">저장만 하기 (일정 조율 전)</button><button class="btn primary" id="makeLink">${I('link')} 링크 생성 · 안내 메일 미리보기</button></div></div></div></div>`;
  $$('.slot', box).forEach(b => b.onclick = () => { const st = b.dataset.st; nfSel.has(st) ? nfSel.delete(st) : nfSel.add(st); b.classList.toggle('on'); $('#selCnt').textContent = nfSel.size; });
  const allSlots = nfResult.flatMap(d => d.slots);
  $('#selAll', box).onclick = () => { nfSel = new Set(allSlots.map(x => x.start)); drawAvail(box); };
  $('#selNone', box).onclick = () => { nfSel = new Set(); drawAvail(box); };
  $('#selAuto', box).onclick = () => { nfSel = new Set(IF.pickSlots(nfResult, s.maxSlots).map(x => x.start)); drawAvail(box); };
  const create = (status) => {
    const iv = {id:IF.uid('int'), token:IF.makeToken(), candidate:{name:nf.name.trim(), email:nf.email.trim()}, position:nf.position.trim(), stage:nf.stage, interviewerIds:nf.interviewerIds.slice(),
      duration:nf.duration, mode:nf.mode, location:nf.mode === 'onsite' ? nf.location : '', meetLink:'', rangeStart:nf.from, rangeEnd:nf.to,
      offeredSlots:allSlots.filter(x => nfSel.has(x.start)), scheduled:null, status, createdAt:new Date().toISOString(), invitedAt:null, respondedAt:null, confirmedAt:null,
      lastEmailAt:null, expiresAt:null, changeCount:0, reminderSent:false, history:[{at:new Date().toISOString(), type:'create', text:'면접 대상자 등록'}], demo:true, userCreated:true};
    return iv;
  };
  $('#saveDraft', box).onclick = () => { const iv = create('draft'); iv.offeredSlots = []; IF.state.interviews.unshift(iv); IF.save(); nf = null; nfResult = null; toast('일정 조율 전 상태로 저장했습니다'); location.hash = '#/interviews'; };
  $('#makeLink', box).onclick = () => {
    if (!nfSel.size) return toast('지원자에게 보여줄 시간을 1개 이상 선택해 주세요');
    const iv = create('waiting'); iv.expiresAt = addDays(new Date(), s.linkDays).toISOString();
    emailModal(iv, 'invite', () => {
      iv.invitedAt = new Date().toISOString();
      log(iv, 'invite', `면접관 공통 가능 시간 ${iv.offeredSlots.length}개로 지원자 전용 링크 생성`);
      IF.state.interviews.unshift(iv); IF.save(); nf = null; nfResult = null;
      const link = IF.candidateLink(iv);
      location.hash = '#/interviews';
      modal({title:'일정 선택 링크가 생성되었습니다', body:`
        <div class="success-mark">${I('check')}</div>
        <p style="text-align:center;margin:12px 0 16px"><b>${esc(iv.candidate.name)}</b>님에게 안내 메일 발송 기록을 남겼습니다 (데모).<br><span class="muted small">이제 지원자 역할로 링크를 열어 시간을 선택해 보세요.</span></p>
        <div class="linkbox"><input class="input" readonly value="${esc(link)}"><button class="btn" data-copy>${I('copy')}</button></div>
        <div class="faint small mt8">링크 유효기간: ${fmtDateFull(iv.expiresAt)}까지 · 이 지원자 정보만 볼 수 있는 고유 링크</div>`,
        foot:`<button class="btn" data-close>나중에</button><a class="btn primary" href="${link}" target="_blank" rel="noopener" data-close>${I('ext')} 지원자 화면 열기</a>`,
        onMount:(el) => { $('[data-copy]', el).onclick = () => copyText(link); }});
    }, '발송하면 지원자 전용 일정 선택 링크가 활성화됩니다.');
  };
}

/* ---------- Calendar ---------- */
let cal = {mode:'month', date:new Date(), who:'', sel:dateKey(new Date()), showCanceled:false};
function viewCalendar(v, params) {
  if (params.view) cal.mode = params.view;
  const evs = IF.state.interviews.filter(iv => iv.scheduled && ['confirmed','done','change'].concat(cal.showCanceled ? ['canceled'] : []).includes(iv.status) && (!cal.who || iv.interviewerIds.includes(cal.who)));
  const pending = IF.state.interviews.filter(iv => iv.status === 'waiting' && (!cal.who || iv.interviewerIds.includes(cal.who)));
  const d0 = cal.date; let title, grid;
  if (cal.mode === 'month') {
    const first = new Date(d0.getFullYear(), d0.getMonth(), 1); const start = addDays(first, -first.getDay());
    title = `${d0.getFullYear()}년 ${d0.getMonth() + 1}월`;
    const cells = [];
    for (let i = 0; i < 42; i++) {
      const day = addDays(start, i); const k = dateKey(day);
      const list = evs.filter(e => dateKey(new Date(e.scheduled.start)) === k).sort((a, b) => new Date(a.scheduled.start) - new Date(b.scheduled.start));
      cells.push(`<div class="mday ${day.getMonth() !== d0.getMonth() ? 'other' : ''} ${k === dateKey(new Date()) ? 'today' : ''} ${k === cal.sel ? 'sel' : ''}" data-day="${k}"><span class="dn">${day.getDate()}</span>
        ${list.slice(0, 3).map(e => `<div class="ev ${e.status}" data-open="${e.id}">${fmtTime(e.scheduled.start)} ${esc(e.candidate.name)}</div>`).join('')}${list.length > 3 ? `<div class="more">+${list.length - 3}건</div>` : ''}</div>`);
    }
    grid = `<div class="month">${IF.DOW.map(d => `<div class="dow">${d}</div>`).join('')}${cells.join('')}</div>`;
  } else {
    const ws = addDays(startOfDay(d0), -((d0.getDay() + 6) % 7));
    title = `${fmtDate(ws)} ~ ${fmtDate(addDays(ws, 6))}`;
    const H0 = 8, H1 = 20, PX = 44;
    let html = `<div class="week"><div class="wh"></div>${[0,1,2,3,4,5,6].map(i => { const d = addDays(ws, i); return `<div class="wh ${sameDay(d, new Date()) ? 'today' : ''}">${IF.DOW[d.getDay()]} ${d.getDate()}</div>`; }).join('')}`;
    html += `<div>${Array.from({length:H1 - H0}, (_, i) => `<div class="hline wtime">${H0 + i}:00</div>`).join('')}</div>`;
    for (let i = 0; i < 7; i++) {
      const d = addDays(ws, i);
      const list = evs.filter(e => sameDay(e.scheduled.start, d));
      html += `<div class="wcol">${Array.from({length:H1 - H0}, () => '<div class="hline"></div>').join('')}${list.map(e => { const s = new Date(e.scheduled.start); const top = ((s.getHours() - H0) * 60 + s.getMinutes()) / 60 * PX; const h = Math.max(22, e.duration / 60 * PX - 2); return `<div class="wev ${e.status}" style="top:${top}px;height:${h}px" data-open="${e.id}"><b>${fmtTime(s)}</b> ${esc(e.candidate.name)}<br><span style="opacity:.8">${esc(e.stage)}</span></div>`; }).join('')}</div>`;
    }
    grid = html + '</div>';
  }
  const selList = evs.filter(e => dateKey(new Date(e.scheduled.start)) === cal.sel).sort((a, b) => new Date(a.scheduled.start) - new Date(b.scheduled.start));
  v.innerHTML = demoBanner() + `
  <div class="page-head"><div><h1>Calendar</h1><p>확정된 면접과 미확정 일정을 한눈에 확인합니다.</p></div>
    <span class="tag warn">${I('calendar')} Google Calendar 미연동 · 데모 일정</span></div>
  <div class="grid" style="grid-template-columns:minmax(0,1fr) 300px" id="calGrid">
    <div class="card" style="overflow:hidden">
      <div class="cal-head">
        <button class="btn sm icon-btn" id="prev">${I('left')}</button><button class="btn sm" id="today">오늘</button><button class="btn sm icon-btn" id="next">${I('right')}</button>
        <b style="margin:0 6px">${title}</b><span class="grow"></span>
        <select class="select input" id="who" style="height:30px"><option value="">전체 면접관</option>${IF.state.interviewers.map(x => `<option value="${x.id}" ${cal.who === x.id ? 'selected' : ''}>${esc(x.name)}</option>`).join('')}</select>
        <div class="seg"><button class="${cal.mode === 'month' ? 'on' : ''}" data-m="month" style="height:30px">월간</button><button class="${cal.mode === 'week' ? 'on' : ''}" data-m="week" style="height:30px">주간</button></div>
      </div>
      <div class="table-wrap">${grid}</div>
      <div class="legend" style="padding:10px 14px;border-top:1px solid var(--border)"><span><i style="background:#12B76A"></i>확정</span><span><i style="background:#2E90FA"></i>완료</span><span><i style="background:#fff;border:1px dashed #F97066"></i>변경 요청 (미확정)</span>
        <label class="check small"><input type="checkbox" id="showC" ${cal.showCanceled ? 'checked' : ''}>취소 일정 표시</label></div>
    </div>
    <div class="grid" style="align-content:start">
      <div class="card"><div class="card-head"><h3>${fmtDate(parseKey(cal.sel))}</h3><span class="muted small">${selList.length}건</span></div>
        <div class="list">${selList.length ? selList.map(e => `<div class="list-item" data-open="${e.id}"><div class="time-box">${fmtTime(e.scheduled.start)}<small>${e.duration}분</small></div><div class="grow" style="min-width:0"><div class="cand-name">${esc(e.candidate.name)}</div><div class="cand-sub">${esc(e.stage)} · ${esc(IF.interviewerNames(e).join(', '))}</div></div></div>`).join('') : '<div class="empty">면접 일정이 없습니다</div>'}</div></div>
      <div class="card"><div class="card-head"><h3>미확정 일정</h3><span class="muted small">지원자 응답 대기 ${pending.length}건</span></div>
        <div class="list">${pending.length ? pending.map(e => `<div class="list-item" data-open="${e.id}"><div class="grow" style="min-width:0"><div class="cand-name">${esc(e.candidate.name)} <span class="faint small">${esc(e.stage)}</span></div><div class="cand-sub">후보 ${IF.availableOffered(e).length}개 제안 · 안내 ${relTime(e.lastEmailAt)}</div></div><span class="status s-waiting">대기</span></div>`).join('') : '<div class="empty">없음</div>'}</div></div>
    </div></div>`;
  if (window.innerWidth < 960) $('#calGrid', v).style.gridTemplateColumns = 'minmax(0,1fr)';
  const move = n => { const d = new Date(cal.date); if (cal.mode === 'month') d.setMonth(d.getMonth() + n, 1); else d.setDate(d.getDate() + 7 * n); cal.date = d; viewCalendar(v, {}); };
  $('#prev', v).onclick = () => move(-1); $('#next', v).onclick = () => move(1);
  $('#today', v).onclick = () => { cal.date = new Date(); cal.sel = dateKey(new Date()); viewCalendar(v, {}); };
  $('#who', v).onchange = e => { cal.who = e.target.value; viewCalendar(v, {}); };
  $('#showC', v).onchange = e => { cal.showCanceled = e.target.checked; viewCalendar(v, {}); };
  $$('[data-m]', v).forEach(b => b.onclick = () => { cal.mode = b.dataset.m; if (location.hash.includes('view=')) history.replaceState(null, '', '#/calendar'); viewCalendar(v, {}); });
  $$('[data-day]', v).forEach(c => c.onclick = e => { if (e.target.closest('[data-open]')) return; cal.sel = c.dataset.day; viewCalendar(v, {}); });
  bindCommon(v);
}

/* ---------- Email Templates ---------- */
let tplSel = 'invite', tplSample = null;
function viewTemplates(v) {
  const keys = Object.keys(IF.TEMPLATE_META); const t = IF.state.templates[tplSel];
  const sample = IF.state.interviews.find(i => i.id === tplSample) || IF.state.interviews.find(i => i.status === 'confirmed') || IF.state.interviews[0];
  const sent = IF.state.emails.reduce((a, e) => (a[e.type] = (a[e.type] || 0) + 1, a), {});
  v.innerHTML = demoBanner() + `
  <div class="page-head"><div><h1>Email Templates</h1><p>변수(예: {{지원자명}})를 넣어 두면 지원자 정보가 자동으로 채워집니다. 유료 AI 없이 동작하는 변수 기반 템플릿입니다.</p></div></div>
  <div class="grid" style="grid-template-columns:260px minmax(0,1fr)" id="tplGrid">
    <div class="card"><div class="list">${keys.map(k => `<div class="list-item" data-t="${k}" style="${k === tplSel ? 'background:var(--primary-soft)' : ''}"><div class="grow"><div class="cand-name" style="${k === tplSel ? 'color:var(--primary-text)' : ''}">${IF.TEMPLATE_META[k].name}</div><div class="cand-sub">사용 ${sent[k] || 0}회</div></div></div>`).join('')}</div></div>
    <div class="grid" style="align-content:start">
      <div class="card"><div class="card-head"><div><h3>${IF.TEMPLATE_META[tplSel].name}</h3><div class="muted small">${IF.TEMPLATE_META[tplSel].desc}</div></div></div>
        <div class="card-body">
          <div class="field"><label>제목</label><input class="input" id="tSubj" value="${esc(t.subject)}"></div>
          <div class="field mt12"><label>본문</label><textarea class="input" id="tBody" rows="14">${esc(t.body)}</textarea></div>
          <div class="mt12"><div class="label-t" style="margin-bottom:6px">변수 넣기 <span class="faint small">(누르면 커서 위치에 들어갑니다)</span></div><div class="chips">${IF.VARIABLES.map(x => `<span class="chip plain small" data-var="${x}">{{${x}}}</span>`).join('')}</div></div>
          <div class="row mt16 wrap"><button class="btn primary" id="tSave">${I('check')} 저장</button><button class="btn" id="tReset">기본값으로 되돌리기</button></div>
        </div></div>
      <div class="card"><div class="card-head"><h3>미리보기</h3><select class="select input" id="tSample" style="height:30px;max-width:240px">${IF.state.interviews.slice(0, 30).map(i => `<option value="${i.id}" ${i.id === sample.id ? 'selected' : ''}>${esc(i.candidate.name)} · ${esc(i.position)}</option>`).join('')}</select></div>
        <div class="card-body"><div class="small muted">받는 사람: ${esc(sample.candidate.email)}</div><div class="mt8"><b id="pSubj"></b></div><div class="email-preview mt8" id="pBody"></div></div></div>
    </div></div>`;
  if (window.innerWidth < 960) $('#tplGrid', v).style.gridTemplateColumns = 'minmax(0,1fr)';
  const prev = () => { const vars = IF.vars(sample); $('#pSubj', v).textContent = IF.fill($('#tSubj', v).value, vars); $('#pBody', v).textContent = IF.fill($('#tBody', v).value, vars); };
  prev();
  let lastFocus = $('#tBody', v);
  ['#tSubj','#tBody'].forEach(s => { $(s, v).addEventListener('input', prev); $(s, v).addEventListener('focus', e => lastFocus = e.target); });
  $$('[data-var]', v).forEach(c => c.onclick = () => { const el = lastFocus; const ins = `{{${c.dataset.var}}}`; const a = el.selectionStart ?? el.value.length, b = el.selectionEnd ?? el.value.length; el.value = el.value.slice(0, a) + ins + el.value.slice(b); el.focus(); el.selectionStart = el.selectionEnd = a + ins.length; prev(); });
  $$('[data-t]', v).forEach(r => r.onclick = () => { tplSel = r.dataset.t; viewTemplates(v); });
  $('#tSample', v).onchange = e => { tplSample = e.target.value; viewTemplates(v); };
  $('#tSave', v).onclick = () => { IF.state.templates[tplSel] = {subject:$('#tSubj', v).value, body:$('#tBody', v).value}; IF.save(); toast('템플릿을 저장했습니다'); };
  $('#tReset', v).onclick = () => confirmBox('기본값으로 되돌리기', '이 템플릿의 수정 내용을 지우고 기본 문구로 되돌립니다.', '되돌리기', false, () => { IF.state.templates[tplSel] = JSON.parse(JSON.stringify(IF.DEFAULT_TEMPLATES[tplSel])); IF.save(); viewTemplates(v); });
}

/* ---------- Insights (업무 효율화 성과) ---------- */
function viewInsights(v) {
  const ivs = IF.state.interviews; const st = IF.state;
  const confirmedN = ivs.filter(i => ['confirmed','done'].includes(i.status)).length;
  const lead = ivs.filter(i => i.invitedAt && i.confirmedAt).map(i => (new Date(i.confirmedAt) - new Date(i.invitedAt)) / 3600000).filter(x => x >= 0);
  const avgLead = lead.length ? lead.reduce((a, b) => a + b, 0) / lead.length : 0;
  const invited = ivs.filter(i => i.invitedAt);
  const responded = invited.filter(i => i.respondedAt);
  const rate = invited.length ? Math.round(responded.length / invited.length * 100) : 0;
  const changes = ivs.reduce((a, i) => a + (i.changeCount || 0), 0);
  const autoMails = st.emails.length;
  const byStatus = Object.keys(IF.STATUS).map(k => [k, ivs.filter(i => i.status === k).length]);
  const max = Math.max(1, ...byStatus.map(x => x[1]));
  const c = st.calc;
  v.innerHTML = demoBanner() + `
  <div class="page-head"><div><h1>Insights · 업무 효율화 성과</h1><p>데모 데이터로 측정한 값과, 입력한 가정으로 계산한 예상 효과를 구분해 보여줍니다.</p></div></div>
  <div class="card" style="margin-bottom:16px"><div class="card-head"><div><h3>측정값 <span class="tag">데모 데이터 기준</span></h3><div class="muted small mt4">이 브라우저에 저장된 가상 면접 데이터에서 자동 집계한 값입니다. 실제 기업의 성과가 아닙니다.</div></div></div>
    <div class="card-body"><div class="kpis" style="margin:0;grid-template-columns:repeat(5,minmax(0,1fr))" id="insK">
      ${[['면접 일정 확정 건수', confirmedN + '건', '확정 + 완료'],['평균 일정 확정 소요시간', avgLead ? avgLead.toFixed(1) + '시간' : '-', '안내 발송 → 확정'],['지원자 일정 선택 완료율', rate + '%', `${responded.length}/${invited.length}명 응답`],['일정 변경 건수', changes + '건', '변경 처리 누적'],['자동 생성된 안내 메일', autoMails + '통', '발송 기록 기준']].map(k => `<div class="card kpi" style="cursor:default"><div class="label">${k[0]}</div><div class="value">${k[1]}</div><div class="sub">${k[2]}</div></div>`).join('')}
    </div></div></div>
  <div class="grid g2">
    <div class="card"><div class="card-head"><div><h3>예상 업무 절감 시간 계산기 <span class="tag warn">가정에 따른 예상치</span></h3><div class="muted small mt4">본인 조직의 수치를 넣어 보세요. 측정된 성과가 아닌 추정입니다.</div></div></div>
      <div class="card-body"><div class="form-grid">
        <div class="field"><label>월간 면접 일정 조율 건수</label><input type="number" min="0" class="input" id="c1" value="${c.monthly}"></div>
        <div class="field"><label>기존 건당 소요시간 (분)</label><input type="number" min="0" class="input" id="c2" value="${c.before}"></div>
        <div class="field"><label>자동화 후 건당 소요시간 (분)</label><input type="number" min="0" class="input" id="c3" value="${c.after}"></div>
      </div>
      <div class="calc-result mt16" id="cOut"></div>
      <div class="faint small mt12" id="cFormula"></div></div></div>
    <div class="card"><div class="card-head"><h3>진행 상태 분포</h3><span class="muted small">전체 ${ivs.length}명</span></div>
      <div class="card-body">${byStatus.map(([k, n]) => `<div class="bar-row"><span class="bl">${IF.STATUS[k].label}</span><span class="bt"><span class="bf" style="width:${n / max * 100}%"></span></span><span class="bv">${n}</span></div>`).join('')}</div></div>
  </div>
  <div class="card mt16"><div class="card-head"><h3>안내 메일 발송 기록</h3><span class="muted small">최근 15건 · 데모 기록 (실제 발송 없음)</span></div>
    <div class="table-wrap"><table class="tbl"><thead><tr><th>일시</th><th>종류</th><th>받는 사람</th><th>제목</th><th>방식</th></tr></thead><tbody>
    ${st.emails.slice(0, 15).map(e => `<tr style="cursor:default"><td data-l="일시" class="nowrap small">${fmtShort(e.at)}</td><td data-l="종류" class="small">${IF.TEMPLATE_META[e.type].name}</td><td data-l="받는 사람" class="small">${esc(e.to)}</td><td data-l="제목" class="small">${esc(e.subject)}</td><td data-l="방식"><span class="tag ${e.auto ? 'info' : ''}">${e.auto ? '자동' : '수동 확인 후'}</span></td></tr>`).join('')}
    </tbody></table></div></div>`;
  if (window.innerWidth < 1100) $('#insK', v).style.gridTemplateColumns = window.innerWidth < 640 ? 'repeat(2,minmax(0,1fr))' : 'repeat(3,minmax(0,1fr))';
  const calc = () => {
    const m = Math.max(0, +$('#c1', v).value || 0), b = Math.max(0, +$('#c2', v).value || 0), a = Math.max(0, +$('#c3', v).value || 0);
    st.calc = {monthly:m, before:b, after:a}; IF.save();
    const saved = m * (b - a) / 60; const pct = b ? (b - a) / b * 100 : 0;
    $('#cOut', v).innerHTML = `<div><small>예상 월간 절감 시간</small><b>${saved.toFixed(1)}시간</b></div><div><small>예상 업무시간 감소율</small><b>${pct.toFixed(0)}%</b></div><div><small>예상 연간 절감 시간</small><b>${(saved * 12).toFixed(0)}시간</b></div><div><small>월 기존 → 자동화 후</small><b style="font-size:18px">${(m * b / 60).toFixed(1)} → ${(m * a / 60).toFixed(1)}시간</b></div>`;
    $('#cFormula', v).textContent = `계산식: ${m}건 × (${b}분 − ${a}분) ÷ 60 = ${saved.toFixed(1)}시간 / 감소율 = (${b} − ${a}) ÷ ${b} × 100`;
  };
  ['#c1','#c2','#c3'].forEach(s => $(s, v).addEventListener('input', calc)); calc();
}

/* ---------- Settings ---------- */
function viewSettings(v) {
  const s = IF.state.settings;
  v.innerHTML = demoBanner() + `
  <div class="page-head"><div><h1>Settings</h1><p>연동 상태, 기본 일정 조건, 면접관 목록을 관리합니다.</p></div></div>
  <div class="grid g2">
    <div class="card"><div class="card-head"><h3>Google Workspace 연동</h3><span class="tag warn">Demo Mode 사용 중</span></div>
      <div class="card-body">
        <div class="list" style="border:1px solid var(--border);border-radius:9px">
          ${[['Google Calendar','면접관 바쁨 여부 조회 · 일정 등록 · Meet 링크 생성'],['Gmail','지원자 안내 메일 발송'],['Google Sheets','면접 데이터 저장']].map(x => `<div class="list-item" style="cursor:default"><span class="dot off"></span><div class="grow"><div class="cand-name">${x[0]}</div><div class="cand-sub">${x[1]}</div></div><span class="tag">미연결</span></div>`).join('')}
        </div>
        <div class="notice info mt12">${I('shield')}<div><b>Live Mode는 인증된 관리자만 사용할 수 있습니다.</b><br>실제 Google 계정 연결은 2단계에서 진행됩니다. 공개 데모 방문자는 실제 메일 발송이나 캘린더 접근을 할 수 없습니다.</div></div>
        <button class="btn mt12" disabled>Live Mode 연결 (2단계 준비 중)</button>
      </div></div>
    <div class="card"><div class="card-head"><h3>기본 일정 조건</h3></div><div class="card-body"><div class="form-grid">
      <div class="field"><label>회사명 (메일 표기)</label><input class="input" data-s="company" value="${esc(s.company)}"></div>
      <div class="field"><label>담당자명 (메일 서명)</label><input class="input" data-s="recruiter" value="${esc(s.recruiter)}"></div>
      <div class="field"><label>면접 가능 시작</label><input type="time" class="input" data-s="workStart" value="${s.workStart}" step="1800"></div>
      <div class="field"><label>면접 가능 종료</label><input type="time" class="input" data-s="workEnd" value="${s.workEnd}" step="1800"></div>
      <div class="field"><label>점심 시작</label><input type="time" class="input" data-s="lunchStart" value="${s.lunchStart}" step="1800"></div>
      <div class="field"><label>점심 종료</label><input type="time" class="input" data-s="lunchEnd" value="${s.lunchEnd}" step="1800"></div>
      <div class="field"><label>면접 전후 여유 (분)</label><input type="number" class="input" data-s="buffer" value="${s.buffer}" min="0" step="5"></div>
      <div class="field"><label>링크 유효기간 (일)</label><input type="number" class="input" data-s="linkDays" value="${s.linkDays}" min="1" max="30"></div>
      <div class="field"><label>지원자에게 제안할 최대 시간 수</label><input type="number" class="input" data-s="maxSlots" value="${s.maxSlots}" min="1" max="40"></div>
    </div><button class="btn primary mt16" id="saveS">${I('check')} 저장</button></div></div>
    <div class="card"><div class="card-head"><h3>면접관</h3><button class="btn sm" id="addIv">${I('plus')} 추가</button></div>
      <div class="list">${IF.state.interviewers.map(x => `<div class="list-item" style="cursor:default">${avatar(x)}<div class="grow" style="min-width:0"><div class="cand-name">${esc(x.name)} <span class="faint small">${esc(x.title || '')}</span></div><div class="cand-sub">${esc(x.email)}</div></div><button class="btn ghost sm" data-del="${x.id}">${I('trash')}</button></div>`).join('')}</div>
      <div class="faint small" style="padding:10px 18px">Demo Mode의 면접관 일정은 가상으로 생성됩니다. Live Mode에서는 권한이 부여된 Google Calendar의 바쁨 여부만 조회합니다.</div></div>
    <div class="card"><div class="card-head"><h3>데이터 관리</h3></div><div class="card-body">
      <p class="muted small" style="line-height:1.7">체험 중 등록·변경한 내용은 이 브라우저(localStorage)에만 저장되며 새로고침해도 유지됩니다. 다른 방문자와 공유되지 않습니다.</p>
      <div class="row wrap mt12"><button class="btn" id="exportD">${I('download')} 데이터 내보내기 (JSON)</button><button class="btn danger" id="resetD">${I('refresh')} 데모 데이터 초기화</button></div>
    </div></div>
  </div>`;
  $('#saveS', v).onclick = () => {
    $$('[data-s]', v).forEach(el => { const k = el.dataset.s; s[k] = el.type === 'number' ? Number(el.value) : el.value; });
    if (toMin(s.workEnd) <= toMin(s.workStart)) { toast('종료 시간이 시작 시간보다 늦어야 합니다'); return; }
    IF.save(); toast('설정을 저장했습니다');
  };
  $('#addIv', v).onclick = () => modal({title:'면접관 추가', size:'sm', body:`<div class="field"><label>이름</label><input class="input" id="nN" placeholder="예: 홍길동"></div><div class="field mt12"><label>직책/팀</label><input class="input" id="nT" placeholder="예: 인사팀 매니저"></div><div class="field mt12"><label>이메일</label><input class="input" id="nE" placeholder="예: name@company.example"></div><div class="faint small mt8">공개 데모에서는 실제 인물 정보를 입력하지 마세요.</div>`,
    foot:`<button class="btn" data-close>취소</button><button class="btn primary" data-ok>추가</button>`,
    onMount:(el, close) => $('[data-ok]', el).onclick = () => {
      const name = $('#nN', el).value.trim(); if (!name) return toast('이름을 입력해 주세요');
      const n = IF.state.interviewers.length;
      IF.state.interviewers.push({id:IF.uid('iv'), name, title:$('#nT', el).value.trim(), team:$('#nT', el).value.trim() || '팀 미지정', email:$('#nE', el).value.trim() || `interviewer${n + 1}@interviewflow-demo.example`, color:IF.COLORS[n % IF.COLORS.length]});
      IF.save(); close(); viewSettings(v);
    }});
  $$('[data-del]', v).forEach(b => b.onclick = () => {
    const id = b.dataset.del; const used = IF.state.interviews.some(i => i.interviewerIds.includes(id) && ['waiting','confirmed','change'].includes(i.status));
    if (used) return toast('진행 중인 면접에 배정된 면접관은 삭제할 수 없습니다');
    confirmBox('면접관 삭제', '이 면접관을 목록에서 삭제할까요?', '삭제', true, () => { IF.state.interviewers = IF.state.interviewers.filter(x => x.id !== id); IF.save(); viewSettings(v); });
  });
  $('#exportD', v).onclick = () => { const blob = new Blob([JSON.stringify(IF.state, null, 2)], {type:'application/json'}); const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = `interview-flow-demo-${dateKey(new Date())}.json`; a.click(); };
  $('#resetD', v).onclick = () => confirmBox('데모 데이터 초기화', '체험 중 추가·변경한 내용을 모두 지우고 처음 상태의 가상 데이터로 되돌립니다.', '초기화', true, () => { IF.reset(); nf = null; nfResult = null; toast('데모 데이터를 초기화했습니다'); IF.route(true); });
}

/* ---------- About Project ---------- */
function viewAbout(v) {
  v.innerHTML = `
  <div class="card about-hero"><span class="badge-demo">개인 포트폴리오 프로젝트</span>
    <h1>Interview Flow</h1><p class="muted mt4" style="font-size:15px">Smart Interview Scheduling &amp; Recruiting Operations</p>
    <p class="mt12" style="max-width:720px;line-height:1.75;color:var(--text-2)">채용 담당자가 지원자와 여러 면접관의 일정을 맞추는 과정을 하나의 흐름으로 묶은 면접 일정 자동 조율 서비스입니다. 면접관 공통 가능 시간 확인부터 지원자 일정 선택, 확정 안내까지 연결합니다.</p>
    <div class="notice warn mt16">${I('info')}<div>이 서비스는 실제 기업에서 운영 중인 서비스가 아니라, HR 업무 개선 가능성을 검증하기 위해 제작한 개인 프로젝트입니다. 화면의 모든 지원자·면접관·수치는 가상 데이터입니다.</div></div>
    <div class="row wrap mt16"><a class="btn primary" href="#/new">${I('plus')} 직접 체험하기</a><a class="btn" href="#/overview">대시보드 보기</a></div></div>
  <div class="grid g2 mt16">
    <div class="card card-body prose"><div class="section-t">Problem</div><p>채용 운영 과정에서 지원자와 복수의 면접관 간 일정 조율, 반복적인 이메일 발송, 일정 변경 관리에 상당한 업무 부담이 발생할 수 있습니다.</p>
      <ul><li>면접관마다 캘린더를 따로 확인해야 함</li><li>지원자와 메일을 여러 번 주고받으며 시간을 맞춤</li><li>확정·리마인드·변경 안내가 누락되기 쉬움</li><li>전체 진행 현황을 한눈에 보기 어려움</li></ul></div>
    <div class="card card-body prose"><div class="section-t">Solution</div><p>Google Calendar와 Gmail을 활용해 면접관의 공통 가능 시간 확인부터 지원자 일정 선택, 면접 확정 및 안내까지 연결하는 자동화 흐름을 설계했습니다.</p>
      <ul><li>면접관 전원의 바쁨 여부만 조회해 공통 시간 자동 계산</li><li>지원자는 회원가입 없이 전용 링크에서 시간 선택</li><li>선택 직전 중복 재확인 후 일정 확정·안내 메일 자동 생성</li><li>대시보드에서 상태·미응답·리마인드 관리</li></ul></div>
  </div>
  <div class="card card-body mt16"><div class="section-t">Service Flow</div><div class="flow">
    <div><b>STEP 1</b>면접 대상자·면접관 등록</div><div><b>STEP 2</b>면접관 공통 가능 시간 자동 계산</div><div><b>STEP 3</b>지원자 전용 링크 발송</div><div><b>STEP 4</b>지원자 선택 → 중복 확인 → 확정</div><div><b>STEP 5</b>확정 안내·리마인드·변경 관리</div></div></div>
  <div class="grid g3 mt16">
    <div class="card card-body prose"><div class="section-t">Expected Impact</div><ul><li>반복적인 일정 조율 업무 감소</li><li>면접 일정 확정 속도 향상</li><li>일정 중복 및 안내 누락 방지</li><li>지원자 경험 개선</li><li>채용 운영 업무의 표준화</li></ul><p class="faint small mt8">기대 효과이며 실제 측정된 성과가 아닙니다.</p></div>
    <div class="card card-body prose"><div class="section-t">My Motivation</div><p>임원 비서로 일하며 여러 이해관계자의 일정을 확인하고 조율하는 과정에서 반복 커뮤니케이션과 잦은 일정 변경에 많은 시간이 든다는 것을 경험했습니다. 이 일정 관리·커뮤니케이션 경험을 HR·채용 운영 업무에 적용하고자 기획한 개인 프로젝트입니다.</p></div>
    <div class="card card-body prose"><div class="section-t">Privacy by Design</div><ul><li>공개 화면에는 가상 데이터만 사용</li><li>지원자별 추측하기 어려운 고유 링크·만료일</li><li>관리자 화면과 지원자 화면 분리</li><li>면접관 일정은 바쁨 여부만 사용</li><li>발송 전 미리보기·중복 발송 경고</li><li>개인정보 삭제 기능</li></ul></div>
  </div>
  <div class="card card-body mt16 prose"><div class="section-t">Scope &amp; Tech</div>
    <p>면접 일정 자동 조율 하나에 집중했습니다. 지원자 평가, 이력서 분석, AI 면접, 합격·불합격 판단, 급여 관리 같은 ATS 기능은 범위에서 제외했습니다.</p>
    <ul><li>프론트엔드: HTML·CSS·JavaScript (설치 없이 브라우저에서 동작), Vercel 무료 호스팅</li><li>Demo Mode: 브라우저 저장소(localStorage)에 저장 · 새로고침해도 유지</li><li>Live Mode (2단계): Google Apps Script + Google Calendar · Gmail · Sheets 연동 예정 — 별도 서버·유료 API 없음</li></ul></div>`;
}

IF.views = {overview:viewOverview, interviews:viewInterviews, calendar:viewCalendar, new:viewNew, templates:viewTemplates, insights:viewInsights, settings:viewSettings, about:viewAbout};
IF.TITLES = {overview:'Overview', interviews:'Interviews', calendar:'Calendar', new:'New Interview', templates:'Email Templates', insights:'Insights', settings:'Settings', about:'About Project'};
IF.shell = shell; IF.renderNav = renderNav; IF.toggleMenu = toggleMenu; IF.closeDetail = closeDetail; IF.drawDetail = drawDetail;
IF.getOpenId = () => openId;
})();
