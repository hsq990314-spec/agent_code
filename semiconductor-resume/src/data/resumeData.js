// ============================================================
// 📋 简历数据配置文件 - 在这里填写你的个人信息
//    修改此文件后，前端页面会自动更新
// ============================================================

export default {
  // ---- 基本信息 ----
  basic: {
    name: "张三",                    // 你的姓名
    title: "半导体存储芯片工程师",      // 职位头衔
    subtitle: "NAND Flash / DRAM / 先进封装",  // 副标题/专注领域
    avatar: "",                      // 头像URL，留空则显示默认图标
    motto: "以芯驱动未来，以存赋能世界",   // 个人座右铭
  },

  // ---- 联系方式 ----
  contact: {
    email: "your.email@example.com",
    phone: "+86 138-XXXX-XXXX",
    location: "中国 · 上海",
    linkedin: "",                     // LinkedIn链接，留空则不显示
    github: "",                       // GitHub链接，留空则不显示
    website: "",                      // 个人网站，留空则不显示
  },

  // ---- 个人简介 ----
  about: `在这里填写你的个人简介...

例如：拥有X年半导体存储芯片行业经验，专注于NAND Flash与DRAM芯片的设计、验证与量产。
熟悉3D NAND架构、LDPC纠错算法、磨损均衡策略及存储控制器设计。
曾参与多款消费级/企业级SSD主控芯片的开发，具备从RTL设计到量产导入的全流程经验。`,

  // ---- 专业技能 ----
  // 每个技能组包含: category(分类名), skills(技能列表)
  // 每个技能: name(名称), level(熟练度 0-100)
  skills: [
    {
      category: "芯片设计",
      icon: "⚡",
      skills: [
        { name: "Verilog / SystemVerilog", level: 90 },
        { name: "RTL 设计与验证", level: 85 },
        { name: "FPGA 原型验证", level: 80 },
        { name: "时序分析 (STA)", level: 75 },
      ],
    },
    {
      category: "存储技术",
      icon: "💾",
      skills: [
        { name: "3D NAND Flash", level: 90 },
        { name: "DRAM / DDR5", level: 85 },
        { name: "LDPC 纠错编码", level: 80 },
        { name: "FTL 固件算法", level: 75 },
      ],
    },
    {
      category: "工具与流程",
      icon: "🔧",
      skills: [
        { name: "Cadence / Synopsys EDA", level: 85 },
        { name: "Python / Perl 脚本", level: 80 },
        { name: "Linux 开发环境", level: 85 },
        { name: "Git / SVN 版本管理", level: 80 },
      ],
    },
    {
      category: "系统知识",
      icon: "🌐",
      skills: [
        { name: "PCIe / NVMe 协议", level: 80 },
        { name: "UFS / eMMC 协议", level: 75 },
        { name: "先进封装 (CoWoS/InFO)", level: 70 },
        { name: "芯片测试与良率分析", level: 75 },
      ],
    },
  ],

  // ---- 工作经历 ----
  // 每段经历: company(公司), role(职位), period(时间段), description(描述), highlights(亮点列表)
  experience: [
    {
      company: "XX半导体有限公司",
      role: "高级存储芯片设计工程师",
      period: "2020.06 - 至今",
      description: "负责3D NAND Flash控制器芯片的架构设计与RTL实现，主导纠错算法模块的开发与优化。",
      highlights: [
        "主导128层3D NAND控制器芯片设计，实现4KB/8KB混合页管理",
        "优化LDPC纠错引擎，将误码率降低2个数量级",
        "推动芯片从设计到量产的全流程，良率提升至95%以上",
        "申请发明专利3项，其中1项已授权",
      ],
    },
    {
      company: "YY集成电路设计公司",
      role: "数字IC设计工程师",
      period: "2017.07 - 2020.05",
      description: "参与DDR4/DDR5 DRAM控制器IP的设计与验证，负责时序控制和数据通路模块开发。",
      highlights: [
        "完成DDR5控制器数据通路RTL设计，支持速率达6400Mbps",
        "开发自动化验证脚本，验证效率提升40%",
        "参与芯片Bring-up调试，解决3个关键时序Bug",
      ],
    },
    {
      company: "ZZ微电子科技",
      role: "助理工程师",
      period: "2015.07 - 2017.06",
      description: "参与eMMC 5.1存储控制器FPGA原型验证与固件开发。",
      highlights: [
        "搭建FPGA验证平台，完成eMMC协议一致性测试",
        "开发磨损均衡与垃圾回收算法原型",
      ],
    },
  ],

  // ---- 教育背景 ----
  education: [
    {
      school: "XX大学",
      degree: "硕士",
      major: "微电子学与固体电子学",
      period: "2013.09 - 2015.06",
      description: "研究方向：NAND Flash可靠性增强技术，发表SCI论文2篇",
    },
    {
      school: "XX大学",
      degree: "学士",
      major: "电子信息工程",
      period: "2009.09 - 2013.06",
      description: "GPA: 3.8/4.0，获国家奖学金",
    },
  ],

  // ---- 项目经历 ----
  projects: [
    {
      name: "128层3D NAND SSD主控芯片",
      role: "项目负责人",
      period: "2021.03 - 2023.12",
      description: "面向企业级SSD应用的高性能主控芯片，支持PCIe Gen4 x4接口，顺序读写速度达7GB/s和5GB/s。",
      tags: ["3D NAND", "PCIe Gen4", "LDPC", "28nm"],
    },
    {
      name: "DDR5内存控制器IP",
      role: "核心设计者",
      period: "2019.01 - 2020.05",
      description: "支持DDR5-6400规格的控制器IP，集成DFI 5.0接口，适用于SoC集成。",
      tags: ["DDR5", "DFI 5.0", "6400Mbps", "12nm"],
    },
    {
      name: "UFS 3.1存储控制器",
      role: "验证工程师",
      period: "2017.09 - 2018.12",
      description: "面向移动设备的UFS 3.1存储控制器，支持写入加速器和主机性能优化器。",
      tags: ["UFS 3.1", "Mobile Storage", "7nm"],
    },
  ],

  // ---- 证书与荣誉 ----
  certifications: [
    "发明专利：一种NAND Flash纠错方法及装置（已授权）",
    "发明专利：基于LDPC的存储系统数据保护方法（实审中）",
    "发明专利：3D NAND磨损均衡优化方法（实审中）",
    "XX半导体年度技术创新奖（2022）",
  ],

  // ---- 语言能力 ----
  languages: [
    { name: "中文", level: "母语" },
    { name: "英语", level: "流利 (CET-6 / 可作为工作语言)" },
  ],
}