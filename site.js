const copy = {
 work:['ผลงาน','Work','作品'], about:['ประสบการณ์','Experience','经历'], contact:['ติดต่อ','Contact','联系我'],
 view:['ดูผลงาน','Explore projects','查看作品'], selected:['ผลงานคัดสรร','Selected projects','精选项目'],
 intro:['ผมฟิล์มครับ ผมพัฒนาระบบ AI ที่ช่วยให้คนค้นข้อมูลจากเอกสาร ถอดเสียงการประชุม และประเมินความเสี่ยงโรคในฟาร์มกุ้ง','I’m Film. I build AI systems that help people search documents, transcribe meetings and assess disease risks on shrimp farms.','我是 Film。我开发的 AI 系统帮助人们检索文档、转录会议，并评估养虾场的疾病风险。'],
 agent:['ผู้ช่วย AI สำหรับพนักงาน ค้นคู่มือและโครงการเก่า สรุปคำตอบพร้อมเอกสารต้นทางให้เปิดตรวจสอบได้','An AI assistant that searches internal manuals and past projects, then summarizes answers with source documents employees can check.','AI 助手检索内部手册和历史项目，汇总答案并附上原始文档，方便员工核对。'],
 shrimp:['ประเมินโรคกุ้ง','Shrimp health','虾病风险评估'],risk:['พัฒนาระบบให้กรมประมงเพื่อช่วยเกษตรกรประเมินความเสี่ยงโรคกุ้งจากข้อมูลและภาพที่ส่งเข้ามา พร้อมคำแนะนำเบื้องต้น','Built for Thailand’s Department of Fisheries to assess shrimp disease risk from farmers’ observations and photos, and suggest next steps.','为泰国渔业厅开发的系统，根据养殖户提交的信息和照片评估虾病风险，并提供初步建议。'],
 meeting:['สรุปการประชุม','Meeting reports','会议纪要'], report:['แปลงเสียงประชุมเป็นข้อความ แยกประเด็นสำคัญและงานที่ต้องติดตาม แล้วจัดทำรายงานที่ส่งออกเป็น PDF ได้','Converts meeting audio into a transcript, extracts key decisions and action items, and generates a downloadable PDF report.','将会议录音转成文字，提取重要决策和待办事项，生成可下载的 PDF 报告。'],
 enterprise:['พัฒนาผู้ช่วย AI สำหรับค้นความรู้ภายในองค์กร สรุปการประชุม ติดตามความคืบหน้างาน และเปรียบเทียบต้นทุนกับข้อมูลในระบบ ERP','Built AI tools for knowledge search, meeting summaries and progress tracking, and compared job costs against ERP records.','开发企业知识检索、会议摘要和工作进度跟踪工具，并将工作成本与 ERP 记录进行对比。'],
 public:['พัฒนาระบบ AI ให้กรมประมง ช่วยเจ้าหน้าที่สำนักงานประกันสังคมพิจารณาอุบัติเหตุตามเกณฑ์ และตรวจสอบใบแจ้งหนี้นำเข้า–ส่งออกให้การนิคมอุตสาหกรรมแห่งประเทศไทย','Built AI systems for the Department of Fisheries, accident case assessment at the Social Security Office, and import/export invoice verification for the Industrial Estate Authority of Thailand.','为泰国渔业厅开发 AI 系统，协助社会保障办公室评估事故案例，并为泰国工业园区管理局核验进出口发票。'],
 education:['การศึกษา','Education','教育背景'], degree:['เทคโนโลยีบัณฑิต สาขาเทคโนโลยีอิเล็กทรอนิกส์ คณะครุศาสตร์อุตสาหกรรมและเทคโนโลยี สถาบันเทคโนโลยีพระจอมเกล้าเจ้าคุณทหารลาดกระบัง · GPA 3.58','Bachelor of Technology in Electronic Technology, Faculty of Industrial Education and Technology, King Mongkut’s Institute of Technology Ladkrabang · GPA 3.58','泰国拉卡邦先皇理工学院，工业教育与技术学院，电子技术专业技术学士 · GPA 3.58'],skills:['เครื่องมือที่ใช้','Toolkit','技术栈'],top:['กลับด้านบน ↑','Back to top ↑','返回顶部 ↑'],theme:['โหมดมืด','Dark mode','深色模式']
};
const languages = [...document.querySelectorAll('button[lang]')];
const theme = document.querySelector('#theme');
function render(index, dark) {
 document.documentElement.lang = languages[index].lang;
 document.documentElement.classList.toggle('dark', dark);
 document.querySelectorAll('[data-t]').forEach(el => el.textContent = copy[el.dataset.t][index]);
 languages.forEach((el,i) => el.setAttribute('aria-pressed', i===index));
 theme.setAttribute('aria-label',copy.theme[index]);
 theme.setAttribute('aria-pressed',dark);
 try { localStorage.setItem('film-prefs', JSON.stringify([index,dark])); } catch {}
}
let prefs;
try { prefs = JSON.parse(localStorage.getItem('film-prefs')); } catch {}
render(...(languages[prefs?.[0]] ? prefs : [0,matchMedia('(prefers-color-scheme: dark)').matches]));
languages.forEach((el,i) => el.onclick = () => render(i,document.documentElement.classList.contains('dark')));
theme.onclick = () => render(languages.findIndex(el => el.lang===document.documentElement.lang),!document.documentElement.classList.contains('dark'));
for(let i=0;i<55;i++){
 const bar=document.createElement('i');
 bar.style.height=`${4+Math.abs(Math.sin(i*.46)*Math.cos(i*.12))*76}%`;
 document.querySelector('.wave').append(bar);
}