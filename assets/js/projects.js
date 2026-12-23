const labels = {
  detail: ['ดูรายละเอียด', 'View project', '查看项目'],
  back: ['ผลงานทั้งหมด', 'All projects', '全部作品'],
  next: ['โปรเจกต์ถัดไป', 'Next project', '下一个项目'],
  problem: ['โจทย์ของโปรเจกต์', 'The challenge', '项目背景'],
  flow: ['โครงสร้างการทำงาน', 'How it works', '工作流程'],
  missing: ['ไม่พบโปรเจกต์นี้', 'Project not found', '未找到项目'],
  steps: [['ข้อมูลนำเข้า','Input','输入'],['การประมวลผล','Processing','处理'],['ผลลัพธ์','Output','输出']]
};

const tags = list => `<div class="tags">${list.map(tag => `<span>${tag}</span>`).join('')}</div>`;
const link = project => `?project=${encodeURIComponent(project.id)}`;
const cover = project => `<div class="cover" data-id="${project.id}"><img src="assets/images/${project.image}" alt=""></div>`;

function showProjects(lang) {
  const id = new URLSearchParams(location.search).get('project');
  if (id === null) {
    document.querySelector('.grid').innerHTML = projects.map(project => `
      <a class="card" href="${link(project)}">
        ${cover(project)}
        <div class="info">
          ${tags(project.tags)}
          <h3>${project.title[lang]}</h3>
          <p>${project.summary[lang]}</p>
          <strong>${labels.detail[lang]} ↗</strong>
        </div>
      </a>`).join('');
    return;
  }

  const main = document.querySelector('main');
  const index = projects.findIndex(p => p.id === id);
  const back = `<a class="back" href="./index.html#work">← ${labels.back[lang]}</a>`;
  document.querySelectorAll('nav a:not([href="#contact"])').forEach(a => {
    a.href = `./index.html${a.hash}`;
  });
  if (index === -1) {
    main.innerHTML = `<section><h1>${labels.missing[lang]}</h1>${back}</section>`;
    return;
  }
  const project = projects[index];
  const next = projects[(index + 1) % projects.length];
  document.title = `${project.title[lang]} — Watcharaphon Pamayayang`;
  document.querySelector('meta[name="description"]').content = project.summary[lang];
  main.innerHTML = `
    ${back}
    <section class="case">
      <div>
        <small>0${index + 1} / ${project.company}</small>
        <h1>${project.title[lang]}</h1>
        <p>${project.summary[lang]}</p>
        ${tags(project.tags)}
      </div>
      ${cover(project)}
    </section>
    <section class="challenge"><h2>${labels.problem[lang]}</h2><p>${project.problem[lang]}</p></section>
    <section class="flow">
      <h2>${labels.flow[lang]}</h2>
      <ol>${project.steps.map((step,i) => `
        <li><small>0${i+1}</small><h3>${labels.steps[i][lang]}</h3><p>${step[lang]}</p></li>`).join('')}
      </ol>
    </section>
    <a class="next" href="${link(next)}"><small>${labels.next[lang]}</small><h3>${next.title[lang]} →</h3></a>`;
}
