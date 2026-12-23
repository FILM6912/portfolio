// Localized fields follow the order TH, EN, ZH-Hans.
const projects = [
  {
    id: 'corporate-brain', company: 'A.I.Technology', image: 'brain.webp',
    gallery: [
      ['login','เข้าสู่ระบบ Corporate Brain','Corporate Brain sign-in','登录界面'],
      ['search','ค้นหาความรู้ในองค์กร','Knowledge search','企业知识检索'],
      ['answer','คำตอบพร้อมภาพจากคู่มือ','Answer with a manual illustration','附带手册插图的回答']
    ],
    title: ['Corporate Brain', 'Corporate Brain', 'Corporate Brain'],
    tags: ['AI Agent', 'RAG', 'LLM'],
    summary: ['ผู้ช่วยค้นความรู้ในองค์กรที่แสดงเอกสารอ้างอิงพร้อมคำตอบ', 'An internal search assistant that answers questions with source documents.', '提供答案和参考文档的企业知识助手。'],
    problem: ['เมื่อต้องแก้ปัญหาหน้างาน พนักงานอาจไม่รู้ว่าคำตอบอยู่ในคู่มือฉบับไหน หรือมีโครงการใดเคยแก้ปัญหาคล้ายกันมาก่อน', 'When troubleshooting, employees may not know which manual to open or which past project addressed a similar issue.', '员工在排查问题时，可能不知道该查阅哪份手册，也不清楚哪些过往项目遇到过类似问题。'],
    steps: [
      ['พนักงานพิมพ์คำถาม เช่น ขอขั้นตอนใช้งานอุปกรณ์ โดยไม่ต้องระบุชื่อไฟล์', 'An employee asks how to operate a device without needing to know the filename.', '员工直接询问设备操作步骤，无需知道文件名。'],
      ['ระบบค้นเนื้อหาที่เกี่ยวข้องจากคู่มือและข้อมูลโครงการ แล้วส่งบริบทให้โมเดลภาษาสรุปคำตอบ', 'The system retrieves relevant passages from manuals and project records for a language model to summarize.', '系统检索手册和项目资料中的相关段落，交给语言模型总结。'],
      ['พนักงานอ่านคำตอบและเปิดเอกสารต้นฉบับเพื่อเทียบขั้นตอนหรือดูภาพประกอบก่อนนำไปใช้', 'Employees can check instructions and illustrations against the original document before acting.', '员工可以打开原文，核对步骤和插图后再操作。']
    ]
  },
  {
    id: 'shrimp-health', company: 'Weaverbase', image: 'fish.webp',
    gallery: [
      ['telemed','หน้าแรกของระบบ Telemedicine','Telemedicine home','远程诊疗首页'],
      ['intake','เลือกอาการและแนบภาพกุ้ง','Symptoms and photo upload','选择症状并上传图片'],
      ['assessment','ผลคัดกรองและคำแนะนำ','Screening results and guidance','筛查结果和建议']
    ],
    title: ['ระบบประเมินโรคกุ้ง', 'Shrimp Health', '虾病风险评估'],
    tags: ['Telemedicine', 'AI'],
    summary: ['ระบบของกรมประมงที่ช่วยเกษตรกรประเมินความเสี่ยงโรคกุ้งเบื้องต้น', 'A disease risk screening tool for shrimp farmers, developed for Thailand’s Department of Fisheries.', '为泰国渔业厅开发的养虾场疾病风险初筛工具。'],
    problem: ['เมื่อพบกุ้งมีอาการผิดปกติ เกษตรกรต้องรวบรวมทั้งข้อมูลการเลี้ยง อาการ และภาพถ่าย เพื่ออธิบายสถานการณ์ให้ผู้เชี่ยวชาญเข้าใจ', 'Farmers need to bring together pond conditions, observed symptoms and photos to explain a potential disease outbreak to a specialist.', '发现异常时，养殖户需要汇总养殖环境、症状和照片，向专家说明情况。'],
    steps: [
      ['เกษตรกรกรอกข้อมูลการเลี้ยง เลือกอาการที่สังเกตพบ และแนบภาพกุ้ง', 'Farmers describe farming conditions, select symptoms and attach shrimp photos.', '养殖户填写养殖情况、选择症状并上传虾的照片。'],
      ['ระบบใช้ข้อมูลที่ส่งมาเพื่อประเมินความเสี่ยงและระบุโรคที่อาจเกี่ยวข้อง', 'The system assesses the submission and identifies possible disease risks.', '系统根据提交的信息评估风险，列出可能相关的疾病。'],
      ['เกษตรกรอ่านคำแนะนำเบื้องต้นและใช้ผลประกอบการปรึกษาผู้เชี่ยวชาญ ผลคัดกรองไม่ใช่คำวินิจฉัยยืนยัน', 'Farmers receive preliminary guidance to discuss with a specialist. Screening is not a confirmed diagnosis.', '养殖户可参考初步建议并咨询专家。筛查结果不等同于确诊。']
    ]
  },
  {
    id: 'meeting-ai', company: 'A.I.Technology', image: 'wave.svg',
    gallery: [
      ['transcript','บทถอดเสียงและสรุปการประชุม','Transcript and summary','文字记录与摘要'],
      ['actions','ตารางงานที่ต้องติดตาม','Action items','待办事项'],
      ['export','ตัวอย่างรายงาน PDF','PDF report preview','PDF 报告预览']
    ],
    title: ['ผู้ช่วยสรุปการประชุม', 'Meeting Assistant', '会议助手'],
    tags: ['ASR', 'NLP', 'PDF'],
    summary: ['เปลี่ยนเสียงประชุมเป็นบันทึกการสนทนา สรุปประเด็นและงานที่ต้องติดตาม', 'Turn meeting audio into a transcript, decisions and follow-up tasks.', '把会议录音整理为文字记录、决策和待办事项。'],
    problem: ['หลังประชุม ทีมต้องย้อนฟังเสียงเพื่อรวบรวมข้อสรุปและตรวจว่าใครรับผิดชอบงานใด การมีทั้งบทถอดเสียงและสรุปช่วยให้ตรวจรายละเอียดได้ในที่เดียว', 'Teams often replay recordings to recover decisions and task owners. Keeping a transcript beside a summary lets them check both in one place.', '团队经常需要回听录音，确认决策和任务负责人。将文字记录与摘要并排展示，便于核对细节。'],
    steps: [
      ['ระบบรับเสียงจากไฟล์บันทึกการประชุมและถอดเป็นข้อความตามลำดับเวลา', 'Speech recognition converts the meeting recording into a time-aligned transcript.', '语音识别将会议录音转为带时间标记的文字记录。'],
      ['โมเดลภาษาสรุปหัวข้อสำคัญ แยกข้อสรุปและรายการงานที่ต้องติดตามจากบทสนทนา', 'A language model extracts discussion topics, decisions and action items from the transcript.', '语言模型从对话中提取议题、决策和待办事项。'],
      ['ทีมตรวจทานสรุปเทียบกับบทถอดเสียง แล้วส่งออกรายงาน PDF เพื่อแชร์กับผู้เกี่ยวข้อง', 'The team checks the summary against the transcript and exports a PDF report for stakeholders.', '团队对照文字记录核查摘要，再导出 PDF 报告与相关人员共享。']
    ]
  }
];
