/* Interview Flow — 지원자용 일정 선택 페이지 (관리자 화면과 분리) + 라우터 */
'use strict';
(function () {
const {esc, fmtTime, fmtDate, fmtDateFull, fmtDT, fmtRange, dateKey, parseKey, I} = IF;
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
let pickDay = null, pickSlot = null, flash = null;

function candShell(inner) {
  const s = IF.state.settings;
  $('#root').innerHTML = `<div class="cand-shell">
    <div class="cand-top"><div class="logo" style="width:26px;height:26px">${I('flow')}</div><b>${esc(s.company)}</b><span class="faint small">면접 일정 안내</span><span class="grow"></span><span class="badge-demo">DEMO</span></div>
    <div class="cand-wrap">
      <div class="demo-banner" style="justify-content:space-between;flex-wrap:wrap"><span>${I('info')} 지원자 화면 체험 중입니다 · 가상 데이터</span><a href="#/interviews" class="small" style="color:#93370D;font-weight:600">← 채용 담당자 화면으로</a></div>
      ${inner}
      <p class="faint small" style="text-align:center;margin-top:18px">이 페이지는 지원자 본인에게만 발급된 링크입니다. 다른 지원자 정보나 면접관의 상세 일정은 표시되지 않습니다.<br>Powered by Interview Flow</p>
    </div></div>`;
}
const metaGrid = iv => `<div class="cand-meta">
  <div><small>지원 포지션</small><b>${esc(iv.position)}</b></div><div><small>면접 전형</small><b>${esc(iv.stage)}</b></div>
  <div><small>예상 소요시간</small><b>${iv.duration}분</b></div><div><small>면접 방식</small><b>${iv.mode === 'video' ? '화상 (Google Meet)' : '대면'}</b></div></div>`;
const message = (icon, title, text, tone = '') => `<div class="cand-card" style="padding:36px 22px;text-align:center"><div class="success-mark" style="${tone === 'err' ? 'background:var(--red-bg);color:var(--red)' : tone === 'warn' ? 'background:var(--amber-bg);color:var(--amber)' : ''}">${I(icon)}</div><h2 style="margin-top:14px">${title}</h2><p class="muted mt8" style="line-height:1.7">${text}</p></div>`;

function ics(iv) {
  const f = d => new Date(d).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
  const body = ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Interview Flow//KO','BEGIN:VEVENT',`UID:${iv.id}@interviewflow`,`DTSTAMP:${f(new Date())}`,`DTSTART:${f(iv.scheduled.start)}`,`DTEND:${f(iv.scheduled.end)}`,
    `SUMMARY:${IF.state.settings.company} ${iv.position} ${iv.stage}`, `LOCATION:${iv.mode === 'video' ? (iv.meetLink || '') : (iv.location || '')}`, 'END:VEVENT','END:VCALENDAR'].join('\r\n');
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([body], {type:'text/calendar'})); a.download = 'interview.ics'; a.click();
}

function viewApply(token) {
  const iv = IF.state.interviews.find(x => x.token === token);
  if (!iv) return candShell(message('alert', '유효하지 않은 링크입니다', '링크 주소가 정확한지 확인해 주세요. 문제가 계속되면 채용 담당자에게 문의해 주세요.', 'err'));
  const hello = `<div class="cand-hero"><span class="muted small">${esc(iv.candidate.name)}님, 안녕하세요</span><h1>${esc(iv.position)} ${esc(iv.stage)} 일정 ${iv.status === 'confirmed' ? '확정 안내' : '선택'}</h1>${metaGrid(iv)}</div>`;
  const st = iv.status;
  if (st === 'canceled') return candShell(message('x', '취소된 면접입니다', '이 면접 일정은 취소되었습니다. 문의사항은 채용 담당자 메일로 회신해 주세요.', 'warn'));
  if (st === 'done') return candShell(message('check', '면접이 완료되었습니다', '면접에 참여해 주셔서 감사합니다. 결과는 별도로 안내드릴 예정입니다.'));
  if (st === 'draft') return candShell(message('clock', '아직 일정 선택이 열리지 않았습니다', '채용 담당자가 일정 선택 안내를 보내면 이 링크에서 시간을 고를 수 있습니다.', 'warn'));
  if (st === 'change') return candShell(`<div class="cand-card">${hello}<div class="cand-foot"><div class="notice warn">${I('clock')}<div><b>일정 변경 요청이 접수되었습니다.</b><br>채용 담당자가 새로운 가능 시간을 안내드릴 예정입니다. 같은 링크에서 다시 선택하실 수 있습니다.</div></div></div></div>`);
  if (st === 'confirmed') {
    candShell(`<div class="cand-card">${hello}
      <div class="cand-foot">
        ${flash === 'ok' ? `<div class="notice ok">${I('check')}<div><b>면접 일정이 확정되었습니다.</b> 확정 안내 메일과 캘린더 초대가 발송됩니다 (데모: 실제 발송 없음).</div></div>` : ''}
        <div style="background:var(--green-bg);border-radius:10px;padding:16px"><div class="small" style="color:var(--green);font-weight:650">확정된 면접 일정</div><div style="font-size:18px;font-weight:700;margin-top:4px">${fmtDateFull(iv.scheduled.start)}</div><div style="font-size:16px;font-weight:600">${fmtTime(iv.scheduled.start)} ~ ${fmtTime(iv.scheduled.end)}</div>
          <div class="small mt8">${iv.mode === 'video' ? `${I('video')} 화상 면접 · <span class="muted">${esc(iv.meetLink)} (데모 링크)</span>` : `${I('pin')} ${esc(iv.location || '장소 추후 안내')}`}</div></div>
        <div class="small muted" style="line-height:1.7">· 화상 면접은 시작 5분 전 접속해 카메라와 마이크를 확인해 주세요.<br>· 대면 면접은 10분 전까지 도착해 주세요.</div>
        <button class="btn block" id="ics">${I('calendar')} 내 캘린더에 추가 (.ics)</button>
        <div class="row" style="gap:8px"><button class="btn grow" id="chg">일정 변경 요청</button><button class="btn danger grow" id="cxl">면접 취소</button></div>
      </div></div>`);
    flash = null;
    $('#ics').onclick = () => ics(iv);
    $('#chg').onclick = () => IF.modal({title:'일정 변경 요청', size:'sm', body:`<p class="muted small" style="line-height:1.65;margin-bottom:10px">변경 사유나 가능한 시간대를 남겨 주시면 채용 담당자가 새 일정을 안내드립니다.</p><textarea class="input" id="why" rows="4" style="width:100%" placeholder="예: 해당 날짜 오후에는 참석이 어렵습니다. 오전 시간이 가능합니다."></textarea>`,
      foot:`<button class="btn" data-close>닫기</button><button class="btn primary" data-ok>변경 요청 보내기</button>`,
      onMount:(el, close) => $('[data-ok]', el).onclick = () => {
        iv.status = 'change'; iv.changeReason = $('#why', el).value.trim() || '사유 미입력'; iv.respondedAt = new Date().toISOString();
        IF.log(iv, 'change', '지원자가 일정 변경을 요청했습니다 · 담당자에게 알림 (데모)'); IF.save(); close(); viewApply(token);
      }});
    $('#cxl').onclick = () => IF.confirmBox('면접 취소', '면접을 취소하시겠어요? 취소 후에는 이 링크로 다시 일정을 선택할 수 없습니다.', '면접 취소', true, () => {
      iv.status = 'canceled'; IF.log(iv, 'cancel', '지원자가 면접을 취소했습니다 · 캘린더 일정 삭제 (데모)');
      IF.recordEmail(iv, 'cancel', IF.buildEmail(iv, 'cancel'), true); IF.save(); viewApply(token);
    });
    return;
  }
  // waiting → 시간 선택
  if (iv.expiresAt && new Date(iv.expiresAt) < new Date()) return candShell(message('clock', '링크 유효기간이 지났습니다', `이 링크는 ${fmtDateFull(iv.expiresAt)}에 만료되었습니다. 채용 담당자에게 새 링크를 요청해 주세요.`, 'warn'));
  const slots = IF.availableOffered(iv);
  const byDay = {}; slots.forEach(s => { const k = dateKey(new Date(s.start)); (byDay[k] = byDay[k] || []).push(s); });
  const days = Object.keys(byDay).sort();
  if (!days.length) return candShell(`<div class="cand-card">${hello}<div class="cand-foot"><div class="notice warn">${I('alert')}<div>현재 선택 가능한 시간이 없습니다. 채용 담당자가 새 시간을 안내드릴 예정입니다.</div></div></div></div>`);
  if (!pickDay || !byDay[pickDay]) pickDay = days[0];
  if (pickSlot && !slots.some(s => s.start === pickSlot.start)) pickSlot = null;
  candShell(`<div class="cand-card">${hello}
    ${flash === 'conflict' ? `<div style="padding:14px 22px 0"><div class="notice err">${I('alert')}<div>선택하신 시간에 방금 다른 일정이 등록되었습니다. 다른 시간을 선택해 주세요.</div></div></div>` : ''}
    <div style="padding:18px 22px 0"><h3>날짜를 선택하세요</h3><p class="muted small mt4">면접관 모두가 참석 가능한 시간만 표시됩니다 · 한국 시간 기준</p></div>
    <div class="date-tabs">${days.map(k => { const d = parseKey(k); return `<button class="date-tab ${k === pickDay ? 'on' : ''}" data-d="${k}"><small>${d.getMonth() + 1}월 · ${IF.DOW[d.getDay()]}</small><b>${d.getDate()}</b><small>${byDay[k].length}개</small></button>`; }).join('')}</div>
    <div style="padding:12px 22px 0"><h3>${fmtDate(parseKey(pickDay))} 시간 선택</h3></div>
    <div class="slot-grid">${byDay[pickDay].map(s => `<button class="slot ${pickSlot && pickSlot.start === s.start ? 'on' : ''}" data-s="${s.start}|${s.end}">${fmtTime(s.start)}</button>`).join('')}</div>
    <div class="cand-foot">
      <div class="small" id="pickInfo">${pickSlot ? `선택한 일정: <b>${fmtRange(pickSlot.start, pickSlot.end)}</b>` : '<span class="muted">시간을 선택해 주세요</span>'}</div>
      <button class="btn primary lg block" id="confirm" ${pickSlot ? '' : 'disabled'}>${I('check')} 이 시간으로 확정하기</button>
      <div class="faint small" style="line-height:1.6">· 링크 유효기간: ${fmtDateFull(iv.expiresAt)}까지<br>· 확정 후에도 이 링크에서 일정 변경 요청이나 취소를 할 수 있습니다.<br>· 가능한 시간이 없으면 안내 메일에 회신해 주세요.</div>
    </div></div>`);
  flash = null;
  $$('[data-d]').forEach(b => b.onclick = () => { pickDay = b.dataset.d; pickSlot = null; viewApply(token); });
  $$('[data-s]').forEach(b => b.onclick = () => { const [s, e] = b.dataset.s.split('|'); pickSlot = {start:s, end:e}; viewApply(token); });
  $('#confirm').onclick = () => {
    const btn = $('#confirm'); btn.disabled = true; btn.textContent = '중복 여부 확인 중…';
    setTimeout(() => {
      IF.load(); // 다른 탭에서 바뀐 최신 상태로 재확인
      const fresh = IF.state.interviews.find(x => x.token === token);
      if (!fresh || fresh.status !== 'waiting') { viewApply(token); return; }
      const r = IF.confirmSlot(fresh, pickSlot, true);
      pickSlot = null; flash = r.ok ? 'ok' : 'conflict';
      window.scrollTo(0, 0); viewApply(token);
    }, 500);
  };
}

/* ---------- 라우터 ---------- */
let lastRoute = '';
IF.route = function (soft) {
  const raw = (location.hash || '#/overview').slice(2);
  const [pathPart, query] = raw.split('?');
  const [page, arg] = pathPart.split('/');
  const params = Object.fromEntries(new URLSearchParams(query || ''));
  if (page === 'apply') { IF.closeDetail(); document.title = '면접 일정 선택 · Interview Flow'; viewApply(arg || ''); lastRoute = 'apply'; return; }
  const key = IF.views[page] ? page : 'overview';
  if (!$('#nav')) IF.shell();
  IF.renderNav(key);
  $('#pageTitle').textContent = IF.TITLES[key];
  document.title = `${IF.TITLES[key]} · Interview Flow`;
  IF.toggleMenu(false);
  const v = $('#view');
  if (!soft || lastRoute !== key) window.scrollTo(0, 0);
  IF.views[key](v, soft ? {} : params);
  lastRoute = key;
  if (IF.getOpenId()) IF.drawDetail();
};
window.addEventListener('hashchange', () => { IF.closeDetail(); IF.route(); });
// 다른 탭(예: 지원자 화면)에서 바뀐 내용을 자동 반영
window.addEventListener('storage', e => { if (e.key === 'interviewflow_state_v1') { IF.load(); if (!location.hash.startsWith('#/apply') && !document.querySelector('.overlay.center')) IF.route(true); } });
document.addEventListener('DOMContentLoaded', () => { IF.load(); IF.route(); });
})();
