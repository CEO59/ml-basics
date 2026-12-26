const SCHOOL = "Musabe Boys' Secondary School";
const STORAGE_KEY = 'musabe-portal-data-v1';
const SESSION_KEY = 'musabe-portal-session-v1';
const SUBJECTS = ['Mathematics', 'English Language', 'Physics', 'Chemistry', 'Biology', 'History', 'Geography'];

const studentSeeds = [
  { id: 's01', name: 'Amani Joseph', className: 'Form IV A', parent: 'Mariam Joseph', parentUser: 'mariam.joseph' },
  { id: 's02', name: 'Baraka Emmanuel', className: 'Form IV A', parent: 'Emmanuel Baraka', parentUser: 'emmanuel.baraka' },
  { id: 's03', name: 'Daniel Peter', className: 'Form IV B', parent: 'Neema Peter', parentUser: 'neema.peter' },
  { id: 's04', name: 'Elia Michael', className: 'Form IV A', parent: 'Grace Michael', parentUser: 'grace.michael' },
  { id: 's05', name: 'Faraji David', className: 'Form IV B', parent: 'David Faraji', parentUser: 'david.faraji' },
  { id: 's06', name: 'Hassan Ibrahim', className: 'Form IV B', parent: 'Asha Ibrahim', parentUser: 'asha.ibrahim' },
  { id: 's07', name: 'Juma Samuel', className: 'Form IV A', parent: 'Samuel Juma', parentUser: 'samuel.juma' },
  { id: 's08', name: 'Kelvin Moses', className: 'Form IV B', parent: 'Moses Kelvin', parentUser: 'moses.kelvin' },
];
const teachers = [
  { username: 'teacher1', password: 'Musabe2026!', name: 'Rehema Nyerere', title: 'Class teacher · Form IV A', role: 'teacher' },
  { username: 'teacher2', password: 'Teach456!', name: 'Peter Mushi', title: 'Academic coordinator', role: 'teacher' },
];
const parents = [
  { username: 'mariam.joseph', password: 'Parent123!', name: 'Mariam Joseph', title: 'Parent · Amani Joseph', role: 'parent', studentId: 's01' },
  { username: 'emmanuel.baraka', password: 'Parent234!', name: 'Emmanuel Baraka', title: 'Parent · Baraka Emmanuel', role: 'parent', studentId: 's02' },
  { username: 'neema.peter', password: 'Parent345!', name: 'Neema Peter', title: 'Parent · Daniel Peter', role: 'parent', studentId: 's03' },
  { username: 'grace.michael', password: 'Parent456!', name: 'Grace Michael', title: 'Parent · Elia Michael', role: 'parent', studentId: 's04' },
  { username: 'david.faraji', password: 'Parent567!', name: 'David Faraji', title: 'Parent · Faraji David', role: 'parent', studentId: 's05' },
  { username: 'asha.ibrahim', password: 'Parent678!', name: 'Asha Ibrahim', title: 'Parent · Hassan Ibrahim', role: 'parent', studentId: 's06' },
  { username: 'samuel.juma', password: 'Parent789!', name: 'Samuel Juma', title: 'Parent · Juma Samuel', role: 'parent', studentId: 's07' },
  { username: 'moses.kelvin', password: 'Parent890!', name: 'Moses Kelvin', title: 'Parent · Kelvin Moses', role: 'parent', studentId: 's08' },
];
const allUsers = [...teachers, ...parents];

function makeSeedData() {
  const baseMarks = [
    [92, 88, 94, 87, 91, 84, 90], [86, 89, 82, 85, 88, 90, 84],
    [81, 84, 86, 79, 83, 82, 88], [76, 80, 78, 82, 77, 85, 79],
    [73, 77, 75, 74, 80, 78, 76], [68, 72, 70, 75, 73, 71, 69],
    [64, 68, 71, 66, 69, 73, 67], [58, 63, 61, 65, 60, 66, 62],
  ];
  let serial = 1;
  const scores = [];
  studentSeeds.forEach((student, studentIndex) => SUBJECTS.forEach((subject, subjectIndex) => {
    const mark = baseMarks[studentIndex][subjectIndex];
    scores.push({ id: `seed-${serial++}`, studentId: student.id, subject, assessment: 'Term I baseline', score: mark, maxScore: 100, date: '2026-02-12', createdBy: 'teacher1' });
  }));
  // A few additional assessment records make the recent scorebook feel active.
  [
    ['s01', 'Mathematics', 'Algebra quiz', 18, 20, '2026-03-18'],
    ['s03', 'English Language', 'Essay assessment', 16, 20, '2026-03-17'],
    ['s05', 'Biology', 'Cell structure test', 15, 20, '2026-03-16'],
    ['s02', 'Chemistry', 'Acids and bases', 17, 20, '2026-03-15'],
    ['s07', 'Geography', 'Map skills quiz', 14, 20, '2026-03-14'],
  ].forEach(([studentId, subject, assessment, score, maxScore, date]) => scores.push({ id: `seed-${serial++}`, studentId, subject, assessment, score, maxScore, date, createdBy: 'teacher2' }));
  return { students: studentSeeds, scores };
}

function getData() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : makeSeedData();
  } catch { return makeSeedData(); }
}
let data = getData();
function saveData() { localStorage.setItem(STORAGE_KEY, JSON.stringify(data)); }
function getSession() {
  try { const user = JSON.parse(sessionStorage.getItem(SESSION_KEY)); return allUsers.find(item => item.username === user?.username) || null; }
  catch { return null; }
}
let currentUser = getSession();
let activeView = 'overview';
let scoreFilter = 'all';

const app = document.getElementById('app');
const esc = value => String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
const initials = name => name.split(/\s+/).slice(0, 2).map(part => part[0]).join('').toUpperCase();
const byStudent = id => data.students.find(student => student.id === id);
const percent = score => score.maxScore ? (Number(score.score) / Number(score.maxScore)) * 100 : 0;
const fmt = value => `${Math.round(value)}%`;
function studentScores(studentId) { return data.scores.filter(score => score.studentId === studentId); }
function studentAverage(studentId) {
  const subjectAveragesForStudent = SUBJECTS.map(subject => {
    const records = studentScores(studentId).filter(score => score.subject === subject);
    return records.length ? records.reduce((sum, score) => sum + percent(score), 0) / records.length : null;
  }).filter(value => value !== null);
  return subjectAveragesForStudent.length
    ? subjectAveragesForStudent.reduce((sum, value) => sum + value, 0) / subjectAveragesForStudent.length
    : 0;
}
function sortedStudents() { return [...data.students].sort((a, b) => studentAverage(b.id) - studentAverage(a.id) || a.name.localeCompare(b.name)); }
function dateLabel(date) { return new Date(`${date}T12:00:00`).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }); }
function todayLabel() { return new Date().toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' }); }
function toast(message) {
  const region = document.getElementById('toast-region');
  const item = document.createElement('div'); item.className = 'toast'; item.textContent = message; region.append(item);
  window.setTimeout(() => item.remove(), 3600);
}

function render() {
  if (!currentUser) { renderLogin(); return; }
  renderShell();
}

function renderLogin() {
  app.innerHTML = `
    <div class="login-page">
      <section class="login-visual">
        <div class="login-brand"><div class="crest">MB</div><div class="login-school">MUSABE BOYS'<br>SECONDARY SCHOOL</div></div>
        <div class="login-kicker"><p class="eyebrow">Student progress portal</p><h1>Every effort.<br>Every milestone.</h1><p>A shared space for teachers to record learning and for families to follow each student's progress through the school year.</p><div class="login-points"><span>Secure role based access</span><span>Clear subject reports</span><span>Built for families</span></div></div>
        <div class="login-footer">Learning with purpose · Academic year 2026</div>
      </section>
      <section class="login-panel"><div class="login-box">
        <p class="eyebrow">Welcome back</p><h2>Sign in to your portal</h2><p>Use the demo details below or enter your account credentials.</p>
        <form id="login-form" class="login-form">
          <div class="field"><label for="username">Username</label><input id="username" name="username" autocomplete="username" placeholder="Enter your username" required /></div>
          <div class="field"><label for="password">Password</label><input id="password" name="password" type="password" autocomplete="current-password" placeholder="Enter your password" required /></div>
          <button class="primary-btn login-submit" type="submit">Sign in <span aria-hidden="true">→</span></button>
        </form>
        <div class="demo-box"><div class="demo-box-head"><strong>Demo accounts</strong><span>Click to fill login</span></div><div class="demo-accounts">
          <button class="demo-account" data-user="teacher1"><strong>Teacher · Rehema Nyerere</strong><span>teacher1 · Musabe2026!</span></button>
          <button class="demo-account" data-user="teacher2"><strong>Teacher · Peter Mushi</strong><span>teacher2 · Teach456!</span></button>
          <button class="demo-account" data-user="mariam.joseph"><strong>Parent · Amani Joseph</strong><span>mariam.joseph · Parent123!</span></button>
          <button class="demo-account" data-user="emmanuel.baraka"><strong>Parent · Baraka Emmanuel</strong><span>emmanuel.baraka · Parent234!</span></button>
        </div><p class="demo-hint">The other six parent accounts and all passwords are listed in the project README. Demo changes are saved in this browser only.</p></div>
      </div></section>
    </div>`;
  document.getElementById('login-form').addEventListener('submit', event => {
    event.preventDefault();
    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value;
    const user = allUsers.find(item => item.username.toLowerCase() === username.toLowerCase() && item.password === password);
    if (!user) { toast('That username and password do not match a demo account.'); return; }
    currentUser = user; sessionStorage.setItem(SESSION_KEY, JSON.stringify({ username: user.username })); activeView = 'overview'; render();
  });
  app.querySelectorAll('.demo-account').forEach(button => button.addEventListener('click', () => {
    const account = allUsers.find(user => user.username === button.dataset.user);
    document.getElementById('username').value = account.username; document.getElementById('password').value = account.password;
    document.getElementById('username').focus();
  }));
}

function navItems() {
  return currentUser.role === 'teacher'
    ? [['overview', '▦', 'Overview'], ['record', '+', 'Record score'], ['scorebook', '▤', 'Scorebook'], ['rankings', '↗', 'Rankings']]
    : [['overview', '▦', 'My child'], ['subjects', '◈', 'Subjects']];
}
function renderShell() {
  const nav = navItems();
  const pageName = ({ overview: currentUser.role === 'teacher' ? 'Overview' : 'My child’s progress', record: 'Record a score', scorebook: 'Scorebook', rankings: 'School rankings', subjects: 'Subject results' })[activeView] || 'Overview';
  app.innerHTML = `<div class="app-layout">
    <aside class="sidebar"><div class="brand"><div class="crest">MB</div><div><div class="brand-name">MUSABE BOYS'<br>SECONDARY SCHOOL</div><div class="brand-sub">Progress portal</div></div></div>
      <div class="nav-label">Workspace</div><nav class="nav-list">${nav.map(([id, icon, label]) => `<button class="nav-link ${activeView === id ? 'active' : ''}" data-view="${id}"><span class="nav-icon">${icon}</span>${label}</button>`).join('')}</nav>
      <div class="side-spacer"></div><div class="side-note"><strong>${currentUser.role === 'teacher' ? 'Teacher workspace' : 'Family view'}</strong>${currentUser.role === 'teacher' ? 'Record assessments and review school performance.' : 'Your portal shows progress for your child only.'}</div>
      <div class="profile-mini"><div class="avatar">${initials(currentUser.name)}</div><div><strong>${esc(currentUser.name)}</strong><span>${esc(currentUser.title)}</span></div><button class="logout" title="Sign out" aria-label="Sign out">↪</button></div>
    </aside>
    <section class="main-area"><header class="topbar"><div class="crumb">Portal <span aria-hidden="true">/</span> <strong>${pageName}</strong></div><div class="top-actions"><span class="top-date">${todayLabel()}</span><span class="school-year">Academic year · 2026</span></div></header><main class="content" id="page-content"></main></section>
  </div>`;
  app.querySelector('.logout').addEventListener('click', () => { currentUser = null; sessionStorage.removeItem(SESSION_KEY); render(); });
  const content = document.getElementById('page-content');
  if (activeView === 'record' && currentUser.role === 'teacher') content.innerHTML = recordPage();
  else if (activeView === 'scorebook' && currentUser.role === 'teacher') content.innerHTML = scorebookPage();
  else if (activeView === 'rankings' && currentUser.role === 'teacher') content.innerHTML = rankingsPage();
  else if (activeView === 'subjects' && currentUser.role === 'parent') content.innerHTML = parentSubjectsPage();
  else content.innerHTML = currentUser.role === 'teacher' ? teacherOverview() : parentOverview();
  attachPageEvents();
}

function welcome(name, eyebrow, title, subtitle, action) {
  return `<div class="welcome-row"><div><p class="eyebrow">${eyebrow}</p><h1>${title}</h1><p class="subtitle">${subtitle}</p></div>${action || ''}</div>`;
}
function statCard(label, value, foot, icon) {
  return `<article class="stat-card"><div class="stat-head"><span>${label}</span><span class="stat-icon">${icon}</span></div><div class="stat-value">${value}</div><div class="stat-foot">${foot}</div></article>`;
}
function scoreRows(scores, limit = 6) {
  return [...scores].sort((a, b) => b.date.localeCompare(a.date) || b.id.localeCompare(a.id)).slice(0, limit).map(score => {
    const student = byStudent(score.studentId);
    return `<tr><td><strong>${esc(student?.name || 'Student')}</strong></td><td>${esc(score.subject)}</td><td>${esc(score.assessment)}</td><td><span class="score-pill">${score.score} / ${score.maxScore}</span></td><td>${dateLabel(score.date)}</td></tr>`;
  }).join('') || `<tr><td colspan="5" class="empty">No scores have been recorded yet.</td></tr>`;
}
function scoreTable(scores, limit = 6) {
  return `<div class="table-wrap"><table><thead><tr><th>Student</th><th>Subject</th><th>Assessment</th><th>Score</th><th>Date</th></tr></thead><tbody>${scoreRows(scores, limit)}</tbody></table></div>`;
}
function subjectAverages(studentId) {
  return SUBJECTS.map(subject => {
    const records = studentScores(studentId).filter(score => score.subject === subject);
    return { subject, average: records.length ? records.reduce((sum, score) => sum + percent(score), 0) / records.length : null, count: records.length };
  });
}
function subjectBars(studentId) {
  return `<div class="bars">${subjectAverages(studentId).filter(item => item.average !== null).map(item => `<div class="bar-row"><span>${item.subject}</span><div class="bar-track"><div class="bar-fill" style="width:${Math.max(2, item.average)}%"></div></div><span class="bar-number">${fmt(item.average)}</span></div>`).join('')}</div>`;
}
function teacherOverview() {
  const average = data.students.reduce((sum, student) => sum + studentAverage(student.id), 0) / Math.max(1, data.students.length);
  const latest = [...data.scores].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 5);
  const leading = sortedStudents().slice(0, 5);
  return `${welcome(currentUser.name, 'Teacher workspace', `Good day, ${esc(currentUser.name.split(' ')[0])}.`, 'Here is the latest view of learning across your classes.', '<button class="primary-btn" data-view="record">＋ Record a score</button>')}
    <div class="stats-grid">${statCard('Students', data.students.length, 'Across Form IV A and IV B', '♙')}${statCard('Subjects', SUBJECTS.length, 'Core and elective subjects', '◈')}${statCard('School average', fmt(average), 'Mean of student assessment averages', '◒')}${statCard('Scores recorded', data.scores.length, 'Assessment entries in this demo', '▤')}</div>
    <div class="grid-2"><section class="panel"><div class="panel-pad"><div class="panel-head"><div><h2 class="panel-title">Highest current averages</h2><p class="panel-subtitle">Calculated from every score on record</p></div><button class="text-btn" data-view="rankings">Full rankings →</button></div><div class="bars">${leading.map((student, index) => `<div class="bar-row"><span>${index + 1}. ${esc(student.name)}</span><div class="bar-track"><div class="bar-fill" style="width:${studentAverage(student.id)}%"></div></div><span class="bar-number">${fmt(studentAverage(student.id))}</span></div>`).join('')}</div></div></section>
      <section class="panel"><div class="panel-pad"><div class="panel-head"><div><h2 class="panel-title">Recently recorded</h2><p class="panel-subtitle">Latest score entries</p></div><button class="text-btn" data-view="scorebook">Open scorebook →</button></div>${scoreTable(latest, 5)}</div></section></div>`;
}
function parentOverview() {
  const student = byStudent(currentUser.studentId);
  const records = studentScores(student.id);
  const average = studentAverage(student.id);
  const rank = sortedStudents().findIndex(item => item.id === student.id) + 1;
  const subjects = subjectAverages(student.id).filter(item => item.average !== null);
  const latest = [...records].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 5);
  return `${welcome(currentUser.name, 'Family portal', `Hello, ${esc(currentUser.name.split(' ')[0])}.`, `A personal look at ${esc(student.name)}’s learning and recent assessments.`, '')}
    <div class="stats-grid">${statCard('Overall average', fmt(average), 'Across all recorded assessments', '◒')}${statCard('Subjects with results', subjects.length, `Out of ${SUBJECTS.length} subjects`, '◈')}${statCard('Scores on record', records.length, 'Assessment entries recorded', '▤')}${statCard('Class', esc(student.className), 'Current class placement', '♙')}</div>
    <div class="grid-2"><section class="panel"><div class="panel-pad"><div class="panel-head"><div><h2 class="panel-title">Subject progress</h2><p class="panel-subtitle">Average result in each subject</p></div><button class="text-btn" data-view="subjects">See subjects →</button></div>${subjectBars(student.id)}</div></section>
    <section class="panel"><div class="panel-pad"><div class="panel-head"><div><h2 class="panel-title">Overall progress</h2><p class="panel-subtitle">Across ${records.length} recorded assessments</p></div></div><div class="progress-card"><div class="progress-ring" style="--angle:${average * 3.6}deg"><span>${fmt(average)}</span></div><div><strong style="font:700 12px Manrope">${esc(student.name)}</strong><div class="subject-meta" style="margin-top:6px">${esc(student.className)} · Academic year 2026</div></div><div style="color:#84928c;font-size:10px">Personal view</div></div><div class="callout" style="margin-top:14px"><strong>Your family view is private</strong>This portal shows ${esc(student.name)}’s results. School wide rankings are kept in a separate teacher workspace.</div></div></section></div>
    <section class="panel" style="margin-top:16px"><div class="panel-pad"><div class="panel-head"><div><h2 class="panel-title">Recent assessments</h2><p class="panel-subtitle">The latest scores shared by the school</p></div><button class="text-btn" data-view="subjects">View all subjects →</button></div>${scoreTable(latest, 5)}</div></section>`;
}
function recordPage() {
  return `${welcome(currentUser.name, 'Teacher workspace', 'Record a score', 'Add an assessment result to a student’s academic record.', '')}
    <div class="section-grid"><section class="panel"><div class="panel-pad"><div class="panel-head"><div><h2 class="panel-title">Assessment details</h2><p class="panel-subtitle">Scores are saved to this browser demo and update averages automatically.</p></div></div>
      <form id="score-form"><div class="form-grid"><div class="field"><label for="student">Student</label><select id="student" name="student" required>${[...data.students].sort((a,b)=>a.name.localeCompare(b.name)).map(student => `<option value="${student.id}">${esc(student.name)} · ${esc(student.className)}</option>`).join('')}</select></div>
      <div class="field"><label for="subject">Subject</label><select id="subject" name="subject" required>${SUBJECTS.map(subject => `<option>${subject}</option>`).join('')}</select></div>
      <div class="field full"><label for="assessment">Assessment name</label><input id="assessment" name="assessment" maxlength="60" placeholder="e.g. Mid-term test" required /></div>
      <div class="field"><label for="score">Score achieved</label><input id="score" name="score" type="number" min="0" step="0.1" placeholder="e.g. 76" required /></div>
      <div class="field"><label for="max-score">Maximum score</label><input id="max-score" name="maxScore" type="number" min="0.1" step="0.1" value="100" required /></div>
      <div class="field"><label for="score-date">Assessment date</label><input id="score-date" name="date" type="date" value="${new Date().toISOString().slice(0,10)}" required /></div>
      <div class="field"><label>Score preview</label><div id="score-preview" class="helper" style="padding:12px 0">Enter a score to preview the percentage.</div></div></div>
      <div class="form-actions"><button class="primary-btn" type="submit">Save score</button><span class="helper">The parent account linked to this student can see this result.</span></div></form>
    </div></section><aside class="callout"><div class="callout-icon">◈</div><strong>How averages work</strong>Each assessment is converted to a percentage. Student averages are calculated across all entered subject assessments. The school ranking is available under <b>Rankings</b> and is separate from parent views.</aside></div>`;
}
function scorebookPage() {
  const scores = [...data.scores].sort((a, b) => b.date.localeCompare(a.date));
  const filtered = scoreFilter === 'all' ? scores : scores.filter(score => score.studentId === scoreFilter);
  return `${welcome(currentUser.name, 'Teacher workspace', 'Assessment scorebook', 'Browse student assessment records across all subjects.', '<button class="primary-btn" data-view="record">＋ Add score</button>')}
    <section class="panel"><div class="panel-pad"><div class="panel-head"><div><h2 class="panel-title">All recorded scores</h2><p class="panel-subtitle">${filtered.length} result${filtered.length === 1 ? '' : 's'} shown · newest first</p></div><div class="filter-row"><select id="score-filter" aria-label="Filter by student"><option value="all">All students</option>${[...data.students].sort((a,b)=>a.name.localeCompare(b.name)).map(student => `<option value="${student.id}" ${scoreFilter === student.id ? 'selected' : ''}>${esc(student.name)}</option>`).join('')}</select></div></div>
    <div class="table-wrap"><table><thead><tr><th>Student</th><th>Class</th><th>Subject</th><th>Assessment</th><th>Score</th><th>Percent</th><th>Date</th></tr></thead><tbody>${filtered.map(score => { const student = byStudent(score.studentId); return `<tr><td><strong>${esc(student.name)}</strong></td><td>${esc(student.className)}</td><td>${esc(score.subject)}</td><td>${esc(score.assessment)}</td><td><span class="score-pill">${score.score} / ${score.maxScore}</span></td><td><strong>${fmt(percent(score))}</strong></td><td>${dateLabel(score.date)}</td></tr>`; }).join('') || '<tr><td colspan="7" class="empty">No scores match this filter.</td></tr>'}</tbody></table></div></div></section>`;
}
function rankingsPage() {
  const ranked = sortedStudents();
  return `${welcome(currentUser.name, 'Teacher workspace', 'School rankings', 'Current order by average percentage across all recorded assessments.', '')}
    <div class="callout" style="margin-bottom:16px"><strong>Teacher only · school wide view</strong>This ranking is available in teacher accounts. Parent accounts see their child’s individual results and do not see comparisons with other students.</div>
    <section class="panel"><div class="panel-pad"><div class="panel-head"><div><h2 class="panel-title">Student performance · highest to lowest</h2><p class="panel-subtitle">The average recalculates as assessment scores are added.</p></div><span class="school-year">${ranked.length} students</span></div>
    <div class="table-wrap"><table><thead><tr><th>Rank</th><th>Student</th><th>Class</th><th>Average</th><th>Subjects</th><th>Assessments</th></tr></thead><tbody>${ranked.map((student,index) => `<tr><td><span class="rank-cell ${index === 0 ? 'top' : ''}">${index + 1}</span></td><td><div class="student-cell"><span class="mini-avatar">${initials(student.name)}</span><strong>${esc(student.name)}</strong></div></td><td>${esc(student.className)}</td><td><span class="score-pill">${fmt(studentAverage(student.id))}</span></td><td>${subjectAverages(student.id).filter(item=>item.average !== null).length} / ${SUBJECTS.length}</td><td>${studentScores(student.id).length}</td></tr>`).join('')}</tbody></table></div></div></section>`;
}
function parentSubjectsPage() {
  const student = byStudent(currentUser.studentId);
  const averages = subjectAverages(student.id);
  return `${welcome(currentUser.name, 'Family portal', 'Subject results', `Individual results for ${esc(student.name)} · ${esc(student.className)}.`, '')}
    <div class="subject-grid">${averages.map(item => `<article class="subject-card"><div class="subject-card-top"><span>${item.subject}</span><span class="subject-meta">${item.count ? `${item.count} assessment${item.count === 1 ? '' : 's'}` : 'No score yet'}</span></div><div class="subject-grade">${item.average === null ? '—' : fmt(item.average)}</div><div class="bar-track"><div class="bar-fill" style="width:${item.average === null ? 0 : item.average}%"></div></div></article>`).join('')}</div>
    <section class="panel" style="margin-top:16px"><div class="panel-pad"><div class="panel-head"><div><h2 class="panel-title">Assessment history</h2><p class="panel-subtitle">Individual score details for ${esc(student.name)}</p></div></div><div class="table-wrap"><table><thead><tr><th>Subject</th><th>Assessment</th><th>Score</th><th>Percentage</th><th>Date</th></tr></thead><tbody>${[...studentScores(student.id)].sort((a,b)=>b.date.localeCompare(a.date)).map(score => `<tr><td>${esc(score.subject)}</td><td><strong>${esc(score.assessment)}</strong></td><td><span class="score-pill">${score.score} / ${score.maxScore}</span></td><td><strong>${fmt(percent(score))}</strong></td><td>${dateLabel(score.date)}</td></tr>`).join('')}</tbody></table></div></div></section>`;
}

function attachPageEvents() {
  app.querySelectorAll('[data-view]').forEach(button => button.addEventListener('click', () => { activeView = button.dataset.view; renderShell(); }));
  const form = document.getElementById('score-form');
  if (form) {
    const scoreInput = form.elements.score; const maxInput = form.elements.maxScore; const preview = document.getElementById('score-preview');
    const updatePreview = () => { const score = Number(scoreInput.value); const max = Number(maxInput.value); preview.textContent = Number.isFinite(score) && max > 0 && score >= 0 ? `${(score / max * 100).toFixed(1)}% of the maximum score` : 'Enter a score to preview the percentage.'; };
    scoreInput.addEventListener('input', updatePreview); maxInput.addEventListener('input', updatePreview);
    form.addEventListener('submit', event => {
      event.preventDefault(); const values = new FormData(form); const score = Number(values.get('score')); const maxScore = Number(values.get('maxScore'));
      if (score < 0 || maxScore <= 0 || score > maxScore) { toast('Score must be between zero and the maximum score.'); return; }
      data.scores.push({ id: `score-${Date.now()}`, studentId: values.get('student'), subject: values.get('subject'), assessment: values.get('assessment').trim(), score, maxScore, date: values.get('date'), createdBy: currentUser.username });
      saveData(); toast('Score saved. Student averages and rankings have been updated.'); activeView = 'scorebook'; renderShell();
    });
  }
  const filter = document.getElementById('score-filter');
  if (filter) filter.addEventListener('change', () => { scoreFilter = filter.value; renderShell(); });
}

render();
