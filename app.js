(() => {
  'use strict';
  const appName = document.title;
  const BACKUP_META_KEY = 'Owen英语私厨.backup.v1';
  const GITHUB_CFG_KEY = 'Owen英语私厨.github.v1';
  const GITHUB_SYNC_KEY = 'Owen英语私厨.github.sync.v1';
  const BS = window.BACKUP_SYNC || null;
  const GITHUB_OWNER = 'moyuboy';
  const GITHUB_REPO = 'owen-english-kitchen-backup';
  const GITHUB_PATH = 'backups/learning-progress.json';
  const VERSION = 'v1.7.2';
  const REPORTING = window.REPORTING || [];
  const business = [...FOOD, ...SALES, ...REPORTING];
  const courses = [...business, ...DAILY];
  const catalog = new Map(courses.map((c) => [c.id, c]));
  const courseTrack = (c) => (DAILY.includes(c) ? 'daily' : 'business');
  const group = (track) => (track === 'daily' ? DAILY : business);
  const groupFor = (c) => group(courseTrack(c));
  const labelFor = (c) =>
    courseTrack(c) === 'daily' ? '日常' : REPORTING.includes(c) ? '汇报' : '商务';
  const numberFor = (c) => pad(groupFor(c).indexOf(c) + 1);
  // 仅用于课程切换 / 词句库（及情景对话列表）的浏览分组：汇报专项单独一枚筛选，
  // 商务筛选只保留非汇报的核心商务课；进度与课号仍按 courseTrack / group 计算。
  const browseGroup = (track) => {
    if (track === 'daily') return DAILY;
    if (track === 'reporting') return REPORTING;
    return business.filter((c) => !REPORTING.includes(c));
  };
  const current = () => catalog.get(Study.lesson());
  const cards = courses.flatMap((c) =>
    [...c.words, ...c.phrases].map((row, i) => {
      const word = i < c.words.length;
      return {
        row,
        c,
        type: word ? '词汇' : '句型',
        key: `${c.id}-${word ? 'w' + i : 'p' + (i - c.words.length)}`,
        text: row.join(' ').toLowerCase(),
      };
    }),
  );
  const indexByKey = new Map(cards.map((x) => [x.key, x]));
  const find = (key) => indexByKey.get(key);
  const byLesson = (id) => cards.filter((x) => x.c.id === id);
  const due = () => Study.due().filter((k) => indexByKey.has(k));
  const FC = window.FLASHCARDS || null;
  const flashList = FC ? FC.entries(courses, DAILY) : [];
  const flashIndex = new Map(flashList.map((x) => [x.key, x]));
  const flashCount = (track) => flashList.filter((x) => x.track === track).length;
  function taskPosition(c, t) {
    const len = [c.words.length + c.phrases.length, c.dialog.length, 1][t];
    return { len, idx: Math.min(len - 1, Study.position(c.id, t)) };
  }
  const $ = (s) => document.querySelector(s);
  const esc = (s) =>
    String(s)
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('\"', '&quot;');
  const pad = (n) => String(n).padStart(2, '0');
  const shapes = {
    home: 'M3 10 12 3l9 7v9a2 2 0 0 1-2 2h-4v-7H9v7H5a2 2 0 0 1-2-2z',
    book: 'M12 6C9 3 5 4 2 4v15c3-1 7-1 10 1 3-2 7-2 10-1V4c-3 0-7-1-10 2v14',
    chat: 'M13 15H8l-5 3 1-5a6.5 6.5 0 0 1 5-10h3a6 6 0 0 1 1 12ZM10 18q2 2 6 1l5 2-1-4q3-4 0-7',
    review: 'M3 5v5h5M3 10a9 9 0 1 1 1 7m8-10v5l3 2',
    chart: 'M4 20v-7h3v7zm7 0V4h3v16zm7 0V9h3v11z',
    mark: 'M5 4q0-2 2-2h10q2 0 2 2v18l-7-4.8L5 22z',
    arrow: 'M3 12h17m-6-6 6 6-6 6',
    right: 'M9 6l6 6-6 6',
    back: 'M20 12H4l6-6m-6 6 6 6',
    switch: 'M3 8h17l-4-4m5 12H4l4 4',
    time: 'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 7v5l3 2',
    check: 'm4 12 5 5L20 6',
    headset: 'M3 15v-3a9 9 0 1 1 18 0v3m-18 0q0-2 2-2h3v8H6q-3 0-3-3zm18 0q0-2-2-2h-3v8h2q3 0 3-3z',
    repeat: 'M20 4v5h-5M4 20v-5h5m11-6a8.5 8.5 0 0 0-16-1m0 7a8.5 8.5 0 0 0 16 1',
    voice: 'M11 4 6 9H3v6h3l5 5zm4 5q3 3 0 6m3-10q7 7 0 14',
    stop: 'M6 6h12v12H6z',
    search: 'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0ZM16 16l5 5',
    fire: 'M13 2c2 6-3 6-1 10 2-1 3-3 4-5 4 4 6 8 2 12a8.2 8.2 0 0 1-12-1c-4-6 3-9 7-16Z',
    cup: 'M3 9h14v6a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5zm14 1h2a3 3 0 0 1 0 6h-2M6 3v2m4-2v2m4-2v2',
    case: 'M3 6h18v14H3zM9 6V3h6v3M3 11q9 5 18 0m-9 1v3',
    shirt: 'M8 3a4 4 0 0 0 8 0l6 4-3 5-2-1v10H7V11l-2 1-3-5z',
    download: 'M12 3v12m-4-4 4 4 4-4M4 19h16',
    upload: 'M12 16V4m-4 4 4-4 4 4M4 20h16',
    cards:
      'M8 4h10a2 2 0 0 1 2 2v10M6 8h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2zM9.5 16.5l2-5 2 5m-3.2-1.6h2.4',
    mic: 'M12 3a3 3 0 0 1 3 3v5a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3zM5 11a7 7 0 0 0 14 0M12 18v3M8 21h8',
  };
  function ico(n, size = 22) {
    return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" class="i-${n}"><path d="${shapes[n]}"/></svg>`;
  }
  const logo = `<svg viewBox="0 0 48 48" width="43" height="43" aria-hidden="true"><circle cx="24" cy="24" r="24" fill="#174e3e"/><g stroke="#fffbef" stroke-width="1.65" stroke-linecap="round" fill="none"><path d="M10 22q8 0 14 6 6-6 14-6v12q-8 0-14 4-6-4-14-4zM24 27v11M14 27q4 0 7 3m-7 1q4 0 7 3m13-7q-4 0-7 3m7 1q-4 0-7 3"/></g><path fill="#ecd7a0" d="M24 22Q18 16 24 8q6 8 0 14m-2 1q-8 0-9-9 8 1 9 9m4 0q8 0 9-9-8 1-9 9"/></svg>`;
  const tabs = [
    ['home', '今日'],
    ['book', '词句库'],
    ['chat', '情景对话'],
    ['cards', '单词卡'],
    ['review', '复习'],
    ['chart', '进度'],
  ];
  const titles = ['词汇与句型', '情景对话', '听力练习'];
  const steps = ['book', 'chat', 'headset'];
  let quote = 0,
    slow = false,
    playing = '',
    timer,
    filter = '全部',
    topic = 0,
    search = '',
    dialogZh = true,
    transcript = false,
    answer = -1,
    revealed = false;
  let browseTrack = REPORTING.includes(current()) ? 'reporting' : courseTrack(current()),
    listReturn = 'home',
    favoriteReturn = 'book',
    reviewFirst = '';
  let flashSession = null;
  let githubBusy = false,
    githubNotice = null,
    pendingGithubConnection = null,
    githubRestoreCandidate = null,
    githubUploadCandidate = null,
    githubPendingFocus = '',
    githubOpSeq = 0,
    githubRouteGen = 0,
    githubConfigDirty = false,
    githubTransientDirty = false;
  let updatePromptPending = false;
  let currentDay = Study.today(),
    cacheState = '检查中',
    lastRoute = '',
    parent = '',
    prevScroll = 0;
  let pendingSyncRender = false;
  const standalone = document.documentElement.hasAttribute('data-bundle');
  const route = () => location.hash.slice(1) || 'home';
  function toast(t) {
    const el = $('#notice');
    el.textContent = t;
    el.classList.add('visible');
    clearTimeout(timer);
    timer = setTimeout(() => el.classList.remove('visible'), 3100);
  }
  function btn(action, content, cls = '', label = '', pressed, disabled = false) {
    return `<button type="button" data-do="${esc(action)}" class="${cls}" ${pressed === undefined ? '' : `aria-pressed="${pressed}"`} ${label ? `aria-label="${esc(label)}" title="${esc(label)}"` : ''} ${disabled ? 'disabled' : ''}>${content}</button>`;
  }
  function link(to, content, cls = '', label = '') {
    return btn('go:' + to, content, cls, label);
  }
  function star(k) {
    const saved = Study.stars().includes(k);
    return btn(
      'star:' + k,
      ico('mark', 21),
      'icon save' + (saved ? ' saved' : ''),
      (saved ? '取消收藏' : '收藏词句') + '：' + find(k).row[0],
    );
  }
  function speak(t, cls = 'icon audio') {
    return btn('say:' + t, ico('voice'), cls, '朗读英文：' + t);
  }
  function speed() {
    return btn(
      'speed',
      slow ? '0.75×' : '1.0×',
      'speed',
      slow ? '当前慢速，切换到常速' : '当前常速，切换到慢速',
    );
  }
  function sound(t) {
    return `<div class="sound">${speak(t, 'icon audio round')}${speed()}</div>`;
  }
  function bar(tab) {
    const n = due().length,
      streak = Study.stats().streak;
    $('#bar').innerHTML =
      link(
        'home',
        `${logo}<span>${appName}<small>Owen English Kitchen · ${VERSION}</small></span>`,
        'brand',
        `${appName}首页`,
      ) +
      `<nav aria-label="主导航">${tabs.map(([p, t]) => link(p, ico(p) + `<span>${t}</span>` + (p === 'review' && n ? '<i></i>' : ''), p === tab ? 'active' : '', p === 'review' && n ? `复习，${n} 条到期` : '')).join('')}</nav>` +
      `<div class="utilities">${link('chart', ico('fire', 22) + streak + ' 天', 'streak', `连续学习 ${streak} 天`)}${link('favorites', ico('mark', 22), 'icon', '我的收藏')}</div>`;
    $('nav .active')?.setAttribute('aria-current', 'page');
  }
  function heading(title, sub = '', back = 'home') {
    return `<div class="heading">${back ? link(back, ico('back'), 'icon', '返回') : ''}<div><h1>${title}</h1>${sub ? `<p>${sub}</p>` : ''}</div></div>`;
  }
  const nextTask = (c) => [0, 1, 2].find((i) => !Study.done(c.id).includes(i));
  const outfits = OWEN.flatMap(([, names]) => names);
  function owen(pose = Study.look().pose, outfit = Study.look().outfit) {
    const [sheet] = OWEN[Math.floor(outfit / 2)];
    const id = 'OW-' + pad(outfit * 5 + pose + 1);
    return `<span class="owen" data-sheet="${sheet}" data-owen="${id}" aria-hidden="true" style="background-position:${pose * 25}% ${(outfit % 2) * 100}%"></span>`;
  }
  function wardrobe() {
    const look = Study.look(),
      poses = OWEN[Math.floor(look.outfit / 2)][2],
      panel = $('#wardrobe');
    const choices = (key, items) =>
      items
        .map((s, i) => btn(`${key}:${i}`, s, look[key] === i ? 'chosen' : '', '', look[key] === i))
        .join('');
    panel.innerHTML = `<div class="topline"><h2 id="styleTitle">${appName}<span class="sr"> · 更换装扮与姿势</span></h2>${btn('close', '×', 'icon', '关闭装扮')}</div><div class="model">${owen()}<small aria-live="polite">${outfits[look.outfit]} · ${poses[look.pose]}</small></div><fieldset><legend>装扮</legend><div class="outfits">${choices('outfit', outfits)}</div></fieldset><fieldset><legend>首页姿势</legend><div class="poses">${choices('pose', poses)}</div></fieldset><p>${Study.stats().persistent ? '已自动保存' : '仅本次有效'}，练习时姿势随进度变化。</p>${btn('close', '完成', 'primary')}`;
    if (!panel.hasAttribute('open')) {
      if (typeof panel.showModal === 'function') panel.showModal();
      else panel.setAttribute('open', '');
    }
  }
  function wardrobeOpen() {
    return !!$('#wardrobe')?.hasAttribute('open');
  }
  function flushPendingSync() {
    if (!pendingSyncRender) return;
    pendingSyncRender = false;
    render(true);
  }
  function closeWardrobe() {
    const panel = $('#wardrobe');
    if (!panel || !panel.hasAttribute('open')) return;
    if (typeof panel.close === 'function') panel.close();
    else {
      panel.removeAttribute('open');
      flushPendingSync();
      offerUpdate();
    }
  }
  function tracks(track, action = 'track') {
    const items = [
      ['business', '商务学习', 'case'],
      ['daily', '日常学习', 'cup'],
    ];
    return `<div class="tracks" role="group" aria-label="学习板块">${items.map(([k, s, icon]) => btn(`${action}:${k}`, ico(icon, 18) + s, track === k ? 'selected' : '', '', track === k)).join('')}</div>`;
  }
  function browseTracks(track) {
    const items = [
      ['business', '商务学习', 'case'],
      ['daily', '日常学习', 'cup'],
      ['reporting', '汇报专项', 'mic'],
    ];
    return `<div class="tracks browseTracks" role="group" aria-label="学习板块">${items.map(([k, s, icon]) => btn(`browse:${k}`, ico(icon, 18) + s, track === k ? 'selected' : '', '', track === k)).join('')}</div>`;
  }
  function coach(pose, message) {
    return `<div class="coach">${owen(pose)}<span>${message}</span></div>`;
  }
  function resetFilter() {
    topic = 0;
    search = '';
    filter = '全部';
  }
  function selectedList() {
    return browseGroup(browseTrack);
  }
  function nextCourse(c) {
    const list = groupFor(c),
      n = list.indexOf(c) + 1;
    return [...list.slice(n), ...list.slice(0, n - 1)].find((x) => nextTask(x) !== undefined);
  }
  function wave() {
    return `<div class="wave" aria-hidden="true">${[5, 9, 15, 8, 16, 24, 18, 8, 13, 6, 10, 16, 23, 31, 20, 26, 13, 8, 14, 22, 13, 9, 14, 21, 30, 24, 16, 22, 9, 14, 8, 17, 25, 19, 12, 7, 11, 17, 26, 19, 22, 13, 7, 12, 6, 10, 4].map((h) => `<b style="height:${h}px"></b>`).join('')}</div>`;
  }
  function cardPlan() {
    const track = courseTrack(current());
    if (!FC)
      return {
        keys: [],
        due: [],
        fresh: [],
        total: 0,
        newUsed: 0,
        newLimit: 10,
        newRemaining: 0,
        track,
      };
    return FC.plan(Study, courses, DAILY, {
      track,
      currentCourseId: current().id,
      limit: FC.NEW_LIMIT || 10,
    });
  }
  function announceFlash(text) {
    const el = $('#flashStatus');
    if (el) el.textContent = text;
  }
  function flashTag(key, s) {
    const entry = flashIndex.get(key);
    const c = entry ? catalog.get(entry.courseId) : null;
    if (!c) return '单词卡';
    const base = `${labelFor(c)}第 ${numberFor(c)} 课`;
    if (s.mode === 'practice') return base + ' · 自由练习';
    return base + ' · ' + (s.origins[key] === 'due' ? '待复习' : '新词');
  }
  function flashEntry() {
    const p = cardPlan();
    const ready = p.total > 0;
    // 今日可学新词取实际可选新词数（fresh），不是剩余额度；词库全部排期后不再显示额度。
    const newAvailable = p.fresh.length;
    const doneLead =
      p.newRemaining === 0 ? '今日单词卡已完成，明天再来' : '词库里的新词都已排入复习计划，暂无新词可学';
    return `<section class="panel flashEntry" aria-labelledby="flashEntryTitle">
  <div class="flashEntryMain"><span class="flashEmblem" aria-hidden="true">${ico('cards', 26)}</span><div><h2 id="flashEntryTitle">今日单词卡</h2><p>${ready ? '看英文先回想，再翻面确认' : doneLead}</p></div></div>
  <div class="flashEntryMeta"><span><strong>${p.due.length}</strong> 张待复习</span><span><strong>${newAvailable}</strong> 个新词可学</span></div>
  <div class="flashEntryActions">${ready ? btn('flash-start', '开始今日单词卡' + ico('arrow', 18), 'flashEntryStart') : link('cards', '查看今日单词卡', 'flashEntryStart')}${ready ? link('cards', '查看计划', 'flashEntryPlan') : ''}</div>
</section>`;
  }
  function cardsLanding() {
    const p = cardPlan();
    const c = current();
    const ready = p.total > 0;
    // 实际可选新词数（fresh）可能小于剩余额度：词库全部排期后不能把额度当成可学新词。
    const newAvailable = p.fresh.length;
    const doneTitle = p.newRemaining === 0 ? '今日已完成' : '暂无新词可学';
    const doneCopy =
      p.newRemaining === 0
        ? `今天的到期复习和 ${p.newLimit} 张新词卡都已完成，明天会自动安排新的新词。`
        : p.newUsed > 0
          ? '今天的到期复习和今日新词卡都已完成；词库中暂无未学新词可排，明天再来继续学习。'
          : '今天没有到期的复习；词库中的新词都已排入复习计划，暂无新词可学，到期后会出现在这里。';
    const free = ['business', 'daily']
      .map((track) => {
        const n = flashCount(track);
        return `<div class="flashFreeTrack"><span class="flashFreeIcon" aria-hidden="true">${ico(track === 'business' ? 'case' : 'cup', 22)}</span><div class="flashFreeText"><strong>${track === 'business' ? '商务' : '日常'}自由练习</strong><small>${n} 个单词</small></div>${btn('flash-practice:' + track, '开始练习', 'flashPracticeStart')}</div>`;
      })
      .join('');
    return (
      heading('单词卡', '看英文先回想，再翻面确认；会根据你的选择安排下次复习。', '') +
      `<section class="panel flashPlan" aria-labelledby="flashPlanTitle">
  <div class="flashPlanTop"><span class="flashEmblem" aria-hidden="true">${ico('cards', 28)}</span><div><h2 id="flashPlanTitle">今日单词卡</h2><p>${labelFor(c)}第 ${numberFor(c)} 课优先 · 先复习到期词，再学今日新词</p></div></div>
  <div class="flashStats">
    <div><strong>${p.due.length}</strong><small>待复习（张）</small></div>
    <div><strong>${newAvailable}</strong><small>今日新词剩余</small></div>
    <div><strong>${p.total}</strong><small>今日总数（张）</small></div>
  </div>
  <p class="flashNewNote">今日新词：上限 ${p.newLimit} 张 · 已用 ${p.newUsed} 张 · 剩余 ${newAvailable} 张${newAvailable < p.newRemaining ? '（词库暂无可排的未学新词）' : ''}。每天重新计算；完整学一轮建议预留 20–30 分钟。</p>
  ${
    ready
      ? btn('flash-start', '开始今日单词卡' + ico('arrow', 18), 'primary') +
        '<p class="flashModeNote">今日卡按评级同步复习安排：忘记的卡片本轮末尾再练，模糊缩短间隔，认识按计划前进。</p>'
      : `<div class="flashDoneNote" role="status"><strong>${doneTitle}</strong><p>${doneCopy}</p></div>${link('review', '去复习词句' + ico('arrow', 18), 'primary')}`
  }
</section>
<section class="panel flashFree" aria-labelledby="flashFreeTitle">
  <div class="sectionTitle"><h2 id="flashFreeTitle">自由练习</h2><span class="count">${flashCount('business') + flashCount('daily')} 个单词</span></div>
  <p class="flashFreeLead">自由练习不改变复习安排：不计入今日新词，也不调整任何单词的复习时间；成绩只在本轮统计。</p>
  <div class="flashFreeList">${free}</div>
</section>`
    );
  }
  function gradeButton(grade, label, hint) {
    return btn('flash-grade:' + grade, `<strong>${label}</strong><small>${hint}</small>`, 'grade grade-' + grade);
  }
  function flashSummary() {
    const s = flashSession;
    const daily = s.mode === 'daily';
    const p = daily ? cardPlan() : null;
    const persistent = Study.stats().persistent;
    const sync = daily
      ? `<p class="flashSync">${ico('check', 18)}<span>已同步复习计划${s.newLearned ? `：今日新学 ${s.newLearned} 张` : ''}${persistent ? '' : '（当前浏览器无法持久保存，关闭后会丢失）'}。</span></p>`
      : `<p class="flashSync flashSyncPractice">${ico('repeat', 18)}<span>自由练习不改变复习计划：今日新词计数与各词复习时间都保持不变。</span></p>`;
    const actions = [
      link('cards', '返回单词卡' + ico('arrow', 18), 'primary'),
      daily && p && p.total > 0 ? btn('flash-start', `再来一组（今日还有 ${p.total} 张）`, 'secondary') : '',
      !daily ? btn('flash-practice:' + s.track, '再来一组' + ico('repeat', 16), 'secondary') : '',
      btn('flash-practice:business', `商务自由加练 · ${flashCount('business')} 词`, 'secondary'),
      btn('flash-practice:daily', `日常自由加练 · ${flashCount('daily')} 词`, 'secondary'),
    ]
      .filter(Boolean)
      .join('');
    return `<section class="panel empty flashDone" tabindex="-1">
  <div class="flashDoneIcon" aria-hidden="true">${ico('cards', 36)}</div>
  <h2>本轮完成</h2>
  <p class="flashDoneSub">${daily ? '已按你的评级安排下次复习。' : '这组自由练习已完成，成绩只在本轮统计。'}</p>
  <div class="flashSummaryStats">
    <div><strong>${s.roundSize}</strong><small>本轮张数</small></div>
    <div><strong>${s.counts.again}</strong><small>忘记</small></div>
    <div><strong>${s.counts.hard}</strong><small>模糊</small></div>
    <div><strong>${s.counts.good}</strong><small>认识</small></div>
  </div>
  ${s.answered > s.roundSize ? `<p class="flashRepeats">忘记的卡片已放到本轮末尾重练，本轮共作答 ${s.answered} 次。</p>` : ''}
  ${sync}
  <div class="flashDoneActions">${actions}</div>
  <p class="flashDoneNote">${daily ? '自由加练属于自由练习，不改变复习计划。' : '自由练习不改变复习安排；今日单词卡可在“单词卡”页查看。'}</p>
</section>`;
  }
  function cardsSession() {
    const s = flashSession;
    if (!s) return cardsLanding();
    const daily = s.mode === 'daily';
    const title = daily ? '今日单词卡' : '自由练习';
    const sub = daily
      ? '先到期复习，再学今日新词；按评级安排下次复习。'
      : '自由练习不改变复习安排，成绩只在本轮统计。';
    const top = `<div class="heading">${btn('go:cards', ico('back'), 'icon', '返回单词卡')}<div><h1>${title}</h1><p>${sub}</p></div></div>`;
    if (!s.queue.length || s.finished) return top + flashSummary();
    const key = s.queue[0];
    const remaining = s.queue.length;
    const max = Math.max(1, s.answered + remaining);
    const pct = Math.round((s.answered / max) * 100);
    const entry = flashIndex.get(key);
    const old = entry ? null : find(key);
    const en = entry ? entry.en : old ? old.row[0] : '';
    const zh = entry ? entry.zh : old ? old.row[1] : '';
    const ex = entry ? entry.example : old ? old.row[2] : '';
    const tr = entry ? entry.translation : old ? old.row[3] : '';
    return (
      top +
      `<div class="track flashTrack" role="progressbar" aria-valuemin="0" aria-valuemax="${max}" aria-valuenow="${s.answered}" aria-valuetext="已回答 ${s.answered} 张，剩余 ${remaining} 张" aria-label="单词卡进度"><div><span style="width:${pct}%"></span></div><b class="flashCounter" aria-hidden="true">已回答 ${s.answered} / 剩余 ${remaining}</b></div>` +
      `<article class="flashCard${s.revealed ? ' revealed' : ''}" tabindex="-1" aria-labelledby="flashWord"${s.revealed ? ' aria-describedby="flashMeaning"' : ''}>
  <div class="flashCardTop"><span class="flashTag">${esc(flashTag(key, s))}</span>${daily ? '' : '<span class="flashMode">不改变计划</span>'}</div>
  <div class="flashFront">
    <h2 id="flashWord" class="flashWord" lang="en">${esc(en)}</h2>
    ${sound(en)}
    ${s.revealed ? '' : `<p class="flashHint">先想一想，再翻面</p>${btn('flash-show', '显示答案', 'primary flashShow')}`}
  </div>
  ${
    s.revealed
      ? `<div class="flashBack">
    <p class="flashMeaning" id="flashMeaning">${esc(zh)}</p>
    <div class="flashExample">
      <div class="flashExampleHead"><strong>例句</strong>${speak(ex, 'icon audio')}</div>
      <p lang="en">${esc(ex)}</p>
      <small>${esc(tr)}</small>
    </div>
    <div class="flashGradeHead"><strong>这次记得怎么样？</strong><small>选择后马上进入下一张</small></div>
    <div class="flashGrades" role="group" aria-label="选择记忆程度">
      ${gradeButton('again', '忘记', '本轮末尾再练')}
      ${gradeButton('hard', '模糊', '缩短下次间隔')}
      ${gradeButton('good', '认识', '按计划前进')}
    </div>
  </div>`
      : ''
  }
</article>
<p class="flashKeys">键盘：空格显示答案 · 1 忘记 · 2 模糊 · 3 认识（焦点不在按钮或输入框时）</p>`
    );
  }
  function revealFlash() {
    const s = flashSession;
    if (!s || s.finished || s.revealed || !s.queue.length) return;
    s.revealed = true;
    render(true);
    const card = $('.flashCard');
    if (card) card.focus({ preventScroll: true });
    const grades = $('.flashGrades');
    if (window.innerHeight < 600 && card && typeof card.scrollIntoView === 'function')
      card.scrollIntoView({ block: 'start' });
    else if (grades && typeof grades.scrollIntoView === 'function') grades.scrollIntoView({ block: 'nearest' });
    const entry = flashIndex.get(s.queue[0]);
    const zh = entry ? entry.zh : oldRow(s.queue[0])[1];
    announceFlash('已显示答案：' + zh + '。忘记按 1，模糊按 2，认识按 3。');
  }
  function oldRow(key) {
    const old = find(key);
    return old ? old.row : ['', '', '', ''];
  }
  function gradeFlash(grade) {
    const s = flashSession;
    if (!s || s.finished || !s.revealed || !s.queue.length || !FC) return;
    if (!['again', 'hard', 'good'].includes(grade)) return;
    const key = s.queue[0];
    if (s.mode === 'daily') {
      Study.sync();
      if (Study.scheduled(key) === null && Study.newCardCount() >= (FC.NEW_LIMIT || 10)) {
        s.queue = FC.advance(s.queue.slice(), key, 'good');
        s.roundSize = Math.max(0, s.roundSize - 1);
        if (s.origins) delete s.origins[key];
        s.revealed = false;
        Voice.stop();
        if (!s.queue.length) s.finished = true;
        render(true);
        const card = $('.flashCard');
        if (card) {
          card.focus({ preventScroll: true });
          if (typeof card.scrollIntoView === 'function') card.scrollIntoView({ block: 'nearest' });
        } else {
          const done = $('.flashDone');
          if (done) {
            done.focus({ preventScroll: true });
            window.scrollTo(0, 0);
          }
        }
        toast('今日新词额度已用完，已跳过未学新词；到期复习不受影响。');
        announceFlash(s.finished ? '本轮完成；今日新词额度已用完。' : '今日新词额度已用完，已跳过一张未学新词。');
        return;
      }
      const result = FC.answer(Study, key, grade);
      if (result && result.isNew) s.newLearned += 1;
    }
    s.counts[grade] += 1;
    s.answered += 1;
    Voice.stop();
    s.queue = FC.advance(s.queue.slice(), key, grade);
    s.revealed = false;
    if (!s.queue.length) s.finished = true;
    render(true);
    const card = $('.flashCard');
    if (card) {
      card.focus({ preventScroll: true });
      if (typeof card.scrollIntoView === 'function') card.scrollIntoView({ block: 'nearest' });
    } else {
      const done = $('.flashDone');
      if (done) {
        done.focus({ preventScroll: true });
        window.scrollTo(0, 0);
      }
    }
    if (s.finished) {
      announceFlash(
        s.mode === 'daily'
          ? `本轮完成，共 ${s.roundSize} 张，已同步复习计划。`
          : `自由练习完成，共 ${s.roundSize} 张，不改变复习计划。`,
      );
    } else {
      const next = flashIndex.get(s.queue[0]);
      const lead =
        grade === 'again'
          ? '已忘记，本轮末尾再练。'
          : grade === 'hard'
            ? '模糊，已缩短下次间隔。'
            : '认识，按计划前进。';
      announceFlash(lead + '下一张：' + (next ? next.en : ''));
    }
  }
  function startDaily() {
    if (!FC) {
      toast('单词卡暂不可用，请刷新页面后重试');
      return;
    }
    const p = cardPlan();
    if (!p.total) {
      toast('今天的单词卡已完成');
      go('cards');
      return;
    }
    const origins = {};
    p.due.forEach((k) => {
      origins[k] = 'due';
    });
    p.fresh.forEach((k) => {
      origins[k] = 'new';
    });
    flashSession = {
      mode: 'daily',
      track: p.track,
      queue: p.keys.slice(),
      origins,
      roundSize: p.keys.length,
      answered: 0,
      revealed: false,
      counts: { again: 0, hard: 0, good: 0 },
      newLearned: 0,
      finished: false,
    };
    announceFlash('');
    go('cards/session');
  }
  function startPractice(track) {
    if (!FC) {
      toast('单词卡暂不可用，请刷新页面后重试');
      return;
    }
    const keys = FC.practice(courses, DAILY, { track });
    if (!keys || !keys.length) {
      toast('暂时没有可练习的单词');
      return;
    }
    flashSession = {
      mode: 'practice',
      track,
      queue: keys.slice(),
      origins: {},
      roundSize: keys.length,
      answered: 0,
      revealed: false,
      counts: { again: 0, hard: 0, good: 0 },
      newLearned: 0,
      finished: false,
    };
    announceFlash('');
    go('cards/session');
  }
  function home() {
    const c = current(),
      done = Study.done(c.id),
      next = nextCourse(c);
    const last = Study.recent(c.id);
    const resume =
      last !== null && !done.includes(last)
        ? last
        : [0, 1].find((t) => !done.includes(t) && Study.position(c.id, t) > 0);
    const n = resume ?? nextTask(c);
    const started = done.length || resume !== undefined;
    const action =
      n !== undefined
        ? link(`practice/${c.id}/${n}`, (started ? '继续学习' : '开始学习') + ico('arrow', 20), 'cta')
        : next
          ? btn('choose:' + next.id, '下一课' + ico('arrow'), 'cta')
          : link('review', '开始复习' + ico('arrow'), 'cta');
    const q = byLesson(c.id)[c.words.length + (quote % c.phrases.length)];
    const notes = [
      `${c.words.length} 个词汇 · ${c.phrases.length} 个句型`,
      `${c.dialog.length} 句对话 · 角色跟读`,
      '听音选义 · 1 道题',
    ];
    return `<div class="shelf">${tracks(courseTrack(c))}${link('courses', ico('switch', 17) + '切换课程', 'switch')}</div>
    <section class="hero cover-${courseTrack(c)}">
    <div class="eyebrow">今日课程<span></span>LESSON ${numberFor(c)}</div>
    <div class="coverTitle"><h1>${c.title}</h1><div lang="en">${c.english}</div></div>
    <div class="begin">${action}<span title="核心任务约 6 分钟；单词卡与自由练习可按自己的节奏继续">${ico('time', 16)} 核心任务约 6 分钟</span></div>
    ${btn('wardrobe', owen() + `<span class="dress">${ico('shirt', 16)}装扮</span>`, 'buddy', `更换${appName}的装扮与姿势`)}
    </section><p class="studyPace">学习建议：核心单课约 6 分钟；加上单词卡和到期复习，建议每天预留 20–30 分钟。时间紧可先完成到期复习与核心课。</p>${flashEntry()}
 <div class="columns"><section><div class="sectionTitle"><h2>今日任务</h2><span class="count">${done.length} / 3 已完成</span></div>
 <div class="panel tasks">${titles.map((s, i) => link(`practice/${c.id}/${i}`, `<span class="tile t${i}">${ico(steps[i], 25)}</span><span class="desc"><strong>${s}</strong><small>${notes[i]}</small></span><span class="minutes">${done.includes(i) ? '<em>已完成</em>' : Study.position(c.id, i) ? '继续' : `${3 - i} 分钟`}</span>${ico(done.includes(i) ? 'check' : 'right', 19)}`, 'task')).join('')}</div></section>
 <section><div class="sectionTitle"><h2>每日一句</h2>${btn('rotate', ico('repeat', 16) + '换一句', 'textBtn')}</div>
 <article class="panel daily"><div class="quoteTop"><span aria-hidden="true">“</span>${star(q.key)}</div>
 <h3 lang="en">${q.row[0]}</h3><p>${q.row[1]}</p>
 <div class="player">${speak(q.row[0], 'icon round audio')}${wave()}${speed()}</div></article></section></div>`;
  }
  function list(mode) {
    const cols = selectedList();
    const picker = mode === 'courses';
    const sub = picker ? `${cols.length} 个主题 · 选一课作为今日课程` : '先听对方怎么说，再练习回应。';
    return (
      heading(picker ? '切换课程' : '情景对话', sub, picker ? listReturn : '') +
      browseTracks(browseTrack) +
      `<div class="panel rows">${cols
        .map((c) => {
          const info = picker ? c.english : c.scene;
          const done = Study.done(c.id);
          const suffix = picker
            ? Study.lesson() === c.id
              ? '当前课程'
              : `${done.length}/3`
            : done.includes(1)
              ? '已完成'
              : c.roles[0];
          return btn(
            picker ? 'choose:' + c.id : 'go:practice/' + c.id + '/1',
            `<span class="number">${numberFor(c)}</span><span class="desc"><strong>${c.title}</strong><small>${info}</small></span><span class="status">${suffix}</span>${ico('right', 17)}`,
            'row',
          );
        })
        .join('')}</div>`
    );
  }
  function cardBody(card, show = true) {
    const [en, zh, example, translation] = card.row;
    return `<div class="topline"><span>${labelFor(card.c)} · ${card.c.title} · ${card.type}</span>${star(card.key)}</div><h2 lang="en">${en}</h2>${sound(en)}${show ? `<p class="meaning">${zh}</p><div class="example"><strong>${translation ? '场景例句' : '使用提示'}</strong>${translation ? speak(example) : ''}<p ${translation ? 'lang="en"' : ''}>${example}</p>${translation ? `<small>${translation}</small>` : ''}</div>` : ''}`;
  }
  function library(favs) {
    const cols = favs ? courses : selectedList();
    const count = (key) => cols.reduce((sum, c) => sum + c[key].length, 0);
    return (
      heading(
        favs ? '我的收藏' : '词句库',
        favs
          ? '在词句旁点书签，就能在这里找到它。'
          : `${count('words')} 个词汇 · ${count('phrases')} 个实用句型`,
        favs ? favoriteReturn : '',
      ) +
      (favs ? '' : browseTracks(browseTrack)) +
      `<div class="filters"><label>${ico('search', 19)}<input id="search" type="search" placeholder="搜索中英文词句" aria-label="搜索中英文词句" value="${esc(search)}"></label><select aria-label="按主题筛选" id="topic"><option value="0">全部主题</option>${cols.map((c) => `<option value="${c.id}" ${topic === c.id ? 'selected' : ''}>${c.title}</option>`).join('')}</select></div>
 <div class="types">${['全部', '词汇', '句型'].map((t) => btn('filter:' + t, t, filter === t ? 'selected' : '')).join('')}${link(favs ? 'book' : 'favorites', ico(favs ? 'book' : 'mark', 17) + (favs ? '词句库' : '收藏'), 'textBtn')}</div><div id="results">${results(favs)}</div>`
    );
  }
  function results(favs) {
    const saved = Study.stars();
    const needle = search.trim().toLowerCase();
    const found = cards.filter(
      (x) =>
        (favs ? saved.includes(x.key) : browseGroup(browseTrack).includes(x.c)) &&
        (!topic || x.c.id === topic) &&
        (filter === '全部' || x.type === filter) &&
        x.text.includes(needle),
    );
    if (!found.length)
      return `<div class="panel empty">${favs && !saved.length ? '还没有收藏的词句。' + link('book', '浏览词句库', 'primary') : '没有匹配的词句。' + btn('clear', '清除筛选', 'secondary')}</div>`;
    return `<section class="panel rows">${found.map((x) => `<div class="row word">${link('detail/' + x.key, `<span lang="en">${x.row[0]}</span><small>${x.row[1]}</small>`, 'desc')}${speak(x.row[0])}${star(x.key)}</div>`).join('')}</section>`;
  }
  function detail(card) {
    const scheduled = Study.scheduled(card.key);
    const action =
      scheduled && scheduled > Study.today()
        ? `<p class="agenda">下次复习：${scheduled}</p>${link('review', '查看今日复习', 'primary')}`
        : btn('add:' + card.key, scheduled ? '前往复习' : '学习这条词句', 'primary');
    return (
      heading('词句详情', '', parent === 'favorites' ? 'favorites' : 'book') +
      `<article class="panel study">${cardBody(card)}${action}</article>`
    );
  }
  function practice(c, t) {
    const { len, idx } = taskPosition(c, t);
    const top = heading(
      titles[t],
      `${labelFor(c)}第 ${numberFor(c)} 课 · ${c.title}${courseTrack(c) === 'business' ? '（模拟）' : ''}`,
      parent === 'chat' ? 'chat' : 'home',
    );
    const foot = `<div class="actions">${idx ? btn('step:-1', '上一' + (t ? '句' : '条'), 'secondary') : ''}${btn('step:1', (idx === len - 1 ? '完成练习' : '下一' + (t ? '句' : '条')) + ico('arrow', 18), 'primary')}</div>`;
    const track = `<div class="track" role="progressbar" aria-valuemin="1" aria-valuemax="${len}" aria-valuenow="${idx + 1}" aria-label="第 ${idx + 1} 项，共 ${len} 项"><div><span style="width:${((idx + 1) * 100) / len}%"></span></div>${idx + 1} / ${len}</div>`;
    if (t === 0)
      return top + track + `<article class="panel study">${cardBody(byLesson(c.id)[idx])}${foot}</article>`;
    if (t === 1) {
      const [role, en, zh] = c.dialog[idx];
      return (
        top +
        track +
        `<article class="panel study"><div class="topline">${c.scene}${btn('translate', dialogZh ? '隐藏译文' : '显示译文', 'textBtn')}</div>
   ${idx ? `<div class="previous">${c.roles[1 - role]} · <span lang="en">${c.dialog[idx - 1][1]}</span>${speak(c.dialog[idx - 1][1])}</div>` : ''}
   <strong class="speaker">${owen(role ? 3 : 2)}${role ? c.roles[1] + ' · 轮到你跟读' : c.roles[0] + ' · 听对方说'}</strong><h2 lang="en">${en}</h2>${dialogZh ? `<p>${zh}</p>` : ''}${sound(en)}${foot}</article>`
      );
    }
    const q = c.quiz,
      correct = answer === q.answer;
    return (
      top +
      `<article class="panel study"><div class="topline">听录音，选择正确的回应或含义${btn('transcript', transcript ? '收起原文' : '查看原文', 'textBtn')}</div><div class="player">${speak(q.audio, 'icon round audio')}${wave()}${speed()}</div>
 ${transcript ? `<div class="example"><p lang="en">${q.audio}</p><small>${q.zh}</small></div>` : ''}<h2 class="quizQuestion">${q.q}</h2>
 ${q.options.map((a, i) => btn('answer:' + i, `<strong>${'ABC'[i]}</strong>${a}`, `option ${answer === i ? (correct ? 'correct' : 'wrong') : ''}`)).join('')}
 <div role="status" tabindex="-1">${correct ? coach(4, '回答正确！' + q.why) : answer !== -1 ? coach(2, '还不对，再听一次或查看原文。') : ''}</div>${correct ? btn('step:1', '完成练习' + ico('check', 18), 'primary') : ''}</article>`
    );
  }
  function finish(c, t) {
    const n = nextTask(c),
      next = nextCourse(c);
    return `<section class="panel empty"><div class="badge">${owen(n === undefined ? 4 : 1)}</div><h1>${n === undefined ? '本课已完成' : titles[t] + '已完成'}</h1><p>${c.title} · ${Study.done(c.id).length}/3 项任务</p>${Study.stats().streak >= 2 ? `<p>已连续学习 ${Study.stats().streak} 天！</p>` : ''}
 ${n !== undefined ? link(`practice/${c.id}/${n}`, '继续 · ' + titles[n], 'primary') : link('review', '复习词句', 'primary')}${n === undefined && next ? btn('choose:' + next.id, '下一课 · ' + next.title, 'secondary') : ''}${link('home', '返回今日', 'textBtn')}</section>`;
  }
  function review() {
    const queue = due().map(find);
    const first = queue.find((x) => x.key === reviewFirst) || queue[0];
    return (
      heading('复习', `今天还有 ${queue.length} 条待复习`, '') +
      (queue.length
        ? `<article class="panel study">${owen(revealed ? 3 : 2)}${cardBody(first, revealed)}${revealed ? `<div class="actions">${btn('rate:0', '再练', 'secondary')}${btn('rate:1', '记住了', 'primary')}</div>` : btn('show', '查看释义', 'primary')}</article>`
        : `<section class="panel empty">${ico('review', 36)}<h2>${Study.stats().learned ? '今天的复习已完成' : '还没有待复习的词句'}</h2><p>学过的词句会在这里出现。记住后，依次间隔 1、3、7、14、30 天再练。</p>${link('home', '去学今日课程', 'primary')}</section>`)
    );
  }
  function voiceState() {
    return Voice.offline()
      ? '已检测到本地英语语音'
      : Voice.available()
        ? '由系统提供，可能需联网'
        : '未检测到可用语音';
  }
  window.speechSynthesis?.addEventListener?.('voiceschanged', () => {
    if ($('#voiceState')) $('#voiceState').textContent = voiceState();
  });
  const safariOnly =
    /AppleWebKit\//.test(navigator.userAgent) &&
    !/Chrome|Chromium|Edg|OPR|Android/i.test(navigator.userAgent);
function backupMeta() {
  try {
    const data = JSON.parse(localStorage.getItem(BACKUP_META_KEY) || 'null');
    if (data && typeof data.at === 'string' && Number.isFinite(Date.parse(data.at))) return data;
  } catch (error) {}
  return null;
}
function lastBackupLabel() {
  const meta = backupMeta();
  return meta ? formatBackupTime(meta.at) : '尚未备份';
}
function formatBackupTime(iso) {
  if (typeof iso !== 'string' || !iso) return '';
  const date = new Date(iso);
  if (!Number.isFinite(date.getTime())) return '';
  return date.getFullYear() + '-' + pad(date.getMonth() + 1) + '-' + pad(date.getDate()) + ' ' + pad(date.getHours()) + ':' + pad(date.getMinutes());
}
function backupReminder() {
  const meta = backupMeta();
  const ageDays = meta ? (Date.now() - Date.parse(meta.at)) / 86400000 : Infinity;
  const cfg = githubConfig();
  if (cfg && BS && hasLearningData()) {
    const sync = githubSyncState(cfg);
    const baseline = sync.baselineFingerprint;
    const fp = githubFingerprint(githubLocalState());
    let show = false;
    if (baseline) show = !!fp && fp !== baseline;
    else {
      const last = githubValidTime(cfg.lastAt) ? Date.parse(cfg.lastAt) : NaN;
      show = !Number.isFinite(last) || (Date.now() - last) / 86400000 >= 7;
    }
    if (!show) return '';
    const lastLabel = formatBackupTime(cfg.lastAt) || lastBackupLabel();
    return '<section class="panel backupReminder" id="backupReminder" aria-labelledby="backupReminderTitle"><div><strong id="backupReminderTitle">本地有学习改动尚未上传到 GitHub</strong><p>本地有学习改动尚未上传到 GitHub（上次备份：' + esc(lastLabel) + '）。上传后 GitHub 上的备份会与本机学习记录保持一致。</p></div><div class="backupReminderActions">' + btn('github-reminder-backup', ico('upload', 18) + '上传到 GitHub', 'primary') + btn('export-backup', ico('download', 18) + '导出文件', 'secondary') + '</div></section>';
  }
  if (!hasLearningData() || ageDays < 7) return '';
  return '<section class="panel backupReminder" id="backupReminder" aria-labelledby="backupReminderTitle"><div><strong id="backupReminderTitle">给学习记录留一份备份</strong><p>学习记录只保存在这台设备的浏览器里。上次备份：' + lastBackupLabel() + '。建议每周导出一次，保存到网盘、电脑或 iCloud 等应用之外的位置。也可在下方使用 GitHub 私有仓库备份。</p></div>' + btn('export-backup', ico('download', 18) + '立即备份', 'primary') + '</section>';
}
function markBackupDone() {
  try { localStorage.setItem(BACKUP_META_KEY, JSON.stringify({ at: new Date().toISOString() })); } catch (error) {}
  const stamp = $('#backupLast');
  if (stamp) stamp.textContent = '上次备份：' + lastBackupLabel();
  const reminder = $('#backupReminder');
  if (reminder) reminder.remove();
}
  // ===== GitHub 单人备份：连接方向选择、恢复确认、上传保护与多标签同步 =====
  function githubTimeOrUnknown(iso) {
    return githubValidTime(iso) && formatBackupTime(iso) ? formatBackupTime(iso) : '未记录时间';
  }
  function githubValidTime(iso) {
    return typeof iso === 'string' && Number.isFinite(Date.parse(iso));
  }
  function githubTokenCheck(token) {
    try {
      if (BS && typeof BS.checkTokenExpiry === 'function') {
        const checked = BS.checkTokenExpiry(token);
        if (checked && typeof checked === 'object')
          return {
            known: !!checked.known,
            expMs: typeof checked.expMs === 'number' && Number.isFinite(checked.expMs) ? checked.expMs : null,
            daysLeft: typeof checked.daysLeft === 'number' && Number.isFinite(checked.daysLeft) ? checked.daysLeft : null,
            state: checked.state || 'unknown',
          };
      }
    } catch (error) {}
    return { known: false, expMs: null, daysLeft: null, state: 'unknown' };
  }
  function githubConfig() {
    try {
      const c = JSON.parse(localStorage.getItem(GITHUB_CFG_KEY) || 'null');
      if (
        c &&
        typeof c === 'object' &&
        typeof c.owner === 'string' &&
        /^[A-Za-z0-9-]+$/.test(c.owner) &&
        typeof c.repo === 'string' &&
        /^[A-Za-z0-9._-]+$/.test(c.repo) &&
        githubPathOk(c.path) &&
        typeof c.token === 'string' &&
        c.token.trim()
      ) {
        const cfg = { owner: c.owner, repo: c.repo, path: c.path, token: c.token };
        if (githubValidTime(c.lastAt)) cfg.lastAt = c.lastAt;
        let expMs =
          typeof c.tokenExpMs === 'number' && Number.isFinite(c.tokenExpMs) ? c.tokenExpMs : null;
        const checked = githubTokenCheck(c.token);
        if (checked.known && Number.isFinite(checked.expMs)) expMs = checked.expMs;
        cfg.tokenExpMs = expMs;
        return cfg;
      }
    } catch (error) {}
    return null;
  }
  function githubPathOk(path) {
    return (
      typeof path === 'string' &&
      path.length > 0 &&
      path.length <= 180 &&
      path.split('/').every((part) => part && part !== '.' && part !== '..' && /^[A-Za-z0-9._-]+$/.test(part))
    );
  }
  function saveGithubConfig(cfg) {
    try {
      const checked = githubTokenCheck(cfg.token);
      const stored = {
        owner: cfg.owner,
        repo: cfg.repo,
        path: cfg.path,
        token: cfg.token,
        tokenExpMs: checked.known && Number.isFinite(checked.expMs) ? checked.expMs : null,
      };
      if (githubValidTime(cfg.lastAt)) stored.lastAt = cfg.lastAt;
      localStorage.setItem(GITHUB_CFG_KEY, JSON.stringify(stored));
      return true;
    } catch (error) {
      return false;
    }
  }
  function githubScope(cfg) {
    return cfg.owner + '/' + cfg.repo + ':' + cfg.path;
  }
  function githubEmptySync(scope) {
    return {
      scope,
      baselineFingerprint: null,
      lastExportedAt: null,
      lastAt: null,
      lastSha: null,
      lastRestoreAt: null,
      lastRestoreExportedAt: null,
      lastRestoreSummary: null,
    };
  }
  function githubSyncState(cfg) {
    const scope = cfg ? githubScope(cfg) : '';
    const empty = githubEmptySync(scope);
    try {
      const raw = JSON.parse(localStorage.getItem(GITHUB_SYNC_KEY) || 'null');
      if (!raw || typeof raw !== 'object' || Array.isArray(raw) || raw.scope !== scope) return empty;
      const text = (value) => (typeof value === 'string' && value ? value : null);
      const summary =
        raw.lastRestoreSummary && typeof raw.lastRestoreSummary === 'object' && !Array.isArray(raw.lastRestoreSummary)
          ? raw.lastRestoreSummary
          : null;
      return {
        scope,
        baselineFingerprint: text(raw.baselineFingerprint),
        lastExportedAt: text(raw.lastExportedAt),
        lastAt: text(raw.lastAt),
        lastSha: text(raw.lastSha),
        lastRestoreAt: text(raw.lastRestoreAt),
        lastRestoreExportedAt: text(raw.lastRestoreExportedAt),
        lastRestoreSummary: summary,
      };
    } catch (error) {
      return empty;
    }
  }
  function saveGithubSyncState(state) {
    try {
      const scope = state && typeof state.scope === 'string' ? state.scope : '';
      const value = (v) => (typeof v === 'string' && v ? v : null);
      localStorage.setItem(
        GITHUB_SYNC_KEY,
        JSON.stringify({
          scope,
          baselineFingerprint: value(state.baselineFingerprint),
          lastExportedAt: value(state.lastExportedAt),
          lastAt: value(state.lastAt),
          lastSha: value(state.lastSha),
          lastRestoreAt: value(state.lastRestoreAt),
          lastRestoreExportedAt: value(state.lastRestoreExportedAt),
          lastRestoreSummary:
            state.lastRestoreSummary && typeof state.lastRestoreSummary === 'object' ? state.lastRestoreSummary : null,
        }),
      );
      return true;
    } catch (error) {
      return false;
    }
  }
  function githubMessage(text, kind = '', check = false) {
    githubNotice = text ? { text, kind, check: !!check } : null;
    const el = $('#githubStatus');
    if (el) {
      el.textContent = text;
      el.className = 'backupStatus' + (kind ? ' ' + kind : '');
    }
  }
  function githubApplyPendingFocus() {
    const selector = githubPendingFocus;
    githubPendingFocus = '';
    if (!selector) return;
    const target = $(selector);
    if (target && !target.disabled) target.focus({ preventScroll: true });
  }
  function githubSetBusy(on) {
    githubBusy = on;
    document.querySelectorAll('[data-do^="github-"]').forEach((button) => {
      button.disabled = on;
    });
    if (!on) {
      if (githubConfigDirty) {
        const stale = githubTransientDirty;
        githubConfigDirty = false;
        githubTransientDirty = false;
        if (stale) {
          pendingGithubConnection = null;
          githubRestoreCandidate = null;
          githubUploadCandidate = null;
        }
        if (wardrobeOpen()) pendingSyncRender = true;
        else render(true);
      }
      githubApplyPendingFocus();
    }
  }
  function ghBtn(action, content, cls = '', label = '') {
    return btn(action, content, cls, label, undefined, githubBusy);
  }
  function githubDefaultFields(cfg) {
    const source = pendingGithubConnection || cfg;
    return {
      repo: source ? source.owner + '/' + source.repo : GITHUB_OWNER + '/' + GITHUB_REPO,
      path: source ? source.path : GITHUB_PATH,
    };
  }
  function githubReadConfigInputs() {
    const cfg = githubConfig();
    const pending = pendingGithubConnection;
    const repoInput = document.getElementById('githubRepo');
    const tokenInput = document.getElementById('githubToken');
    const pathInput = document.getElementById('githubPath');
    const repoText = String(repoInput ? repoInput.value : '').trim();
    const token = String(tokenInput ? tokenInput.value : '').trim() || (cfg ? cfg.token : '') || (pending ? pending.token : '');
    const path = String(pathInput ? pathInput.value : '')
      .trim()
      .replace(/^\/+/, '');
    const match = repoText.match(/^([A-Za-z0-9-]+)\/([A-Za-z0-9._-]+)$/);
    if (!match) return { error: '仓库格式请填写 owner/repo，例如 ' + GITHUB_OWNER + '/' + GITHUB_REPO + '。' };
    if (!githubPathOk(path))
      return { error: '文件路径请使用字母、数字、点、下划线、短横线和斜杠，例如 backups/learning-progress.json。' };
    if (!token) return { error: '请填写 GitHub Fine-grained token。' };
    return { config: { owner: match[1], repo: match[2], path, token } };
  }
  function githubRepoEndpoint(cfg) {
    return (
      'https://api.github.com/repos/' + encodeURIComponent(cfg.owner) + '/' + encodeURIComponent(cfg.repo)
    );
  }
  function githubEndpoint(cfg) {
    return githubRepoEndpoint(cfg) + '/contents/' + cfg.path.split('/').map(encodeURIComponent).join('/');
  }
  async function githubRequest(cfg, options = {}) {
    if (typeof fetch !== 'function') throw new Error('当前浏览器无法连接 GitHub，请更新浏览器或改用文件备份。');
    const controller = typeof AbortController === 'function' ? new AbortController() : null;
    const timer = controller ? setTimeout(() => controller.abort(), 20000) : null;
    try {
      return await fetch(options.kind === 'repo' ? githubRepoEndpoint(cfg) : githubEndpoint(cfg), {
        method: options.method || 'GET',
        headers: {
          Accept: 'application/vnd.github+json',
          Authorization: 'Bearer ' + cfg.token,
          'X-GitHub-Api-Version': '2022-11-28',
          ...(options.body ? { 'Content-Type': 'application/json' } : {}),
        },
        body: options.body ? JSON.stringify(options.body) : undefined,
        cache: 'no-store',
        ...(controller ? { signal: controller.signal } : {}),
      });
    } catch (error) {
      if (error && error.name === 'AbortError') throw new Error('连接 GitHub 超时，请检查网络后重试。');
      throw new Error('无法连接 GitHub，请检查网络后重试。');
    } finally {
      if (timer) clearTimeout(timer);
    }
  }
  const GITHUB_CONFLICT_MESSAGE =
    'GitHub 上的备份在本次操作期间被更新。为避免覆盖，已停止本次上传，未重试；请重新检查后再操作。';
  function githubHttpMessage(status, action, hadSha = false) {
    if (status === 401) return 'GitHub 令牌无效或已过期，请更新令牌后重试。';
    if (status === 403)
      return 'GitHub 拒绝访问：请确认令牌有该私有仓库 Contents 的 Read and write 权限。';
    if (status === 404)
      return action === '恢复'
        ? 'GitHub 备份仓库中还没有找到备份文件，请先点“备份到 GitHub”。'
        : '找不到备份仓库或没有访问权限，请检查仓库名称和令牌权限。';
    if (status === 409 || (status === 422 && hadSha)) return GITHUB_CONFLICT_MESSAGE;
    if (status === 422) return 'GitHub 无法写入备份：请确认仓库不是空的，且已在默认分支创建 README。';
    if (status === 413) return '备份内容超过 GitHub 单个文件限制。';
    if (status === 429) return 'GitHub 请求过于频繁，请稍后再试。';
    return 'GitHub ' + action + '失败（HTTP ' + status + '），请检查网络和仓库权限后重试。';
  }
  function utf8ToBase64(text) {
    const bytes = new TextEncoder().encode(text);
    let binary = '';
    const chunk = 0x8000;
    for (let i = 0; i < bytes.length; i += chunk) {
      binary += String.fromCharCode(...bytes.subarray(i, i + chunk));
    }
    return btoa(binary);
  }
  function base64ToUtf8(value) {
    const binary = atob(String(value).replace(/\s+/g, ''));
    const bytes = Uint8Array.from(binary, (char) => char.charCodeAt(0));
    return new TextDecoder().decode(bytes);
  }
  function githubLocalState() {
    try {
      if (typeof Study.sync === 'function') Study.sync();
      if (typeof Study.exportBackup !== 'function') return null;
      const backup = Study.exportBackup();
      return backup && backup.state ? backup.state : null;
    } catch (error) {
      return null;
    }
  }
  function githubFingerprint(state) {
    if (!BS || !state) return '';
    try {
      return BS.fingerprint(state);
    } catch (error) {
      return '';
    }
  }
  function githubSummarize(state) {
    if (!BS || !state) return null;
    try {
      return BS.summarizeState(state);
    } catch (error) {
      return null;
    }
  }
  function githubSummaryLine(summary) {
    const s = summary || {};
    const n = (v) => (typeof v === 'number' && Number.isFinite(v) ? v : 0);
    return (
      '已学词句 ' +
      n(s.learned) +
      ' · 完成任务 ' +
      n(s.doneTasks) +
      ' · 完成课程 ' +
      n(s.completedLessons) +
      ' · 累计复习 ' +
      n(s.reviews) +
      ' 次 · 收藏 ' +
      n(s.stars)
    );
  }
  function githubReasonsText(reasons) {
    if (!Array.isArray(reasons)) return '';
    return reasons
      .filter((item) => typeof item === 'string' && item.trim())
      .map((item) => {
        const text = item.trim();
        return /[。！？；]$/.test(text) ? text : text + '。';
      })
      .join('');
  }
  function githubNewerLabel(comparison) {
    const newer = comparison && comparison.newer;
    if (newer === 'local') return '本地较新';
    if (newer === 'remote') return '云端备份较新';
    if (newer === 'same') return '内容一致';
    return '无法确认哪一边更新';
  }
  function githubTokenDisplay(cfg) {
    const checked = githubTokenCheck(cfg.token);
    let expMs = checked.known && Number.isFinite(checked.expMs) ? checked.expMs : null;
    if (expMs === null && typeof cfg.tokenExpMs === 'number' && Number.isFinite(cfg.tokenExpMs))
      expMs = cfg.tokenExpMs;
    if (expMs === null)
      return {
        cls: '',
        text: '当前令牌未标注到期时间（例如无到期日令牌），请以 GitHub 设置为准。',
      };
    const daysLeft = Math.floor((expMs - Date.now()) / 86400000);
    const date = formatBackupTime(new Date(expMs).toISOString()).slice(0, 10);
    if (expMs <= Date.now()) return { cls: 'error', text: '令牌已过期（到期日：' + date + '）' };
    if (daysLeft <= 7)
      return { cls: 'warn', text: '令牌将在 ' + Math.max(0, daysLeft) + ' 天内到期（到期日：' + date + '）' };
    return { cls: 'ok', text: '令牌有效期至 ' + date };
  }
  function githubSyncBadge(cfg) {
    const sync = githubSyncState(cfg);
    if (!sync.baselineFingerprint)
      return { sync, cls: 'neutral', text: '已连接配置，尚未确认本地与云端是否一致' };
    const fp = githubFingerprint(githubLocalState());
    if (!fp) return { sync, cls: 'neutral', text: '已连接配置，尚未确认本地与云端是否一致' };
    if (fp === sync.baselineFingerprint)
      return { sync, cls: 'ok', text: '本地与云端一致（与上次上传/恢复内容相同）' };
    return {
      sync,
      cls: 'warn',
      text: '本地有改动，尚未上传到 GitHub（自上次上传或恢复后本地学习记录有变化）',
    };
  }
  function githubCompareLocalRemote(localState, remoteInfo, cfgLike) {
    if (!BS || !localState || !remoteInfo || !remoteInfo.envelope) return null;
    let sync = null;
    try {
      if (cfgLike && cfgLike.owner && cfgLike.repo && cfgLike.path) sync = githubSyncState(cfgLike);
    } catch (error) {}
    const baseline = sync ? sync.baselineFingerprint : null;
    const fp = githubFingerprint(localState);
    const localIsBaseline = baseline !== null && fp === baseline;
    try {
      return BS.compareStates(localState, remoteInfo.envelope.state, {
        localIsBaseline,
        localExportedAt: (sync && (sync.lastExportedAt || sync.lastAt)) || '',
        remoteExportedAt: remoteInfo.exportedAt || '',
      });
    } catch (error) {
      return null;
    }
  }
  function githubCompareRows(localSummary, remoteSummary, localTime, remoteTime) {
    const ls = localSummary || {};
    const rs = remoteSummary || {};
    const n = (v) => (typeof v === 'number' && Number.isFinite(v) ? v : 0);
    const row = (label, a, b, head) =>
      '<div class="githubCompareRow' + (head ? ' head' : '') + '"><span>' +
      label +
      '</span><span>' +
      a +
      '</span><span>' +
      b +
      '</span></div>';
    const rows = [
      row('', '本地', 'GitHub 云端', true),
      row('导出时间', esc(githubTimeOrUnknown(localTime)), esc(githubTimeOrUnknown(remoteTime))),
      row('已学词句', n(ls.learned), n(rs.learned)),
      row('完成任务', n(ls.doneTasks), n(rs.doneTasks)),
      row('完成课程', n(ls.completedLessons), n(rs.completedLessons)),
      row('复习次数', n(ls.reviews), n(rs.reviews)),
      row('收藏', n(ls.stars), n(rs.stars)),
    ];
    return '<div class="githubCompare" role="group" aria-label="本地与云端备份对比">' + rows.join('') + '</div>';
  }
  function githubCompareAddendum(comparison, localState, cfgLike) {
    if (!comparison) return '';
    let baseline = null;
    try {
      if (cfgLike && cfgLike.owner && cfgLike.repo && cfgLike.path) baseline = githubSyncState(cfgLike).baselineFingerprint;
    } catch (error) {}
    const fp = githubFingerprint(localState);
    const localIsBaseline = baseline !== null && fp === baseline;
    const parts = [];
    if (comparison.equal) {
      parts.push('本地与云端内容完全一致，无需恢复。');
      return parts.join('');
    }
    const diff = comparison.timeDiffMinutes;
    if (typeof diff === 'number' && Number.isFinite(diff) && Math.abs(diff) >= 1) {
      const mins = Math.round(Math.abs(diff) * 10) / 10;
      if (localIsBaseline)
        parts.push('云端备份与上次同步的内容不同；本地自上次同步后未改动（时间差约 ' + mins + ' 分钟），建议以云端为准。');
      else if (comparison.newer === 'remote' && diff > 0)
        parts.push('云端备份导出时间比本地同步基准晚约 ' + mins + ' 分钟（云端更新）。');
      else if (comparison.newer === 'local' && diff < 0)
        parts.push('本地同步基准时间比云端备份晚约 ' + mins + ' 分钟（云端备份较旧）。');
      else
        parts.push('双方时间记录相差约 ' + mins + ' 分钟，但仅凭时间无法确认哪份内容更新，请核对上方规模。');
    }
    if (localIsBaseline) parts.push('本地自上次同步后未改动。');
    else if (baseline === null || fp !== baseline)
      parts.push('本地自上次备份后有修改，覆盖会丢失这些本地改动。');
    return parts.join('');
  }
  async function githubReadRemote(cfg, options = {}) {
    if (!BS) throw new Error('备份同步模块尚未加载，请刷新页面后重试。');
    const res = await githubRequest(cfg);
    if (res.status === 404)
      return { exists: false, sha: '', envelope: null, fingerprint: '', summary: null, exportedAt: '', text: '' };
    if (!res.ok) throw new Error(githubHttpMessage(res.status, options.action || '读取备份'));
    let info;
    try {
      info = await res.json();
    } catch (error) {
      throw new Error('GitHub 返回的备份内容无法读取，请稍后重试。');
    }
    if (!info || typeof info.content !== 'string' || !info.content)
      throw new Error('GitHub 返回的备份缺少文件内容，请稍后重试。');
    if (typeof info.size === 'number' && info.size > 1024 * 1024)
      throw new Error('GitHub 上的备份文件超过 1MB，无法恢复。');
    if (typeof info.sha !== 'string' || !info.sha)
      throw new Error('GitHub 返回的备份信息缺少版本号，请稍后重试。');
    let text;
    try {
      text = base64ToUtf8(info.content);
    } catch (error) {
      throw new Error('GitHub 返回的备份内容无法解码，请稍后重试。');
    }
    const parsed = BS.parseEnvelope(text);
    if (!parsed || !parsed.ok) {
      const reason = parsed && parsed.error ? parsed.error : '无法识别备份格式';
      if (options.forUpload)
        throw new Error('远端文件无法识别，为避免误覆盖已停止上传（' + reason + '）。');
      throw new Error('远端文件不是有效的本应用备份（' + reason + '），为避免误覆盖已停止。');
    }
    const exportedAt = parsed.envelope && typeof parsed.envelope.exportedAt === 'string' ? parsed.envelope.exportedAt : '';
    return {
      exists: true,
      sha: info.sha,
      envelope: parsed.envelope,
      fingerprint: parsed.fingerprint,
      summary: parsed.summary || githubSummarize(parsed.envelope.state),
      exportedAt,
      text,
    };
  }
  async function githubPutRemote(cfg, sha) {
    if (!BS) throw new Error('备份同步模块尚未加载，请刷新页面后重试。');
    if (typeof Study.exportBackup !== 'function')
      throw new Error('当前版本暂不支持备份学习记录，请刷新页面后再试。');
    try {
      if (typeof Study.sync === 'function') Study.sync();
    } catch (error) {}
    const exported = Study.exportBackup();
    const fp = BS.fingerprint(exported.state);
    const content = JSON.stringify(exported, null, 2);
    const putRes = await githubRequest(cfg, {
      method: 'PUT',
      body: {
        message: 'Backup learning progress ' + Study.today(),
        content: utf8ToBase64(content),
        ...(sha ? { sha } : {}),
      },
    });
    if (!putRes.ok) throw new Error(githubHttpMessage(putRes.status, '上传备份', !!sha));
    let resultSha = sha || '';
    try {
      const json = await putRes.json();
      if (json && json.content && typeof json.content.sha === 'string' && json.content.sha)
        resultSha = json.content.sha;
    } catch (error) {}
    return { fp, sha: resultSha, exportedAt: exported.exportedAt };
  }
  function githubRemoteInput(remote) {
    return remote && remote.exists
      ? {
          fingerprint: remote.fingerprint,
          summary: remote.summary,
          exportedAt: remote.exportedAt,
          state: remote.envelope ? remote.envelope.state : undefined,
        }
      : null;
  }
  // 同步方向与比较结果不保存为快照：渲染面板和执行动作前都按当前本地状态实时计算。
  function githubPendingSnapshot() {
    const pending = pendingGithubConnection;
    if (!pending) return null;
    const cfgLike = { owner: pending.owner, repo: pending.repo, path: pending.path, token: pending.token };
    const localState = githubLocalState();
    if (!BS || !localState) return { cfgLike, localState, classification: null, comparison: null };
    const classification = BS.classifyConnection(
      localState,
      githubRemoteInput(pending.remoteInfo),
      hasLearningData(),
    );
    const comparison = pending.remoteInfo
      ? githubCompareLocalRemote(localState, pending.remoteInfo, cfgLike)
      : null;
    return { cfgLike, localState, classification, comparison };
  }
  function githubBeginOp() {
    githubOpSeq += 1;
    return { seq: githubOpSeq, route: route(), gen: githubRouteGen };
  }
  function githubOpAlive(op) {
    return (
      !!op &&
      op.seq === githubOpSeq &&
      op.route === 'chart' &&
      op.gen === githubRouteGen &&
      route() === 'chart'
    );
  }
  function githubCheckDoneMessage(direction) {
    if (direction === 'empty-remote')
      return '连接检查完成：GitHub 上还没有备份文件，请确认是否上传本地进度作为初始备份。';
    if (direction === 'local-empty-remote-has-data')
      return '连接检查完成：云端有备份，当前浏览器还没有学习数据，请确认是否从 GitHub 恢复。';
    if (direction === 'identical') return '连接检查完成：本地与 GitHub 上的备份内容一致。';
    return '连接检查完成：本地与 GitHub 上的备份不一致，请选择同步方向。';
  }
  function githubDirectionChangedMessage() {
    return '本地或云端的备份状态已变化，已按最新状态更新同步方向，请重新确认。';
  }
  async function githubCheckConnection() {
    if (githubBusy) return;
    const read = githubReadConfigInputs();
    if (read.error) {
      githubMessage(read.error, 'error');
      return;
    }
    if (!BS) {
      githubMessage('备份同步模块尚未加载，请刷新页面后重试。', 'error');
      return;
    }
    const op = githubBeginOp();
    githubSetBusy(true);
    githubMessage('正在检查 GitHub 连接与远端备份…');
    pendingGithubConnection = null;
    githubRestoreCandidate = null;
    githubUploadCandidate = null;
    try {
      const cfg = read.config;
      const metaRes = await githubRequest(cfg, { kind: 'repo' });
      if (!githubOpAlive(op)) return;
      if (!metaRes.ok) {
        if (metaRes.status === 401) throw new Error('GitHub 令牌无效或已过期，请更新令牌后重试。');
        if (metaRes.status === 403)
          throw new Error('GitHub 拒绝访问：请确认令牌有该私有仓库 Contents 的 Read and write 权限。');
        if (metaRes.status === 404)
          throw new Error('找不到备份仓库或没有访问权限，请检查仓库名称和令牌权限。');
        throw new Error(githubHttpMessage(metaRes.status, '检查仓库'));
      }
      let meta = null;
      try {
        meta = await metaRes.json();
      } catch (error) {}
      if (!githubOpAlive(op)) return;
      const isPublic = !!meta && meta.private === false;
      const remote = await githubReadRemote(cfg);
      if (!githubOpAlive(op)) return;
      const localState = githubLocalState();
      if (!localState) throw new Error('无法读取本地学习记录，请刷新页面后重试。');
      // 只保存本次输入与远端信息；分类/比较结论由 githubPendingSnapshot() 实时计算。
      pendingGithubConnection = {
        owner: cfg.owner,
        repo: cfg.repo,
        path: cfg.path,
        token: cfg.token,
        remoteInfo: remote.exists ? remote : null,
        publicRepo: isPublic,
      };
      const snapshot = githubPendingSnapshot();
      const direction =
        snapshot && snapshot.classification ? snapshot.classification.direction : 'both-have-data';
      githubMessage(githubCheckDoneMessage(direction), '', true);
      githubPendingFocus = '#githubConnectChoice .githubChoiceActions button.primary';
      render(true);
    } catch (error) {
      if (githubOpAlive(op)) {
        githubMessage(
          error && error.message ? error.message : '检查 GitHub 连接失败，请检查网络、仓库和令牌后重试。',
          'error',
        );
      }
    } finally {
      githubSetBusy(false);
    }
  }
  function githubConnectChoice() {
    const pending = pendingGithubConnection;
    if (!pending) return '';
    const snapshot = githubPendingSnapshot() || { classification: {}, comparison: null, localState: null };
    const classification = snapshot.classification || {};
    const direction = classification.direction || 'both-have-data';
    const remote = pending.remoteInfo;
    const localState = snapshot.localState;
    const localSummary = githubSummarize(localState) || classification.summaryLocal || {};
    const remoteSummary = remote && (remote.summary || githubSummarize(remote.envelope && remote.envelope.state));
    const comparison = remote ? snapshot.comparison : null;
    const warning = pending.publicRepo
      ? '<p class="githubWarn" id="githubPublicRepo">当前是公开仓库：备份文件可能被他人查看，建议改用私有仓库，仍可继续连接。</p>'
      : '';
    const actions = (items) => '<div class="githubChoiceActions">' + items.join('') + '</div>';
    let body = '';
    let buttons = '';
    if (direction === 'empty-remote') {
      body =
        '<p>GitHub 上还没有备份文件。确认后将本地当前进度上传，建立初始备份（已学词句 ' +
        (localSummary.learned || 0) +
        '、完成任务 ' +
        (localSummary.doneTasks || 0) +
        '）。</p>';
      buttons = actions([
        ghBtn('github-connect-upload', '确认上传本地进度作为初始备份', 'primary'),
        ghBtn('github-connect-cancel', '取消', 'secondary'),
      ]);
    } else if (direction === 'local-empty-remote-has-data') {
      body =
        '<p>云端导出时间：' +
        esc(githubTimeOrUnknown(remote && remote.exportedAt)) +
        '。云端规模：' +
        esc(githubSummaryLine(remoteSummary)) +
        '。</p><p>当前浏览器还没有学习数据，建议先从 GitHub 恢复这份备份，避免用空记录覆盖云端。</p>';
      buttons = actions([
        ghBtn('github-connect-restore', '从 GitHub 恢复这份备份', 'primary'),
        ghBtn('github-connect-upload-force', '仍用本地空状态覆盖云端', 'secondary githubDanger'),
      ]);
    } else if (direction === 'identical') {
      body = '<p>本地与 GitHub 上的备份内容完全一致，无需覆盖或下载。</p>';
      buttons = actions([
        ghBtn('github-connect-save-only', '完成连接（保持现有进度）', 'primary'),
        ghBtn('github-connect-cancel', '取消', 'secondary'),
      ]);
    } else {
      const cmp = comparison || {};
      const verdict =
        '对比结论：' +
        githubNewerLabel(cmp) +
        '。' +
        githubReasonsText(cmp.reasons);
      body =
        '<p>本地与 GitHub 上的备份内容不一致。请选择同步方向。不会默认上传覆盖云端。</p>' +
        githubCompareRows(
          localSummary,
          remoteSummary || cmp.summaryRemote,
          (cmp.localExportedAt || ''),
          (remote && remote.exportedAt) || cmp.remoteExportedAt || '',
        ) +
        '<p class="githubCompareVerdict" id="githubConnectVerdict">' +
        esc(verdict) +
        '</p>';
      buttons = actions([
        ghBtn('github-connect-restore', '从 GitHub 恢复（用云端覆盖本地）', 'primary'),
        ghBtn('github-connect-upload-force', '用本地进度覆盖 GitHub', 'secondary githubDanger'),
        ghBtn('github-connect-cancel', '取消', 'secondary'),
      ]);
    }
    return (
      '<section id="githubConnectChoice" class="githubChoice" role="region" aria-label="选择连接同步方向">' +
      '<h4>选择同步方向</h4>' +
      warning +
      body +
      buttons +
      '</section>'
    );
  }
  async function githubConnectUpload(force) {
    if (githubBusy) return;
    const pending = pendingGithubConnection;
    if (!pending) return;
    if (!BS) {
      githubMessage('备份同步模块尚未加载，请刷新页面后重试。', 'error');
      return;
    }
    const snapshot = githubPendingSnapshot() || {};
    const direction = snapshot.classification ? snapshot.classification.direction : 'both-have-data';
    const remote = pending.remoteInfo;
    if (!force && direction !== 'empty-remote') {
      githubMessage(githubDirectionChangedMessage(), '');
      githubPendingFocus = '#githubConnectChoice .githubChoiceActions button.primary';
      render(true);
      githubApplyPendingFocus();
      return;
    }
    if (force && remote && remote.exists) {
      const localSum = githubSummarize(githubLocalState());
      const remoteSum = remote.summary || githubSummarize(remote.envelope && remote.envelope.state);
      const lead =
        direction === 'local-empty-remote-has-data'
          ? '当前浏览器还没有学习数据，仍要覆盖 GitHub 上的备份吗？\n'
          : '确定用本地进度覆盖 GitHub 上的备份吗？\n';
      const message =
        lead +
        '云端导出时间：' +
        githubTimeOrUnknown(remote.exportedAt) +
        '\n本地规模：' +
        githubSummaryLine(localSum) +
        '\n云端规模：' +
        githubSummaryLine(remoteSum) +
        '\n覆盖后云端原内容只能通过历史记录找回。';
      if (!window.confirm(message)) return;
    }
    githubSetBusy(true);
    githubMessage('正在上传到 GitHub…');
    try {
      const sha = remote && remote.exists ? remote.sha : '';
      const put = await githubPutRemote(
        { owner: pending.owner, repo: pending.repo, path: pending.path, token: pending.token },
        sha,
      );
      const now = new Date().toISOString();
      const cfg = {
        owner: pending.owner,
        repo: pending.repo,
        path: pending.path,
        token: pending.token,
        lastAt: now,
      };
      const saved = saveGithubConfig(cfg);
      const prev = githubSyncState(cfg);
      saveGithubSyncState({
        ...prev,
        scope: githubScope(cfg),
        baselineFingerprint: put.fp,
        lastExportedAt: put.exportedAt || now,
        lastAt: now,
        lastSha: put.sha || sha || '',
      });
      markBackupDone();
      pendingGithubConnection = null;
      githubRestoreCandidate = null;
      githubUploadCandidate = null;
      render(true);
      githubMessage(
        saved
          ? '已连接 GitHub 并上传当前学习记录。'
          : '已上传当前学习记录，但当前浏览器无法保存连接设置，刷新后需要重新输入令牌。',
        saved ? 'ok' : '',
      );
      githubPendingFocus = saved ? '[data-do="github-backup"]' : '';
    } catch (error) {
      githubMessage(
        error && error.message ? error.message : '上传到 GitHub 失败，请稍后重试。',
        'error',
      );
    } finally {
      githubSetBusy(false);
    }
  }
  function githubConnectRestore() {
    if (githubBusy) return;
    const pending = pendingGithubConnection;
    if (!pending || !pending.remoteInfo) return;
    if (!BS) {
      githubMessage('备份同步模块尚未加载，请刷新页面后重试。', 'error');
      return;
    }
    // 点击时重新按当前本地状态判定方向：本地已有数据时绝不按旧的 local-empty 直接覆盖。
    const snapshot = githubPendingSnapshot() || {};
    const direction = snapshot.classification ? snapshot.classification.direction : 'both-have-data';
    const cfgLike =
      snapshot.cfgLike || { owner: pending.owner, repo: pending.repo, path: pending.path, token: pending.token };
    if (direction === 'local-empty-remote-has-data') {
      githubSetBusy(true);
      githubMessage('正在从 GitHub 恢复学习记录…');
      try {
        githubApplyRestore(pending.remoteInfo, cfgLike, true);
      } catch (error) {
        githubMessage(
          error && error.message ? error.message : '从 GitHub 恢复失败，请稍后重试。当前学习记录没有变化。',
          'error',
        );
      } finally {
        githubSetBusy(false);
      }
      return;
    }
    if (direction !== 'both-have-data') {
      githubMessage(githubDirectionChangedMessage(), '');
      githubPendingFocus = '#githubConnectChoice .githubChoiceActions button.primary';
      render(true);
      githubApplyPendingFocus();
      return;
    }
    githubRestoreCandidate = {
      remoteInfo: pending.remoteInfo,
      comparison: snapshot.comparison,
      fromConnect: true,
    };
    githubMessage('已读取 GitHub 上的备份，请确认是否用云端备份覆盖本地。', '');
    githubPendingFocus = '#githubRestoreConfirm [data-do="github-restore-confirm-yes"]';
    render(true);
    githubApplyPendingFocus();
  }
  function githubConnectSaveOnly() {
    if (githubBusy) return;
    const pending = pendingGithubConnection;
    if (!pending || !pending.remoteInfo) return;
    if (!BS) {
      githubMessage('备份同步模块尚未加载，请刷新页面后重试。', 'error');
      return;
    }
    const snapshot = githubPendingSnapshot() || {};
    const direction = snapshot.classification ? snapshot.classification.direction : 'both-have-data';
    if (direction !== 'identical') {
      githubMessage(githubDirectionChangedMessage(), '');
      githubPendingFocus = '#githubConnectChoice .githubChoiceActions button.primary';
      render(true);
      githubApplyPendingFocus();
      return;
    }
    const remote = pending.remoteInfo;
    githubSetBusy(true);
    try {
      const now = new Date().toISOString();
      const lastAt = githubValidTime(remote.exportedAt) ? remote.exportedAt : now;
      const cfg = {
        owner: pending.owner,
        repo: pending.repo,
        path: pending.path,
        token: pending.token,
        lastAt,
      };
      const saved = saveGithubConfig(cfg);
      if (!saved) {
        githubMessage('无法在当前浏览器保存 GitHub 连接设置，请检查存储权限后再试。', 'error');
        return;
      }
      const prev = githubSyncState(cfg);
      saveGithubSyncState({
        ...prev,
        scope: githubScope(cfg),
        baselineFingerprint: remote.fingerprint,
        lastExportedAt: githubValidTime(remote.exportedAt) ? remote.exportedAt : lastAt,
        lastAt,
        lastSha: remote.sha || '',
      });
      markBackupDone();
      pendingGithubConnection = null;
      githubUploadCandidate = null;
      githubRestoreCandidate = null;
      render(true);
      githubMessage('已连接 GitHub，本地与云端内容一致。', 'ok');
      githubPendingFocus = '[data-do="github-backup"]';
    } finally {
      githubSetBusy(false);
    }
  }
  function githubCancelConnect() {
    if (githubBusy) return;
    pendingGithubConnection = null;
    githubRestoreCandidate = null;
    githubMessage('已取消，连接设置未更改。', '');
    render(true);
  }
  function githubApplyRestore(remoteInfo, cfg, fromConnect) {
    if (!BS) {
      githubMessage('备份同步模块尚未加载，请刷新页面后重试。', 'error');
      return false;
    }
    if (!remoteInfo || !remoteInfo.envelope) {
      githubMessage('GitHub 上的备份内容无法读取，请稍后重试。', 'error');
      return false;
    }
    if (typeof Study.importBackup !== 'function') {
      githubMessage('当前版本暂不支持恢复学习记录，请刷新页面后再试。当前学习记录没有变化。', 'error');
      return false;
    }
    const text = typeof remoteInfo.text === 'string' ? remoteInfo.text : JSON.stringify(remoteInfo.envelope);
    let result;
    try {
      result = Study.importBackup(text);
    } catch (error) {
      result = { ok: false, error: '备份数据无法读取' };
    }
    if (!result || !result.ok) {
      githubMessage(
        '无法恢复 GitHub 上的备份：' +
          ((result && result.error) || '文件内容无法读取') +
          '。当前学习记录没有变化。',
        'error',
      );
      return false;
    }
    const restoredState = githubLocalState();
    const restoredFp = githubFingerprint(restoredState);
    const restoredSummary = githubSummarize(restoredState);
    const now = new Date().toISOString();
    const remoteAt = githubValidTime(remoteInfo.exportedAt) ? remoteInfo.exportedAt : '';
    const cfgSaved = {
      owner: cfg.owner,
      repo: cfg.repo,
      path: cfg.path,
      token: cfg.token,
      lastAt: remoteAt || (githubValidTime(cfg.lastAt) ? cfg.lastAt : now),
    };
    const saved = saveGithubConfig(cfgSaved);
    saveGithubSyncState({
      scope: githubScope(cfgSaved),
      baselineFingerprint: restoredFp,
      lastExportedAt: remoteAt || now,
      lastAt: remoteAt || now,
      lastSha: remoteInfo.sha || '',
      lastRestoreAt: now,
      lastRestoreExportedAt: remoteAt,
      lastRestoreSummary: restoredSummary || null,
    });
    markBackupDone();
    githubRestoreCandidate = null;
    githubUploadCandidate = null;
    if (fromConnect) pendingGithubConnection = null;
    render(true);
    backupMessage(
      '已恢复备份中的学习记录，并保存到当前浏览器。',
      'ok',
    );
    const matchesRemote = restoredFp === remoteInfo.fingerprint;
    githubMessage(
      saved
        ? matchesRemote
          ? '已从 GitHub 恢复学习记录。本地与当前读取的云端备份一致；未改动云端文件。'
          : '已从 GitHub 恢复学习记录（已按规则清理异常字段），本地内容与当前读取的云端原文件略有差异；未改动云端文件。'
        : '已从 GitHub 恢复学习记录，但当前浏览器无法保存连接设置。本地与当前读取的云端备份一致；未改动云端文件。',
      'ok',
    );
    githubPendingFocus = '[data-do="github-backup"]';
    return true;
  }
  async function githubRestoreBackup() {
    if (githubBusy) return;
    const cfg = githubConfig();
    if (!cfg) {
      githubMessage('请先连接 GitHub 私有仓库。', 'error');
      return;
    }
    if (!BS) {
      githubMessage('备份同步模块尚未加载，请刷新页面后重试。', 'error');
      return;
    }
    const op = githubBeginOp();
    githubSetBusy(true);
    githubMessage('正在从 GitHub 读取备份…');
    githubRestoreCandidate = null;
    githubUploadCandidate = null;
    try {
      const remote = await githubReadRemote(cfg, { action: '恢复' });
      if (!githubOpAlive(op)) return;
      if (!remote.exists)
        throw new Error('GitHub 备份仓库中还没有找到备份文件，请先点“备份到 GitHub”。');
      const localState = githubLocalState();
      const comparison = githubCompareLocalRemote(localState, remote, cfg);
      githubRestoreCandidate = { remoteInfo: remote, comparison, fromConnect: false };
      githubMessage('已读取 GitHub 上的备份，请确认是否用云端备份覆盖本地。', '');
      githubPendingFocus = '#githubRestoreConfirm [data-do="github-restore-confirm-yes"]';
      render(true);
    } catch (error) {
      if (githubOpAlive(op)) {
        githubMessage(
          error && error.message ? error.message : '从 GitHub 恢复失败，请稍后重试。当前学习记录没有变化。',
          'error',
        );
      }
    } finally {
      githubSetBusy(false);
    }
  }
  async function githubRestoreConfirmYes() {
    if (githubBusy) return;
    const candidate = githubRestoreCandidate;
    if (!candidate) return;
    let cfg = null;
    let fromConnect = candidate.fromConnect === true;
    if (fromConnect) {
      const pending = pendingGithubConnection;
      if (!pending) {
        githubRestoreCandidate = null;
        render(true);
        return;
      }
      cfg = { owner: pending.owner, repo: pending.repo, path: pending.path, token: pending.token };
    } else {
      cfg = githubConfig();
      if (!cfg) {
        githubMessage('请先连接 GitHub 私有仓库。', 'error');
        githubRestoreCandidate = null;
        render(true);
        return;
      }
    }
    githubSetBusy(true);
    githubMessage('正在从 GitHub 恢复学习记录…');
    try {
      githubApplyRestore(candidate.remoteInfo, cfg, fromConnect);
    } catch (error) {
      githubMessage(
        error && error.message ? error.message : '从 GitHub 恢复失败，请稍后重试。当前学习记录没有变化。',
        'error',
      );
    } finally {
      githubSetBusy(false);
    }
  }
  function githubCancelRestore() {
    if (githubBusy) return;
    githubRestoreCandidate = null;
    githubMessage('已取消从 GitHub 恢复，当前学习记录保持不变。', '');
    render(true);
  }
  function githubCandidateCfg() {
    const candidate = githubRestoreCandidate;
    if (!candidate) return null;
    if (candidate.fromConnect) {
      const pending = pendingGithubConnection;
      return pending ? { owner: pending.owner, repo: pending.repo, path: pending.path, token: pending.token } : null;
    }
    return githubConfig();
  }
  function githubRestoreConfirm() {
    const candidate = githubRestoreCandidate;
    if (!candidate || !candidate.remoteInfo || !candidate.remoteInfo.envelope) return '';
    const cfgLike = githubCandidateCfg();
    if (!cfgLike) return '';
    const remote = candidate.remoteInfo;
    const localState = githubLocalState();
    const localSum = githubSummarize(localState) || {};
    const remoteSum = remote.summary || githubSummarize(remote.envelope.state) || {};
    const comparison = githubCompareLocalRemote(localState, remote, cfgLike) || candidate.comparison || {};
    const reasons = githubReasonsText(comparison.reasons);
    const addendum = githubCompareAddendum(comparison, localState, cfgLike);
    return (
      '<section id="githubRestoreConfirm" class="githubConfirm" role="region" aria-label="确认从 GitHub 恢复">' +
      '<h4>确认从 GitHub 恢复（将覆盖本地学习记录）</h4>' +
      '<p class="githubMeta">云端导出时间：' +
      esc(githubTimeOrUnknown(remote.exportedAt)) +
      '</p>' +
      '<p class="githubMeta">云端规模：' +
      esc(githubSummaryLine(remoteSum)) +
      '</p>' +
      '<p class="githubMeta">本地当前规模：' +
      esc(githubSummaryLine(localSum)) +
      '</p>' +
      githubCompareRows(localSum, remoteSum, comparison.localExportedAt || '', remote.exportedAt || '') +
      '<p class="githubCompareVerdict" id="githubCompareVerdict">' +
      esc(reasons + addendum) +
      '</p>' +
      '<div class="githubConfirmActions">' +
      ghBtn('github-restore-confirm-yes', '确认用云端备份覆盖本地', 'primary') +
      ghBtn('github-restore-confirm-no', '取消恢复', 'secondary') +
      '</div>' +
      '</section>'
    );
  }
  function githubUploadConfirm() {
    const candidate = githubUploadCandidate;
    if (!candidate || !candidate.remoteInfo) return '';
    const cfg = githubConfig();
    if (!cfg) return '';
    const remote = candidate.remoteInfo;
    const localState = githubLocalState();
    const localSum = githubSummarize(localState) || (candidate.comparison && candidate.comparison.summaryLocal) || {};
    const remoteSum = remote.summary || (candidate.comparison && candidate.comparison.summaryRemote) || {};
    const sync = githubSyncState(cfg);
    const localBaselineAt = sync.lastExportedAt || sync.lastAt || '';
    // 面板打开期间本地状态可能变化（同页学习/导入、其他标签页）：每次渲染都按当前状态重算原因与对比。
    const localFp = githubFingerprint(localState);
    const baseline = sync.baselineFingerprint;
    const localUnchanged = baseline !== null && localFp === baseline;
    let reasonKind = candidate.reasonKind || 'unknown-base';
    let comparison = candidate.comparison || null;
    if (BS && localState && remote.envelope) {
      reasonKind = baseline === null ? 'unknown-base' : localUnchanged ? 'remote-newer' : 'both-changed';
      comparison = BS.compareStates(localState, remote.envelope.state, {
        localIsBaseline: localUnchanged,
        localExportedAt: sync.lastExportedAt || sync.lastAt || '',
        remoteExportedAt: remote.exportedAt || '',
      });
    }
    const reason =
      reasonKind === 'remote-newer'
        ? '本地自上次同步后没有新变化，而 GitHub 上的备份与上次同步时不同。直接用本地覆盖可能丢失云端较新的内容，建议先「从 GitHub 恢复」。'
        : '无法确认本地比 GitHub 上的备份更新（或云端在上次同步后也有变化）。为避免把较旧/回退的状态推回云端，请先确认。';
    return (
      '<section id="githubUploadConfirm" class="githubConfirm" role="region" aria-label="上传前确认">' +
      '<h4>上传前确认：本地与 GitHub 备份不一致</h4>' +
      '<p class="githubMeta">本地同步基准时间：' +
      esc(githubTimeOrUnknown(localBaselineAt)) +
      '</p>' +
      '<p class="githubMeta">云端导出时间：' +
      esc(githubTimeOrUnknown(remote.exportedAt)) +
      '</p>' +
      githubCompareRows(localSum, remoteSum, localBaselineAt, remote.exportedAt || '') +
      '<p class="githubCompareVerdict" id="githubUploadVerdict">' +
      esc(reason + githubReasonsText(comparison && comparison.reasons)) +
      '</p>' +
      '<div class="githubConfirmActions">' +
      ghBtn('github-upload-cancel', '取消上传', 'primary') +
      ghBtn('github-upload-force-yes', '确认仍用本地覆盖 GitHub', 'secondary githubDanger') +
      '</div>' +
      '</section>'
    );
  }
  async function githubBackupNow() {
    if (githubBusy) return;
    const cfg = githubConfig();
    if (!cfg) {
      githubMessage('请先连接 GitHub 私有仓库。', 'error');
      return;
    }
    if (!BS) {
      githubMessage('备份同步模块尚未加载，请刷新页面后重试。', 'error');
      return;
    }
    const op = githubBeginOp();
    githubSetBusy(true);
    githubMessage('正在备份到 GitHub…');
    githubUploadCandidate = null;
    githubRestoreCandidate = null;
    let uploadStarted = false;
    try {
      const remote = await githubReadRemote(cfg, { forUpload: true });
      // 读取期间离开了进度页：丢弃这次异步结果，不写候选，避免回到进度页凭空弹出确认面板。
      if (!githubOpAlive(op)) return;
      const localState = githubLocalState();
      if (!localState) throw new Error('无法读取本地学习记录，请刷新页面后重试。');
      const localFp = BS.fingerprint(localState);
      const sync = githubSyncState(cfg);
      if (!remote.exists) {
        uploadStarted = true;
        await githubCommitUpload(cfg, '', true);
        return;
      }
      if (remote.fingerprint === localFp) {
        saveGithubSyncState({
          ...sync,
          scope: githubScope(cfg),
          baselineFingerprint: localFp,
          lastExportedAt: remote.exportedAt || sync.lastExportedAt || sync.lastAt || '',
          lastSha: remote.sha || sync.lastSha || '',
        });
        render(true);
        githubMessage('本地与 GitHub 上的备份内容一致，无需重复上传。', 'ok');
        return;
      }
      const baseline = sync.baselineFingerprint;
      const localUnchanged = baseline !== null && localFp === baseline;
      const remoteUnchanged = baseline !== null && remote.fingerprint === baseline;
      if (baseline !== null && remoteUnchanged && !localUnchanged) {
        uploadStarted = true;
        await githubCommitUpload(cfg, remote.sha, false);
        return;
      }
      const reasonKind =
        baseline === null ? 'unknown-base' : localUnchanged ? 'remote-newer' : 'both-changed';
      const comparison = BS.compareStates(localState, remote.envelope.state, {
        localIsBaseline: localUnchanged,
        localExportedAt: sync.lastExportedAt || sync.lastAt || '',
        remoteExportedAt: remote.exportedAt || '',
      });
      githubUploadCandidate = { remoteInfo: remote, reasonKind, comparison };
      githubMessage('检测到本地与 GitHub 备份不一致，请确认是否仍用本地覆盖云端。', '');
      githubPendingFocus = '#githubUploadConfirm [data-do="github-upload-cancel"]';
      render(true);
    } catch (error) {
      if (uploadStarted || githubOpAlive(op)) {
        githubMessage(
          error && error.message ? error.message : 'GitHub 备份失败，请稍后重试。当前学习记录没有变化。',
          'error',
        );
      }
    } finally {
      githubSetBusy(false);
    }
  }
  async function githubCommitUpload(cfg, sha, initial) {
    const put = await githubPutRemote(cfg, sha);
    const now = new Date().toISOString();
    const prev = githubSyncState(cfg);
    const saved = saveGithubConfig({ ...cfg, lastAt: now });
    saveGithubSyncState({
      ...prev,
      scope: githubScope(cfg),
      baselineFingerprint: put.fp,
      lastExportedAt: put.exportedAt || now,
      lastAt: now,
      lastSha: put.sha || sha || '',
    });
    markBackupDone();
    githubUploadCandidate = null;
    githubRestoreCandidate = null;
    render(true);
    const label = formatBackupTime(now);
    githubMessage(
      saved
        ? '已备份到 GitHub（' + label + '）。' + (initial ? '本地与云端一致。' : '')
        : '已备份到 GitHub，但当前浏览器无法保存连接设置。',
      saved ? 'ok' : '',
    );
    githubPendingFocus = '[data-do="github-backup"]';
  }
  async function githubUploadForceYes() {
    if (githubBusy) return;
    const candidate = githubUploadCandidate;
    const cfg = githubConfig();
    if (!cfg || !candidate || !candidate.remoteInfo) return;
    if (!BS) {
      githubMessage('备份同步模块尚未加载，请刷新页面后重试。', 'error');
      return;
    }
    githubSetBusy(true);
    githubMessage('正在上传到 GitHub…');
    try {
      const latest = await githubReadRemote(cfg, { forUpload: true });
      if (!latest.exists || latest.sha !== candidate.remoteInfo.sha)
        throw new Error(GITHUB_CONFLICT_MESSAGE);
      await githubCommitUpload(cfg, latest.sha, false);
    } catch (error) {
      githubMessage(
        error && error.message ? error.message : '上传到 GitHub 失败，请稍后重试。',
        'error',
      );
    } finally {
      githubSetBusy(false);
    }
  }
  function githubCancelUpload() {
    if (githubBusy) return;
    githubUploadCandidate = null;
    githubMessage('已取消上传，GitHub 上的备份未改动。', '');
    render(true);
  }
  function githubDisconnect() {
    if (githubBusy) return;
    if (
      !window.confirm(
        '确定断开 GitHub 备份并清除当前浏览器保存的令牌吗？\n远端仓库中的备份不会被删除。注意：断开只会移除本机保存的令牌，不会吊销 GitHub 上的令牌本身；如需令牌失效，请在 GitHub 的 Fine-grained tokens 设置中撤销（Revoke）。',
      )
    )
      return;
    const cfg = githubConfig();
    const scope = cfg ? githubScope(cfg) : null;
    let removed = true;
    try {
      localStorage.removeItem(GITHUB_CFG_KEY);
    } catch (error) {
      removed = false;
    }
    try {
      const raw = JSON.parse(localStorage.getItem(GITHUB_SYNC_KEY) || 'null');
      if (raw && raw.scope === scope) localStorage.removeItem(GITHUB_SYNC_KEY);
    } catch (error) {}
    pendingGithubConnection = null;
    githubRestoreCandidate = null;
    githubUploadCandidate = null;
    githubMessage(
      removed
        ? '已断开 GitHub，并清除当前浏览器中的令牌；仓库里的备份仍然保留。GitHub 上的令牌未吊销。'
        : '无法清除当前浏览器中的令牌，请检查浏览器存储权限。',
      removed ? '' : 'error',
    );
    render(true);
    const target = $('.githubSetup summary');
    if (target) target.focus({ preventScroll: true });
  }
  function githubSetup(cfg) {
    const fields = githubDefaultFields(cfg);
    const pending = pendingGithubConnection;
    const open = !!pending || !!(githubRestoreCandidate && githubRestoreCandidate.fromConnect);
    const placeholder = cfg
      ? '留空则沿用当前令牌'
      : pending
        ? '留空沿用刚才输入的令牌'
        : '粘贴 Fine-grained token';
    return '<details class="githubSetup"' + (open ? ' open' : '') + '><summary>' + (cfg ? '更换仓库或令牌' : '连接 GitHub 私有仓库') + '</summary>' +
      '<div class="githubForm">' +
      '<p class="githubNote">备份只包含学习进度，不含账号、密码或设备信息。建议使用专用私有仓库；令牌只保存在当前浏览器，直接发送到 api.github.com，不写入学习备份。</p>' +
      '<ol class="githubSteps">' +
      '<li>打开 <a href="https://github.com/settings/personal-access-tokens/new" target="_blank" rel="noopener">GitHub 新建 Fine-grained token</a>（手机也可在浏览器登录 GitHub）。</li>' +
      '<li>Repository access 选 <strong>Only select repositories</strong>，只勾选你的私有备份仓库（默认是 ' + esc(fields.repo) + '）。</li>' +
      '<li>Repository permissions 中把 <strong>Contents</strong> 设为 <strong>Read and write</strong>，其他权限保持 No access。</li>' +
      '<li>生成并复制令牌，粘贴到下面。令牌通常只显示一次。</li>' +
      '</ol>' +
      '<label for="githubRepo">备份仓库（owner/repo）</label>' +
      '<input id="githubRepo" type="text" value="' + esc(fields.repo) + '" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false">' +
      '<label for="githubToken">Fine-grained token</label>' +
      '<input id="githubToken" type="password" value="" placeholder="' + esc(placeholder) + '" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false">' +
      '<label for="githubPath">仓库内文件路径</label>' +
      '<input id="githubPath" type="text" value="' + esc(fields.path) + '" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false">' +
      '<div class="githubFormActions">' +
      ghBtn(
        'github-check-connection',
        ico('upload', 18) + (cfg ? '检查连接并更新设置' : '检查连接并选择同步方向'),
        'primary',
      ) +
      '</div>' +
      (cfg ? '<div class="githubDisconnect">' + ghBtn('github-disconnect', '断开 GitHub 并清除本机令牌', 'textBtn') + '</div>' : '') +
      '</div></details>';
  }
  function githubPanel() {
    const cfg = githubConfig();
    // 连接检查的 live 文案随当前同步方向实时更新，避免本地状态变化后仍播报旧方向。
    let noticeText = githubNotice ? githubNotice.text : '';
    if (githubNotice && githubNotice.check && pendingGithubConnection) {
      const snapshot = githubPendingSnapshot();
      const direction =
        snapshot && snapshot.classification ? snapshot.classification.direction : 'both-have-data';
      noticeText = githubCheckDoneMessage(direction);
    }
    const notice = githubNotice
      ? '<p id="githubStatus" class="backupStatus' + (githubNotice.kind ? ' ' + githubNotice.kind : '') + '" role="status" aria-live="polite">' + esc(noticeText) + '</p>'
      : '<p id="githubStatus" class="backupStatus" role="status" aria-live="polite"></p>';
    let connected = '';
    if (cfg) {
      const badge = githubSyncBadge(cfg);
      const sync = badge.sync;
      const token = githubTokenDisplay(cfg);
      const lastLabel = githubValidTime(cfg.lastAt) && formatBackupTime(cfg.lastAt) ? formatBackupTime(cfg.lastAt) : '尚未备份';
      const restoreInfo = sync.lastRestoreAt
        ? '<p class="githubMeta" id="githubRestoreInfo">上次从 GitHub 恢复：' +
          esc(githubTimeOrUnknown(sync.lastRestoreAt)) +
          '（恢复的是云端 ' +
          esc(githubTimeOrUnknown(sync.lastRestoreExportedAt)) +
          ' 的备份）</p>'
        : '';
      connected =
        '<p class="githubWhere">已连接：<strong>' +
        esc(cfg.owner + '/' + cfg.repo) +
        '</strong> · <code>' +
        esc(cfg.path) +
        '</code></p>' +
        '<p class="githubMeta" id="githubLast">上次 GitHub 备份：' +
        esc(lastLabel) +
        '</p>' +
        '<p id="githubSyncState" class="githubSyncState ' +
        badge.cls +
        '">' +
        esc(badge.text) +
        '</p>' +
        restoreInfo +
        '<p class="githubMeta' +
        (token.cls ? ' ' + token.cls : '') +
        '" id="githubTokenExpiry">' +
        esc(token.text) +
        '</p>' +
        '<div class="backupActions" role="group" aria-label="GitHub 备份与恢复">' +
        ghBtn('github-backup', ico('upload', 18) + '备份到 GitHub', 'secondary') +
        ghBtn('github-restore', ico('download', 18) + '从 GitHub 恢复', 'secondary') +
        '</div>';
    }
    let sections = '';
    if (pendingGithubConnection) sections += githubConnectChoice();
    if (githubRestoreCandidate && githubCandidateCfg()) sections += githubRestoreConfirm();
    if (cfg && githubUploadCandidate) sections += githubUploadConfirm();
    return (
      '<section class="githubBox" aria-labelledby="githubTitle">' +
      '<h3 id="githubTitle">GitHub 备份 <small>' +
      (cfg ? '已配置' : '可选') +
      '</small></h3>' +
      '<p class="githubDesc">把学习记录保存到一个私有 GitHub 仓库；不包含账号、密码或设备信息，也不跨设备自动同步。</p>' +
      connected +
      sections +
      githubSetup(cfg) +
      notice +
      '</section>'
    );
  }
  function backupMessage(text, kind = '') {
    const el = $('#backupStatus');
    if (!el) {
      toast(text);
      return;
    }
    el.textContent = text;
    el.className = 'backupStatus' + (kind ? ' ' + kind : '');
  }
  function hasLearningData() {
    if (typeof Study.sync === 'function') Study.sync();
    const s = Study.stats(),
      look = Study.look(),
      stars = typeof Study.stars === 'function' ? Study.stars() : [];
    if (s.learned > 0 || s.reviews > 0 || s.days.length > 0 || stars.length > 0 || look.outfit !== 0 || look.pose !== 1)
      return true;
    try {
      const state = Study.exportBackup().state;
      return (
        Object.keys(state.done || {}).length > 0 ||
        Object.keys(state.positions || {}).length > 0 ||
        state.group !== 'business' ||
        state.lesson !== 1 ||
        state.lessons.business !== 1 ||
        state.lessons.daily !== 13 ||
        ['business', 'daily'].some((g) => state.manualOn && state.manualOn[g])
      );
    } catch (error) {
      return false;
    }
  }
  function exportBackupFile() {
    if (typeof Study.exportBackup !== 'function') {
      backupMessage('当前版本暂不支持备份学习记录，请刷新页面后再试。', 'error');
      return;
    }
    const filename = `${appName}-学习记录-${Study.today()}.json`;
    let url = '';
    try {
      const text = JSON.stringify(Study.exportBackup(), null, 2);
      if (
        typeof Blob !== 'function' ||
        typeof URL === 'undefined' ||
        typeof URL.createObjectURL !== 'function' ||
        !('download' in document.createElement('a'))
      ) {
        backupMessage(
          '当前浏览器不支持直接下载备份文件。学习记录没有被改动，请换用新版 Chrome、Edge 或 Safari 再试。',
          'error',
        );
        return;
      }
      url = URL.createObjectURL(new Blob([text], { type: 'application/json;charset=utf-8' }));
      const link = document.createElement('a');
      link.href = url;
      link.download = filename;
      link.rel = 'noopener';
      link.style.display = 'none';
      document.body.appendChild(link);
      link.click();
      link.remove();
      markBackupDone();
    } catch (error) {
      if (url) URL.revokeObjectURL(url);
      backupMessage('备份文件未能下载。学习记录没有被改动，请检查下载权限后再试。', 'error');
      return;
    }
    setTimeout(() => URL.revokeObjectURL(url), 1200);
    backupMessage(
      safariOnly
        ? `已生成备份文件「${filename}」。如果浏览器没有开始下载，请检查下载权限，或换用 Chrome / Edge 再试；学习记录不会被改动。`
        : `已生成备份文件「${filename}」，请在浏览器下载中查收。`,
      safariOnly ? '' : 'ok',
    );
  }
  function readBackupFile(file) {
    if (typeof file.text === 'function') return file.text();
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result));
      reader.onerror = () => reject(reader.error || new Error('read'));
      reader.readAsText(file);
    });
  }
  function validateBackupText(raw) {
    const text = String(raw ?? '').replace(/^\uFEFF/, '');
    let data;
    try {
      data = JSON.parse(text);
    } catch (error) {
      return { error: '这份备份文件不是有效的 JSON，无法恢复。当前学习记录没有变化，请重新导出备份后再试。' };
    }
    if (
      !data ||
      typeof data !== 'object' ||
      Array.isArray(data) ||
      data.format !== 'owen-study-backup' ||
      data.version !== 1 ||
      !data.state ||
      typeof data.state !== 'object' ||
      Array.isArray(data.state)
    )
      return { error: '这份文件不是本应用的学习记录备份，无法恢复。当前学习记录没有变化。' };
    return { text, data };
  }
  async function importBackupFile(input) {
    const file = input.files && input.files[0];
    if (!file) return;
    try {
      if (file.size > 1024 * 1024) {
        backupMessage('备份文件不能超过 1MB，请选择本应用导出的 JSON 文件。当前学习记录没有变化。', 'error');
        return;
      }
      let text;
      try {
        text = await readBackupFile(file);
      } catch (error) {
        backupMessage('读取备份文件失败，请重试。当前学习记录没有变化。', 'error');
        return;
      }
      const checked = validateBackupText(text);
      if (checked.error) {
        backupMessage(checked.error, 'error');
        return;
      }
      text = checked.text;
      if (typeof Study.importBackup !== 'function') {
        backupMessage('当前版本暂不支持恢复学习记录，请刷新页面后再试。当前学习记录没有变化。', 'error');
        return;
      }
      if (
        hasLearningData() &&
        !window.confirm(
          '确定用这份备份覆盖当前的学习记录吗？\n已学词句、收藏、复习安排和装扮都会被替换，且无法撤销。',
        )
      ) {
        backupMessage('已取消恢复，当前学习记录保持不变。');
        return;
      }
      let result;
      try {
        result = Study.importBackup(text);
      } catch (error) {
        result = { ok: false, error: '备份数据无法读取' };
      }
      if (!result || !result.ok) {
        backupMessage(
          '无法恢复这份备份：' + ((result && result.error) || '文件内容无法读取') + '。当前学习记录没有变化。',
          'error',
        );
        return;
      }
      render(true);
      backupMessage(
        result.persistent
          ? '已恢复备份中的学习记录，并保存到当前浏览器。'
          : '已恢复备份中的学习记录，但当前浏览器无法持久保存，关闭页面后会丢失。',
        result.persistent ? 'ok' : '',
      );
      const target = $('[data-do="import-backup"]');
      if (target) target.focus({ preventScroll: true });
    } catch (error) {
      backupMessage('恢复遇到问题，请刷新页面确认当前学习记录后再试。', 'error');
    } finally {
      input.value = '';
    }
  }
  function chart() {
    const stats = Study.stats(),
      count = courses.filter((c) => Study.done(c.id).length === 3).length;
    const days = Array.from({ length: 7 }, (_, i) => {
      const d = new Date();
      d.setDate(d.getDate() + i - 6);
      const key = `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
      const ok = stats.days.includes(key);
      return `<div><small>${i === 6 ? '今天' : `${d.getMonth() + 1}/${d.getDate()}`}</small><span role="img" class="${ok ? 'checked' : ''}" aria-label="${ok ? '已学习' : '未学习'}">${ok ? ico('check', 17) : '·'}</span></div>`;
    }).join('');
    return (
      heading('学习进度', '', '') +
      backupReminder() +
      `<section class="panel study"><div class="streakHead"><div><h2>连续学习 ${stats.streak} 天</h2><small>${stats.streak >= 2 ? '连续学习中，保持节奏！' : '完成一次练习，记录今天的学习。'}</small></div>${btn('wardrobe', owen(stats.streak >= 2 ? 4 : 1), 'chartBuddy', `更换${appName}的装扮`)}</div><div class="week">${days}</div><div class="numbers"><div><strong>${count} / ${courses.length}</strong>完成课程</div><div><strong>${stats.learned}</strong>已学词句</div><div><strong>${stats.reviews}</strong>累计复习次数</div></div><p class="summary">${[business, DAILY].map((cols) => `${labelFor(cols[0])} ${cols.filter((c) => Study.done(c.id).length === 3).length}/${cols.length} 课`).join(' · ')}</p>${link('review', `待复习 ${due().length} 条` + ico('arrow', 18), 'primary')}${link('courses', '查看全部课程', 'secondary')}</section>
 <section class="panel study info"><h2>设备与离线学习</h2><p>课程资源：<span id="cache">${cacheState}</span></p><p>英语朗读：<span id="voiceState">${voiceState()}</span></p><small>离线时可查看原文跟读。iPhone 可在系统设置中搜索“朗读内容”，下载英语声音。</small><p>学习记录：${stats.persistent ? '已保存在当前浏览器' : '暂时无法保存，关闭后会丢失'}</p><small>应用版本：${VERSION}</small><p class="backupNote">仅保存在当前浏览器；可备份为文件或 GitHub 私有仓库恢复学习进度，不跨设备自动同步。</p><p class="backupLast" id="backupLast">上次备份：${lastBackupLabel()}</p><div class="backupActions" role="group" aria-label="学习记录备份与恢复">${btn('export-backup', ico('download', 19) + '备份学习记录', 'secondary')}${btn('import-backup', ico('upload', 19) + '恢复学习记录', 'secondary')}<input id="backupFile" class="sr" type="file" accept=".json,application/json" aria-label="选择学习记录备份文件（JSON）" tabindex="-1"></div><p id="backupStatus" class="backupStatus" role="status" aria-live="polite"></p>${githubPanel()}<small>清除网站数据、更换浏览器或打开不同版本不会同步记录。课程中的价格、规格、储存和交期均为教学示例，实际业务请核对标签、操作规范与合同。</small></section>`
    );
  }
  function captureFocus() {
    const el = document.activeElement;
    if (!el || el === document.body || typeof el.closest !== 'function') return null;
    const container = el.closest('#bar') ? '#bar' : el.closest('#main') ? '#main' : '';
    if (!container) return null;
    const scope = container === '#bar' ? $('#bar') : $('#main');
    const record = { container, id: el.id || '', do: el.dataset ? el.dataset.do || '' : '', index: 0, selection: null };
    if (record.do && scope) {
      const matches = Array.from(scope.querySelectorAll('[data-do]')).filter(
        (node) => node.dataset.do === record.do,
      );
      const at = matches.indexOf(el);
      if (at > -1) record.index = at;
    }
    try {
      if (typeof el.selectionStart === 'number' && typeof el.selectionEnd === 'number') {
        record.selection = {
          start: el.selectionStart,
          end: el.selectionEnd,
          direction: el.selectionDirection || 'none',
        };
      }
    } catch (error) {}
    return record;
  }
  function restoreFocus(record) {
    if (!record) return false;
    const scope = record.container === '#bar' ? $('#bar') : $('#main');
    const find = (root) => {
      if (!root) return null;
      if (record.do) {
        const matches = Array.from(root.querySelectorAll('[data-do]')).filter(
          (node) => node.dataset.do === record.do && !node.disabled,
        );
        if (matches.length) return matches[Math.min(record.index || 0, matches.length - 1)];
      }
      if (record.id) {
        const byId = document.getElementById(record.id);
        if (byId && (root === document || root === byId || root.contains(byId)) && !byId.disabled)
          return byId;
      }
      return null;
    };
    const target = find(scope) || find(document);
    if (!target) return false;
    target.focus({ preventScroll: true });
    if (record.selection) {
      try {
        if (typeof target.setSelectionRange === 'function') {
          target.setSelectionRange(
            record.selection.start,
            record.selection.end,
            record.selection.direction,
          );
        }
      } catch (error) {}
    }
    return true;
  }
  function render(keep = false) {
    const restore = keep ? captureFocus() : null;
    if (!keep) Voice.stop();
    let path = route();
    if (path === 'cards/session' ? !flashSession : path.startsWith('cards/')) path = 'cards';
    const [page, id, index] = path.split('/');
    const c = catalog.get(+id),
      t = Number(index);
    if (path !== route()) {
      try {
        history.replaceState(null, '', location.pathname + location.search + '#' + path);
      } catch (error) {}
    }
    // 不在进度页时不再保留任何 GitHub 异步候选/连接选择（跨路由的旧响应一律作废）。
    if (path !== 'chart') {
      pendingGithubConnection = null;
      githubRestoreCandidate = null;
      githubUploadCandidate = null;
      githubPendingFocus = '';
    }
    if (path !== lastRoute) {
      githubRouteGen += 1;
      githubNotice = null;
      if (path !== 'chart') {
        pendingGithubConnection = null;
        githubRestoreCandidate = null;
        githubUploadCandidate = null;
        githubTransientDirty = false;
      }
      if (path !== 'cards/session') flashSession = null;
      if (wardrobeOpen()) {
        pendingSyncRender = false;
        closeWardrobe();
      }
      if (page === 'courses') listReturn = lastRoute === 'chart' ? 'chart' : 'home';
      if (page === 'favorites' && !lastRoute.startsWith('detail/'))
        favoriteReturn = tabs.some(([p]) => p === lastRoute) ? lastRoute : 'book';
      if (
        ['courses', 'book', 'chat'].includes(page) &&
        !lastRoute.startsWith('detail/') &&
        !lastRoute.startsWith('practice/')
      )
        browseTrack = REPORTING.includes(current()) ? 'reporting' : courseTrack(current());
      if (page !== 'review') reviewFirst = '';
      if (page === 'detail' || page === 'practice') {
        parent = lastRoute;
        prevScroll = scrollY;
      }
      if (page === 'practice') {
        transcript = false;
        answer = -1;
      }
      if (page === 'review') revealed = false;
      if (page === 'favorites' || page === 'book') {
        if (!lastRoute.startsWith('detail/')) {
          resetFilter();
        }
      }
    }
    let tab = page,
      body,
      layout = 'inner';
    if (page === 'book' || page === 'favorites') {
      tab = 'book';
      body = library(page === 'favorites');
    } else if (page === 'detail' && find(id)) {
      tab = 'book';
      body = detail(find(id));
    } else if (page === 'chat' || page === 'courses') {
      tab = page === 'chat' ? 'chat' : 'home';
      body = list(page);
    } else if (page === 'review') body = review();
    else if (page === 'cards') {
      tab = 'cards';
      body = path === 'cards/session' && flashSession ? cardsSession() : cardsLanding();
    } else if (page === 'chart') body = chart();
    else if (
      ['finish', 'practice'].includes(page) &&
      c &&
      [0, 1, 2].includes(t) &&
      (page !== 'finish' || Study.done(c.id).includes(t))
    ) {
      tab = parent === 'chat' ? 'chat' : 'home';
      if (page === 'practice' && path !== lastRoute && Study.recent(c.id) !== t)
        Study.save(c.id, t, taskPosition(c, t).idx);
      body = page === 'finish' ? finish(c, t) : practice(c, t);
    } else {
      tab = 'home';
      body = home();
      layout = 'dashboard';
    }
    bar(tab);
    const main = $('#main');
    main.className = 'wrap ' + layout;
    main.innerHTML =
      (!Study.stats().persistent
        ? '<p class="warning">本机存储不可用，学习记录仅在本次打开时有效。</p>'
        : '') + body;
    const returning = path === parent && /^(detail|practice)\//.test(lastRoute);
    lastRoute = path;
    currentDay = Study.today();
    const title = main.querySelector('h1')?.textContent || '今日课程';
    main.setAttribute('aria-label', title);
    syncControls();
    syncPlayback();
    if (keep && restore) {
      if (!restoreFocus(restore) && restore.container === '#main') {
        const target =
          main.querySelector('.actions button:not(:disabled),.word button:not(:disabled),.empty button:not(:disabled)') ||
          main;
        target.focus({ preventScroll: true });
      }
    }
    if (!keep) {
      $('#notice').classList.remove('visible');
      main.focus({ preventScroll: true });
      window.scrollTo(0, returning ? prevScroll : 0);
    }
  }
  function syncControls() {
    const results = $('#results');
    const status = $('#resultsStatus');
    if (results && status) status.textContent = `共 ${results.querySelectorAll('.word').length} 条词句`;
    else if (status) status.textContent = '';
    for (const el of document.querySelectorAll(
      '.types button:not(.textBtn),.save,.speed,[data-do=translate],[data-do=transcript]',
    )) {
      const state =
        el.classList.contains('saved') ||
        el.classList.contains('selected') ||
        (el.classList.contains('speed') && slow) ||
        (el.dataset.do === 'translate' && dialogZh) ||
        (el.dataset.do === 'transcript' && transcript);
      el.setAttribute('aria-pressed', state);
    }
    const locked = !!$('.option.correct');
    for (const el of document.querySelectorAll('.option')) {
      el.setAttribute('aria-pressed', el.classList.contains('correct') || el.classList.contains('wrong'));
      el.disabled = locked;
    }
  }
  function syncPlayback() {
    document.querySelectorAll('.audio').forEach((b) => {
      const on = !!playing && b.dataset.do === 'say:' + playing;
      if (b.classList.contains('playing') === on) return;
      b.classList.toggle('playing', on);
      b.innerHTML = ico(on ? 'stop' : 'voice');
      b.title = on ? '停止播放' : '朗读英文';
      b.setAttribute('aria-label', b.title + '：' + b.dataset.do.slice(4));
    });
  }
  function go(path) {
    if (route() === path) render();
    else location.hash = path;
  }
  function step(delta) {
    const [, id, t] = route().split('/').map(Number),
      c = catalog.get(id);
    if (!c || ![0, 1, 2].includes(t) || (t === 2 && answer !== c.quiz.answer)) return;
    const { len, idx } = taskPosition(c, t);
    if (t === 0 && delta > 0) Study.learn(byLesson(id)[idx].key);
    if (idx + delta < len) {
      Study.save(id, t, Math.max(0, idx + delta));
      render();
      return;
    }
    Study.finish(id, t);
    Study.save(id, t, 0);
    go(`finish/${id}/${t}`);
  }
  document.addEventListener('click', (e) => {
    const button = e.target.closest('button[data-do]');
    if (!button) return;
    const [cmd, ...args] = button.dataset.do.split(':'),
      value = args.join(':');
    switch (cmd) {
      case 'go':
        go(value);
        break;
      case 'wardrobe':
        wardrobe();
        break;
      case 'export-backup':
        exportBackupFile();
        break;
      case 'import-backup':
        $('#backupFile')?.click();
        break;
      case 'github-check-connection':
        githubCheckConnection();
        break;
      case 'github-connect-upload':
        githubConnectUpload(false);
        break;
      case 'github-connect-upload-force':
        githubConnectUpload(true);
        break;
      case 'github-connect-restore':
        githubConnectRestore();
        break;
      case 'github-connect-save-only':
        githubConnectSaveOnly();
        break;
      case 'github-connect-cancel':
        githubCancelConnect();
        break;
      case 'github-restore-confirm-yes':
        githubRestoreConfirmYes();
        break;
      case 'github-restore-confirm-no':
        githubCancelRestore();
        break;
      case 'github-upload-force-yes':
        githubUploadForceYes();
        break;
      case 'github-upload-cancel':
        githubCancelUpload();
        break;
      case 'github-reminder-backup':
      case 'github-backup':
        githubBackupNow();
        break;
      case 'github-restore':
        githubRestoreBackup();
        break;
      case 'github-disconnect':
        githubDisconnect();
        break;
      case 'close':
        closeWardrobe();
        break;
      case 'update-later': {
        const dialog = $('#updateDialog');
        if (!dialog) break;
        if (typeof dialog.close === 'function') dialog.close();
        else dialog.removeAttribute('open');
        break;
      }
      case 'update-now':
        window.location.reload();
        break;
      case 'pose':
      case 'outfit': {
        Study.look({ [cmd]: Number(value) });
        wardrobe();
        $('#wardrobe [data-do="' + cmd + ':' + value + '"]').focus({ preventScroll: true });
        const target = $('.buddy .owen, .chartBuddy .owen');
        if (target)
          target.outerHTML = owen($('.chartBuddy') ? (Study.stats().streak >= 2 ? 4 : 1) : Study.look().pose);
        break;
      }
      case 'browse':
        if (browseTrack !== value) {
          browseTrack = value;
          resetFilter();
          render(true);
        }
        break;
      case 'track':
        if (courseTrack(current()) === value) break;
        Study.choose(Study.lesson(value));
        quote = 0;
        render(true);
        {
          const course = current();
          toast(`${courseTrack(course) === 'daily' ? '日常学习' : '商务学习'} · ${course.title}`);
        }
        break;
      case 'choose':
        Study.choose(+value);
        quote = 0;
        go('home');
        break;
      case 'rotate': {
        quote = (quote + 1) % 3;
        render(true);
        const course = current();
        const q = byLesson(course.id)[course.words.length + (quote % course.phrases.length)];
        toast(q.row[1]);
        break;
      }
      case 'say':
        if (playing === value) Voice.stop();
        else Voice.speak(value, slow);
        break;
      case 'speed':
        slow = !slow;
        button.textContent = slow ? '0.75×' : '1.0×';
        button.title = slow ? '当前慢速，切换到常速' : '当前常速，切换到慢速';
        button.setAttribute('aria-label', button.title);
        syncControls();
        if (playing) Voice.speak(playing, slow);
        else toast(slow ? '已切换为慢速' : '已切换为常速');
        break;
      case 'star': {
        const yes = Study.star(value);
        if (route() === 'favorites') render(true);
        else {
          button.classList.toggle('saved', yes);
          button.title = yes ? '取消收藏' : '收藏词句';
          button.setAttribute('aria-label', button.title + '：' + find(value).row[0]);
          syncControls();
        }
        toast(yes ? '已加入我的收藏' : '已取消收藏');
        break;
      }
      case 'filter':
        filter = value;
        render(true);
        break;
      case 'clear':
        resetFilter();
        render();
        break;
      case 'add':
        Study.learn(value);
        if (Study.due().includes(value)) {
          reviewFirst = value;
          go('review');
        } else {
          toast('已学过，复习时间不变');
          bar('book');
        }
        break;
      case 'step':
        step(+value);
        break;
      case 'translate':
        dialogZh = !dialogZh;
        render(true);
        break;
      case 'transcript':
        transcript = !transcript;
        render(true);
        break;
      case 'answer': {
        const q = catalog.get(Number(route().split('/')[1])).quiz;
        if (answer === q.answer) break;
        answer = +value;
        render(true);
        if (answer === q.answer) {
          const feedback = $('.study [role=status]');
          feedback.focus({ preventScroll: true });
          feedback.scrollIntoView({ block: 'nearest' });
        } else {
          const option = $('.study [data-do="answer:' + value + '"]');
          if (option) option.focus({ preventScroll: true });
        }
        break;
      }
      case 'show':
        revealed = true;
        render(true);
        $('.meaning')?.scrollIntoView({ block: 'nearest' });
        break;
      case 'rate': {
        const k = due().includes(reviewFirst) ? reviewFirst : due()[0];
        reviewFirst = '';
        if (!k) return;
        const date = Study.rate(k, !!+value);
        revealed = false;
        render();
        toast(+value ? '下次复习：' + date : '已放到本轮末尾，再练一次');
        break;
      }
      case 'flash-start':
        startDaily();
        break;
      case 'flash-practice':
        startPractice(value);
        break;
      case 'flash-show':
        revealFlash();
        break;
      case 'flash-grade':
        gradeFlash(value);
        break;
    }
  });
  document.addEventListener('keydown', (e) => {
    if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey) return;
    if (route() !== 'cards/session' || !flashSession || flashSession.finished) return;
    if (wardrobeOpen() || document.querySelector('dialog[open]')) return;
    const el = e.target;
    if (
      el &&
      typeof el.closest === 'function' &&
      el.closest('input,textarea,select,button,a,summary,option,[contenteditable="true"],[role="button"]')
    )
      return;
    if (el && el.isContentEditable) return;
    if (!flashSession.revealed) {
      if (e.key === ' ' || e.key === 'Spacebar' || e.code === 'Space' || e.key === 'Enter') {
        e.preventDefault();
        revealFlash();
      }
      return;
    }
    const grades = { '1': 'again', '2': 'hard', '3': 'good' };
    if (grades[e.key]) {
      e.preventDefault();
      gradeFlash(grades[e.key]);
    }
  });
  function updateResults() {
    $('#results').innerHTML = results(route() === 'favorites');
    syncControls();
    syncPlayback();
  }
  document.addEventListener('input', (e) => {
    if (e.target.id === 'search') {
      search = e.target.value;
      updateResults();
    }
  });
  document.addEventListener('change', (e) => {
    if (e.target.id === 'topic') {
      topic = Number(e.target.value);
      updateResults();
    } else if (e.target.id === 'backupFile') {
      importBackupFile(e.target);
    }
  });
  window.addEventListener('voicechange', ({ detail }) => {
    if (!playing && !detail.text && !detail.error) return;
    playing = detail.text;
    syncPlayback();
    if (detail.error) toast(detail.error);
  });
  window.addEventListener('storage', (e) => {
    const key = e ? e.key : null;
    const githubRelated = key === GITHUB_CFG_KEY || key === GITHUB_SYNC_KEY;
    if (githubRelated || key === null || key === BACKUP_META_KEY) githubConfigDirty = true;
    if (githubRelated || key === null) githubTransientDirty = true;
    if (document.hidden || githubBusy) return;
    const synced = Study.sync();
    if (!synced && !githubConfigDirty) return;
    if (githubTransientDirty) {
      pendingGithubConnection = null;
      githubRestoreCandidate = null;
      githubUploadCandidate = null;
      githubTransientDirty = false;
    }
    githubConfigDirty = false;
    if (wardrobeOpen()) pendingSyncRender = true;
    else render(true);
  });
  $('#wardrobe')?.addEventListener('close', () => {
    flushPendingSync();
    offerUpdate();
  });
  window.addEventListener('hashchange', () => render());
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) Voice.stop();
    else {
      const cfgChanged = githubConfigDirty;
      const stale = githubTransientDirty;
      githubConfigDirty = false;
      githubTransientDirty = false;
      if (stale) {
        pendingGithubConnection = null;
        githubRestoreCandidate = null;
        githubUploadCandidate = null;
      }
      const changed = Study.sync() || cfgChanged || Study.today() !== currentDay;
      if (!changed) return;
      if (wardrobeOpen()) pendingSyncRender = true;
      else render(true);
    }
  });
  function cacheMessage(t) {
    cacheState = t;
    if ($('#cache')) $('#cache').textContent = t;
  }
  function offerUpdate() {
    if (!updatePromptPending) return;
    if ([...document.querySelectorAll('dialog[open]')].some((dialog) => dialog.id !== 'updateDialog')) return;
    updatePromptPending = false;
    const dialog = $('#updateDialog');
    if (!dialog) return;
    dialog.innerHTML = `<div class="topline"><h2 id="updateTitle">新版本已就绪</h2>${btn('update-later', '×', 'icon', '稍后更新')}</div><p id="updateDesc">你正在使用 ${VERSION}。新版已经下载到本机，刷新后即可切换。</p><p class="updateNote">刷新不会清除已保存的学习进度；未完成的临时练习需要重新开始。</p><div class="updateActions">${btn('update-later', '稍后再说', 'secondary')}${btn('update-now', '立即刷新', 'primary')}</div>`;
    if (!dialog.hasAttribute('open')) {
      if (typeof dialog.showModal === 'function') dialog.showModal();
      else dialog.setAttribute('open', '');
    }
  }
  if (standalone) cacheMessage('已内嵌，可离线打开此文件');
  else if (location.protocol === 'file:' || !window.isSecureContext || !('serviceWorker' in navigator))
    cacheMessage('当前环境不支持网页缓存，请用 HTTPS 打开');
  else {
    const hadController = !!navigator.serviceWorker.controller;
    let updateNotified = false;
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (!hadController || updateNotified) return;
      updateNotified = true;
      updatePromptPending = true;
      offerUpdate();
    });
    navigator.serviceWorker
      .register('./sw.js', { updateViaCache: 'none' })
      .then(async (reg) => {
        const worker = reg.installing;
        worker?.addEventListener('statechange', () => {
          if (worker.state === 'redundant' && !reg.active) cacheMessage('缓存失败，请联网重试');
        });
        await navigator.serviceWorker.ready;
        cacheMessage('已缓存，可离线学习');
      })
      .catch(() => cacheMessage('未能缓存，请联网重新打开'));
  }
  render();
})();
