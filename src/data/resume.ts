export type SkillTier = 'primary' | 'frequent' | 'familiar';

export interface Resume {
  updated: string;
  basics: {
    headline: string;
  };
  summary: string[];
  strengths: { claim: string; proof: string }[];
  experience: {
    org: string;
    role: string;
    from: string;
    to?: string;
    location?: string;
    bullets: string[];
  }[];
  education: {
    school: string;
    degree: string;
    from: string;
    to: string;
    details: string[];
  }[];
  projects: {
    name: string;
    period: string;
    summary: string;
    bullets: string[];
    tags: string[];
  }[];
  research: {
    papers: { authors: string; title: string; venue: string; note?: string }[];
    patents: { authors: string; title: string; number: string }[];
  };
  stack: { group: string; items: { name: string; tier: SkillTier }[] }[];
  honors: { title: string; role?: string; date: string }[];
  extras: { label: string; value: string; href?: string }[];
  sourceNote: string;
}

export const tierLabels: Record<SkillTier, string> = {
  primary: '主力',
  frequent: '常用',
  familiar: '了解',
};

export const resume: Resume = {
  updated: '2026-09-26',
  basics: {
    headline: '系统设计与软件开发 · 协同导航 · 本地优先应用',
  },
  summary: [
    '控制工程硕士，现任中国电子科技集团公司第三十八研究所系统设计师，负责低空预警探测系统的联调联试、数据协议制定、指标计算验证与软件开发。',
    '硕士阶段围绕跨域集群协同导航开展研究，涉及 TDOA / FDOA / AOA 量测、自适应分簇、多传感器数据融合与 STM32 验证平台。',
  ],
  strengths: [
    {
      claim: '雷达系统交付',
      proof: '组织系统功能开发部署与联调联试，开发性能指标验证软件平台，并完成试验报告撰写。',
    },
    {
      claim: '协同导航算法',
      proof: '提出跨域集群协同导航构型优化与自适应分簇算法，完成 MATLAB 仿真及 C/C++ 算法验证。',
    },
    {
      claim: '多传感器与嵌入式验证',
      proof: '搭建 STM32 协同导航验证系统，集成 IMU、GNSS、UWB、RTK，实现多协议数据实时解析与在线存储。',
    },
    {
      claim: '科研与工程表达',
      proof: '发表 4 篇论文、2 项发明专利，具备科研报告、基金申请书与试验报告撰写经验。',
    },
  ],
  experience: [
    {
      org: '中国电子科技集团公司第三十八研究所',
      role: '系统设计师',
      from: '2025.04',
      location: '合肥',
      bullets: [
        '负责某低空预警探测系统的系统联调联试与试验报告撰写。',
        '制定系统数据协议，完成系统指标计算、数据处理与验证。',
        '开发系统性能指标验证软件平台，支持系统功能开发部署。',
      ],
    },
  ],
  education: [
    {
      school: '南京航空航天大学',
      degree: '控制工程 · 硕士',
      from: '2022.09',
      to: '2025.04',
      details: ['211 / 双一流', '专业绩点 4.12 / 5.00', '研究生学业奖学金一等奖', '科研创新先进个人'],
    },
    {
      school: '华中农业大学',
      degree: '自动化 · 本科',
      from: '2018.09',
      to: '2022.06',
      details: ['211 / 双一流', '专业绩点 3.59 / 4.00（前 20%）', '校级三好学生', '校优秀毕业生'],
    },
  ],
  projects: [
    {
      name: '某低空预警探测系统',
      period: '2025.04 — 至今',
      summary: '通过多频段雷达及光电设备集成，研制网络化协同探测系统。',
      bullets: [
        '组织完成系统功能开发部署，开展系统联调联试。',
        '开发系统性能指标验证软件平台，完成指标数据处理及报告撰写。',
      ],
      tags: ['雷达系统', '光电集成', '指标验证'],
    },
    {
      name: '跨域场景下集群系统协同导航关键技术研究',
      period: '2022.09 — 2025.04',
      summary: '通过集群节点间的相对信息量测，实现跨域场景下大规模集群系统的协同导航性能优化。',
      bullets: [
        '提出协同导航构型优化算法及自适应分簇算法，实现导航性能增强。',
        '搭建 STM32 协同导航验证系统，集成 IMU、GNSS、UWB、RTK 等模块。',
        '实现多传感器数据的实时解析、自适应传输、滤波修正及在线存储。',
      ],
      tags: ['国家自然科学基金 62073163', 'STM32', '协同导航'],
    },
    {
      name: '无人集群协同导航技术研究',
      period: '2022.09 — 2025.04',
      summary: '与航天科技九院九部、航天时代飞鸿公司合作，提高大规模无人机导航可靠性与精度。',
      bullets: [
        '完成基于 TDOA / FDOA 原理的协同导航模型构建与导航解算算法实现。',
        '设计 INS、GNSS、相对量测、导航输出等协同导航数据接口协议。',
        '作为学生第一作者合作完成发明专利 1 篇、中文核心期刊（EI 检索）论文 1 篇。',
      ],
      tags: ['TDOA / FDOA', '接口协议', '校企合作'],
    },
    {
      name: '群体相对导航机理与方法研究',
      period: '2022.09 — 2023.12',
      summary: 'JKW 智能体系技术项目，研究卫星拒止条件下导航误差协同抑制及自主重构。',
      bullets: [
        '完成 MATLAB 协同导航模型与 C/C++ 协同定位算法验证，掌握 STL 与 Eigen。',
        '作为主要负责人组织现场联调与验收，将定位算法模块集成至总体仿真平台。',
      ],
      tags: ['C/C++', 'Eigen', '系统验收'],
    },
  ],
  research: {
    papers: [
      {
        authors: 'Wang R, Wang S, Cong Q, et al.',
        title: 'A Collaborative Navigation with Optimal Clustering for Multi-layer Swarm Systems',
        venue: 'Guidance, Navigation and Control, 2026: 1–13',
        note: 'JCR Q3',
      },
      {
        authors: 'Wang S, Wang R, Xiong Z, et al.',
        title: 'An Adaptive Clustering Method of Collaborative Navigation for Cross-Domain Swarm System',
        venue: 'International Conference on Autonomous Unmanned Systems, 2024: 546–555',
        note: 'EI 检索 · 会议优秀论文',
      },
      {
        authors: '王融, 王思晨, 胡博 等',
        title: '异空域场景下飞行器集群协同导航构型优化方法',
        venue: '中国惯性技术学报, 2024, 32(11): 1102–1108+1116',
        note: '中文核心期刊 · EI 检索',
      },
      {
        authors: '王思晨, 王融, 丛瞿育 等',
        title: '异空域飞行器集群的协同定位分簇优化方法',
        venue: '无人系统技术, 2024, 7(06): 1–8',
      },
    ],
    patents: [
      {
        authors: '王融, 王思晨, 魏帅迎 等',
        title: '一种异空域分布的飞行器集群协同导航优化方法',
        number: '202310969946.8',
      },
      {
        authors: '王融, 王思晨, 熊智 等',
        title: '用于大规模跨域场景的集群系统分簇协同导航方法',
        number: '202410705991.7',
      },
    ],
  },
  stack: [
    {
      group: '系统与算法',
      items: [
        { name: '雷达系统设计', tier: 'primary' },
        { name: 'TDOA / FDOA / AOA', tier: 'primary' },
        { name: '协同导航', tier: 'primary' },
        { name: 'MATLAB', tier: 'primary' },
        { name: 'C / C++', tier: 'frequent' },
      ],
    },
    {
      group: '嵌入式与数据',
      items: [
        { name: 'STM32', tier: 'frequent' },
        { name: 'UART / LoRa', tier: 'frequent' },
        { name: 'FatFs', tier: 'familiar' },
        { name: 'Linux', tier: 'familiar' },
        { name: 'Eigen / STL', tier: 'familiar' },
      ],
    },
    {
      group: '站点与工具',
      items: [
        { name: 'Astro', tier: 'frequent' },
        { name: 'TypeScript', tier: 'frequent' },
        { name: 'Electron', tier: 'familiar' },
        { name: 'React', tier: 'familiar' },
      ],
    },
    {
      group: '语言与科研',
      items: [
        { name: '中文写作', tier: 'primary' },
        { name: '论文 / 专利撰写', tier: 'primary' },
        { name: '英语 CET-6（563）', tier: 'frequent' },
        { name: '科研报告', tier: 'primary' },
      ],
    },
  ],
  honors: [
    { title: '部门优秀新人', date: '2026.01' },
    { title: '“锦囊-2023”未来战争场景与创意征集赛 二等奖', role: '主要负责人', date: '2024.04' },
    { title: '空军首届航空创意挑战赛 优秀奖', role: '主要参与人', date: '2023.10' },
    { title: '国家级大学生创新创业训练计划 顺利结题', role: '主要参与人', date: '2022.05' },
    { title: '美国大学生数学建模竞赛 Honorable Mention', role: '队长', date: '2021.04' },
  ],
  extras: [
    { label: '足球', value: '校足球队成员（省赛第四），院足球队主力（校赛冠军），曾担任队长。' },
    { label: '摄影', value: '视觉中国、图虫网供稿人，累计供稿摄影作品十余张。' },
    { label: '协作', value: '善于组织与沟通，做事沉稳有条理，抗压能力强。' },
    { label: '作品', value: '查看本站的项目档案与开发记录。', href: '/projects/' },
  ],
  sourceNote: '内容整理自 2026-09-26 个人简历，项目与成果描述按原文压缩。',
};
