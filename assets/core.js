/* Interview Flow — core: 데이터, 일정 계산, 이메일 템플릿 (Demo Mode는 브라우저 localStorage에 저장) */
'use strict';
const IF = window.IF = {};
const STORE_KEY = 'interviewflow_state_v1';

/* ---------- 공통 유틸 ---------- */
const pad = n => String(n).padStart(2, '0');
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const DOW = ['일','월','화','수','목','금','토'];
const dateKey = d => `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const parseKey = k => { const [y,m,d] = k.split('-').map(Number); return new Date(y, m-1, d); };
const addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate()+n); return x; };
const startOfDay = d => { const x = new Date(d); x.setHours(0,0,0,0); return x; };
const toMin = t => { const [h,m] = t.split(':').map(Number); return h*60+m; };
const minToT = m => `${pad(Math.floor(m/60))}:${pad(m%60)}`;
const atMin = (day, min) => { const x = startOfDay(day); x.setMinutes(min); return x; };
const sameDay = (a, b) => dateKey(new Date(a)) === dateKey(new Date(b));
const fmtTime = d => { d = new Date(d); return `${pad(d.getHours())}:${pad(d.getMinutes())}`; };
const fmtDate = d => { d = new Date(d); return `${d.getMonth()+1}월 ${d.getDate()}일 (${DOW[d.getDay()]})`; };
const fmtDateFull = d => { d = new Date(d); return `${d.getFullYear()}년 ${d.getMonth()+1}월 ${d.getDate()}일 (${DOW[d.getDay()]})`; };
const fmtDT = d => `${fmtDate(d)} ${fmtTime(d)}`;
const fmtRange = (s, e) => `${fmtDateFull(s)} ${fmtTime(s)} ~ ${fmtTime(e)}`;
const fmtShort = d => { d = new Date(d); return `${d.getMonth()+1}/${d.getDate()} ${fmtTime(d)}`; };
const relTime = iso => {
  if (!iso) return '-';
  const diff = (Date.now() - new Date(iso)) / 60000;
  if (diff < 1) return '방금 전';
  if (diff < 60) return `${Math.floor(diff)}분 전`;
  if (diff < 1440) return `${Math.floor(diff/60)}시간 전`;
  if (diff < 1440*7) return `${Math.floor(diff/1440)}일 전`;
  return fmtDate(iso);
};
const uid = (p='id') => p + '_' + Math.random().toString(36).slice(2, 9) + Date.now().toString(36).slice(-4);
function makeToken(len = 26) { // 추측하기 어려운 지원자 전용 토큰 (암호학적 난수)
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789';
  const a = new Uint32Array(len); crypto.getRandomValues(a);
  return Array.from(a, x => chars[x % chars.length]).join('');
}
function hash(str) { let h = 2166136261; for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
function rng(seed) { let s = seed || 1; return () => { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; return s / 4294967296; }; }
Object.assign(IF, {pad, esc, DOW, dateKey, parseKey, addDays, startOfDay, toMin, minToT, atMin, sameDay, fmtTime, fmtDate, fmtDateFull, fmtDT, fmtRange, fmtShort, relTime, uid, makeToken});

/* ---------- 상수 ---------- */
IF.STATUS = {
  draft:     {label:'일정 조율 전', cls:'s-draft'},
  waiting:   {label:'지원자 응답 대기', cls:'s-waiting'},
  confirmed: {label:'일정 확정', cls:'s-confirmed'},
  change:    {label:'변경 요청', cls:'s-change'},
  done:      {label:'면접 완료', cls:'s-done'},
  canceled:  {label:'면접 취소', cls:'s-canceled'}
};
IF.STAGES = ['1차 면접','2차 면접','최종 면접'];
IF.DURATIONS = [30,45,60,90];
IF.MODES = {video:'화상 면접 (Google Meet)', onsite:'대면 면접'};
IF.COLORS = ['#4F46E5','#0E9384','#DD2590','#DC6803','#1570EF','#7A5AF8','#039855','#C11574'];

/* ---------- 이메일 템플릿 ---------- */
IF.TEMPLATE_META = {
  invite:   {name:'면접 일정 선택 요청', desc:'공통 가능 시간을 바탕으로 지원자에게 일정 선택 링크를 보냅니다.'},
  confirm:  {name:'면접 일정 확정 안내', desc:'지원자가 시간을 선택하면 자동으로 생성됩니다.'},
  reminder: {name:'면접 전날 리마인드', desc:'면접 24시간 전 안내입니다.'},
  change:   {name:'면접 일정 변경 안내', desc:'일정이 바뀌었거나 새 시간 선택이 필요할 때 보냅니다.'},
  cancel:   {name:'면접 취소 안내', desc:'면접이 취소되었을 때 보냅니다.'},
  nudge:    {name:'미응답 지원자 재안내', desc:'일정 선택을 아직 하지 않은 지원자에게 다시 안내합니다.'}
};
IF.VARIABLES = ['지원자명','포지션','면접전형','면접일시','소요시간','면접방식','장소','선택링크','링크만료일','회사명','담당자명','변경취소안내'];
IF.DEFAULT_TEMPLATES = {
  invite: {subject:'[{{회사명}}] {{포지션}} {{면접전형}} 일정 선택 안내', body:
`안녕하세요, {{지원자명}}님.
{{회사명}} 채용 담당자 {{담당자명}}입니다.

{{포지션}} 포지션에 지원해 주셔서 감사합니다.
{{면접전형}} 일정을 잡기 위해 아래 링크에서 편하신 시간을 선택해 주세요.

■ 면접 방식: {{면접방식}}
■ 예상 소요시간: {{소요시간}}
■ 일정 선택 링크: {{선택링크}}
■ 링크 유효기간: {{링크만료일}}까지

링크에는 면접관 모두가 참석 가능한 시간만 표시됩니다.
가능한 시간이 없으시면 이 메일에 회신해 주세요.

감사합니다.
{{담당자명}} 드림`},
  confirm: {subject:'[{{회사명}}] {{면접전형}} 일정 확정 안내 – {{면접일시}}', body:
`안녕하세요, {{지원자명}}님.
{{포지션}} {{면접전형}} 일정이 아래와 같이 확정되었습니다.

■ 일시: {{면접일시}}
■ 예상 소요시간: {{소요시간}}
■ 면접 방식: {{면접방식}}
■ 장소/접속 링크: {{장소}}

[안내사항]
- 화상 면접은 시작 5분 전 접속해 카메라와 마이크를 확인해 주세요.
- 대면 면접은 10분 전까지 도착해 안내데스크에 성함을 말씀해 주세요.

[일정 변경 및 취소]
{{변경취소안내}}

감사합니다.
{{담당자명}} 드림`},
  reminder: {subject:'[{{회사명}}] 내일 {{면접전형}} 일정 안내', body:
`안녕하세요, {{지원자명}}님.
내일 예정된 면접 일정을 다시 안내드립니다.

■ 일시: {{면접일시}}
■ 면접 방식: {{면접방식}}
■ 장소/접속 링크: {{장소}}

일정 변경이 필요하시면 아래 링크를 이용해 주세요.
{{변경취소안내}}

내일 뵙겠습니다.
{{담당자명}} 드림`},
  change: {subject:'[{{회사명}}] {{면접전형}} 일정 변경 안내', body:
`안녕하세요, {{지원자명}}님.
{{포지션}} {{면접전형}} 일정 변경 관련 안내드립니다.

■ 변경된 일시: {{면접일시}}
■ 면접 방식: {{면접방식}}
■ 장소/접속 링크: {{장소}}

새로운 시간 선택이 필요한 경우 아래 링크에서 다시 선택해 주세요.
{{선택링크}}

불편을 드려 죄송합니다.
{{담당자명}} 드림`},
  cancel: {subject:'[{{회사명}}] {{면접전형}} 일정 취소 안내', body:
`안녕하세요, {{지원자명}}님.
{{포지션}} {{면접전형}} 일정이 취소되었음을 안내드립니다.

■ 취소된 일정: {{면접일시}}

추가 문의사항은 이 메일로 회신해 주세요.
감사합니다.
{{담당자명}} 드림`},
  nudge: {subject:'[{{회사명}}] {{면접전형}} 일정 선택 요청 (재안내)', body:
`안녕하세요, {{지원자명}}님.
앞서 보내드린 {{면접전형}} 일정 선택이 아직 완료되지 않아 다시 안내드립니다.

■ 일정 선택 링크: {{선택링크}}
■ 링크 유효기간: {{링크만료일}}까지

가능한 시간이 없으시면 이 메일에 회신해 주세요.
{{담당자명}} 드림`}
};

/* ---------- 상태 저장 ---------- */
IF.state = null;
IF.load = function () {
  try { const raw = localStorage.getItem(STORE_KEY); if (raw) { IF.state = JSON.parse(raw); } } catch (e) { IF.state = null; }
  if (!IF.state || IF.state.version !== 1) IF.state = IF.seed();
  IF.state.templates = Object.assign({}, JSON.parse(JSON.stringify(IF.DEFAULT_TEMPLATES)), IF.state.templates || {});
  IF.autoUpdate();
  IF.save();
};
IF.save = function () { try { localStorage.setItem(STORE_KEY, JSON.stringify(IF.state)); } catch (e) { console.warn('저장 실패', e); } };
IF.reset = function () { IF.state = IF.seed(); IF.save(); };

/* 지난 면접은 자동으로 '면접 완료' 처리 */
IF.autoUpdate = function () {
  const now = Date.now();
  IF.state.interviews.forEach(iv => {
    if (iv.status === 'confirmed' && iv.scheduled && new Date(iv.scheduled.end).getTime() < now) {
      iv.status = 'done'; log(iv, 'done', '면접 시간이 지나 자동으로 면접 완료 처리');
    }
  });
};

/* ---------- 면접관 바쁜 시간 (Demo: 가상의 캘린더) ---------- */
// 실제 Live Mode에서는 Google Calendar freebusy 조회 결과(바쁨 여부만)로 대체됩니다.
IF.demoBusy = function (interviewer, day) {
  const d = startOfDay(day); const dow = d.getDay();
  if (dow === 0 || dow === 6) return [];
  const r = rng(hash(interviewer.id + dateKey(d)));
  const blocks = []; const n = 1 + Math.floor(r() * 2);
  for (let i = 0; i < n; i++) {
    const start = 9*60 + Math.floor(r() * 16) * 30; // 9:00~16:30
    const len = [30, 60, 60, 90][Math.floor(r() * 4)];
    blocks.push([start, Math.min(start + len, 19*60)]);
  }
  return mergeBlocks(blocks);
};
function mergeBlocks(blocks) {
  const b = blocks.slice().sort((x, y) => x[0] - y[0]); const out = [];
  b.forEach(x => { if (out.length && x[0] <= out[out.length-1][1]) out[out.length-1][1] = Math.max(out[out.length-1][1], x[1]); else out.push([x[0], x[1]]); });
  return out;
}
IF.mergeBlocks = mergeBlocks;
/* 특정 날짜의 면접관 바쁜 시간 (분 단위) = 가상 캘린더 + 이미 확정된 다른 면접 */
IF.busyFor = function (interviewerId, day, excludeInterviewId) {
  const s = IF.state; const iv0 = s.interviewers.find(x => x.id === interviewerId);
  if (!iv0) return [];
  const blocks = IF.demoBusy(iv0, day).slice();
  s.interviews.forEach(iv => {
    if (iv.id === excludeInterviewId || !iv.scheduled) return;
    if (!['confirmed','done'].includes(iv.status)) return;
    if (!iv.interviewerIds.includes(interviewerId)) return;
    if (!sameDay(iv.scheduled.start, day)) return;
    const st = new Date(iv.scheduled.start), en = new Date(iv.scheduled.end);
    blocks.push([st.getHours()*60 + st.getMinutes(), en.getHours()*60 + en.getMinutes()]);
  });
  return mergeBlocks(blocks);
};

/* ---------- 공통 가능 시간 계산 ---------- */
// opts: {interviewerIds, duration, from, to, days[], workStart, workEnd, lunch, lunchStart, lunchEnd, weekends, buffer, step, excludeId, ignoreNow, minNoticeMin}
IF.findSlots = function (opts) {
  const s = IF.state.settings;
  const o = Object.assign({days:s.days, workStart:s.workStart, workEnd:s.workEnd, lunch:s.lunch, lunchStart:s.lunchStart, lunchEnd:s.lunchEnd, weekends:s.weekends, buffer:s.buffer, step:s.slotStep, minNoticeMin:120}, opts);
  const result = []; const now = Date.now();
  let day = startOfDay(parseKey(o.from)); const end = startOfDay(parseKey(o.to));
  const ws = toMin(o.workStart), we = toMin(o.workEnd), ls = toMin(o.lunchStart), le = toMin(o.lunchEnd);
  let guard = 0;
  while (day <= end && guard++ < 120) {
    const dow = day.getDay(); const weekend = dow === 0 || dow === 6;
    if ((!weekend || o.weekends) && o.days.includes(dow)) {
      const busyLists = o.interviewerIds.map(id => IF.busyFor(id, day, o.excludeId));
      const daySlots = [];
      for (let m = ws; m + o.duration <= we; m += o.step) {
        const sM = m, eM = m + o.duration;
        if (o.lunch && sM < le && eM > ls) continue;
        const startDate = atMin(day, sM);
        if (!o.ignoreNow && startDate.getTime() < now + o.minNoticeMin*60000) continue;
        const ok = busyLists.every(bl => bl.every(b => !(sM - o.buffer < b[1] && eM + o.buffer > b[0])));
        if (ok) daySlots.push({start: startDate.toISOString(), end: atMin(day, eM).toISOString()});
      }
      result.push({day: dateKey(day), slots: daySlots, busy: busyLists});
    }
    day = addDays(day, 1);
  }
  return result;
};
/* 선택 직전 재확인: 해당 시간에 면접관 모두 여전히 가능한가 */
IF.isSlotFree = function (iv, slot) {
  const st = new Date(slot.start), en = new Date(slot.end);
  const sM = st.getHours()*60 + st.getMinutes(), eM = en.getHours()*60 + en.getMinutes();
  const buf = IF.state.settings.buffer;
  return iv.interviewerIds.every(id => IF.busyFor(id, st, iv.id).every(b => !(sM - buf < b[1] && eM + buf > b[0])));
};
/* 지원자에게 보여줄 시간 = 제안된 시간 중 현재도 가능한 시간 */
IF.availableOffered = function (iv) {
  const now = Date.now();
  return (iv.offeredSlots || []).filter(sl => new Date(sl.start).getTime() > now + 30*60000 && IF.isSlotFree(iv, sl));
};

/* ---------- 이력/메일 ---------- */
function log(iv, type, text) { (iv.history = iv.history || []).unshift({at: new Date().toISOString(), type, text}); }
IF.log = log;
IF.candidateLink = iv => `${location.origin}${location.pathname}#/apply/${iv.token}`;
IF.interviewerNames = iv => iv.interviewerIds.map(id => (IF.state.interviewers.find(x => x.id === id) || {name:'(삭제된 면접관)'}).name);
IF.vars = function (iv) {
  const s = IF.state.settings;
  const sch = iv.scheduled;
  return {
    '지원자명': iv.candidate.name, '포지션': iv.position, '면접전형': iv.stage,
    '면접일시': sch ? fmtRange(sch.start, sch.end) : '(일정 확정 전)',
    '소요시간': iv.duration + '분', '면접방식': iv.mode === 'video' ? '화상 면접 (Google Meet)' : '대면 면접',
    '장소': iv.mode === 'video' ? (iv.meetLink || 'Google Meet 링크는 일정 확정 시 자동 생성됩니다') : (iv.location || '추후 안내'),
    '선택링크': IF.candidateLink(iv), '링크만료일': iv.expiresAt ? fmtDateFull(iv.expiresAt) : '-',
    '회사명': s.company, '담당자명': s.recruiter,
    '변경취소안내': `일정 변경 또는 취소가 필요하시면 아래 링크에서 요청해 주세요.\n${IF.candidateLink(iv)}`
  };
};
IF.fill = (tpl, vars) => tpl.replace(/\{\{\s*([^}]+?)\s*\}\}/g, (m, k) => vars[k] != null ? vars[k] : m);
IF.buildEmail = function (iv, type) {
  const t = IF.state.templates[type]; const v = IF.vars(iv);
  return {to: iv.candidate.email, subject: IF.fill(t.subject, v), body: IF.fill(t.body, v)};
};
/* 중복 발송 방지: 같은 면접·같은 종류 메일이 10분 안에 있으면 경고 */
IF.recentDuplicate = function (ivId, type) {
  return IF.state.emails.find(e => e.interviewId === ivId && e.type === type && Date.now() - new Date(e.at) < 10*60000);
};
IF.recordEmail = function (iv, type, mail, auto) {
  const rec = {id: uid('mail'), interviewId: iv.id, type, to: mail.to, subject: mail.subject, body: mail.body, at: new Date().toISOString(), auto: !!auto, mode: 'demo'};
  IF.state.emails.unshift(rec);
  iv.lastEmailAt = rec.at;
  log(iv, 'email', `${IF.TEMPLATE_META[type].name} 메일 ${auto ? '자동 생성' : '발송'} (데모 · 실제 발송 없음)`);
  return rec;
};
IF.fakeMeet = () => { const c = 'abcdefghijkmnopqrstuvwxyz'; const p = n => Array.from({length:n}, () => c[Math.floor(Math.random()*c.length)]).join(''); return `https://demo-meet.example/${p(3)}-${p(4)}-${p(3)}`; };

/* ---------- 지원자 행동 ---------- */
IF.confirmSlot = function (iv, slot, byCandidate) {
  if (!IF.isSlotFree(iv, slot)) return {ok:false, reason:'conflict'};
  const wasConfirmed = !!iv.scheduled && iv.status === 'change';
  iv.scheduled = {start: slot.start, end: slot.end};
  iv.status = 'confirmed';
  iv.confirmedAt = new Date().toISOString();
  if (byCandidate) iv.respondedAt = iv.confirmedAt;
  if (iv.mode === 'video' && !iv.meetLink) iv.meetLink = IF.fakeMeet();
  iv.reminderSent = false;
  log(iv, 'confirm', `${byCandidate ? '지원자가' : '담당자가'} ${fmtDT(slot.start)} 일정 선택 · 중복 여부 재확인 완료`);
  log(iv, 'calendar', `캘린더 일정 등록 및 면접관·지원자 초대 (데모 · 실제 등록 없음)`);
  IF.recordEmail(iv, wasConfirmed ? 'change' : 'confirm', IF.buildEmail(iv, wasConfirmed ? 'change' : 'confirm'), true);
  IF.save();
  return {ok:true};
};

/* ---------- 가상 데이터 생성 ---------- */
IF.seed = function () {
  const now = new Date(); const today = startOfDay(now);
  const interviewers = [
    ['김도윤','채용팀 리드','People팀'],['이서연','프로덕트 디자인 리드','Design팀'],['박준호','백엔드 엔지니어링 매니저','Engineering팀'],
    ['최하은','프론트엔드 테크 리드','Engineering팀'],['정민재','데이터 분석 리드','Data팀'],['한지우','마케팅 디렉터','Marketing팀'],
    ['오승현','CX 매니저','CX팀']
  ].map((x, i) => ({id:'iv'+(i+1), name:x[0], title:x[1], team:x[2], email:`interviewer${i+1}@interviewflow-demo.example`, color:IF.COLORS[i % IF.COLORS.length]}));
  const settings = {company:'플로우랩(가상 회사)', recruiter:'채용 담당자', workStart:'09:00', workEnd:'18:00', lunch:true, lunchStart:'12:00', lunchEnd:'13:00', weekends:false, days:[1,2,3,4,5], buffer:15, slotStep:30, linkDays:7, maxSlots:12};
  IF.state = {version:1, seededAt:now.toISOString(), settings, interviewers, interviews:[], emails:[], templates:JSON.parse(JSON.stringify(IF.DEFAULT_TEMPLATES)), calc:{monthly:50, before:20, after:5}};
  const names = ['강민서','윤지호','임채원','조은우','신예린','배서준','송하린','홍지안','문태윤','류다은','권시우','황보람','안소율','전도현','서유나','남궁현','고은채','허준서','장서윤','유하람','노민혁','구아린','심재현','변수아','양지훈','진서아'];
  const positions = [
    ['프로덕트 디자이너',['iv2','iv1']],['백엔드 개발자',['iv3','iv4']],['프론트엔드 개발자',['iv4','iv3']],['데이터 분석가',['iv5','iv1']],
    ['HR 매니저 (채용)',['iv1','iv7']],['퍼포먼스 마케터',['iv6','iv1']],['CX 매니저',['iv7','iv1']],['백엔드 개발자',['iv3','iv5','iv1']]
  ];
  // [상태, 확정일까지의 일수(확정·완료), 전형]
  const plan = [
    ['confirmed',0,0],['confirmed',0,1],['confirmed',1,0],['confirmed',2,2],['confirmed',3,0],['confirmed',4,1],['confirmed',7,0],['confirmed',8,1],['confirmed',9,0],
    ['waiting',0,0],['waiting',0,1],['waiting',0,0],['waiting',0,2],['waiting',0,0],['waiting',0,1],['waiting',0,0],
    ['draft',0,0],['draft',0,1],['draft',0,0],
    ['change',3,1],['change',5,0],
    ['done',-1,0],['done',-2,1],['done',-3,0],['done',-6,2],
    ['canceled',2,0]
  ];
  const r = rng(hash(dateKey(today)));
  plan.forEach((p, i) => {
    const [status, dayOff, stageIdx] = p; const pos = positions[i % positions.length];
    const dur = [60,45,60,90,30,60][i % 6]; const mode = i % 3 === 2 ? 'onsite' : 'video';
    const createdAt = addDays(now, -(2 + Math.floor(r()*8)));
    const iv = {
      id:'int'+(i+1), token:makeToken(), candidate:{name:names[i], email:`candidate${pad(i+1)}@example.com`},
      position:pos[0], stage:IF.STAGES[stageIdx], interviewerIds: stageIdx === 2 ? Array.from(new Set(pos[1].concat(['iv1']))).slice(0,3) : pos[1].slice(0,2),
      duration:dur, mode, location: mode === 'onsite' ? '서울 강남구 테헤란로 (가상 주소) 8층 회의실' : '', meetLink:'',
      rangeStart:dateKey(addDays(today, 1)), rangeEnd:dateKey(addDays(today, 10)), offeredSlots:[], scheduled:null, status:'draft',
      createdAt:createdAt.toISOString(), invitedAt:null, respondedAt:null, confirmedAt:null, lastEmailAt:null, expiresAt:null,
      changeCount:0, reminderSent:false, notes:'', history:[], demo:true
    };
    iv.history.push({at:createdAt.toISOString(), type:'create', text:'면접 대상자 등록'});
    IF.state.interviews.push(iv);
    if (status === 'draft') return;
    // 일정 선택 링크 발송
    const invited = new Date(createdAt.getTime() + (2 + r()*20) * 3600000);
    iv.invitedAt = invited.toISOString(); iv.lastEmailAt = iv.invitedAt;
    iv.expiresAt = addDays(invited, settings.linkDays).toISOString();
    iv.history.unshift({at:iv.invitedAt, type:'email', text:'면접 일정 선택 요청 메일 발송 (가상 기록)'});
    IF.state.emails.unshift({id:uid('mail'), interviewId:iv.id, type:'invite', to:iv.candidate.email, subject:`[${settings.company}] ${iv.position} ${iv.stage} 일정 선택 안내`, body:'(가상 발송 기록)', at:iv.invitedAt, auto:false, mode:'demo'});
    if (status === 'waiting') {
      if (i === 14 || i === 15) { iv.invitedAt = addDays(now, -3).toISOString(); iv.lastEmailAt = iv.invitedAt; iv.expiresAt = addDays(now, 4).toISOString(); }
      const days = IF.findSlots({interviewerIds:iv.interviewerIds, duration:dur, from:iv.rangeStart, to:iv.rangeEnd, excludeId:iv.id});
      iv.offeredSlots = pickSlots(days, settings.maxSlots);
      iv.status = 'waiting';
      return;
    }
    // 확정 / 완료 / 변경요청 / 취소 → 실제 계산된 가능 시간 중에서 일정 지정
    const target = addDays(today, dayOff); let d = target; let slot = null; let tries = 0;
    while (!slot && tries++ < 10) {
      if (d.getDay() === 0 || d.getDay() === 6) { d = addDays(d, dayOff < 0 ? -1 : 1); continue; }
      const res = IF.findSlots({interviewerIds:iv.interviewerIds, duration:dur, from:dateKey(d), to:dateKey(d), excludeId:iv.id, ignoreNow:true});
      let sl = res[0] ? res[0].slots : [];
      if (dayOff === 0 && status === 'confirmed') { const later = sl.filter(x => new Date(x.start) > now); if (later.length) sl = later; }
      if (sl.length) slot = sl[Math.floor(r() * sl.length)];
      else d = addDays(d, dayOff < 0 ? -1 : 1);
    }
    if (!slot) return;
    iv.scheduled = {start:slot.start, end:slot.end};
    if (mode === 'video') iv.meetLink = IF.fakeMeet();
    const resp = new Date(invited.getTime() + (3 + r()*30) * 3600000);
    iv.respondedAt = resp.toISOString(); iv.confirmedAt = iv.respondedAt;
    iv.history.unshift({at:iv.confirmedAt, type:'confirm', text:`지원자가 ${fmtDT(slot.start)} 일정 선택 (가상 기록)`});
    IF.state.emails.unshift({id:uid('mail'), interviewId:iv.id, type:'confirm', to:iv.candidate.email, subject:`[${settings.company}] ${iv.stage} 일정 확정 안내`, body:'(가상 발송 기록)', at:iv.confirmedAt, auto:true, mode:'demo'});
    iv.lastEmailAt = iv.confirmedAt;
    iv.status = status === 'done' ? 'done' : status;
    if (status === 'change') { iv.changeCount = 1; iv.changeReason = i % 2 ? '해당 날짜에 기존 직장 일정이 생겼습니다.' : '오후 시간대로 변경 가능할까요?'; iv.history.unshift({at:addDays(now, -1).toISOString(), type:'change', text:'지원자가 일정 변경을 요청했습니다 (가상 기록)'}); }
    if (status === 'canceled') { iv.history.unshift({at:addDays(now, -1).toISOString(), type:'cancel', text:'지원자 요청으로 면접 취소 (가상 기록)'}); }
    if (status === 'done') iv.history.unshift({at:slot.end, type:'done', text:'면접 완료'});
  });
  IF.state.emails.sort((a, b) => new Date(b.at) - new Date(a.at));
  return IF.state;
};
function pickSlots(days, max) { // 여러 날짜에 고르게 분배해 제안 시간 선택
  const out = []; let round = 0;
  while (out.length < max && round < 20) {
    let added = false;
    days.forEach(d => { if (out.length < max && d.slots[round * 2]) { out.push(d.slots[round * 2]); added = true; } });
    if (!added) break; round++;
  }
  return out.sort((a, b) => new Date(a.start) - new Date(b.start));
}
IF.pickSlots = pickSlots;

/* ---------- 집계 ---------- */
IF.stats = function () {
  const ivs = IF.state.interviews; const now = new Date(); const today = startOfDay(now);
  const wkStart = addDays(today, -((today.getDay() + 6) % 7)); const wkEnd = addDays(wkStart, 7);
  const active = ivs.filter(i => i.status !== 'canceled');
  const isSched = i => ['confirmed','done'].includes(i.status) && i.scheduled;
  return {
    total: ivs.length,
    confirmed: ivs.filter(i => i.status === 'confirmed').length,
    waiting: ivs.filter(i => i.status === 'waiting').length,
    needs: ivs.filter(i => i.status === 'draft' || i.status === 'change').length,
    today: ivs.filter(i => isSched(i) && sameDay(i.scheduled.start, now)),
    week: ivs.filter(i => isSched(i) && new Date(i.scheduled.start) >= wkStart && new Date(i.scheduled.start) < wkEnd),
    stale: ivs.filter(i => i.status === 'waiting' && i.invitedAt && Date.now() - new Date(i.lastEmailAt || i.invitedAt) > 48*3600000),
    remind: ivs.filter(i => i.status === 'confirmed' && i.scheduled && !i.reminderSent && new Date(i.scheduled.start) - Date.now() < 24*3600000 && new Date(i.scheduled.start) > Date.now()),
    expired: ivs.filter(i => i.status === 'waiting' && i.expiresAt && new Date(i.expiresAt) < now),
    active
  };
};
