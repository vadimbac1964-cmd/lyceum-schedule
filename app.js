(() => {
  const STORAGE_KEY = 'lyceum_schedule_10_v1';
  const DAYS = ['Понеділок', 'Вівторок', 'Середа', 'Четвер', 'П’ятниця'];
  const DAYS_SHORT = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт'];
  const LESSONS_PER_DAY = 8;
  const MIN_ELECTIVE_STUDENTS = 8;
  const RULES = window.LYCEUM_RULES_1674 || null;
  const MAX_BUDGET_HOURS = RULES ? RULES.meta.limits.budgetMaxWeekly : 36;
  const MAX_WITHOUT_PE = RULES ? RULES.meta.limits.studentMaxWithoutPE : 33;

  function createDemoState() {
    const classes = [
      { id: 'c0', name: '10-А', profileId: 'lang_ukr', profile: 'Поглиблене вивчення української мови та літератури' },
      { id: 'c1', name: '10-Б', profileId: 'stem_math_phys', profile: 'Поглиблене вивчення математики та фізики' },
      { id: 'c2', name: '10-В', profileId: 'soc_hist', profile: 'Поглиблене вивчення історії та громадянської освіти' }
    ];

    const teachers = [
      { id: 't1', name: 'Коваленко Олена Петрівна', subjects: 'Українська мова, література' },
      { id: 't2', name: 'Мельник Андрій Іванович', subjects: 'Математика, алгебра, геометрія' },
      { id: 't3', name: 'Бондаренко Наталія Сергіївна', subjects: 'Історія України, всесвітня історія, громадянська освіта' },
      { id: 't4', name: 'Шевченко Ірина Вікторівна', subjects: 'Англійська мова' },
      { id: 't5', name: 'Ткаченко Дмитро Олександрович', subjects: 'Фізика, астрономія, інформатика' },
      { id: 't6', name: 'Кравченко Марія Василівна', subjects: 'Біологія, екологія, географія, природничі науки' },
      { id: 't7', name: 'Лисенко Сергій Миколайович', subjects: 'Фізична культура, Захист України' },
      { id: 't8', name: 'Савченко Оксана Юріївна', subjects: 'Мистецтво, хореографія, вокал, дизайн' }
    ];

    const mandatory = [
      // 10-А (Українська мова та література)
      { id: 'm1', classId: 'c0', name: 'Українська мова', type: 'profile', teacherId: 't1', hours: 4 },
      { id: 'm2', classId: 'c0', name: 'Українська література', type: 'profile', teacherId: 't1', hours: 4 },
      { id: 'm3', classId: 'c0', name: 'Англійська мова', type: 'basic', teacherId: 't4', hours: 3 },
      { id: 'm4', classId: 'c0', name: 'Інтегрований курс математики', type: 'basic', teacherId: 't2', hours: 3 },
      { id: 'm5', classId: 'c0', name: 'Історія та громадянська освіта', type: 'basic', teacherId: 't3', hours: 3 },
      { id: 'm6', classId: 'c0', name: 'Інтегрований природничий курс', type: 'basic', teacherId: 't6', hours: 4 },
      { id: 'm7', classId: 'c0', name: 'Захист України', type: 'basic', teacherId: 't7', hours: 2 },
      { id: 'm8', classId: 'c0', name: 'Фізична культура', type: 'basic', teacherId: 't7', hours: 3 },
      { id: 'm8a', classId: 'c0', name: 'Мистецтво / Технології / Інформатика', type: 'basic', teacherId: 't8', hours: 4 },

      // 10-Б (Математика та фізика)
      { id: 'm9', classId: 'c1', name: 'Алгебра і початки аналізу', type: 'profile', teacherId: 't2', hours: 4 },
      { id: 'm10', classId: 'c1', name: 'Геометрія', type: 'profile', teacherId: 't2', hours: 2 },
      { id: 'm11', classId: 'c1', name: 'Фізика', type: 'profile', teacherId: 't5', hours: 4 },
      { id: 'm12', classId: 'c1', name: 'Інформатика', type: 'basic', teacherId: 't5', hours: 2 },
      { id: 'm13', classId: 'c1', name: 'Українська мова і література', type: 'basic', teacherId: 't1', hours: 4 },
      { id: 'm14', classId: 'c1', name: 'Англійська мова', type: 'basic', teacherId: 't4', hours: 3 },
      { id: 'm15', classId: 'c1', name: 'Історія та громадянська освіта', type: 'basic', teacherId: 't3', hours: 3 },
      { id: 'm15a', classId: 'c1', name: 'Інтегрований природничий курс', type: 'basic', teacherId: 't6', hours: 3 },
      { id: 'm15b', classId: 'c1', name: 'Захист України', type: 'basic', teacherId: 't7', hours: 2 },
      { id: 'm16', classId: 'c1', name: 'Фізична культура', type: 'basic', teacherId: 't7', hours: 3 },

      // 10-В (Історія та громадянська освіта)
      { id: 'm17', classId: 'c2', name: 'Історія України', type: 'profile', teacherId: 't3', hours: 4 },
      { id: 'm18', classId: 'c2', name: 'Всесвітня історія та громадянська освіта', type: 'profile', teacherId: 't3', hours: 4 },
      { id: 'm20', classId: 'c2', name: 'Українська мова і література', type: 'basic', teacherId: 't1', hours: 4 },
      { id: 'm21', classId: 'c2', name: 'Англійська мова', type: 'basic', teacherId: 't4', hours: 3 },
      { id: 'm22', classId: 'c2', name: 'Інтегрований курс математики', type: 'basic', teacherId: 't2', hours: 3 },
      { id: 'm23', classId: 'c2', name: 'Інтегрований природничий курс', type: 'basic', teacherId: 't6', hours: 4 },
      { id: 'm23a', classId: 'c2', name: 'Мистецтво / Інформатика / Технології', type: 'basic', teacherId: 't8', hours: 3 },
      { id: 'm23b', classId: 'c2', name: 'Захист України', type: 'basic', teacherId: 't7', hours: 2 },
      { id: 'm24', classId: 'c2', name: 'Фізична культура', type: 'basic', teacherId: 't7', hours: 3 }
    ];

    const electives = [
      { id: 'e1', name: 'Хореографія / Мистецький практикум', teacherId: 't8', hours: 2, counts: { c0: 6, c1: 2, c2: 4 } },
      { id: 'e2', name: 'Основи дизайну та медіаграмотності', teacherId: 't8', hours: 2, counts: { c0: 5, c1: 4, c2: 3 } },
      { id: 'e3', name: 'Алгоритмізація та програмування', teacherId: 't5', hours: 2, counts: { c0: 2, c1: 10, c2: 3 } }
    ];

    const schedule = createEmptySchedule();
    return { semester: 1, classes, teachers, mandatory, electives, schedule };
  }

  function createEmptySchedule() {
    return Array.from({ length: DAYS.length }, () =>
      Array.from({ length: LESSONS_PER_DAY }, () => ({
        type: 'regular',
        cells: { c0: null, c1: null, c2: null }
      }))
    );
  }

  let state = loadState();
  let currentSlotTarget = null;
  let toastTimer = null;

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return createDemoState();
      const parsed = JSON.parse(raw);
      if (!parsed.classes || !parsed.teachers || !parsed.mandatory || !parsed.electives || !parsed.schedule) {
        return createDemoState();
      }
      if (parsed.semester !== 1 && parsed.semester !== 2) {
        parsed.semester = 1;
      }
      const fallbackProfiles = ['lang_ukr', 'stem_math_phys', 'soc_hist'];
      parsed.classes.forEach((cls, i) => {
        if (!cls.profileId) cls.profileId = fallbackProfiles[i] || 'lang_ukr';
      });
      return parsed;
    } catch {
      return createDemoState();
    }
  }

  function saveState(message) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      const el = document.getElementById('save-status');
      const now = new Date();
      const hh = String(now.getHours()).padStart(2, '0');
      const mm = String(now.getMinutes()).padStart(2, '0');
      if (el) el.textContent = `Збережено о ${hh}:${mm}`;
      if (message) showToast(message);
    } catch {
      showToast('Не вдалося зберегти дані у LocalStorage');
    }
  }

  function showToast(text) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = text;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { toast.hidden = true; }, 2600);
  }

  function uid(prefix) {
    return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`;
  }

  function getTeacherById(id) {
    return state.teachers.find((t) => t.id === id) || null;
  }

  function getShortName(fullName) {
    if (!fullName) return '—';
    const parts = fullName.trim().split(/\s+/);
    if (parts.length === 1) return parts[0];
    if (parts.length === 2) return `${parts[0]} ${parts[1][0]}.`;
    return `${parts[0]} ${parts[1][0]}.${parts[2][0]}.`;
  }

  function getMandatoryById(id) {
    return state.mandatory.find((m) => m.id === id) || null;
  }

  function getElectiveById(id) {
    return state.electives.find((e) => e.id === id) || null;
  }

  function getElectiveSum(el) {
    return Number(el.counts.c0 || 0) + Number(el.counts.c1 || 0) + Number(el.counts.c2 || 0);
  }

  function getClassById(id) {
    return state.classes.find((c) => c.id === id) || null;
  }

  function countPlacedMandatory(mandatoryId) {
    let count = 0;
    for (let d = 0; d < DAYS.length; d++) {
      for (let l = 0; l < LESSONS_PER_DAY; l++) {
        const slot = state.schedule[d][l];
        if (slot.type === 'regular') {
          for (const cid of ['c0', 'c1', 'c2']) {
            if (slot.cells[cid] === mandatoryId) count++;
          }
        }
      }
    }
    return count;
  }

  function countPlacedElective(electiveId) {
    let count = 0;
    for (let d = 0; d < DAYS.length; d++) {
      for (let l = 0; l < LESSONS_PER_DAY; l++) {
        const slot = state.schedule[d][l];
        if (slot.type === 'elective' && slot.electiveId === electiveId) count++;
      }
    }
    return count;
  }

  function getClassHoursStats(classId) {
    const classMandatory = state.mandatory.filter((m) => m.classId === classId);
    const mandatoryPlanned = classMandatory.reduce((acc, m) => acc + Number(m.hours || 0), 0);
    const electivePlanned = state.electives.reduce((acc, e) => acc + Number(e.hours || 0), 0);

    const peHours = classMandatory
      .filter((m) => /фізична культура|фізкультура/i.test(m.name))
      .reduce((acc, m) => acc + Number(m.hours || 0), 0);

    const defenseHours = classMandatory
      .filter((m) => /захист україни/i.test(m.name))
      .reduce((acc, m) => acc + Number(m.hours || 0), 0);

    let mandatoryPlaced = 0;
    let electivePlaced = 0;
    for (let d = 0; d < DAYS.length; d++) {
      for (let l = 0; l < LESSONS_PER_DAY; l++) {
        const slot = state.schedule[d][l];
        if (slot.type === 'elective') {
          electivePlaced++;
        } else if (slot.cells[classId]) {
          mandatoryPlaced++;
        }
      }
    }

    const planned = mandatoryPlanned + electivePlanned;
    const placed = mandatoryPlaced + electivePlaced;
    const withoutPE = Math.max(0, planned - peHours);

    return {
      planned,
      placed,
      mandatoryPlanned,
      mandatoryPlaced,
      electivePlanned,
      electivePlaced,
      peHours,
      defenseHours,
      withoutPE
    };
  }

  function detectConflicts() {
    const conflicts = [];
    const conflictCells = new Set();

    for (let d = 0; d < DAYS.length; d++) {
      for (let l = 0; l < LESSONS_PER_DAY; l++) {
        const slot = state.schedule[d][l];
        if (slot.type !== 'regular') continue;

        const teacherUsage = {};
        for (const cls of state.classes) {
          const mid = slot.cells[cls.id];
          if (!mid) continue;
          const m = getMandatoryById(mid);
          if (!m || !m.teacherId) continue;
          if (!teacherUsage[m.teacherId]) teacherUsage[m.teacherId] = [];
          teacherUsage[m.teacherId].push({ classId: cls.id, className: cls.name, subject: m.name });
        }

        for (const [tid, list] of Object.entries(teacherUsage)) {
          if (list.length > 1) {
            const teacher = getTeacherById(tid);
            conflicts.push({
              day: d,
              lesson: l,
              teacherName: teacher ? getShortName(teacher.name) : 'Учитель',
              classes: list.map((x) => x.className).join(', ')
            });
            for (const x of list) {
              conflictCells.add(`${d}_${l}_${x.classId}`);
            }
          }
        }
      }
    }

    return { conflicts, conflictCells };
  }

  function runNormativeAudit() {
    if (!RULES) return [];
    const allIssues = [];
    for (const cls of state.classes) {
      const st = getClassHoursStats(cls.id);
      const classIssues = RULES.auditClass({
        cls,
        semester: state.semester,
        peHours: st.peHours,
        defenseHours: st.defenseHours,
        totalPlanned: st.planned
      });
      allIssues.push(...classIssues);
    }
    return allIssues;
  }

  // ===== RENDERING =====
  function renderAll() {
    syncSemesterControls();
    syncClassLabels();
    renderClasses();
    renderProfileReferenceBox();
    renderTeachers();
    renderMandatory();
    renderElectives();
    renderKPIs();
    renderSchedule();
  }

  function syncSemesterControls() {
    const semSel = document.getElementById('semester-select');
    if (semSel) semSel.value = String(state.semester);
    const badge = document.getElementById('grid-semester-badge');
    if (badge) badge.textContent = state.semester === 2 ? 'ІІ семестр (10 клас)' : 'І семестр (10 клас)';
  }

  function syncClassLabels() {
    const [c0, c1, c2] = state.classes;
    document.getElementById('th-el-c0').textContent = c0.name;
    document.getElementById('th-el-c1').textContent = c1.name;
    document.getElementById('th-el-c2').textContent = c2.name;

    document.getElementById('lbl-el-c0').textContent = c0.name;
    document.getElementById('lbl-el-c1').textContent = c1.name;
    document.getElementById('lbl-el-c2').textContent = c2.name;

    document.getElementById('sched-th-c0').textContent = `${c0.name} (${c0.profile})`;
    document.getElementById('sched-th-c1').textContent = `${c1.name} (${c1.profile})`;
    document.getElementById('sched-th-c2').textContent = `${c2.name} (${c2.profile})`;

    const filterSel = document.getElementById('filter-mandatory-class');
    const prevVal = filterSel.value || 'all';
    filterSel.innerHTML = `<option value="all">Усі класи</option>` +
      state.classes.map((c) => `<option value="${c.id}">${escapeHtml(c.name)} (${escapeHtml(c.profile)})</option>`).join('');
    filterSel.value = prevVal;

    const mClassSel = document.getElementById('mandatory-class');
    const prevMClass = mClassSel.value;
    mClassSel.innerHTML = state.classes.map((c) => `<option value="${c.id}">${escapeHtml(c.name)} — ${escapeHtml(c.profile)}</option>`).join('');
    if (prevMClass) mClassSel.value = prevMClass;
  }

  function renderClasses() {
    const container = document.getElementById('classes-grid');
    container.innerHTML = '';

    const profilesList = RULES ? RULES.profiles : [];

    state.classes.forEach((cls, idx) => {
      const st = getClassHoursStats(cls.id);
      const card = document.createElement('div');
      card.className = 'class-card';

      const profileOptionsHtml = profilesList.map((p) =>
        `<option value="${p.id}" ${p.id === cls.profileId ? 'selected' : ''}>${escapeHtml(p.label)}</option>`
      ).join('');

      card.innerHTML = `
        <div class="class-card-top">
          <span>Клас #${idx + 1}</span>
          <span class="badge badge-basic">${st.withoutPE}+${st.peHours} = ${st.planned} год/тиж</span>
        </div>
        <div>
          <label for="cls-name-${cls.id}">Назва класу</label>
          <input id="cls-name-${cls.id}" class="form-input" type="text" value="${escapeAttr(cls.name)}" data-cls-id="${cls.id}" data-field="name" />
        </div>
        ${profilesList.length ? `
        <div>
          <label for="cls-prof-id-${cls.id}">Типовий профіль (ТОП, ред. № 1674)</label>
          <select id="cls-prof-id-${cls.id}" class="form-select" data-cls-id="${cls.id}" data-field="profileId">
            ${profileOptionsHtml}
          </select>
        </div>` : ''}
        <div>
          <label for="cls-prof-${cls.id}">Відображувана назва профілю</label>
          <input id="cls-prof-${cls.id}" class="form-input" type="text" value="${escapeAttr(cls.profile)}" data-cls-id="${cls.id}" data-field="profile" />
        </div>
      `;
      container.appendChild(card);
    });

    container.querySelectorAll('input').forEach((inp) => {
      inp.addEventListener('change', (e) => {
        const cls = getClassById(e.target.dataset.clsId);
        if (!cls) return;
        const val = e.target.value.trim();
        if (val) cls[e.target.dataset.field] = val;
        saveState('Налаштування класу оновлено');
        renderAll();
      });
    });

    container.querySelectorAll('select[data-field="profileId"]').forEach((sel) => {
      sel.addEventListener('change', (e) => {
        const cls = getClassById(e.target.dataset.clsId);
        if (!cls || !RULES) return;
        cls.profileId = e.target.value;
        const prof = RULES.getProfileById(cls.profileId);
        if (prof) cls.profile = prof.label;
        saveState('Профіль класу оновлено за наказом № 1674');
        renderAll();
      });
    });
  }

  function renderProfileReferenceBox() {
    const box = document.getElementById('profile-reference-box');
    if (!box || !RULES) return;
    const sem = state.semester === 2 ? 2 : 1;

    const rowsHtml = state.classes.map((cls) => {
      const prof = RULES.getProfileById(cls.profileId);
      if (!prof) return '';
      const semData = prof.semesters[sem];
      const branchesStr = Object.entries(semData.branches)
        .map(([k, v]) => `${k}: <strong>${v}</strong>`)
        .join(' · ');
      return `
        <div class="ref-item">
          <div class="ref-title">
            <strong>${escapeHtml(cls.name)}</strong> — ${escapeHtml(prof.label)}
            <span class="badge badge-profile">${escapeHtml(prof.cluster)}</span>
            <span class="badge badge-basic">Пул профілю: +${semData.profileMandatoryPool} год · Вибіркові: +${semData.electivePool} год</span>
          </div>
          <div class="ref-branches">${branchesStr}</div>
        </div>
      `;
    }).join('');

    box.innerHTML = `
      <div class="ref-header">
        <strong>Орієнтир галузей за Додатком 1 (${sem}-й семестр, год/тиж):</strong>
        <span>${escapeHtml(RULES.meta.shortRef)}</span>
      </div>
      ${rowsHtml}
    `;
  }

  function renderTeachers() {
    const tbody = document.getElementById('teachers-tbody');
    if (state.teachers.length === 0) {
      tbody.innerHTML = `<tr><td colspan="3" style="text-align:center;color:var(--text-muted)">Довідник учителів порожній. Додайте першого вчителя.</td></tr>`;
      return;
    }

    tbody.innerHTML = state.teachers.map((t) => `
      <tr>
        <td><strong>${escapeHtml(t.name)}</strong></td>
        <td>${escapeHtml(t.subjects)}</td>
        <td class="col-actions">
          <button class="icon-btn" type="button" data-edit-teacher="${t.id}">Редагувати</button>
          <button class="icon-btn danger" type="button" data-del-teacher="${t.id}">Видалити</button>
        </td>
      </tr>
    `).join('');

    tbody.querySelectorAll('[data-edit-teacher]').forEach((btn) => {
      btn.addEventListener('click', () => openTeacherModal(btn.dataset.editTeacher));
    });

    tbody.querySelectorAll('[data-del-teacher]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const tid = btn.dataset.delTeacher;
        const usedInM = state.mandatory.some((m) => m.teacherId === tid);
        const usedInE = state.electives.some((e) => e.teacherId === tid);
        if (usedInM || usedInE) {
          showToast('Неможливо видалити: учитель закріплений за предметами або курсами.');
          return;
        }
        state.teachers = state.teachers.filter((t) => t.id !== tid);
        saveState('Учителя видалено');
        renderAll();
      });
    });
  }

  function renderMandatory() {
    const filter = document.getElementById('filter-mandatory-class').value || 'all';
    const tbody = document.getElementById('mandatory-tbody');
    const items = filter === 'all' ? state.mandatory : state.mandatory.filter((m) => m.classId === filter);

    if (items.length === 0) {
      tbody.innerHTML = `<tr><td colspan="6" style="text-align:center;color:var(--text-muted)">Немає обов’язкових компонентів для обраного фільтра.</td></tr>`;
      return;
    }

    tbody.innerHTML = items.map((m) => {
      const cls = getClassById(m.classId);
      const teacher = getTeacherById(m.teacherId);
      const badge = m.type === 'profile'
        ? `<span class="badge badge-profile">Профільний</span>`
        : `<span class="badge badge-basic">Базовий</span>`;
      return `
        <tr>
          <td><strong>${cls ? escapeHtml(cls.name) : '—'}</strong></td>
          <td>${escapeHtml(m.name)}</td>
          <td>${badge}</td>
          <td>${teacher ? escapeHtml(getShortName(teacher.name)) : '—'}</td>
          <td class="col-num"><strong>${m.hours}</strong></td>
          <td class="col-actions">
            <button class="icon-btn" type="button" data-edit-mandatory="${m.id}">Редагувати</button>
            <button class="icon-btn danger" type="button" data-del-mandatory="${m.id}">Видалити</button>
          </td>
        </tr>
      `;
    }).join('');

    tbody.querySelectorAll('[data-edit-mandatory]').forEach((btn) => {
      btn.addEventListener('click', () => openMandatoryModal(btn.dataset.editMandatory));
    });

    tbody.querySelectorAll('[data-del-mandatory]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const mid = btn.dataset.delMandatory;
        state.mandatory = state.mandatory.filter((m) => m.id !== mid);
        for (let d = 0; d < DAYS.length; d++) {
          for (let l = 0; l < LESSONS_PER_DAY; l++) {
            const slot = state.schedule[d][l];
            if (slot.type === 'regular') {
              for (const cid of ['c0', 'c1', 'c2']) {
                if (slot.cells[cid] === mid) slot.cells[cid] = null;
              }
            }
          }
        }
        saveState('Предмет видалено');
        renderAll();
      });
    });
  }

  function renderElectives() {
    const tbody = document.getElementById('electives-tbody');
    if (state.electives.length === 0) {
      tbody.innerHTML = `<tr><td colspan="9" style="text-align:center;color:var(--text-muted)">Немає вибіркових курсів. Додайте перший курс.</td></tr>`;
      return;
    }

    tbody.innerHTML = state.electives.map((el) => {
      const teacher = getTeacherById(el.teacherId);
      const sum = getElectiveSum(el);
      const isLow = sum < MIN_ELECTIVE_STUDENTS;
      const statusBadge = isLow
        ? `<span class="badge badge-warn">⚠ Менше ${MIN_ELECTIVE_STUDENTS} учнів</span>`
        : `<span class="badge badge-ok">Група сформована</span>`;

      return `
        <tr>
          <td><strong>${escapeHtml(el.name)}</strong></td>
          <td>${teacher ? escapeHtml(getShortName(teacher.name)) : '—'}</td>
          <td class="col-num"><strong>${el.hours}</strong></td>
          <td class="col-num"><input class="num-inline" type="number" min="0" max="40" value="${el.counts.c0}" data-el-id="${el.id}" data-el-cls="c0" aria-label="Учнів 10-А" /></td>
          <td class="col-num"><input class="num-inline" type="number" min="0" max="40" value="${el.counts.c1}" data-el-id="${el.id}" data-el-cls="c1" aria-label="Учнів 10-Б" /></td>
          <td class="col-num"><input class="num-inline" type="number" min="0" max="40" value="${el.counts.c2}" data-el-id="${el.id}" data-el-cls="c2" aria-label="Учнів 10-В" /></td>
          <td class="col-num"><strong>${sum}</strong></td>
          <td>${statusBadge}</td>
          <td class="col-actions">
            <button class="icon-btn" type="button" data-edit-elective="${el.id}">Редагувати</button>
            <button class="icon-btn danger" type="button" data-del-elective="${el.id}">Видалити</button>
          </td>
        </tr>
      `;
    }).join('');

    tbody.querySelectorAll('.num-inline').forEach((inp) => {
      inp.addEventListener('change', (e) => {
        const el = getElectiveById(e.target.dataset.elId);
        if (!el) return;
        const val = Math.max(0, parseInt(e.target.value, 10) || 0);
        el.counts[e.target.dataset.elCls] = val;
        saveState('Кількість учнів у вибірковому курсі оновлено');
        renderElectives();
      });
    });

    tbody.querySelectorAll('[data-edit-elective]').forEach((btn) => {
      btn.addEventListener('click', () => openElectiveModal(btn.dataset.editElective));
    });

    tbody.querySelectorAll('[data-del-elective]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const eid = btn.dataset.delElective;
        state.electives = state.electives.filter((e) => e.id !== eid);
        for (let d = 0; d < DAYS.length; d++) {
          for (let l = 0; l < LESSONS_PER_DAY; l++) {
            if (state.schedule[d][l].type === 'elective' && state.schedule[d][l].electiveId === eid) {
              state.schedule[d][l] = { type: 'regular', cells: { c0: null, c1: null, c2: null } };
            }
          }
        }
        saveState('Вибірковий курс видалено');
        renderAll();
      });
    });
  }

  function renderKPIs() {
    const kpiGrid = document.getElementById('kpi-grid');
    const { conflicts } = detectConflicts();

    const cardsHtml = state.classes.map((cls) => {
      const st = getClassHoursStats(cls.id);
      const overStudentLimit = st.withoutPE > MAX_WITHOUT_PE;
      const overBudgetLimit = st.planned > MAX_BUDGET_HOURS || st.placed > MAX_BUDGET_HOURS;
      const isDanger = overStudentLimit || overBudgetLimit;
      const badge = overStudentLimit
        ? `<span class="badge badge-danger">&gt; ${MAX_WITHOUT_PE}+${st.peHours} год</span>`
        : overBudgetLimit
          ? `<span class="badge badge-warn">&gt; ${MAX_BUDGET_HOURS} год</span>`
          : `<span class="badge badge-ok">Норма ≤ ${MAX_WITHOUT_PE}+3</span>`;
      return `
        <div class="kpi-card ${isDanger ? 'kpi-danger' : ''}">
          <div class="kpi-title">
            <span>${escapeHtml(cls.name)} · ${escapeHtml(cls.profile)}</span>
            ${badge}
          </div>
          <div class="kpi-value">${st.planned} / ${st.placed}</div>
          <div class="kpi-sub">План / У сітці (без фіз-ри: ${st.withoutPE} год)</div>
        </div>
      `;
    }).join('');

    const conflictCard = `
      <div class="kpi-card ${conflicts.length > 0 ? 'kpi-danger' : ''}">
        <div class="kpi-title">
          <span>Конфлікти вчителів</span>
          ${conflicts.length > 0
            ? `<span class="badge badge-danger">Є накладки</span>`
            : `<span class="badge badge-ok">Без конфліктів</span>`}
        </div>
        <div class="kpi-value">${conflicts.length}</div>
        <div class="kpi-sub">Одночасні уроки в одного вчителя</div>
      </div>
    `;

    kpiGrid.innerHTML = cardsHtml + conflictCard;

    const banner = document.getElementById('conflicts-banner');
    if (conflicts.length > 0) {
      banner.hidden = false;
      const details = conflicts
        .map((c) => `${DAYS_SHORT[c.day]} ${c.lesson + 1}-й урок — ${c.teacherName} (${c.classes})`)
        .join('; ');
      banner.innerHTML = `<strong>Виявлено конфлікти вчителів (${conflicts.length}):</strong> ${escapeHtml(details)}`;
    } else {
      banner.hidden = true;
      banner.innerHTML = '';
    }

    const auditBanner = document.getElementById('audit-banner');
    if (auditBanner && RULES) {
      const issues = runNormativeAudit();
      auditBanner.hidden = false;
      if (issues.length === 0) {
        auditBanner.className = 'alert-banner alert-audit alert-audit-ok';
        auditBanner.innerHTML = `<strong>Нормативний аудит (${escapeHtml(RULES.meta.shortRef)}, ${state.semester}-й семестр):</strong> критичних порушень по годинах, «Захисту України» та фізкультурі не виявлено.`;
      } else {
        const hasErrors = issues.some((i) => i.level === 'error');
        auditBanner.className = `alert-banner alert-audit ${hasErrors ? 'alert-audit-warn' : ''}`;
        const itemsHtml = issues
          .map((i) => `<li>${i.level === 'error' ? '⛔' : i.level === 'warn' ? '⚠️' : 'ℹ️'} ${escapeHtml(i.text)}</li>`)
          .join('');
        auditBanner.innerHTML = `<strong>Нормативний аудит (${escapeHtml(RULES.meta.shortRef)}, ${state.semester}-й семестр):</strong><ul>${itemsHtml}</ul>`;
      }
    }
  }

  function renderSchedule() {
    const tbody = document.getElementById('schedule-tbody');
    const { conflictCells } = detectConflicts();
    let html = '';

    for (let d = 0; d < DAYS.length; d++) {
      for (let l = 0; l < LESSONS_PER_DAY; l++) {
        const slot = state.schedule[d][l];
        const rowClass = l === 0 && d > 0 ? 'day-divider' : '';
        html += `<tr class="${rowClass}">`;

        if (l === 0) {
          html += `<td class="day-cell" rowspan="${LESSONS_PER_DAY}">${DAYS[d]}</td>`;
        }
        html += `<td class="lesson-num-cell">${l + 1}</td>`;

        if (slot.type === 'elective') {
          const el = getElectiveById(slot.electiveId);
          const teacher = el ? getTeacherById(el.teacherId) : null;
          const sum = el ? getElectiveSum(el) : 0;
          html += `
            <td colspan="3">
              <button class="slot-btn slot-elective" type="button" data-day="${d}" data-lesson="${l}" data-class="all">
                <span class="slot-title">Вибірковий курс: ${el ? escapeHtml(el.name) : '—'} (вся паралель)</span>
                <span class="slot-meta">${teacher ? escapeHtml(getShortName(teacher.name)) : '—'} · ${sum} учнів · міжкласна група</span>
              </button>
            </td>
          `;
        } else {
          for (const cls of state.classes) {
            const mid = slot.cells[cls.id];
            if (!mid) {
              html += `
                <td>
                  <button class="slot-btn slot-empty" type="button" data-day="${d}" data-lesson="${l}" data-class="${cls.id}">
                    + Призначити
                  </button>
                </td>
              `;
            } else {
              const m = getMandatoryById(mid);
              const teacher = m ? getTeacherById(m.teacherId) : null;
              const isConflict = conflictCells.has(`${d}_${l}_${cls.id}`);
              const clsName = m && m.type === 'profile' ? 'slot-profile' : 'slot-basic';
              html += `
                <td>
                  <button class="slot-btn ${clsName} ${isConflict ? 'slot-conflict' : ''}" type="button" data-day="${d}" data-lesson="${l}" data-class="${cls.id}">
                    <span class="slot-title">${m ? escapeHtml(m.name) : '—'}</span>
                    <span class="slot-meta">${teacher ? escapeHtml(getShortName(teacher.name)) : '—'}</span>
                    ${isConflict ? `<span class="slot-conflict-tag">⚠ Конфлікт учителя</span>` : ''}
                  </button>
                </td>
              `;
            }
          }
        }

        html += `</tr>`;
      }
    }

    tbody.innerHTML = html;

    tbody.querySelectorAll('.slot-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const d = Number(btn.dataset.day);
        const l = Number(btn.dataset.lesson);
        const cid = btn.dataset.class;
        openSlotModal(d, l, cid);
      });
    });
  }

  // ===== MODALS =====
  function openModal(id) {
    document.getElementById(id).hidden = false;
  }

  function closeModal(id) {
    document.getElementById(id).hidden = true;
  }

  function openTeacherModal(teacherId = null) {
    const title = document.getElementById('modal-teacher-title');
    const idInp = document.getElementById('teacher-id');
    const nameInp = document.getElementById('teacher-name');
    const subjInp = document.getElementById('teacher-subjects');

    if (teacherId) {
      const t = getTeacherById(teacherId);
      if (!t) return;
      title.textContent = 'Редагувати вчителя';
      idInp.value = t.id;
      nameInp.value = t.name;
      subjInp.value = t.subjects;
    } else {
      title.textContent = 'Додати вчителя';
      idInp.value = '';
      nameInp.value = '';
      subjInp.value = '';
    }
    openModal('modal-teacher');
    nameInp.focus();
  }

  function populateTeacherSelect(selectId, selectedId = '') {
    const sel = document.getElementById(selectId);
    sel.innerHTML = state.teachers.map((t) =>
      `<option value="${t.id}" ${t.id === selectedId ? 'selected' : ''}>${escapeHtml(t.name)}</option>`
    ).join('');
  }

  function openMandatoryModal(mandatoryId = null) {
    if (state.teachers.length === 0) {
      showToast('Спочатку додайте хоча б одного вчителя.');
      return;
    }
    const title = document.getElementById('modal-mandatory-title');
    const idInp = document.getElementById('mandatory-id');
    const clsSel = document.getElementById('mandatory-class');
    const typeSel = document.getElementById('mandatory-type');
    const nameInp = document.getElementById('mandatory-name');
    const hoursInp = document.getElementById('mandatory-hours');

    if (mandatoryId) {
      const m = getMandatoryById(mandatoryId);
      if (!m) return;
      title.textContent = 'Редагувати обов’язковий предмет';
      idInp.value = m.id;
      clsSel.value = m.classId;
      typeSel.value = m.type;
      nameInp.value = m.name;
      hoursInp.value = m.hours;
      populateTeacherSelect('mandatory-teacher', m.teacherId);
    } else {
      title.textContent = 'Додати обов’язковий предмет';
      idInp.value = '';
      clsSel.value = document.getElementById('filter-mandatory-class').value !== 'all'
        ? document.getElementById('filter-mandatory-class').value
        : 'c0';
      typeSel.value = 'basic';
      nameInp.value = '';
      hoursInp.value = 2;
      populateTeacherSelect('mandatory-teacher');
    }
    openModal('modal-mandatory');
    nameInp.focus();
  }

  function updateElectiveSumPreview() {
    const c0 = Math.max(0, parseInt(document.getElementById('elective-c0').value, 10) || 0);
    const c1 = Math.max(0, parseInt(document.getElementById('elective-c1').value, 10) || 0);
    const c2 = Math.max(0, parseInt(document.getElementById('elective-c2').value, 10) || 0);
    const sum = c0 + c1 + c2;
    const note = document.getElementById('elective-sum-preview');
    if (sum < MIN_ELECTIVE_STUDENTS) {
      note.className = 'preview-note warn';
      note.textContent = `Разом учнів: ${sum} — Увага: менше ${MIN_ELECTIVE_STUDENTS} учнів у групі.`;
    } else {
      note.className = 'preview-note';
      note.textContent = `Разом учнів: ${sum} — Група відповідає мінімуму.`;
    }
  }

  function openElectiveModal(electiveId = null) {
    if (state.teachers.length === 0) {
      showToast('Спочатку додайте хоча б одного вчителя.');
      return;
    }
    const title = document.getElementById('modal-elective-title');
    const idInp = document.getElementById('elective-id');
    const nameInp = document.getElementById('elective-name');
    const hoursInp = document.getElementById('elective-hours');
    const c0Inp = document.getElementById('elective-c0');
    const c1Inp = document.getElementById('elective-c1');
    const c2Inp = document.getElementById('elective-c2');

    if (electiveId) {
      const el = getElectiveById(electiveId);
      if (!el) return;
      title.textContent = 'Редагувати вибірковий курс';
      idInp.value = el.id;
      nameInp.value = el.name;
      hoursInp.value = el.hours;
      c0Inp.value = el.counts.c0;
      c1Inp.value = el.counts.c1;
      c2Inp.value = el.counts.c2;
      populateTeacherSelect('elective-teacher', el.teacherId);
    } else {
      title.textContent = 'Додати вибірковий курс';
      idInp.value = '';
      nameInp.value = '';
      hoursInp.value = 1;
      c0Inp.value = 3;
      c1Inp.value = 3;
      c2Inp.value = 3;
      populateTeacherSelect('elective-teacher');
    }
    updateElectiveSumPreview();
    openModal('modal-elective');
    nameInp.focus();
  }

  function openSlotModal(day, lesson, classId) {
    currentSlotTarget = { day, lesson, classId };
    const slot = state.schedule[day][lesson];
    const title = document.getElementById('modal-slot-title');
    const body = document.getElementById('modal-slot-body');

    const cls = classId !== 'all' ? getClassById(classId) : null;
    title.textContent = cls
      ? `${DAYS[day]}, ${lesson + 1}-й урок · ${cls.name} (${cls.profile})`
      : `${DAYS[day]}, ${lesson + 1}-й урок · Вся паралель`;

    let html = '';

    const busyTeachers = new Set();
    if (slot.type === 'regular') {
      for (const c of state.classes) {
        if (c.id === classId) continue;
        const mid = slot.cells[c.id];
        if (!mid) continue;
        const m = getMandatoryById(mid);
        if (m && m.teacherId) busyTeachers.add(m.teacherId);
      }
    }

    if (cls) {
      const mandatoryList = state.mandatory.filter((m) => m.classId === cls.id);
      html += `<div class="slot-section-title">Обов’язкові предмети (${escapeHtml(cls.name)})</div>`;
      html += `<div class="slot-option-list">`;
      if (mandatoryList.length === 0) {
        html += `<div class="slot-option-sub">Немає предметів для цього класу.</div>`;
      } else {
        for (const m of mandatoryList) {
          const teacher = getTeacherById(m.teacherId);
          const placed = countPlacedMandatory(m.id);
          const isBusy = busyTeachers.has(m.teacherId);
          html += `
            <button class="slot-option-btn" type="button" data-pick-mandatory="${m.id}">
              <div>
                <div class="slot-option-main">${escapeHtml(m.name)} <span class="badge ${m.type === 'profile' ? 'badge-profile' : 'badge-basic'}">${m.type === 'profile' ? 'Профіль' : 'База'}</span></div>
                <div class="slot-option-sub">${teacher ? escapeHtml(getShortName(teacher.name)) : '—'}</div>
              </div>
              <div class="slot-option-right ${isBusy ? 'busy' : ''}">
                ${isBusy ? '⚠ Зайнятий' : `${placed}/${m.hours} год`}
              </div>
            </button>
          `;
        }
      }
      html += `</div>`;
    }

    html += `<div class="slot-section-title">Вибіркові курси (зарезервує слот для всієї паралелі)</div>`;
    html += `<div class="slot-option-list">`;
    if (state.electives.length === 0) {
      html += `<div class="slot-option-sub">Немає вибіркових курсів.</div>`;
    } else {
      for (const el of state.electives) {
        const teacher = getTeacherById(el.teacherId);
        const placed = countPlacedElective(el.id);
        const sum = getElectiveSum(el);
        html += `
          <button class="slot-option-btn elective" type="button" data-pick-elective="${el.id}">
            <div>
              <div class="slot-option-main">${escapeHtml(el.name)} <span class="badge badge-elective">${sum} учн.</span></div>
              <div class="slot-option-sub">${teacher ? escapeHtml(getShortName(teacher.name)) : '—'} · синхронно 10-А, 10-Б, 10-В</div>
            </div>
            <div class="slot-option-right">${placed}/${el.hours} год</div>
          </button>
        `;
      }
    }
    html += `</div>`;

    body.innerHTML = html;

    body.querySelectorAll('[data-pick-mandatory]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const mid = btn.dataset.pickMandatory;
        if (state.schedule[day][lesson].type === 'elective') {
          state.schedule[day][lesson] = { type: 'regular', cells: { c0: null, c1: null, c2: null } };
        }
        state.schedule[day][lesson].cells[classId] = mid;
        closeModal('modal-slot');
        saveState('Урок призначено');
        renderKPIs();
        renderSchedule();
      });
    });

    body.querySelectorAll('[data-pick-elective]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const eid = btn.dataset.pickElective;
        state.schedule[day][lesson] = { type: 'elective', electiveId: eid };
        closeModal('modal-slot');
        saveState('Вибірковий курс синхронізовано для всієї паралелі');
        renderKPIs();
        renderSchedule();
      });
    });

    openModal('modal-slot');
  }

  // ===== AUTO-GENERATE DRAFT =====
  function autoGenerateSchedule() {
    const newSched = createEmptySchedule();

    const electiveQueue = [];
    for (const el of state.electives) {
      for (let i = 0; i < Number(el.hours || 0); i++) {
        electiveQueue.push(el.id);
      }
    }

    const preferredElectiveSlots = [];
    for (let d = 0; d < DAYS.length; d++) {
      preferredElectiveSlots.push([d, 5], [d, 4], [d, 6]);
    }

    let eIdx = 0;
    for (const [d, l] of preferredElectiveSlots) {
      if (eIdx >= electiveQueue.length) break;
      newSched[d][l] = { type: 'elective', electiveId: electiveQueue[eIdx++] };
    }

    const remaining = state.mandatory
      .map((m) => ({ ...m, left: Number(m.hours || 0) }))
      .sort((a, b) => (b.type === 'profile' ? 1 : 0) - (a.type === 'profile' ? 1 : 0) || b.left - a.left);

    function isTeacherBusyAt(d, l, teacherId) {
      const slot = newSched[d][l];
      if (slot.type !== 'regular') return true;
      for (const c of state.classes) {
        const mid = slot.cells[c.id];
        if (!mid) continue;
        const m = getMandatoryById(mid);
        if (m && m.teacherId === teacherId) return true;
      }
      return false;
    }

    function countSameSubjectInDay(d, classId, mandatoryId) {
      let c = 0;
      for (let l = 0; l < LESSONS_PER_DAY; l++) {
        const slot = newSched[d][l];
        if (slot.type === 'regular' && slot.cells[classId] === mandatoryId) c++;
      }
      return c;
    }

    let placedAll = true;
    for (const item of remaining) {
      while (item.left > 0) {
        let placed = false;

        const dayOrder = [0, 1, 2, 3, 4].sort((a, b) => {
          const ca = newSched[a].filter((s) => s.type === 'regular' && s.cells[item.classId]).length;
          const cb = newSched[b].filter((s) => s.type === 'regular' && s.cells[item.classId]).length;
          return ca - cb;
        });

        for (const d of dayOrder) {
          if (countSameSubjectInDay(d, item.classId, item.id) >= 1) continue;
          for (let l = 0; l < LESSONS_PER_DAY; l++) {
            const slot = newSched[d][l];
            if (slot.type === 'regular' && !slot.cells[item.classId] && !isTeacherBusyAt(d, l, item.teacherId)) {
              slot.cells[item.classId] = item.id;
              item.left--;
              placed = true;
              break;
            }
          }
          if (placed) break;
        }

        if (!placed) {
          for (const d of dayOrder) {
            for (let l = 0; l < LESSONS_PER_DAY; l++) {
              const slot = newSched[d][l];
              if (slot.type === 'regular' && !slot.cells[item.classId] && !isTeacherBusyAt(d, l, item.teacherId)) {
                slot.cells[item.classId] = item.id;
                item.left--;
                placed = true;
                break;
              }
            }
            if (placed) break;
          }
        }

        if (!placed) {
          placedAll = false;
          break;
        }
      }
    }

    state.schedule = newSched;
    saveState(placedAll
      ? 'Чорновий розклад згенеровано без конфліктів!'
      : 'Чорновий розклад згенеровано (деякі години не вмістилися — перевірте навантаження).');
    renderAll();
  }

  // ===== EXPORT CSV =====
  function exportCSV() {
    const [c0, c1, c2] = state.classes;
    const rows = [
      [`Конструктор розкладу 10-х класів (${state.semester}-й семестр) · ${RULES ? RULES.meta.shortRef : ''}`],
      ['День', 'Урок', `${c0.name} (${c0.profile})`, `${c1.name} (${c1.profile})`, `${c2.name} (${c2.profile})`]
    ];

    for (let d = 0; d < DAYS.length; d++) {
      for (let l = 0; l < LESSONS_PER_DAY; l++) {
        const slot = state.schedule[d][l];
        if (slot.type === 'elective') {
          const el = getElectiveById(slot.electiveId);
          const teacher = el ? getTeacherById(el.teacherId) : null;
          const label = `Вибірковий: ${el ? el.name : ''} (${teacher ? getShortName(teacher.name) : ''})`;
          rows.push([DAYS[d], l + 1, label, label, label]);
        } else {
          const cells = [c0, c1, c2].map((cls) => {
            const mid = slot.cells[cls.id];
            if (!mid) return '';
            const m = getMandatoryById(mid);
            const t = m ? getTeacherById(m.teacherId) : null;
            return `${m ? m.name : ''} (${t ? getShortName(t.name) : ''})`;
          });
          rows.push([DAYS[d], l + 1, ...cells]);
        }
      }
    }

    const csv = '\uFEFF' + rows
      .map((r) => r.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(';'))
      .join('\r\n');

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `rozklad-10-klasy-sem${state.semester}.csv`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast(`Файл rozklad-10-klasy-sem${state.semester}.csv експортовано`);
  }

  // ===== EXPORT EXCEL (.xlsx) =====
  function exportScheduleToXlsx() {
    if (typeof XLSX === 'undefined') {
      showToast('Не завантажилася бібліотека SheetJS (XLSX). Перевірте інтернет або підключення скрипта.');
      return;
    }

    const wb = XLSX.utils.book_new();
    const [c0, c1, c2] = state.classes;

    const gridRows = [
      [`Конструктор розкладу 10-х класів (${state.semester}-й семестр) · ${RULES ? RULES.meta.shortRef : ''}`],
      ['День', 'Урок', `${c0.name} (${c0.profile})`, `${c1.name} (${c1.profile})`, `${c2.name} (${c2.profile})`]
    ];

    for (let d = 0; d < DAYS.length; d++) {
      for (let l = 0; l < LESSONS_PER_DAY; l++) {
        const slot = state.schedule[d][l];
        if (slot.type === 'elective') {
          const el = getElectiveById(slot.electiveId);
          const teacher = el ? getTeacherById(el.teacherId) : null;
          const label = `Вибірковий: ${el ? el.name : '—'} (${teacher ? getShortName(teacher.name) : '—'})`;
          gridRows.push([DAYS[d], l + 1, label, label, label]);
        } else {
          const cells = [c0, c1, c2].map((cls) => {
            const mid = slot.cells[cls.id];
            if (!mid) return '';
            const m = getMandatoryById(mid);
            const t = m ? getTeacherById(m.teacherId) : null;
            return `${m ? m.name : '—'} (${t ? getShortName(t.name) : '—'})`;
          });
          gridRows.push([DAYS[d], l + 1, ...cells]);
        }
      }
    }

    const wsGrid = XLSX.utils.aoa_to_sheet(gridRows);
    wsGrid['!cols'] = [
      { wch: 14 }, // День
      { wch: 8 },  // Урок
      { wch: 46 }, // 10-А
      { wch: 46 }, // 10-Б
      { wch: 46 }  // 10-В
    ];
    XLSX.utils.book_append_sheet(wb, wsGrid, 'Розклад');

    const mandRows = [['Клас', 'Предмет', 'Тип', 'Учитель', 'Год/тиж']];
    state.mandatory.forEach((m) => {
      const cls = getClassById(m.classId);
      const t = getTeacherById(m.teacherId);
      mandRows.push([
        cls ? cls.name : m.classId,
        m.name,
        m.type === 'profile' ? 'Профільний' : 'Базовий',
        t ? t.name : '—',
        Number(m.hours || 0)
      ]);
    });
    const wsMand = XLSX.utils.aoa_to_sheet(mandRows);
    wsMand['!cols'] = [
      { wch: 10 }, // Клас
      { wch: 40 }, // Предмет
      { wch: 14 }, // Тип
      { wch: 30 }, // Учитель
      { wch: 10 }  // Год/тиж
    ];
    XLSX.utils.book_append_sheet(wb, wsMand, 'Обов’язкові');

    const fileName = `rozklad-10-klasy-sem${state.semester}.xlsx`;
    XLSX.writeFile(wb, fileName);
    showToast(`Файл ${fileName} експортовано`);
  }

  // ===== ESCAPE HELPERS =====
  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function escapeAttr(str) {
    return escapeHtml(str);
  }

  // ===== EVENT WIRING =====
  function initEvents() {
    document.querySelectorAll('.tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = btn.dataset.tab;
        document.querySelectorAll('.tab-btn').forEach((b) => {
          const active = b === btn;
          b.classList.toggle('active', active);
          b.setAttribute('aria-selected', String(active));
        });
        document.querySelectorAll('.tab-panel').forEach((p) => {
          p.classList.toggle('active', p.id === `tab-${target}`);
        });
        if (target === 'schedule') {
          renderKPIs();
          renderSchedule();
        }
      });
    });

    const semSel = document.getElementById('semester-select');
    if (semSel) {
      semSel.addEventListener('change', (e) => {
        state.semester = Number(e.target.value) === 2 ? 2 : 1;
        saveState(`Обрано ${state.semester}-й семестр 10-го класу`);
        renderAll();
      });
    }

    const xlsxBtn = document.getElementById('export-xlsx-btn');
    if (xlsxBtn) xlsxBtn.addEventListener('click', exportScheduleToXlsx);

    document.getElementById('btn-export-csv').addEventListener('click', exportCSV);
    document.getElementById('btn-reset-demo').addEventListener('click', () => {
      if (!confirm('Скинути всі дані та розклад до початкових демо-даних (згідно з наказом МОН № 1674)?')) return;
      state = createDemoState();
      saveState('Демо-дані (ред. № 1674) відновлено');
      renderAll();
    });

    document.getElementById('btn-add-teacher').addEventListener('click', () => openTeacherModal());
    document.getElementById('btn-add-mandatory').addEventListener('click', () => openMandatoryModal());
    document.getElementById('btn-add-elective').addEventListener('click', () => openElectiveModal());
    document.getElementById('filter-mandatory-class').addEventListener('change', renderMandatory);

    document.getElementById('btn-auto-generate').addEventListener('click', autoGenerateSchedule);
    document.getElementById('btn-clear-grid').addEventListener('click', () => {
      if (!confirm('Очистити всю сітку розкладу?')) return;
      state.schedule = createEmptySchedule();
      saveState('Сітку розкладу очищено');
      renderKPIs();
      renderSchedule();
    });

    document.querySelectorAll('[data-close]').forEach((btn) => {
      btn.addEventListener('click', () => closeModal(btn.dataset.close));
    });
    document.querySelectorAll('.modal-backdrop').forEach((bg) => {
      bg.addEventListener('click', (e) => {
        if (e.target === bg) bg.hidden = true;
      });
    });

    document.getElementById('form-teacher').addEventListener('submit', (e) => {
      e.preventDefault();
      const id = document.getElementById('teacher-id').value;
      const name = document.getElementById('teacher-name').value.trim();
      const subjects = document.getElementById('teacher-subjects').value.trim();
      if (!name) return;
      if (id) {
        const t = getTeacherById(id);
        if (t) { t.name = name; t.subjects = subjects; }
      } else {
        state.teachers.push({ id: uid('t'), name, subjects });
      }
      closeModal('modal-teacher');
      saveState('Довідник учителів оновлено');
      renderAll();
    });

    document.getElementById('form-mandatory').addEventListener('submit', (e) => {
      e.preventDefault();
      const id = document.getElementById('mandatory-id').value;
      const classId = document.getElementById('mandatory-class').value;
      const type = document.getElementById('mandatory-type').value;
      const name = document.getElementById('mandatory-name').value.trim();
      const teacherId = document.getElementById('mandatory-teacher').value;
      const hours = Math.max(1, parseInt(document.getElementById('mandatory-hours').value, 10) || 1);
      if (!name) return;
      if (id) {
        const m = getMandatoryById(id);
        if (m) Object.assign(m, { classId, type, name, teacherId, hours });
      } else {
        state.mandatory.push({ id: uid('m'), classId, type, name, teacherId, hours });
      }
      closeModal('modal-mandatory');
      saveState('Обов’язкові компоненти оновлено');
      renderAll();
    });

    document.getElementById('form-elective').addEventListener('submit', (e) => {
      e.preventDefault();
      const id = document.getElementById('elective-id').value;
      const name = document.getElementById('elective-name').value.trim();
      const teacherId = document.getElementById('elective-teacher').value;
      const hours = Math.max(1, parseInt(document.getElementById('elective-hours').value, 10) || 1);
      const counts = {
        c0: Math.max(0, parseInt(document.getElementById('elective-c0').value, 10) || 0),
        c1: Math.max(0, parseInt(document.getElementById('elective-c1').value, 10) || 0),
        c2: Math.max(0, parseInt(document.getElementById('elective-c2').value, 10) || 0)
      };
      if (!name) return;
      if (id) {
        const el = getElectiveById(id);
        if (el) Object.assign(el, { name, teacherId, hours, counts });
      } else {
        state.electives.push({ id: uid('e'), name, teacherId, hours, counts });
      }
      closeModal('modal-elective');
      saveState('Вибіркові курси оновлено');
      renderAll();
    });

    ['elective-c0', 'elective-c1', 'elective-c2'].forEach((id) => {
      document.getElementById(id).addEventListener('input', updateElectiveSumPreview);
    });

    document.getElementById('btn-clear-slot').addEventListener('click', () => {
      if (!currentSlotTarget) return;
      const { day, lesson, classId } = currentSlotTarget;
      const slot = state.schedule[day][lesson];
      if (slot.type === 'elective' || classId === 'all') {
        state.schedule[day][lesson] = { type: 'regular', cells: { c0: null, c1: null, c2: null } };
      } else {
        slot.cells[classId] = null;
      }
      closeModal('modal-slot');
      saveState('Слот очищено');
      renderKPIs();
      renderSchedule();
    });
  }

  initEvents();
  renderAll();
})();