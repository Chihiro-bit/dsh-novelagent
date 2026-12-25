window.__ModuleLoader__.load({
  id: '@local/dsh-novelagent',
  factory(require) {
    const React = require('react')
    const h = React.createElement
    const { useCallback, useEffect, useRef, useState } = React
    const NS = 'novelagent'

    const dictZh = {
      panel: 'NovelAgent 工作台',
      panelSubtitle: '小说创作工作台',
      loading: '正在打开工作台…',
      loadFailed: '读取失败：',
      retry: '重试',
      dismiss: '关闭',
      saved: '已保存。',
      unsaved: '未保存',
      saving: '保存中…',
      savedShort: '已保存',
      confirmDeleteProject: '确定永久删除这部小说及其全部章节、设定、记忆与剧情链吗？',
      confirmDiscard: '当前页面有未保存的修改，切换后会丢失。要继续吗？',
      confirmRegenerate: '确定重新生成这一章吗？生成后会新增一个章节版本。',
      modelLabel: 'DSH 模型',
      modelPanelTitle: '选择模型',
      modelProviderLabel: '模型提供方',
      modelNameLabel: '模型',
      modelEffortLabel: '思考强度',
      modelEffortDefault: '模型默认',
      modelUseDefault: '恢复 DSH 默认模型',
      modelApply: '应用',
      modelLoading: '正在读取可用模型列表…',
      modelLoadFailed: '读取模型列表失败：',
      modelEmpty: '没有读取到可选模型，将使用 DSH 当前默认模型。',
      modelApplied: '模型已切换。',
      modelDefaultRestored: '已恢复使用 DSH 默认模型。',
      modelCurrentDefault: 'DSH 当前默认：{model}',
      modelUsingDefault: '当前使用 DSH 默认模型',
      modelOverrideActive: '已自定义模型',
      localLibrary: '本地书库',
      chooseProject: '选择项目…',
      refreshButton: '刷新',
      saveAll: '保存全部',
      add: '+ 添加',
      remove: '删除',
      cancel: '取消',
      confirm: '确认',
      edit: '编辑',
      view: '查看',
      back: '返回',
      noData: '暂无内容',
      wordsUnit: '字',
      chaptersUnit: '章',
      charactersUnit: '人',
      versionsLabel: '版本',
      activeVersion: '当前',
      navProject: '项目',
      navProjectManage: '项目管理',
      navCreateNovel: 'AI 创建小说',
      navOverview: '总览',
      navOverviewProject: '项目总览',
      navCreative: '创作素材',
      navCharacters: '人物',
      navItems: '道具',
      navWorld: '世界观',
      navPlot: '剧情弧线',
      navStyle: '文风与约束',
      navSkills: '技能',
      navMemory: '记忆系统',
      navCreation: '创作',
      navFreeWrite: '自由创作',
      navPlotChain: '剧情链',
      navGeneration: '生成',
      navChapters: '章节阅读',
      navGenerate: '生成章节',
      pageProjects: '项目管理',
      pageCreate: 'AI 创建小说',
      pageDashboard: '项目总览',
      pageCharacters: '人物设定',
      pageItems: '道具设定',
      pageWorld: '世界观设定',
      pagePlot: '剧情弧线',
      pageStyle: '文风与约束',
      pageSkills: 'AI 技能',
      pageMemory: '故事记忆',
      pageFreeWrite: '自由创作',
      pagePlotChain: '剧情逻辑链',
      pageChapters: '章节阅读',
      pageGenerate: '生成章节',
      projectTitle: '项目管理',
      projectSearchPlaceholder: '搜索项目名称、书名或类型…',
      welcomeTitle: 'NovelAgent · 长篇小说创作工作台',
      welcomeText: '从一句灵感开始，搭建人物、世界观与剧情主线；自由写作与整章生成全程使用 DSH 当前模型，作品保存在本地书库。',
      aiCreateBtn: 'AI 一键创建小说',
      blankCreateBtn: '创建项目',
      noProjects: '还没有小说项目',
      noProjectsDesc: '可以先让 AI 根据一个想法生成书名、人物、世界观、剧情主线和文风，再开始逐章创作。',
      noMatch: '没有匹配的项目。',
      enterProject: '进入创作',
      deleteProject: '删除项目',
      updatedAt: '更新于',
      modelInfo: '使用 DSH 当前模型',
      quickCreateName: '项目名称',
      quickCreatePlaceholder: '例如：长夜行',
      quickCreate: '创建空白项目',
      createTitle: 'AI 创建小说',
      createSubtitle: '填写一个想法，AI 会补全小说基本设定、人物、世界观、剧情弧线与文风约束；也可以直接创建后手动填写。',
      aiFillAllBtn: 'AI 一键生成全部设定',
      aiFillAllHint: '会按顺序生成：小说基本信息 → 人物 → 世界观 → 剧情 → 文风与约束。耗时取决于模型速度。',
      createSaveBtn: '保存并创建',
      createTitleLabel: '小说标题',
      createGenreLabel: '类型',
      createToneLabel: '基调',
      createTargetWordsLabel: '目标总字数',
      createTargetChaptersLabel: '目标章节数',
      createSynopsisLabel: '故事梗概 / 想法',
      createIdeaLabel: '补充创作想法',
      createTitlePlaceholder: '例如：长夜行',
      createGenrePlaceholder: '例如：奇幻、悬疑、科幻',
      createTonePlaceholder: '例如：冷峻克制、温暖治愈',
      createSynopsisPlaceholder: '写下核心设定、主角目标、最大阻碍，或任何灵感片段。',
      createIdeaPlaceholder: '可选：希望出现的人物关系、意象、禁忌或参考作品。',
      createTitleRequired: '请至少填写小说标题或故事梗概。',
      aiCreating: 'AI 正在创作小说设定…',
      logsTitle: '生成进度',
      createSuccess: '小说已创建，可以开始补充设定和写作。',
      createFailed: '创建失败：',
      sectionNovel: '小说基本信息',
      sectionCharacters: '人物',
      sectionWorld: '世界观',
      sectionPlot: '剧情',
      sectionStyle: '文风与约束',
      sectionItems: '道具',
      sectionDone: '{section} 已生成',
      fillSuccess: 'AI 已生成：{section}',
      fillFailed: 'AI 生成失败：',
      dashboardTitle: '项目总览',
      dashboardSubtitle: '集中查看设定完成度与创作进度，快速进入各模块。',
      editNovelInfo: '编辑小说信息',
      collapseEdit: '收起编辑',
      novelInfoTitle: '小说信息',
      aiNovelFill: 'AI 补全信息',
      aiGenerating: 'AI 生成中…',
      placeholderSubGenres: '例如：学院、悬疑、成长',
      placeholderThemes: '例如：记忆、选择、代价',
      statChapters: '已写章节',
      statWords: '累计字数',
      statCharacters: '人物设定',
      statItems: '道具',
      statArcs: '剧情弧线',
      statMemory: '故事记忆',
      statSkills: '启用技能',
      statChaptersHint: '共 {total} 章',
      statWordsHint: '目标 {total} 字',
      statCharactersHint: '角色与关系',
      statItemsHint: '关键物件',
      statArcsHint: '篇章节点',
      statMemoryHint: '伏笔与角色状态',
      statSkillsHint: '后处理技能',
      quickActions: '快捷入口',
      recentChapters: '最近章节',
      noChaptersHint: '还没有章节，可以先去「自由创作」写第一章，或到「生成章节」让 AI 生成。',
      exportTitle: '导出作品',
      exportMd: 'Markdown',
      exportTxt: 'TXT',
      exportJson: 'JSON',
      fieldTitle: '标题',
      fieldGenre: '类型',
      fieldSubGenres: '细分类型',
      fieldTone: '基调',
      fieldThemes: '主题',
      fieldTargetWords: '目标总字数',
      fieldTargetChapters: '目标章节数',
      fieldSynopsis: '故事梗概',
      fieldBackground: '故事背景',
      fieldName: '名称',
      fieldRole: '定位 / 身份',
      fieldGender: '性别',
      fieldAge: '年龄',
      fieldPersonality: '性格与说话方式',
      fieldBackgroundStory: '背景经历',
      fieldGoals: '目标 / 动机（用顿号或逗号分隔）',
      fieldArc: '人物弧光',
      fieldRelationships: '人物关系',
      fieldTags: '标签（用顿号或逗号分隔）',
      targetName: '关系人物',
      relationDesc: '关系描述',
      addRelationship: '+ 关系',
      addCharacter: '+ 添加人物',
      aiGenerateCharacters: 'AI 生成人物',
      charactersTitle: '人物设定',
      charactersSubtitle: '记录核心人物的定位、性格、目标、背景、弧光与关系网络。',
      charactersEmpty: '还没有人物。可以让 AI 根据当前设定生成核心人物，或手动添加。',
      placeholderCharName: '人物姓名',
      placeholderCharRole: '例如：主角 / 侦探 / 反派的女儿',
      placeholderGender: '男 / 女 / 其他',
      placeholderAge: '例如：27',
      placeholderCharPersonality: '性格特点、说话方式、习惯动作…',
      placeholderCharBackground: '出身、经历、秘密…',
      placeholderCharGoals: '想要什么、害怕什么、驱动力…',
      placeholderCharArc: '人物在故事中会如何变化…',
      placeholderTargetName: '人物名',
      placeholderRelation: '例如：青梅竹马、互相利用',
      placeholderTags: '例如：冷静、毒舌、隐藏身份',
      itemsTitle: '道具设定',
      itemsSubtitle: '记录关键道具的外观、效果、来源、持有者与成长路径。',
      itemsEmpty: '还没有道具。可以手动添加，或让 AI 结合设定生成。',
      aiGenerateItems: 'AI 生成道具',
      addItem: '+ 添加道具',
      fieldCategory: '类别',
      fieldRarity: '稀有度',
      fieldSignificance: '重要程度',
      fieldStatus: '状态',
      fieldAliases: '别名（用顿号或逗号分隔）',
      fieldAppearance: '外观',
      fieldDescription: '描述',
      fieldEffects: '效果 / 用途',
      fieldCurrentLevel: '当前等级',
      fieldGrowthPath: '成长路径（用顿号或逗号分隔）',
      fieldEvolution: '进化 / 变化条件',
      fieldAbilities: '能力（用顿号或逗号分隔）',
      fieldRequirements: '使用条件',
      fieldOwner: '持有者',
      fieldBindingType: '绑定方式',
      fieldOrigin: '来历',
      placeholderItemName: '道具名称',
      placeholderCategory: '武器 / 信物 / 神秘物件…',
      placeholderRarity: '普通 / 稀有 / 传说…',
      placeholderSignificance: '核心 / 关键 / 普通',
      placeholderStatus: '完好 / 损坏 / 遗失…',
      placeholderAliases: '别名1、别名2',
      placeholderAppearance: '外形、材质、纹饰…',
      placeholderItemDesc: '用途、故事与秘密…',
      placeholderEffects: '使用后会发生什么…',
      placeholderCurrentLevel: '例如：封印状态',
      placeholderGrowthPath: '阶段1、阶段2',
      placeholderEvolution: '满足什么条件会变化…',
      placeholderAbilities: '能力1、能力2',
      placeholderRequirements: '谁能使用、需要付出什么…',
      placeholderOwner: '当前持有者',
      placeholderBindingType: '血脉 / 契约 / 无',
      placeholderOrigin: '来自哪里、由谁制造…',
      worldTitle: '世界观设定',
      worldSubtitle: '搭建时代、地理、历史、科技或超凡体系，以及势力和重要地点。',
      worldBasic: '基础设定',
      worldFactions: '势力组织',
      worldLocations: '重要地点',
      aiGenerateWorld: 'AI 生成世界观',
      aiGenerateFactions: 'AI 生成势力',
      aiGenerateLocations: 'AI 生成地点',
      addFaction: '+ 添加势力',
      addLocation: '+ 添加地点',
      factionsEmpty: '还没有势力组织。',
      locationsEmpty: '还没有重要地点。',
      fieldEra: '时代',
      fieldGeography: '地理格局',
      fieldHistory: '历史',
      fieldTech: '科技水平',
      fieldMagic: '魔法 / 超凡体系',
      fieldSociety: '社会结构',
      placeholderEra: '时代背景与整体氛围…',
      placeholderGeography: '世界/国家/城市的地理与气候…',
      placeholderHistory: '重大历史事件与遗留问题…',
      placeholderTech: '科技发展阶段与特色…',
      placeholderMagic: '力量体系、规则与代价…',
      placeholderSociety: '阶级、制度、生活方式…',
      placeholderFactionName: '势力名称',
      placeholderFactionDesc: '组织性质、成员与风格…',
      placeholderFactionGoals: '目标与诉求',
      placeholderFactionLeader: '首领 / 核心人物',
      placeholderFactionRelationships: '与其他势力的关系',
      placeholderLocationName: '地点名称',
      placeholderLocationDesc: '外观、氛围与功能…',
      placeholderLocationSignificance: '在剧情中的作用…',
      plotTitle: '剧情弧线',
      plotSubtitle: '明确故事前提、核心冲突与结局走向，并拆分为多篇章剧情弧线。',
      aiGeneratePlot: 'AI 生成剧情',
      addArc: '+ 添加弧线',
      arcsEmpty: '还没有剧情弧线。',
      fieldPremise: '故事前提',
      fieldCentralConflict: '核心冲突',
      fieldEndingHint: '结局走向',
      fieldArcName: '弧线名称',
      fieldArcDesc: '弧线描述',
      fieldKeyPoints: '剧情节点（每行一个）',
      placeholderPremise: '故事最核心的设定与矛盾…',
      placeholderCentralConflict: '贯穿全书的核心冲突…',
      placeholderEndingHint: '故事最终走向与结局暗示…',
      placeholderArcName: '例如：初入学院',
      placeholderArcDesc: '这一篇章会发生什么…',
      placeholderKeyPoints: '节点1\n节点2\n节点3',
      styleTitle: '文风与约束',
      styleSubtitle: '统一语气、句式、对话与描写偏好，并设置内容约束与一致性规则。',
      styleSection: '文风设置',
      constraintSection: '内容约束',
      aiGenerateStyle: 'AI 推荐文风',
      fieldVoice: '叙事视角',
      fieldLanguageStyle: '语言风格',
      fieldDialogueStyle: '对话风格',
      fieldRhythm: '句式节奏',
      fieldDescriptionPref: '描写偏好',
      fieldStyleNotes: '文风备注',
      fieldCustomInstructions: '自定义指令',
      fieldRating: '内容分级',
      fieldMinWords: '单章最低字数',
      fieldMaxWords: '单章最高字数',
      fieldForbiddenTopics: '禁止主题（每行一个）',
      fieldConsistencyRules: '一致性规则（每行一个）',
      fieldCustomRules: '自定义规则（每行一个）',
      placeholderVoice: '第一人称 / 第三人称限知 / 多视角…',
      placeholderLanguageStyle: '例如：克制、冷峻、细腻…',
      placeholderDialogueStyle: '例如：少用对白标签，潜台词丰富…',
      placeholderRhythm: '例如：长短句交替，紧张段落用短句…',
      placeholderDescriptionPref: '偏重环境、动作还是心理描写…',
      placeholderStyleNotes: '需要避免的表达、参考风格…',
      placeholderCustomInstructions: '写作时必须遵守的补充指令…',
      placeholderRating: '全年龄 / 成人 / 自定义',
      placeholderForbiddenTopics: '禁止的主题或元素…',
      placeholderConsistencyRules: '人物、世界、时间线一致性…',
      placeholderCustomRules: '其他写作规则…',
      skillsTitle: 'AI 技能',
      skillsSubtitle: '在生成流程中按触发时机自动处理大纲、正文或摘要；每个技能都是一段后处理指令。',
      addSkill: '+ 添加技能',
      skillsEmpty: '还没有技能。点击「添加技能」或从下方模板添加。',
      skillTemplates: '技能模板',
      skillTemplateApply: '+ 使用模板',
      fieldSkillName: '技能名称',
      fieldTrigger: '触发时机',
      triggerOutline: '大纲生成后',
      triggerChapter: '正文生成后',
      triggerSummary: '摘要生成后',
      fieldSkillDescription: '技能描述',
      fieldSkillPrompt: 'Prompt 模板',
      placeholderSkillName: '技能名称',
      placeholderSkillDescription: '这个技能做什么…',
      placeholderSkillPrompt: '写清楚要求 AI 如何处理内容；可用 {input}、{title}、{chapter_num}、{outline} 变量。',
      templateEnhanceName: '增强画面感',
      templateEnhanceDesc: '在不改变剧情的前提下增强画面感与沉浸感。',
      templateEnhancePrompt: '请在不改变事实、剧情和人物台词含义的前提下，增强这段正文的画面感、动作细节与感官描写，避免堆砌辞藻。只输出修改后的完整正文。\n\n{input}',
      templateDialogueName: '对话自然化',
      templateDialogueDesc: '让对话更像真实人物说话，减少生硬解释。',
      templateDialoguePrompt: '请优化这段正文中的对话，使人物说话更符合各自性格与当时情绪，减少生硬的说明式台词。不要改变关键剧情。只输出修改后的完整正文。\n\n{input}',
      templateOutlineName: '大纲冲突强化',
      templateOutlineDesc: '强化大纲中的冲突、转折与结尾钩子。',
      templateOutlinePrompt: '请检查并强化下面的大纲，使冲突更明确、转折更有力、结尾钩子更吸引人。只输出改进后的大纲正文。\n\n{input}',
      templateSummaryName: '摘要提炼',
      templateSummaryDesc: '确保摘要聚焦关键事件、人物变化与伏笔。',
      templateSummaryPrompt: '请将下面的章节摘要重新组织为清晰、紧凑的 150–300 字中文摘要，突出关键事件、人物变化、伏笔与悬念。只输出摘要正文。\n\n{input}',
      memoryTitle: '故事记忆',
      memorySubtitle: 'AI 在生成章节后自动更新；也可以手动刷新，查看故事摘要、角色状态、伏笔与关键章节。',
      refreshMemory: '刷新记忆',
      refreshingMemory: '正在整理记忆…',
      storySummary: '故事摘要',
      characterStates: '角色状态',
      foreshadowing: '伏笔',
      keyChapters: '关键章节',
      noSummary: '还没有故事摘要。生成或保存章节后点击「刷新记忆」，让 AI 提炼故事走向。',
      noCharacterStates: '还没有角色状态记录。',
      noForeshadowing: '还没有伏笔记录。',
      noKeyChapters: '还没有关键章节记录。',
      fieldLocation: '位置',
      fieldMood: '情绪',
      fieldRelationshipChanges: '关系变化',
      fieldNotes: '备注',
      fieldPlantedChapter: '埋设章',
      fieldResolvedChapter: '回收章',
      foreshadowingActive: '进行中',
      foreshadowingResolved: '已回收',
      resolveForeshadowing: '标记已回收',
      resolvePrompt: '请输入回收该伏笔的章节号：',
      resolveInvalid: '章节号无效。',
      memoryRefreshed: '记忆已刷新。',
      memoryRefreshFailed: '刷新记忆失败：',
      freeWriteTitle: '自由创作',
      freeWriteSubtitle: '手动写草稿，或让 AI 润色、续写；保存后会生成一个新的章节版本。',
      fwChapterNum: '章节号',
      fwChapterTitle: '章节标题',
      fwOutline: '章节大纲',
      fwOutlinePlaceholder: '可选：写下本章大纲提要，AI 润色和续写会参考…',
      fwContentPlaceholder: '开始书写你的故事…',
      fwSave: '保存章节',
      fwPolish: 'AI 润色',
      fwContinue: 'AI 续写',
      fwPolishing: '正在润色…',
      fwContinuing: '正在续写…',
      fwStop: '停止',
      fwSaveSuccess: '章节已保存；已生成新的版本。',
      fwContentRequired: '请先输入正文内容。',
      fwChapterInvalid: '章节号必须是 1–9999 的整数。',
      fwTitlePlaceholder: '章节标题',
      fwNextNum: '下一章',
      fwPolishTitle: '润色预览',
      fwAccept: '采用',
      fwDiscard: '放弃',
      fwPolishFailed: '润色失败：',
      fwContinueFailed: '续写失败：',
      fwEmpty: '还没有输入正文。',
      plotChainTitle: '剧情逻辑链',
      plotChainSubtitle: '从正文中提取按时间顺序排列的剧情事件节点，帮助检查逻辑链与角色行动线。',
      plotChainGenerateAll: '批量生成缺失剧情链',
      plotChainGenerating: '正在提取剧情链…',
      plotChainGenerate: '生成剧情链',
      plotChainRegenerate: '重新生成',
      plotChainEmpty: '还没有章节，生成章节后即可提取剧情链。',
      plotChainNone: '本章尚未生成剧情链。',
      plotChainNodes: '{count} 个节点',
      plotChainUpdated: '剧情链已更新。',
      plotChainFailed: '生成剧情链失败：',
      chaptersTitle: '章节阅读',
      chaptersToc: '章节目录',
      chaptersEmpty: '还没有章节。',
      chaptersSelect: '从左侧选择一个章节开始阅读。',
      chaptersRefresh: '刷新',
      chaptersExport: '导出小说',
      chaptersVersion: '选择版本',
      chaptersOutline: '章节大纲',
      chaptersSummary: '章节摘要',
      chaptersBack: '返回',
      chaptersNoContent: '本章还没有正文。',
      generateTitle: '生成章节',
      generateSubtitle: '调用 DSH 当前模型，按大纲 → 正文 → 摘要 → 记忆 → 剧情链的顺序生成，并自动保存章节版本。',
      generateSettings: '生成设置',
      generateStartFrom: '起始章节',
      generateNumChapters: '生成章数',
      generateTargetWords: '每章目标字数',
      generateHarness: '启用 Harness 多轮审稿优化',
      generateMaxRounds: '最大优化轮数',
      generateThreshold: '通过阈值（1–10）',
      generateStart: '开始生成',
      generateStarting: '正在启动…',
      generateStop: '停止生成',
      generateRunning: '生成中',
      generateProgress: '生成进度',
      generatePhase: '阶段',
      generateLogs: '生成日志',
      generateExisting: '已有章节',
      generateView: '阅读',
      generateRewrite: '重写本章',
      generateNoChapters: '还没有章节。',
      generateCompleted: '生成完成。',
      generateCancelled: '生成已停止。',
      generateFailed: '生成失败：',
      generateIdle: '尚未开始生成任务。',
      phaseQueued: '排队中',
      phaseOutline: '生成大纲',
      phaseChapter: '撰写正文',
      phaseHarness: 'Harness 评审',
      phaseRevision: '根据评审优化',
      phaseSummary: '生成摘要',
      phaseMemory: '更新记忆',
      phasePlotChain: '生成剧情链',
      phaseCompleted: '已完成',
      phaseCancelled: '已停止',
      phaseFailed: '失败',
      statusRunning: '运行中',
      statusCompleted: '已完成',
      statusCancelled: '已停止',
      statusFailed: '失败',
      jobCounts: '已完成 {done} / {total} 章',
      jobCurrent: '当前第 {number} 章',
      jobScore: '最近评分：{score}/10',
      fieldHarness: 'Harness',
      fieldStartFrom: '起始章',
      fieldNumChapters: '章数',
      fieldTargetWords: '目标字数',
      generateHistory: '已有任务',
      generateStopUnavailable: '当前没有正在运行的生成任务。',
      generateStarted: '已开始生成。',
    }

    const dictEn = {
      panel: 'NovelAgent Studio',
      panelSubtitle: 'Novel creation workspace',
      loading: 'Opening workspace…',
      loadFailed: 'Load failed: ',
      retry: 'Retry',
      dismiss: 'Dismiss',
      saved: 'Saved.',
      unsaved: 'Unsaved',
      saving: 'Saving…',
      savedShort: 'Saved',
      confirmDeleteProject: 'Permanently delete this novel with all chapters, settings, memory, and plot chains?',
      confirmDiscard: 'This page has unsaved changes that will be lost. Continue?',
      confirmRegenerate: 'Regenerate this chapter? A new chapter version will be created.',
      modelLabel: 'DSH model',
      modelPanelTitle: 'Choose model',
      modelProviderLabel: 'Provider',
      modelNameLabel: 'Model',
      modelEffortLabel: 'Reasoning effort',
      modelEffortDefault: 'Model default',
      modelUseDefault: 'Use DSH default model',
      modelApply: 'Apply',
      modelLoading: 'Loading available models…',
      modelLoadFailed: 'Failed to load models: ',
      modelEmpty: 'No selectable models were discovered; the current DSH default will be used.',
      modelApplied: 'Model updated.',
      modelDefaultRestored: 'Restored the DSH default model.',
      modelCurrentDefault: 'Current DSH default: {model}',
      modelUsingDefault: 'Using the current DSH default',
      modelOverrideActive: 'Custom model selected',
      localLibrary: 'Local library',
      chooseProject: 'Choose project…',
      refreshButton: 'Refresh',
      saveAll: 'Save all',
      add: '+ Add',
      remove: 'Delete',
      cancel: 'Cancel',
      confirm: 'Confirm',
      edit: 'Edit',
      view: 'View',
      back: 'Back',
      noData: 'Nothing here yet',
      wordsUnit: 'words',
      chaptersUnit: 'chapters',
      charactersUnit: 'characters',
      versionsLabel: 'Versions',
      activeVersion: 'current',
      navProject: 'Project',
      navProjectManage: 'Projects',
      navCreateNovel: 'Create with AI',
      navOverview: 'Overview',
      navOverviewProject: 'Dashboard',
      navCreative: 'Creative assets',
      navCharacters: 'Characters',
      navItems: 'Items',
      navWorld: 'Worldbuilding',
      navPlot: 'Plot arcs',
      navStyle: 'Style & constraints',
      navSkills: 'Skills',
      navMemory: 'Memory',
      navCreation: 'Writing',
      navFreeWrite: 'Free writing',
      navPlotChain: 'Plot chain',
      navGeneration: 'Generation',
      navChapters: 'Chapter reader',
      navGenerate: 'Generate chapters',
      pageProjects: 'Projects',
      pageCreate: 'Create with AI',
      pageDashboard: 'Project dashboard',
      pageCharacters: 'Characters',
      pageItems: 'Items',
      pageWorld: 'Worldbuilding',
      pagePlot: 'Plot arcs',
      pageStyle: 'Style & constraints',
      pageSkills: 'AI skills',
      pageMemory: 'Story memory',
      pageFreeWrite: 'Free writing',
      pagePlotChain: 'Plot logic chain',
      pageChapters: 'Chapter reader',
      pageGenerate: 'Generate chapters',
      projectTitle: 'Projects',
      projectSearchPlaceholder: 'Search projects, titles, or genres…',
      welcomeTitle: 'NovelAgent · Long-form fiction workspace',
      welcomeText: 'Start from an idea and build characters, worldbuilding, and plot arcs. Free writing and chapter generation use the current DSH model, and your books stay in the local library.',
      aiCreateBtn: 'Create a novel with AI',
      blankCreateBtn: 'Create project',
      noProjects: 'No novel projects yet',
      noProjectsDesc: 'Let AI turn an idea into a title, characters, worldbuilding, plot arcs, and style, then start writing chapter by chapter.',
      noMatch: 'No matching projects.',
      enterProject: 'Open workspace',
      deleteProject: 'Delete project',
      updatedAt: 'Updated',
      modelInfo: 'Uses the current DSH model',
      quickCreateName: 'Project name',
      quickCreatePlaceholder: 'e.g. Night Train',
      quickCreate: 'Create blank project',
      createTitle: 'Create a novel with AI',
      createSubtitle: 'Describe an idea and AI fills in the novel basics, characters, worldbuilding, plot arcs, and style constraints; or create directly and fill in manually.',
      aiFillAllBtn: 'Generate the full setup with AI',
      aiFillAllHint: 'Generates in order: basics → characters → worldbuilding → plot → style. Time depends on model speed.',
      createSaveBtn: 'Save and create',
      createTitleLabel: 'Novel title',
      createGenreLabel: 'Genre',
      createToneLabel: 'Tone',
      createTargetWordsLabel: 'Target words',
      createTargetChaptersLabel: 'Target chapters',
      createSynopsisLabel: 'Synopsis / idea',
      createIdeaLabel: 'Extra creative notes',
      createTitlePlaceholder: 'e.g. Night Train',
      createGenrePlaceholder: 'e.g. fantasy, mystery, science fiction',
      createTonePlaceholder: 'e.g. restrained, warm, dark',
      createSynopsisPlaceholder: 'Core premise, protagonist goal, main obstacle, or any fragment of inspiration.',
      createIdeaPlaceholder: 'Optional: relationships, motifs, taboos, or references you want.',
      createTitleRequired: 'Enter at least a title or synopsis.',
      aiCreating: 'AI is creating the novel setup…',
      logsTitle: 'Progress',
      createSuccess: 'Novel created. You can refine the setup and start writing.',
      createFailed: 'Create failed: ',
      sectionNovel: 'Novel basics',
      sectionCharacters: 'Characters',
      sectionWorld: 'Worldbuilding',
      sectionPlot: 'Plot',
      sectionStyle: 'Style & constraints',
      sectionItems: 'Items',
      sectionDone: '{section} generated',
      fillSuccess: 'AI generated: {section}',
      fillFailed: 'AI generation failed: ',
      dashboardTitle: 'Project dashboard',
      dashboardSubtitle: 'Review setup completeness and progress, then jump into any module.',
      editNovelInfo: 'Edit novel info',
      collapseEdit: 'Collapse editor',
      novelInfoTitle: 'Novel information',
      aiNovelFill: 'AI complete info',
      aiGenerating: 'Generating with AI…',
      placeholderSubGenres: 'e.g. academy, mystery, coming of age',
      placeholderThemes: 'e.g. memory, choice, cost',
      statChapters: 'Chapters written',
      statWords: 'Total words',
      statCharacters: 'Characters',
      statItems: 'Items',
      statArcs: 'Plot arcs',
      statMemory: 'Story memory',
      statSkills: 'Enabled skills',
      statChaptersHint: 'of {total} chapters',
      statWordsHint: 'target {total} words',
      statCharactersHint: 'cast & relationships',
      statItemsHint: 'key objects',
      statArcsHint: 'arc beats',
      statMemoryHint: 'foreshadowing & states',
      statSkillsHint: 'post-processing skills',
      quickActions: 'Quick links',
      recentChapters: 'Recent chapters',
      noChaptersHint: 'No chapters yet. Write the first one in Free writing or generate it in Generate chapters.',
      exportTitle: 'Export novel',
      exportMd: 'Markdown',
      exportTxt: 'TXT',
      exportJson: 'JSON',
      fieldTitle: 'Title',
      fieldGenre: 'Genre',
      fieldSubGenres: 'Sub-genres',
      fieldTone: 'Tone',
      fieldThemes: 'Themes',
      fieldTargetWords: 'Target words',
      fieldTargetChapters: 'Target chapters',
      fieldSynopsis: 'Synopsis',
      fieldBackground: 'Story background',
      fieldName: 'Name',
      fieldRole: 'Role / identity',
      fieldGender: 'Gender',
      fieldAge: 'Age',
      fieldPersonality: 'Personality & speech',
      fieldBackgroundStory: 'Background',
      fieldGoals: 'Goals / motivations (comma separated)',
      fieldArc: 'Character arc',
      fieldRelationships: 'Relationships',
      fieldTags: 'Tags (comma separated)',
      targetName: 'Related character',
      relationDesc: 'Relationship',
      addRelationship: '+ Relation',
      addCharacter: '+ Add character',
      aiGenerateCharacters: 'Generate characters with AI',
      charactersTitle: 'Characters',
      charactersSubtitle: 'Track each core character’s role, personality, goals, background, arc, and relationships.',
      charactersEmpty: 'No characters yet. Let AI generate the core cast or add one manually.',
      placeholderCharName: 'Character name',
      placeholderCharRole: 'e.g. protagonist / detective / villain’s daughter',
      placeholderGender: 'male / female / other',
      placeholderAge: 'e.g. 27',
      placeholderCharPersonality: 'Personality, speech style, habits…',
      placeholderCharBackground: 'Origin, history, secrets…',
      placeholderCharGoals: 'Wants, fears, motivations…',
      placeholderCharArc: 'How this character changes…',
      placeholderTargetName: 'Character',
      placeholderRelation: 'e.g. childhood friend, rival',
      placeholderTags: 'e.g. calm, sharp-tongued, hidden identity',
      itemsTitle: 'Items',
      itemsSubtitle: 'Document key objects, their appearance, effects, origin, owner, and growth.',
      itemsEmpty: 'No items yet. Add one manually or generate them with AI.',
      aiGenerateItems: 'Generate items with AI',
      addItem: '+ Add item',
      fieldCategory: 'Category',
      fieldRarity: 'Rarity',
      fieldSignificance: 'Significance',
      fieldStatus: 'Status',
      fieldAliases: 'Aliases (comma separated)',
      fieldAppearance: 'Appearance',
      fieldDescription: 'Description',
      fieldEffects: 'Effects / uses',
      fieldCurrentLevel: 'Current level',
      fieldGrowthPath: 'Growth path (comma separated)',
      fieldEvolution: 'Evolution conditions',
      fieldAbilities: 'Abilities (comma separated)',
      fieldRequirements: 'Requirements',
      fieldOwner: 'Owner',
      fieldBindingType: 'Binding',
      fieldOrigin: 'Origin',
      placeholderItemName: 'Item name',
      placeholderCategory: 'Weapon / keepsake / artifact…',
      placeholderRarity: 'Common / rare / legendary…',
      placeholderSignificance: 'Core / key / ordinary',
      placeholderStatus: 'Intact / damaged / lost…',
      placeholderAliases: 'Alias one, alias two',
      placeholderAppearance: 'Shape, material, markings…',
      placeholderItemDesc: 'Purpose, history, and secrets…',
      placeholderEffects: 'What happens when used…',
      placeholderCurrentLevel: 'e.g. sealed',
      placeholderGrowthPath: 'Stage one, stage two',
      placeholderEvolution: 'What triggers a change…',
      placeholderAbilities: 'Ability one, ability two',
      placeholderRequirements: 'Who can use it and at what cost…',
      placeholderOwner: 'Current owner',
      placeholderBindingType: 'Bloodline / pact / none',
      placeholderOrigin: 'Where it came from…',
      worldTitle: 'Worldbuilding',
      worldSubtitle: 'Build era, geography, history, technology or magic, factions, and important places.',
      worldBasic: 'Basic settings',
      worldFactions: 'Factions',
      worldLocations: 'Locations',
      aiGenerateWorld: 'Generate worldbuilding with AI',
      aiGenerateFactions: 'Generate factions with AI',
      aiGenerateLocations: 'Generate locations with AI',
      addFaction: '+ Add faction',
      addLocation: '+ Add location',
      factionsEmpty: 'No factions yet.',
      locationsEmpty: 'No locations yet.',
      fieldEra: 'Era',
      fieldGeography: 'Geography',
      fieldHistory: 'History',
      fieldTech: 'Technology',
      fieldMagic: 'Magic / supernatural system',
      fieldSociety: 'Social structure',
      placeholderEra: 'Era and atmosphere…',
      placeholderGeography: 'World, nations, cities, climate…',
      placeholderHistory: 'Major historical events and legacies…',
      placeholderTech: 'Technology level and traits…',
      placeholderMagic: 'Rules, powers, and costs…',
      placeholderSociety: 'Classes, institutions, daily life…',
      placeholderFactionName: 'Faction name',
      placeholderFactionDesc: 'Nature, members, style…',
      placeholderFactionGoals: 'Goals and demands',
      placeholderFactionLeader: 'Leader / key figure',
      placeholderFactionRelationships: 'Relations with other factions',
      placeholderLocationName: 'Place name',
      placeholderLocationDesc: 'Look, atmosphere, function…',
      placeholderLocationSignificance: 'Role in the story…',
      plotTitle: 'Plot arcs',
      plotSubtitle: 'Define the premise, central conflict, and ending direction, broken into story arcs.',
      aiGeneratePlot: 'Generate plot with AI',
      addArc: '+ Add arc',
      arcsEmpty: 'No plot arcs yet.',
      fieldPremise: 'Premise',
      fieldCentralConflict: 'Central conflict',
      fieldEndingHint: 'Ending direction',
      fieldArcName: 'Arc name',
      fieldArcDesc: 'Arc description',
      fieldKeyPoints: 'Story beats (one per line)',
      placeholderPremise: 'The core premise and tension…',
      placeholderCentralConflict: 'The conflict that spans the whole book…',
      placeholderEndingHint: 'Where the story is heading…',
      placeholderArcName: 'e.g. Entering the academy',
      placeholderArcDesc: 'What happens in this arc…',
      placeholderKeyPoints: 'Beat one\nBeat two\nBeat three',
      styleTitle: 'Style & constraints',
      styleSubtitle: 'Set voice, language, dialogue, rhythm, description preferences, and content rules.',
      styleSection: 'Style settings',
      constraintSection: 'Content constraints',
      aiGenerateStyle: 'Recommend style with AI',
      fieldVoice: 'Narrative voice',
      fieldLanguageStyle: 'Language style',
      fieldDialogueStyle: 'Dialogue style',
      fieldRhythm: 'Sentence rhythm',
      fieldDescriptionPref: 'Description preference',
      fieldStyleNotes: 'Style notes',
      fieldCustomInstructions: 'Custom instructions',
      fieldRating: 'Content rating',
      fieldMinWords: 'Min words per chapter',
      fieldMaxWords: 'Max words per chapter',
      fieldForbiddenTopics: 'Forbidden topics (one per line)',
      fieldConsistencyRules: 'Consistency rules (one per line)',
      fieldCustomRules: 'Custom rules (one per line)',
      placeholderVoice: 'First person / limited third / multiple POV…',
      placeholderLanguageStyle: 'e.g. restrained, sharp, lyrical…',
      placeholderDialogueStyle: 'e.g. sparse dialogue tags, rich subtext…',
      placeholderRhythm: 'e.g. alternate long and short sentences…',
      placeholderDescriptionPref: 'Environment, action, or inner thought…',
      placeholderStyleNotes: 'Phrases to avoid, references…',
      placeholderCustomInstructions: 'Extra rules the writer must follow…',
      placeholderRating: 'General / mature / custom',
      placeholderForbiddenTopics: 'Topics or elements to avoid…',
      placeholderConsistencyRules: 'Character, world, and timeline consistency…',
      placeholderCustomRules: 'Other writing rules…',
      skillsTitle: 'AI skills',
      skillsSubtitle: 'Run post-processing instructions automatically on outlines, prose, or summaries at each stage.',
      addSkill: '+ Add skill',
      skillsEmpty: 'No skills yet. Add one or start from a template below.',
      skillTemplates: 'Skill templates',
      skillTemplateApply: '+ Use template',
      fieldSkillName: 'Skill name',
      fieldTrigger: 'Trigger',
      triggerOutline: 'After outline',
      triggerChapter: 'After chapter',
      triggerSummary: 'After summary',
      fieldSkillDescription: 'Description',
      fieldSkillPrompt: 'Prompt template',
      placeholderSkillName: 'Skill name',
      placeholderSkillDescription: 'What this skill does…',
      placeholderSkillPrompt: 'Describe how AI should process the content; variables: {input}, {title}, {chapter_num}, {outline}.',
      templateEnhanceName: 'Enhance imagery',
      templateEnhanceDesc: 'Add sensory and visual detail without changing plot facts.',
      templateEnhancePrompt: 'Improve imagery, sensory detail, and action while keeping facts, plot, and dialogue meaning unchanged. Do not overwrite with ornate filler. Output only the complete revised prose.\n\n{input}',
      templateDialogueName: 'Natural dialogue',
      templateDialogueDesc: 'Make dialogue sound more natural and character-specific.',
      templateDialoguePrompt: 'Polish the dialogue in this chapter so each character sounds natural and true to their personality and emotion. Reduce exposition-heavy lines. Keep key plot facts unchanged. Output only the complete revised prose.\n\n{input}',
      templateOutlineName: 'Sharpen outline conflict',
      templateOutlineDesc: 'Strengthen conflict, turns, and chapter hooks.',
      templateOutlinePrompt: 'Review and strengthen this chapter outline so the conflict is clearer, the turn is stronger, and the ending hook is more compelling. Output only the improved outline.\n\n{input}',
      templateSummaryName: 'Refine summary',
      templateSummaryDesc: 'Keep summaries focused on events, changes, and clues.',
      templateSummaryPrompt: 'Rewrite the following chapter summary as a compact 150–300 word summary focused on key events, character changes, clues, and unresolved tension. Output only the summary.\n\n{input}',
      memoryTitle: 'Story memory',
      memorySubtitle: 'Updated automatically after chapter generation; refresh manually to review story summary, character states, foreshadowing, and key chapters.',
      refreshMemory: 'Refresh memory',
      refreshingMemory: 'Refreshing memory…',
      storySummary: 'Story summary',
      characterStates: 'Character states',
      foreshadowing: 'Foreshadowing',
      keyChapters: 'Key chapters',
      noSummary: 'No story summary yet. After generating or saving a chapter, click Refresh memory to let AI extract the story so far.',
      noCharacterStates: 'No character state records yet.',
      noForeshadowing: 'No foreshadowing records yet.',
      noKeyChapters: 'No key chapter records yet.',
      fieldLocation: 'Location',
      fieldMood: 'Mood',
      fieldRelationshipChanges: 'Relationship changes',
      fieldNotes: 'Notes',
      fieldPlantedChapter: 'Planted',
      fieldResolvedChapter: 'Resolved',
      foreshadowingActive: 'Active',
      foreshadowingResolved: 'Resolved',
      resolveForeshadowing: 'Mark resolved',
      resolvePrompt: 'Enter the chapter number where this clue is resolved:',
      resolveInvalid: 'Invalid chapter number.',
      memoryRefreshed: 'Memory refreshed.',
      memoryRefreshFailed: 'Memory refresh failed: ',
      freeWriteTitle: 'Free writing',
      freeWriteSubtitle: 'Write a draft manually, or let AI polish and continue it; saving creates a new chapter version.',
      fwChapterNum: 'Chapter number',
      fwChapterTitle: 'Chapter title',
      fwOutline: 'Chapter outline',
      fwOutlinePlaceholder: 'Optional: brief outline for this chapter; used by AI polish and continue…',
      fwContentPlaceholder: 'Start writing your story…',
      fwSave: 'Save chapter',
      fwPolish: 'Polish with AI',
      fwContinue: 'Continue with AI',
      fwPolishing: 'Polishing…',
      fwContinuing: 'Continuing…',
      fwStop: 'Stop',
      fwSaveSuccess: 'Chapter saved; a new version was created.',
      fwContentRequired: 'Enter some prose first.',
      fwChapterInvalid: 'Chapter number must be an integer from 1 to 9999.',
      fwTitlePlaceholder: 'Chapter title',
      fwNextNum: 'Next chapter',
      fwPolishTitle: 'Polished preview',
      fwAccept: 'Apply',
      fwDiscard: 'Discard',
      fwPolishFailed: 'Polish failed: ',
      fwContinueFailed: 'Continue failed: ',
      fwEmpty: 'No prose entered yet.',
      plotChainTitle: 'Plot logic chain',
      plotChainSubtitle: 'Extract chronological story event nodes from chapter prose to review logic and character actions.',
      plotChainGenerateAll: 'Generate missing plot chains',
      plotChainGenerating: 'Extracting chains…',
      plotChainGenerate: 'Generate plot chain',
      plotChainRegenerate: 'Regenerate',
      plotChainEmpty: 'No chapters yet. Generate chapters before extracting plot chains.',
      plotChainNone: 'No plot chain for this chapter yet.',
      plotChainNodes: '{count} nodes',
      plotChainUpdated: 'Plot chain updated.',
      plotChainFailed: 'Plot chain generation failed: ',
      chaptersTitle: 'Chapter reader',
      chaptersToc: 'Contents',
      chaptersEmpty: 'No chapters yet.',
      chaptersSelect: 'Choose a chapter from the left to start reading.',
      chaptersRefresh: 'Refresh',
      chaptersExport: 'Export novel',
      chaptersVersion: 'Version',
      chaptersOutline: 'Chapter outline',
      chaptersSummary: 'Chapter summary',
      chaptersBack: 'Back',
      chaptersNoContent: 'This chapter has no prose yet.',
      generateTitle: 'Generate chapters',
      generateSubtitle: 'Uses the current DSH model: outline → prose → summary → memory → plot chain, saving each chapter as a new version.',
      generateSettings: 'Generation settings',
      generateStartFrom: 'Start chapter',
      generateNumChapters: 'Chapters to generate',
      generateTargetWords: 'Target words per chapter',
      generateHarness: 'Enable Harness multi-round review',
      generateMaxRounds: 'Max review rounds',
      generateThreshold: 'Pass threshold (1–10)',
      generateStart: 'Start generation',
      generateStarting: 'Starting…',
      generateStop: 'Stop generation',
      generateRunning: 'Running',
      generateProgress: 'Progress',
      generatePhase: 'Phase',
      generateLogs: 'Logs',
      generateExisting: 'Existing chapters',
      generateView: 'Read',
      generateRewrite: 'Rewrite chapter',
      generateNoChapters: 'No chapters yet.',
      generateCompleted: 'Generation completed.',
      generateCancelled: 'Generation stopped.',
      generateFailed: 'Generation failed: ',
      generateIdle: 'No generation job yet.',
      phaseQueued: 'Queued',
      phaseOutline: 'Outline',
      phaseChapter: 'Writing prose',
      phaseHarness: 'Harness review',
      phaseRevision: 'Revising',
      phaseSummary: 'Summary',
      phaseMemory: 'Updating memory',
      phasePlotChain: 'Plot chain',
      phaseCompleted: 'Completed',
      phaseCancelled: 'Cancelled',
      phaseFailed: 'Failed',
      statusRunning: 'Running',
      statusCompleted: 'Completed',
      statusCancelled: 'Stopped',
      statusFailed: 'Failed',
      jobCounts: 'Completed {done} / {total} chapters',
      jobCurrent: 'Current chapter {number}',
      jobScore: 'Latest score: {score}/10',
      fieldHarness: 'Harness',
      fieldStartFrom: 'Start',
      fieldNumChapters: 'Count',
      fieldTargetWords: 'Target words',
      generateHistory: 'Jobs',
      generateStopUnavailable: 'No running generation job.',
      generateStarted: 'Generation started.',
    }

    const PAGES_WITH_PROJECT = new Set(['dashboard', 'characters', 'items', 'worldbuilding', 'plot', 'style', 'skills', 'memory', 'freewrite', 'plotchain', 'chapters', 'generate'])

    function clone(value) {
      return value === undefined ? undefined : JSON.parse(JSON.stringify(value))
    }

    function splitList(text) {
      return String(text || '').split(/[,，、\n]/).map(item => item.trim()).filter(Boolean)
    }

    function linesOf(text) {
      return String(text || '').split(/\r?\n/).map(item => item.trim()).filter(Boolean)
    }

    function formatTime(value) {
      if (!value) return '—'
      const date = new Date(value)
      return Number.isNaN(date.getTime()) ? String(value) : date.toLocaleString()
    }

    function countWords(content) {
      const source = String(content || '')
      const cjk = source.match(/[\u3400-\u4dbf\u4e00-\u9fff\uf900-\ufaff\u3040-\u30ff\uac00-\ud7af]/g) || []
      const latin = source.replace(/[\u3400-\u4dbf\u4e00-\u9fff\uf900-\ufaff\u3040-\u30ff\uac00-\ud7af]/g, ' ').match(/[A-Za-z0-9]+(?:['’][A-Za-z0-9]+)*/g) || []
      return cjk.length + latin.length
    }

    function makePageDraft(page, project) {
      if (!project) return null
      switch (page) {
        case 'dashboard':
          return { novel: clone(project.novel) }
        case 'characters':
          return clone(project.characters)
        case 'items':
          return clone(project.items)
        case 'worldbuilding':
          return { worldbuilding: clone(project.worldbuilding), factions: clone(project.factions), locations: clone(project.locations) }
        case 'plot':
          return clone(project.plot)
        case 'style':
          return { style: clone(project.style), constraints: clone(project.constraints) }
        case 'skills':
          return clone(project.skills)
        default:
          return null
      }
    }

    function findProviderModel(providers, providerId, modelId) {
      const provider = (providers || []).find(item => item.id === providerId)
      const model = provider && Array.isArray(provider.models)
        ? provider.models.find(item => item.id === modelId)
        : null
      return { provider: provider || null, model: model || null }
    }

    function canonicalModelChoice(providers, selection) {
      const usable = (Array.isArray(providers) ? providers : []).filter(provider => Array.isArray(provider.models) && provider.models.length > 0)
      let selected = selection ? findProviderModel(usable, selection.provider, selection.model) : { provider: null, model: null }
      if (!selected.provider || !selected.model) {
        const first = usable[0] || null
        selected = { provider: first, model: first ? first.models[0] : null }
      }
      if (!selected.provider || !selected.model) return { provider: '', model: '', reasoningEffort: '' }
      const efforts = Array.isArray(selected.model.reasoningEfforts) ? selected.model.reasoningEfforts : []
      let effort = selection && selection.provider === selected.provider.id && selection.model === selected.model.id && typeof selection.reasoningEffort === 'string'
        ? selection.reasoningEffort
        : ''
      if (!effort || !efforts.some(item => item.id === effort)) effort = ''
      if (efforts.length === 0) effort = ''
      return { provider: selected.provider.id, model: selected.model.id, reasoningEffort: effort }
    }

    async function api(path, options = {}) {
      const response = await fetch(`/novelagent-api/${path}`, {
        method: options.method || 'GET',
        headers: { ...(options.body !== undefined ? { 'Content-Type': 'application/json' } : {}), ...(options.headers || {}) },
        body: options.body === undefined ? undefined : JSON.stringify(options.body),
        signal: options.signal,
      })
      let data = null
      try {
        data = await response.json()
      } catch {
        data = null
      }
      if (!response.ok) {
        const error = new Error(data && data.error ? data.error : `请求失败（HTTP ${response.status}）`)
        error.status = response.status
        error.code = data && data.code
        throw error
      }
      return data || {}
    }

    async function consumeSse(response, onEvent) {
      if (!response.body) throw new Error('响应没有流式内容')
      const reader = response.body.getReader()
      const decoder = new TextDecoder()
      let buffer = ''
      let eventName = ''
      const dispatch = line => {
        if (line === '') {
          eventName = ''
          return
        }
        if (line.startsWith('event:')) eventName = line.slice(6).trim()
        else if (line.startsWith('data:')) {
          const raw = line.slice(5).trim()
          let payload
          try { payload = JSON.parse(raw) } catch { payload = { message: raw } }
          onEvent(eventName || 'message', payload)
        }
      }
      while (true) {
        const { done, value } = await reader.read()
        if (done) break
        buffer += decoder.decode(value, { stream: true })
        let index
        while ((index = buffer.indexOf('\n')) >= 0) {
          const line = buffer.slice(0, index).replace(/\r$/, '')
          buffer = buffer.slice(index + 1)
          dispatch(line)
        }
      }
      if (buffer.trim()) dispatch(buffer.replace(/\r$/, ''))
    }

    function Field(props) {
      return h('label', { className: 'na-field' + (props.className ? ' ' + props.className : '') },
        props.label ? h('span', { className: 'na-label' }, props.label) : null,
        props.children,
        props.hint ? h('span', { className: 'na-hint' }, props.hint) : null)
    }

    function Notice(props) {
      if (!props.notice) return null
      const notice = props.notice
      return h('div', { className: 'na-notice na-notice-' + (notice.kind || 'info'), role: notice.kind === 'error' ? 'alert' : 'status' },
        h('span', null, notice.text),
        h('button', { type: 'button', className: 'na-notice-close', onClick: props.onDismiss, 'aria-label': props.t.dismiss || 'dismiss' }, '×'))
    }

    const NAV_GROUPS = [
      { key: 'navProject', items: [['projects', 'navProjectManage', true], ['create', 'navCreateNovel', true]] },
      { key: 'navOverview', items: [['dashboard', 'navOverviewProject', false]] },
      { key: 'navCreative', items: [['characters', 'navCharacters', false], ['items', 'navItems', false], ['worldbuilding', 'navWorld', false], ['plot', 'navPlot', false], ['style', 'navStyle', false], ['skills', 'navSkills', false], ['memory', 'navMemory', false]] },
      { key: 'navCreation', items: [['freewrite', 'navFreeWrite', false], ['plotchain', 'navPlotChain', false]] },
      { key: 'navGeneration', items: [['chapters', 'navChapters', false], ['generate', 'navGenerate', false]] },
    ]

    const PAGE_TITLE = {
      projects: 'pageProjects', create: 'pageCreate', dashboard: 'pageDashboard', characters: 'pageCharacters', items: 'pageItems',
      worldbuilding: 'pageWorld', plot: 'pagePlot', style: 'pageStyle', skills: 'pageSkills', memory: 'pageMemory',
      freewrite: 'pageFreeWrite', plotchain: 'pagePlotChain', chapters: 'pageChapters', generate: 'pageGenerate',
    }

    function Studio(props) {
      const t = props.t
      const [loading, setLoading] = useState(true)
      const [projects, setProjects] = useState([])
      const [selectedId, setSelectedId] = useState(null)
      const [project, setProject] = useState(null)
      const [page, setPage] = useState('projects')
      const [draft, setDraft] = useState(null)
      const [draftDirty, setDraftDirty] = useState(false)
      const [modelLabel, setModelLabel] = useState('')
      const [notice, setNotice] = useState(null)
      const [saving, setSaving] = useState(false)
      const [aiBusy, setAiBusy] = useState('')
      const [search, setSearch] = useState('')
      const [showQuickCreate, setShowQuickCreate] = useState(false)
      const [quickName, setQuickName] = useState('')
      const [editingNovel, setEditingNovel] = useState(false)
      const [createBusy, setCreateBusy] = useState(false)
      const [createLogs, setCreateLogs] = useState([])
      const [createForm, setCreateForm] = useState({ title: '', genre: '', tone: '', synopsis: '', idea: '', target_words: '100000', target_chapters: '50' })
      const [fwNumber, setFwNumber] = useState('')
      const [fwTitle, setFwTitle] = useState('')
      const [fwOutline, setFwOutline] = useState('')
      const [fwContent, setFwContent] = useState('')
      const [fwPolished, setFwPolished] = useState('')
      const [fwBusy, setFwBusy] = useState('')
      const fwAbortRef = useRef(null)
      const [readingNum, setReadingNum] = useState(null)
      const [reading, setReading] = useState(null)
      const [readingVersion, setReadingVersion] = useState('')
      const [readingLoading, setReadingLoading] = useState(false)
      const [genJob, setGenJob] = useState(null)
      const [genStarting, setGenStarting] = useState(false)
      const [genConfig, setGenConfig] = useState({ start_from: 1, num_chapters: 1, target_words: 3000, harness: false, max_rounds: 2, threshold: 7.5 })
      const [chainBusy, setChainBusy] = useState(false)
      const [modelCatalog, setModelCatalog] = useState({ providers: [], defaultSelection: null, overrideSelection: null, loading: true, error: '' })
      const [modelChoice, setModelChoice] = useState({ provider: '', model: '', reasoningEffort: '' })
      const [modelPanelOpen, setModelPanelOpen] = useState(false)
      const [modelSaving, setModelSaving] = useState(false)

      const showError = useCallback(error => {
        setNotice({ kind: 'error', text: error && error.message ? error.message : String(error) })
      }, [])

      const loadProjects = useCallback(async () => {
        try {
          const data = await api('projects')
          setProjects(Array.isArray(data.projects) ? data.projects : [])
          if (typeof data.model === 'string') setModelLabel(data.model)
          return data.projects || []
        } catch (error) {
          showError(error)
          return null
        }
      }, [showError])

      const loadProject = useCallback(async (id, { resetPage = false, keepPage = false } = {}) => {
        try {
          const data = await api(`projects/${encodeURIComponent(id)}`)
          const nextProject = data.project
          setProject(nextProject)
          setSelectedId(id)
          if (typeof data.model === 'string') setModelLabel(data.model)
          if (resetPage) {
            setPage('dashboard')
            setDraft(makePageDraft('dashboard', nextProject))
            setDraftDirty(false)
          } else if (!keepPage) {
            setDraft(prev => (['dashboard', 'characters', 'items', 'worldbuilding', 'plot', 'style', 'skills'].includes(page) ? makePageDraft(page, nextProject) : prev))
            setDraftDirty(false)
          }
          return nextProject
        } catch (error) {
          showError(error)
          return null
        }
      }, [page, showError])

      useEffect(() => {
        let cancelled = false
        setLoading(true)
        void refreshModelCatalog(true)
        Promise.all([api('projects'), Promise.resolve()]).then(([data]) => {
          if (cancelled) return
          setProjects(Array.isArray(data.projects) ? data.projects : [])
          setModelLabel(data.model || '')
        }).catch(error => { if (!cancelled) showError(error) }).finally(() => { if (!cancelled) setLoading(false) })
        return () => { cancelled = true }
        // eslint-disable-next-line react-hooks/exhaustive-deps
      }, [])

      const initFreeWrite = useCallback(current => {
        if (!current) return
        const max = current.chapters.reduce((m, ch) => Math.max(m, ch.chapter_num), 0)
        const next = max + 1
        setFwNumber(String(next))
        setFwTitle(`第${next}章`)
        setFwOutline('')
        setFwContent('')
        setFwPolished('')
        setFwBusy('')
      }, [])

      const openChapter = useCallback(async (number, version) => {
        if (!project) return
        const seq = Date.now()
        setReadingLoading(true)
        setReadingNum(number)
        setReadingVersion(version === undefined ? '' : String(version))
        try {
          const query = version ? `?version=${encodeURIComponent(version)}` : ''
          const data = await api(`projects/${encodeURIComponent(project.id)}/chapters/${encodeURIComponent(number)}${query}`)
          setReading(data.chapter)
        } catch (error) {
          showError(error)
          setReading(null)
        } finally {
          setReadingLoading(false)
        }
      }, [project, showError])

      const navigate = useCallback(async next => {
        if (draftDirty && next !== page && !window.confirm(t('confirmDiscard'))) return
        if (PAGES_WITH_PROJECT.has(next) && !project) {
          setNotice({ kind: 'error', text: t('chooseProject') })
          return
        }
        setNotice(null)
        setDraft(makePageDraft(next, project))
        setDraftDirty(false)
        setPage(next)
        if (next === 'freewrite') initFreeWrite(project)
        if (next === 'generate' && project) {
          const nextNum = project.chapters.reduce((m, ch) => Math.max(m, ch.chapter_num), 0) + 1
          setGenConfig(prev => ({ ...prev, start_from: nextNum }))
          setGenJob(null)
          try {
            const data = await api(`projects/${encodeURIComponent(project.id)}/generate`)
            setGenJob(data.job || null)
            if (typeof data.model === 'string') setModelLabel(data.model)
          } catch { /* job status optional */ }
        }
        if (next === 'chapters' && project) {
          setReading(null)
          setReadingVersion('')
          if (project.chapters.length > 0) {
            const last = project.chapters[project.chapters.length - 1]
            void openChapter(last.chapter_num)
          } else {
            setReadingNum(null)
            setReadingLoading(false)
          }
        }
      }, [draftDirty, page, project, t, openChapter, initFreeWrite])

      const openProject = useCallback(async id => {
        if (draftDirty && !window.confirm(t('confirmDiscard'))) return
        setNotice(null)
        try {
          const data = await api(`projects/${encodeURIComponent(id)}`)
          setSelectedId(id)
          setProject(data.project)
          if (typeof data.model === 'string') setModelLabel(data.model)
          setPage('dashboard')
          setDraft(makePageDraft('dashboard', data.project))
          setDraftDirty(false)
        } catch (error) {
          showError(error)
        }
      }, [draftDirty, t, showError])

      const patchProject = useCallback(async (payload, successText) => {
        if (!project || saving) return
        setSaving(true)
        setNotice(null)
        try {
          const data = await api(`projects/${encodeURIComponent(project.id)}`, { method: 'PATCH', body: payload })
          const updated = data.project
          setProject(updated)
          setDraft(makePageDraft(page, updated))
          setDraftDirty(false)
          setNotice({ kind: 'success', text: successText || t('saved') })
          void loadProjects()
          return updated
        } catch (error) {
          showError(error)
          return null
        } finally {
          setSaving(false)
        }
      }, [project, saving, page, t, loadProjects, showError])

      const runAiFill = useCallback(async section => {
        if (!project || aiBusy) return
        setAiBusy(section)
        setNotice(null)
        try {
          const data = await api(`projects/${encodeURIComponent(project.id)}/ai-fill/${section}`, { method: 'POST', body: {} })
          const updated = data.project
          setProject(updated)
          setDraft(makePageDraft(page, updated))
          setDraftDirty(false)
          setNotice({ kind: 'success', text: t('fillSuccess', { section: sectionLabel(section, t) }) })
          void loadProjects()
        } catch (error) {
          showError(error)
        } finally {
          setAiBusy('')
        }
      }, [project, aiBusy, page, t, loadProjects, showError])

      const updateDraft = useCallback(updater => {
        setDraft(prev => {
          const next = typeof updater === 'function' ? updater(prev) : updater
          return next
        })
        setDraftDirty(true)
      }, [])

      const saveCurrent = useCallback(async () => {
        if (!draft) return
        if (page === 'dashboard') await patchProject({ novel: draft.novel })
        else if (page === 'characters') await patchProject({ characters: draft })
        else if (page === 'items') await patchProject({ items: draft })
        else if (page === 'worldbuilding') await patchProject({ worldbuilding: draft.worldbuilding, factions: draft.factions, locations: draft.locations })
        else if (page === 'plot') await patchProject({ plot: draft })
        else if (page === 'style') await patchProject({ style: draft.style, constraints: draft.constraints })
        else if (page === 'skills') await patchProject({ skills: draft })
      }, [draft, page, patchProject])

      const createProject = useCallback(async (withAi) => {
        const title = createForm.title.trim()
        const synopsis = createForm.synopsis.trim()
        if (!title && !synopsis) {
          setNotice({ kind: 'error', text: t('createTitleRequired') })
          return
        }
        if (createBusy) return
        setCreateBusy(true)
        setNotice(null)
        setCreateLogs([])
        const pushLog = (kind, message) => {
          setCreateLogs(prev => {
            const next = prev.slice()
            if (next.length > 0 && next[next.length - 1].kind === 'progress') next[next.length - 1] = { kind, message }
            else next.push({ kind, message })
            return next.slice(-60)
          })
        }
        try {
          const created = await api('projects', {
            method: 'POST',
            body: {
              name: title || 'AI 小说',
              title,
              genre: createForm.genre.trim(),
              tone: createForm.tone.trim(),
              synopsis,
              idea: createForm.idea.trim(),
              target_words: Number(createForm.target_words) || 100000,
              target_chapters: Number(createForm.target_chapters) || 50,
            },
          })
          const newProject = created.project
          if (withAi) {
            pushLog('progress', t('aiCreating'))
            const response = await fetch(`/novelagent-api/projects/${encodeURIComponent(newProject.id)}/ai-fill/all`, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: '{}',
            })
            if (!response.ok) {
              let detail = `HTTP ${response.status}`
              try { const err = await response.json(); detail = err.error || detail } catch { /* ignore */ }
              throw new Error(detail)
            }
            await consumeSse(response, (event, data) => {
              if (event === 'progress') pushLog('progress', data.message || t('aiCreating'))
              else if (event === 'section_done') {
                const label = sectionLabel(data.section, t)
                pushLog('success', t('sectionDone', { section: label }))
              } else if (event === 'error') pushLog('error', data.message || t('createFailed'))
              else if (event === 'done') pushLog('success', data.message || t('createSuccess'))
            })
          }
          const refreshed = await api(`projects/${encodeURIComponent(newProject.id)}`)
          setSelectedId(newProject.id)
          setProject(refreshed.project)
          if (typeof refreshed.model === 'string') setModelLabel(refreshed.model)
          setPage('dashboard')
          setDraft(makePageDraft('dashboard', refreshed.project))
          setDraftDirty(false)
          setCreateForm({ title: '', genre: '', tone: '', synopsis: '', idea: '', target_words: '100000', target_chapters: '50' })
          setCreateLogs([])
          setNotice({ kind: 'success', text: t('createSuccess') })
          void loadProjects()
        } catch (error) {
          pushLog('error', error.message || String(error))
          setNotice({ kind: 'error', text: t('createFailed') + (error.message || String(error)) })
        } finally {
          setCreateBusy(false)
        }
      }, [createForm, createBusy, t, loadProjects])

      const quickCreateProject = useCallback(async () => {
        const name = quickName.trim()
        if (!name) return
        try {
          const data = await api('projects', { method: 'POST', body: { name, title: name } })
          setQuickName('')
          setShowQuickCreate(false)
          await loadProjects()
          setSelectedId(data.project.id)
          setProject(data.project)
          setPage('dashboard')
          setDraft(makePageDraft('dashboard', data.project))
          setDraftDirty(false)
          setNotice({ kind: 'success', text: t('createSuccess') })
        } catch (error) {
          showError(error)
        }
      }, [quickName, loadProjects, t, showError])

      const deleteProject = useCallback(async id => {
        if (!window.confirm(t('confirmDeleteProject'))) return
        try {
          await api(`projects/${encodeURIComponent(id)}`, { method: 'DELETE' })
          if (selectedId === id) {
            setSelectedId(null)
            setProject(null)
            setDraft(null)
            setDraftDirty(false)
            setPage('projects')
          }
          await loadProjects()
          setNotice({ kind: 'success', text: t('saved') })
        } catch (error) {
          showError(error)
        }
      }, [selectedId, t, loadProjects, showError])

      async function refreshModelCatalog(resetChoice) {
        try {
          const data = await api('models')
          const providers = Array.isArray(data.providers) ? data.providers : []
          setModelCatalog({
            providers,
            defaultSelection: data.defaultSelection || null,
            overrideSelection: data.overrideSelection || null,
            loading: false,
            error: '',
          })
          if (typeof data.model === 'string') setModelLabel(data.model)
          if (resetChoice !== false) {
            setModelChoice(canonicalModelChoice(providers, data.effectiveSelection || data.overrideSelection || data.defaultSelection))
          }
        } catch (error) {
          setModelCatalog(prev => ({ ...prev, loading: false, error: error && error.message ? error.message : String(error) }))
        }
      }

      function chooseModelProvider(providerId) {
        const provider = modelCatalog.providers.find(item => item.id === providerId)
        const model = provider && Array.isArray(provider.models) ? provider.models[0] : null
        setModelChoice({
          provider: providerId,
          model: model ? model.id : '',
          reasoningEffort: model && model.defaultReasoningEffort ? model.defaultReasoningEffort : '',
        })
      }

      function chooseModel(modelId) {
        setModelChoice(previous => {
          const selected = findProviderModel(modelCatalog.providers, previous.provider, modelId)
          return {
            provider: previous.provider,
            model: modelId,
            reasoningEffort: selected.model && selected.model.defaultReasoningEffort ? selected.model.defaultReasoningEffort : '',
          }
        })
      }

      function chooseModelEffort(value) {
        setModelChoice(previous => ({ ...previous, reasoningEffort: value }))
      }

      async function applyModelSelection() {
        if (modelSaving) return
        if (!modelChoice.provider || !modelChoice.model) {
          setNotice({ kind: 'error', text: t('modelEmpty') })
          return
        }
        setModelSaving(true)
        try {
          await api('model', {
            method: 'PUT',
            body: {
              provider: modelChoice.provider,
              model: modelChoice.model,
              reasoningEffort: modelChoice.reasoningEffort || '',
            },
          })
          await refreshModelCatalog(true)
          setModelPanelOpen(false)
          setNotice({ kind: 'success', text: t('modelApplied') })
        } catch (error) {
          showError(error)
        } finally {
          setModelSaving(false)
        }
      }

      async function restoreDefaultModel() {
        if (modelSaving) return
        setModelSaving(true)
        try {
          await api('model', { method: 'PUT', body: { use_default: true } })
          await refreshModelCatalog(true)
          setModelPanelOpen(false)
          setNotice({ kind: 'success', text: t('modelDefaultRestored') })
        } catch (error) {
          showError(error)
        } finally {
          setModelSaving(false)
        }
      }

      function renderModelPopover() {
        const usableProviders = modelCatalog.providers.filter(provider => Array.isArray(provider.models) && provider.models.length > 0)
        const providerObj = usableProviders.find(provider => provider.id === modelChoice.provider) || usableProviders[0] || null
        const providerId = providerObj ? providerObj.id : ''
        const models = providerObj ? providerObj.models : []
        const modelObj = models.find(model => model.id === modelChoice.model) || models[0] || null
        const modelId = modelObj ? modelObj.id : ''
        const efforts = modelObj && Array.isArray(modelObj.reasoningEfforts) ? modelObj.reasoningEfforts : []
        const effortValue = efforts.some(effort => effort.id === modelChoice.reasoningEffort) ? modelChoice.reasoningEffort : ''
        const defaultSelection = modelCatalog.defaultSelection
        const defaultText = defaultSelection
          ? `${defaultSelection.provider}/${defaultSelection.model}${defaultSelection.reasoningEffort ? ' · ' + defaultSelection.reasoningEffort : ''}`
          : ''
        const loadingModels = modelCatalog.loading
        return h('div', {
          className: 'na-model-popover', role: 'dialog', 'aria-label': t('modelPanelTitle'),
          onKeyDown: event => { if (event.key === 'Escape') { event.preventDefault(); event.stopPropagation(); setModelPanelOpen(false) } },
        },
          h('div', { className: 'na-model-popover-head' },
            h('strong', null, t('modelPanelTitle')),
            h('button', { type: 'button', className: 'na-popover-close', 'aria-label': t('dismiss'), onClick: () => setModelPanelOpen(false) }, '×')),
          modelCatalog.error
            ? h('p', { className: 'na-model-popover-error' }, t('modelLoadFailed') + modelCatalog.error)
            : loadingModels
              ? h('p', { className: 'na-model-popover-hint' }, t('modelLoading'))
              : usableProviders.length === 0
                ? h('p', { className: 'na-model-popover-hint' }, t('modelEmpty'))
                : h('div', { className: 'na-model-fields' },
                    h(Field, { label: t('modelProviderLabel') },
                      h('select', {
                        className: 'na-select', value: providerId, disabled: modelSaving,
                        onChange: event => chooseModelProvider(event.target.value),
                      }, usableProviders.map(provider => h('option', { key: provider.id, value: provider.id },
                          provider.name + (provider.name !== provider.id ? ` (${provider.id})` : ''))))),
                    h(Field, { label: t('modelNameLabel') },
                      h('select', {
                        className: 'na-select', value: modelId, disabled: modelSaving || models.length === 0,
                        onChange: event => chooseModel(event.target.value),
                      }, models.map(model => h('option', { key: model.id, value: model.id },
                          model.name + (model.name !== model.id ? ` (${model.id})` : ''))))),
                    h(Field, { label: t('modelEffortLabel') },
                      h('select', {
                        className: 'na-select', value: effortValue, disabled: modelSaving || efforts.length === 0,
                        onChange: event => chooseModelEffort(event.target.value),
                      }, [
                        h('option', { key: '__default', value: '' }, t('modelEffortDefault')),
                        ...efforts.map(effort => h('option', { key: effort.id, value: effort.id },
                          effort.name + (effort.name !== effort.id ? ` (${effort.id})` : ''))),
                      ]))),
          h('p', { className: 'na-model-popover-hint' }, t('modelCurrentDefault', { model: defaultText || '—' })),
          h('p', { className: 'na-model-popover-hint' }, modelCatalog.overrideSelection ? t('modelOverrideActive') : t('modelUsingDefault')),
          h('div', { className: 'na-model-popover-actions' },
            h('button', { type: 'button', className: 'na-btn na-btn-sm', disabled: modelSaving, onClick: () => { void restoreDefaultModel() } }, t('modelUseDefault')),
            h('button', { type: 'button', className: 'na-btn na-btn-primary na-btn-sm', disabled: modelSaving || usableProviders.length === 0, onClick: () => { void applyModelSelection() } }, modelSaving ? t('saving') : t('modelApply'))))
      }

      function renderTopbar() {
        return h('header', { className: 'na-topbar' },
          h('div', { className: 'na-brand' },
            h('div', { className: 'na-brand-mark' }, h(BookIcon, { size: 17 })),
            h('div', { className: 'na-brand-text' },
              h('span', { className: 'na-brand-title' }, 'NovelAgent'),
              h('span', { className: 'na-brand-sub' }, t('panelSubtitle')))),
          h('div', { className: 'na-topbar-right' },
            h('label', { className: 'na-project-picker' },
              h('span', { className: 'na-project-picker-label' }, t('localLibrary')),
              h('select', {
                className: 'na-select na-project-select',
                value: selectedId || '',
                'aria-label': t('chooseProject'),
                onChange: event => {
                  const value = event.target.value
                  if (value) void openProject(value)
                },
              },
                h('option', { value: '' }, projects.length ? t('chooseProject') : t('noProjects')),
                projects.map(item => h('option', { key: item.id, value: item.id }, item.novel_title || item.name)))),
            h('div', { className: 'na-model-wrap' },
              h('button', {
                type: 'button',
                className: 'na-model-btn' + (modelCatalog.overrideSelection ? ' custom' : ''),
                title: modelLabel || t('modelPanelTitle'),
                'aria-haspopup': 'dialog',
                'aria-expanded': modelPanelOpen,
                onClick: () => {
                  const next = !modelPanelOpen
                  setModelPanelOpen(next)
                  if (next && !modelCatalog.providers.length && !modelCatalog.loading) void refreshModelCatalog(true)
                },
              },
                h('span', { className: 'na-model-dot', 'aria-hidden': true }),
                h('span', { className: 'na-model-btn-text' }, modelLabel || t('modelPanelTitle')),
                h('span', { className: 'na-caret', 'aria-hidden': true }, '▾')),
              modelPanelOpen ? renderModelPopover() : null),
            page !== 'projects' && page !== 'create'
              ? h('button', {
                  type: 'button', className: 'na-btn na-btn-ghost na-btn-sm',
                  onClick: () => { void loadProject(selectedId, { keepPage: true }) },
                }, t('refreshButton'))
              : h('button', {
                  type: 'button', className: 'na-btn na-btn-ghost na-btn-sm',
                  onClick: () => { void loadProjects() },
                }, t('refreshButton'))))
      }

      function renderNavbar() {
        return h('nav', { className: 'na-navbar', 'aria-label': t('panel') },
          NAV_GROUPS.map(group => h('div', { key: group.key, className: 'na-nav-group', 'aria-label': t(group.key) },
            group.items.map(([id, labelKey, always]) => {
              const disabled = !always && !project
              return h('button', {
                key: id,
                type: 'button',
                className: 'na-nav-btn' + (page === id ? ' active' : ''),
                disabled,
                'aria-current': page === id ? 'page' : undefined,
                onClick: () => { void navigate(id) },
              }, t(labelKey))
            }))))
      }

      function renderPage() {
        if (page === 'projects') return renderProjectsPage()
        if (page === 'create') return renderCreatePage()
        if (!project) return h('div', { className: 'na-empty' }, h('p', null, t('chooseProject')))
        if (page === 'dashboard') return renderDashboardPage()
        if (page === 'characters') return renderCharactersPage()
        if (page === 'items') return renderItemsPage()
        if (page === 'worldbuilding') return renderWorldPage()
        if (page === 'plot') return renderPlotPage()
        if (page === 'style') return renderStylePage()
        if (page === 'skills') return renderSkillsPage()
        if (page === 'memory') return renderMemoryPage()
        if (page === 'freewrite') return renderFreeWritePage()
        if (page === 'plotchain') return renderPlotChainPage()
        if (page === 'chapters') return renderChaptersPage()
        if (page === 'generate') return renderGeneratePage()
        return renderDashboardPage()
      }

      function pageNoticeTop() {
        return h(Notice, { notice, t, onDismiss: () => setNotice(null) })
      }

      function pageHead(titleKey, subtitleKey, extra) {
        return h('div', { className: 'na-page-head' },
          h('div', null,
            h('h2', { className: 'na-page-title' }, t(titleKey)),
            h('p', { className: 'na-page-sub' }, t(subtitleKey))),
          extra ? h('div', { className: 'na-page-head-actions' }, extra) : null)
      }

      function renderProjectsPage() {
        const query = search.trim().toLowerCase()
        const filtered = projects.filter(item => !query || [item.name, item.novel_title, item.genre].some(value => String(value || '').toLowerCase().includes(query)))
        return h('div', { className: 'na-page' },
          pageNoticeTop(),
          h('section', { className: 'na-hero-card' },
            h('div', { className: 'na-hero-kicker' }, 'NOVEL AGENT'),
            h('h2', { className: 'na-hero-title' }, t('welcomeTitle')),
            h('p', { className: 'na-hero-text' }, t('welcomeText')),
            h('div', { className: 'na-hero-actions' },
              h('button', { type: 'button', className: 'na-btn na-btn-ai', onClick: () => { void navigate('create') } }, t('aiCreateBtn')),
              h('button', { type: 'button', className: 'na-btn', onClick: () => setShowQuickCreate(v => !v) }, t('blankCreateBtn'))),
            showQuickCreate
              ? h('div', { className: 'na-quick-create' },
                  h(Field, { label: t('quickCreateName') },
                    h('input', {
                      className: 'na-input', type: 'text', value: quickName, placeholder: t('quickCreatePlaceholder'),
                      onChange: event => setQuickName(event.target.value),
                      onKeyDown: event => { if (event.key === 'Enter') void quickCreateProject() },
                    })),
                  h('button', { type: 'button', className: 'na-btn na-btn-primary', onClick: () => { void quickCreateProject() }, disabled: !quickName.trim() }, t('quickCreate')))
              : null),
          h('section', { className: 'na-card' },
            h('div', { className: 'na-card-head' },
              h('div', null,
                h('h3', { className: 'na-card-title' }, t('projectTitle')),
                h('div', { className: 'na-muted' }, `${projects.length} ${t('chaptersUnit').replace('章', '')}`)),
              h('div', { className: 'na-row' },
                h('input', {
                  className: 'na-input na-search', type: 'search', value: search,
                  placeholder: t('projectSearchPlaceholder'), onChange: event => setSearch(event.target.value),
                }),
                h('button', { type: 'button', className: 'na-btn na-btn-sm', onClick: () => { void loadProjects() } }, t('refreshButton')),
                h('button', { type: 'button', className: 'na-btn na-btn-primary na-btn-sm', onClick: () => { void navigate('create') } }, t('navCreateNovel')))),
            filtered.length === 0
              ? h('div', { className: 'na-empty' },
                  h('h3', null, projects.length === 0 ? t('noProjects') : t('noMatch')),
                  projects.length === 0 ? h('p', null, t('noProjectsDesc')) : null,
                  projects.length === 0 ? h('button', { type: 'button', className: 'na-btn na-btn-ai', onClick: () => { void navigate('create') } }, t('aiCreateBtn')) : null)
              : h('div', { className: 'na-project-grid' },
                  filtered.map(item => h('article', { key: item.id, className: 'na-project-card' },
                    h('div', { className: 'na-project-card-glow' }),
                    h('div', { className: 'na-project-card-head' },
                      h('span', { className: 'na-project-index' }, String(item.id).slice(0, 4).toUpperCase()),
                      h('span', { className: 'na-tag' }, item.genre || t('noData'))),
                    h('h3', { className: 'na-project-card-title' }, item.novel_title || item.name),
                    h('div', { className: 'na-project-card-name' }, item.name),
                    h('div', { className: 'na-project-card-stats' },
                      h('span', null, `${item.chapter_count ?? 0} ${t('chaptersUnit')}`),
                      h('span', null, `${item.total_words ?? 0} ${t('wordsUnit')}`),
                      h('span', null, `${item.character_count ?? 0} ${t('charactersUnit')}`)),
                    h('div', { className: 'na-project-card-foot' },
                      h('span', { className: 'na-muted' }, t('updatedAt') + ' ' + formatTime(item.updated_at)),
                      h('div', { className: 'na-row' },
                        h('button', { type: 'button', className: 'na-btn na-btn-primary na-btn-sm', onClick: () => { void openProject(item.id) } }, t('enterProject')),
                        h('button', { type: 'button', className: 'na-btn na-btn-danger na-btn-sm', onClick: () => { void deleteProject(item.id) } }, t('remove')))))))))
      }

      function renderCreatePage() {
        const logItem = entry => h('div', { key: entry.key, className: 'na-log-line na-log-' + entry.kind }, entry.message)
        return h('div', { className: 'na-page na-page-narrow' },
          pageNoticeTop(),
          pageHead('createTitle', 'createSubtitle', h('button', { type: 'button', className: 'na-btn na-btn-sm', onClick: () => { void navigate('projects') } }, t('back'))),
          h('section', { className: 'na-card na-create-card' },
            h('div', { className: 'na-ai-banner' },
              h('div', null,
                h('div', { className: 'na-ai-banner-title' }, t('aiFillAllBtn')),
                h('div', { className: 'na-ai-banner-hint' }, t('aiFillAllHint'))),
              h('button', { type: 'button', className: 'na-btn na-btn-ai', disabled: createBusy, onClick: () => { void createProject(true) } },
                createBusy ? t('aiCreating') : t('aiFillAllBtn'))),
            h('div', { className: 'na-form-grid' },
              h(Field, { label: t('createTitleLabel') },
                h('input', { className: 'na-input', type: 'text', value: createForm.title, placeholder: t('createTitlePlaceholder'), disabled: createBusy, onChange: e => setCreateForm(f => ({ ...f, title: e.target.value })) })),
              h(Field, { label: t('createGenreLabel') },
                h('input', { className: 'na-input', type: 'text', value: createForm.genre, placeholder: t('createGenrePlaceholder'), disabled: createBusy, onChange: e => setCreateForm(f => ({ ...f, genre: e.target.value })) })),
              h(Field, { label: t('createToneLabel') },
                h('input', { className: 'na-input', type: 'text', value: createForm.tone, placeholder: t('createTonePlaceholder'), disabled: createBusy, onChange: e => setCreateForm(f => ({ ...f, tone: e.target.value })) })),
              h(Field, { label: t('createTargetWordsLabel') },
                h('input', { className: 'na-input', type: 'number', min: 0, value: createForm.target_words, disabled: createBusy, onChange: e => setCreateForm(f => ({ ...f, target_words: e.target.value })) })),
              h(Field, { label: t('createTargetChaptersLabel') },
                h('input', { className: 'na-input', type: 'number', min: 0, value: createForm.target_chapters, disabled: createBusy, onChange: e => setCreateForm(f => ({ ...f, target_chapters: e.target.value })) }))),
            h(Field, { label: t('createSynopsisLabel') },
              h('textarea', { className: 'na-textarea', rows: 5, value: createForm.synopsis, placeholder: t('createSynopsisPlaceholder'), disabled: createBusy, onChange: e => setCreateForm(f => ({ ...f, synopsis: e.target.value })) })),
            h(Field, { label: t('createIdeaLabel') },
              h('textarea', { className: 'na-textarea', rows: 3, value: createForm.idea, placeholder: t('createIdeaPlaceholder'), disabled: createBusy, onChange: e => setCreateForm(f => ({ ...f, idea: e.target.value })) })),
            h('div', { className: 'na-actions' },
              h('button', { type: 'button', className: 'na-btn na-btn-primary', disabled: createBusy, onClick: () => { void createProject(false) } }, t('createSaveBtn')),
              h('button', { type: 'button', className: 'na-btn', disabled: createBusy, onClick: () => { void navigate('projects') } }, t('cancel'))),
            createLogs.length > 0
              ? h('div', { className: 'na-log-panel' },
                  h('div', { className: 'na-log-title' }, t('logsTitle')),
                  createLogs.map((entry, index) => logItem({ ...entry, key: index })))
              : null))
      }

      function renderDashboardPage() {
        if (!draft || !draft.novel) return null
        const words = project.chapters.reduce((sum, ch) => sum + (ch.word_count || 0), 0)
        const enabledSkills = project.skills.filter(skill => skill.enabled).length
        const stats = [
          ['statChapters', project.chapters.length, 'statChaptersHint', { total: project.novel.target_chapters || '—' }, 'chapters'],
          ['statWords', words, 'statWordsHint', { total: project.novel.target_words || '—' }, ''],
          ['statCharacters', project.characters.length, 'statCharactersHint', {}, 'characters'],
          ['statItems', project.items.length, 'statItemsHint', {}, 'items'],
          ['statArcs', project.plot.arcs.length, 'statArcsHint', {}, 'plot'],
          ['statMemory', project.memory.foreshadowing.filter(item => item.status === 'active').length, 'statMemoryHint', {}, 'memory'],
          ['statSkills', enabledSkills, 'statSkillsHint', {}, 'skills'],
        ]
        const novel = draft.novel
        return h('div', { className: 'na-page' },
          pageNoticeTop(),
          pageHead('dashboardTitle', 'dashboardSubtitle', h('div', { className: 'na-row' },
            h('button', { type: 'button', className: 'na-btn na-btn-sm', onClick: () => setEditingNovel(v => !v) }, editingNovel ? t('collapseEdit') : t('editNovelInfo')),
            h('button', { type: 'button', className: 'na-btn na-btn-primary na-btn-sm', onClick: () => { void navigate('generate') } }, t('navGenerate')))),
          h('section', { className: 'na-dashboard-hero' },
            h('div', { className: 'na-dashboard-hero-main' },
              h('span', { className: 'na-kicker' }, project.novel.genre || t('localLibrary')),
              h('h2', { className: 'na-dashboard-title' }, project.novel.title || project.name),
              h('p', { className: 'na-dashboard-synopsis' }, project.novel.synopsis || project.novel.background || project.idea || t('noSummary')),
              h('div', { className: 'na-tags' },
                project.novel.sub_genres.map(tag => h('span', { key: tag, className: 'na-tag' }, tag)),
                project.novel.tone ? h('span', { className: 'na-tag na-tag-gold' }, project.novel.tone) : null)),
            h('div', { className: 'na-dashboard-actions' },
              h('button', { type: 'button', className: 'na-btn', onClick: () => { void navigate('characters') } }, t('navCharacters')),
              h('button', { type: 'button', className: 'na-btn', onClick: () => { void navigate('worldbuilding') } }, t('navWorld')),
              h('button', { type: 'button', className: 'na-btn', onClick: () => { void navigate('plot') } }, t('navPlot')),
              h('button', { type: 'button', className: 'na-btn', onClick: () => { void navigate('style') } }, t('navStyle')),
              h('button', { type: 'button', className: 'na-btn na-btn-ai', onClick: () => { void navigate('freewrite') } }, t('navFreeWrite')),
              h('button', { type: 'button', className: 'na-btn na-btn-primary', onClick: () => { void navigate('generate') } }, t('navGenerate')))),
          h('div', { className: 'na-stats-grid' },
            stats.map(([labelKey, value, hintKey, hintParams, target]) => h('button', {
              key: labelKey, type: 'button', className: 'na-stat-card',
              onClick: () => { void navigate(target) },
            },
              h('span', { className: 'na-stat-label' }, t(labelKey)),
              h('strong', { className: 'na-stat-value' }, String(value)),
              h('span', { className: 'na-stat-hint' }, t(hintKey, hintParams))))),
          editingNovel
            ? h('section', { className: 'na-card' },
                h('div', { className: 'na-card-head' },
                  h('h3', { className: 'na-card-title' }, t('novelInfoTitle')),
                  h('div', { className: 'na-row' },
                    h('button', { type: 'button', className: 'na-btn na-btn-sm na-btn-ai', disabled: !!aiBusy || saving, onClick: () => { void runAiFill('novel_basics') } }, aiBusy === 'novel_basics' ? t('aiGenerating') : t('aiNovelFill')),
                    h('button', { type: 'button', className: 'na-btn na-btn-primary na-btn-sm', disabled: saving || !draftDirty, onClick: () => { void saveCurrent() } }, saving ? t('saving') : t('saveAll')))),
                h('div', { className: 'na-form-grid' },
                  h(Field, { label: t('fieldTitle') }, h('input', { className: 'na-input', value: novel.title, placeholder: t('createTitlePlaceholder'), onChange: e => updateDraft(d => ({ ...d, novel: { ...d.novel, title: e.target.value } })) })),
                  h(Field, { label: t('fieldGenre') }, h('input', { className: 'na-input', value: novel.genre, placeholder: t('createGenrePlaceholder'), onChange: e => updateDraft(d => ({ ...d, novel: { ...d.novel, genre: e.target.value } })) })),
                  h(Field, { label: t('fieldSubGenres') }, h('input', { className: 'na-input', value: novel.sub_genres.join('、'), placeholder: t('placeholderSubGenres'), onChange: e => updateDraft(d => ({ ...d, novel: { ...d.novel, sub_genres: splitList(e.target.value) } })) })),
                  h(Field, { label: t('fieldTone') }, h('input', { className: 'na-input', value: novel.tone, placeholder: t('createTonePlaceholder'), onChange: e => updateDraft(d => ({ ...d, novel: { ...d.novel, tone: e.target.value } })) })),
                  h(Field, { label: t('fieldThemes') }, h('input', { className: 'na-input', value: novel.theme.join('、'), placeholder: t('placeholderThemes'), onChange: e => updateDraft(d => ({ ...d, novel: { ...d.novel, theme: splitList(e.target.value) } })) })),
                  h(Field, { label: t('fieldTargetWords') }, h('input', { className: 'na-input', type: 'number', min: 0, value: novel.target_words, onChange: e => updateDraft(d => ({ ...d, novel: { ...d.novel, target_words: Number(e.target.value) || 0 } })) })),
                  h(Field, { label: t('fieldTargetChapters') }, h('input', { className: 'na-input', type: 'number', min: 0, value: novel.target_chapters, onChange: e => updateDraft(d => ({ ...d, novel: { ...d.novel, target_chapters: Number(e.target.value) || 0 } })) }))),
                h(Field, { label: t('fieldSynopsis') }, h('textarea', { className: 'na-textarea', rows: 4, value: novel.synopsis, onChange: e => updateDraft(d => ({ ...d, novel: { ...d.novel, synopsis: e.target.value } })) })),
                h(Field, { label: t('fieldBackground') }, h('textarea', { className: 'na-textarea', rows: 3, value: novel.background, onChange: e => updateDraft(d => ({ ...d, novel: { ...d.novel, background: e.target.value } })) })))
            : null,
          h('div', { className: 'na-grid-2' },
            h('section', { className: 'na-card' },
              h('div', { className: 'na-card-head' }, h('h3', { className: 'na-card-title' }, t('recentChapters'))),
              project.chapters.length === 0
                ? h('p', { className: 'na-empty-inline' }, t('noChaptersHint'))
                : h('div', { className: 'na-recent-list' },
                    project.chapters.slice(-6).reverse().map(ch => h('button', {
                      key: ch.chapter_num, type: 'button', className: 'na-recent-item',
                      onClick: () => jumpToChapter(ch.chapter_num),
                    },
                      h('span', { className: 'na-recent-num' }, `第${ch.chapter_num}章`),
                      h('span', { className: 'na-recent-title' }, ch.title),
                      h('span', { className: 'na-recent-words' }, `${ch.word_count || 0} ${t('wordsUnit')}`))))),
            h('section', { className: 'na-card' },
              h('div', { className: 'na-card-head' }, h('h3', { className: 'na-card-title' }, t('exportTitle'))),
              h('div', { className: 'na-export-links' },
                ['md', 'txt', 'json'].map(fmt => h('a', {
                  key: fmt, className: 'na-btn na-btn-sm',
                  href: `/novelagent-api/projects/${encodeURIComponent(project.id)}/export?format=${fmt}`,
                  download: true,
                }, fmt === 'md' ? t('exportMd') : fmt === 'txt' ? t('exportTxt') : t('exportJson')))),
              h('p', { className: 'na-muted' }, t('saveAll') + ' · ' + t('modelInfo')))))
      }

      function renderCharactersPage() {
        const list = Array.isArray(draft) ? draft : []
        const setChar = (index, patch) => updateDraft(prev => prev.map((item, i) => i === index ? { ...item, ...patch } : item))
        return h('div', { className: 'na-page' },
          pageNoticeTop(),
          pageHead('charactersTitle', 'charactersSubtitle', h('div', { className: 'na-row' },
            h('button', { type: 'button', className: 'na-btn na-btn-sm na-btn-ai', disabled: !!aiBusy || saving, onClick: () => { void runAiFill('characters') } }, aiBusy === 'characters' ? t('aiGenerating') : t('aiGenerateCharacters')),
            h('button', { type: 'button', className: 'na-btn na-btn-sm', onClick: () => updateDraft(prev => [...prev, { name: '', role: '', gender: '', age: '', personality: '', background: '', goals: [], arc: '', relationships: [], extra_tags: [] }]) }, t('addCharacter')),
            h('button', { type: 'button', className: 'na-btn na-btn-primary na-btn-sm', disabled: saving || !draftDirty, onClick: () => { void saveCurrent() } }, saving ? t('saving') : t('saveAll')))),
          list.length === 0
            ? h('div', { className: 'na-empty' }, h('p', null, t('charactersEmpty')), h('button', { type: 'button', className: 'na-btn na-btn-ai', onClick: () => { void runAiFill('characters') } }, t('aiGenerateCharacters')))
            : list.map((ch, index) => h('section', { key: index, className: 'na-card na-item-card' },
                h('div', { className: 'na-item-head' },
                  h('div', { className: 'na-item-head-title' }, h('span', { className: 'na-item-badge' }, String(index + 1).padStart(2, '0')), ch.name || t('fieldName')),
                  h('button', { type: 'button', className: 'na-btn na-btn-sm na-btn-danger', onClick: () => updateDraft(prev => prev.filter((_, i) => i !== index)) }, t('remove'))),
                h('div', { className: 'na-grid-2' },
                  h(Field, { label: t('fieldName') }, h('input', { className: 'na-input', value: ch.name, placeholder: t('placeholderCharName'), onChange: e => setChar(index, { name: e.target.value }) })),
                  h(Field, { label: t('fieldRole') }, h('input', { className: 'na-input', value: ch.role, placeholder: t('placeholderCharRole'), onChange: e => setChar(index, { role: e.target.value }) }))),
                h('div', { className: 'na-grid-2' },
                  h(Field, { label: t('fieldGender') }, h('input', { className: 'na-input', value: ch.gender, placeholder: t('placeholderGender'), onChange: e => setChar(index, { gender: e.target.value }) })),
                  h(Field, { label: t('fieldAge') }, h('input', { className: 'na-input', value: ch.age, placeholder: t('placeholderAge'), onChange: e => setChar(index, { age: e.target.value }) }))),
                h(Field, { label: t('fieldPersonality') }, h('textarea', { className: 'na-textarea', rows: 2, value: ch.personality, placeholder: t('placeholderCharPersonality'), onChange: e => setChar(index, { personality: e.target.value }) })),
                h(Field, { label: t('fieldBackgroundStory') }, h('textarea', { className: 'na-textarea', rows: 2, value: ch.background, placeholder: t('placeholderCharBackground'), onChange: e => setChar(index, { background: e.target.value }) })),
                h('div', { className: 'na-grid-2' },
                  h(Field, { label: t('fieldGoals') }, h('input', { className: 'na-input', value: ch.goals.join('、'), placeholder: t('placeholderCharGoals'), onChange: e => setChar(index, { goals: splitList(e.target.value) }) })),
                  h(Field, { label: t('fieldTags') }, h('input', { className: 'na-input', value: ch.extra_tags.join('、'), placeholder: t('placeholderTags'), onChange: e => setChar(index, { extra_tags: splitList(e.target.value) }) }))),
                h(Field, { label: t('fieldArc') }, h('textarea', { className: 'na-textarea', rows: 2, value: ch.arc, placeholder: t('placeholderCharArc'), onChange: e => setChar(index, { arc: e.target.value }) })),
                h(Field, { label: t('fieldRelationships') },
                  h('div', { className: 'na-rel-list' },
                    ch.relationships.map((rel, rIndex) => h('div', { key: rIndex, className: 'na-rel-row' },
                      h('input', { className: 'na-input', value: rel.target_name, placeholder: t('placeholderTargetName'), onChange: e => setChar(index, { relationships: ch.relationships.map((r, i) => i === rIndex ? { ...r, target_name: e.target.value } : r) }) }),
                      h('input', { className: 'na-input', value: rel.relation, placeholder: t('placeholderRelation'), onChange: e => setChar(index, { relationships: ch.relationships.map((r, i) => i === rIndex ? { ...r, relation: e.target.value } : r) }) }),
                      h('button', { type: 'button', className: 'na-btn na-btn-sm na-btn-danger', onClick: () => setChar(index, { relationships: ch.relationships.filter((_, i) => i !== rIndex) }) }, t('remove')))),
                    h('button', { type: 'button', className: 'na-btn na-btn-sm', onClick: () => setChar(index, { relationships: [...ch.relationships, { target_name: '', relation: '' }] }) }, t('addRelationship')))))))
      }

      function renderItemsPage() {
        const list = Array.isArray(draft) ? draft : []
        const setItem = (index, patch) => updateDraft(prev => prev.map((item, i) => i === index ? { ...item, ...patch } : item))
        return h('div', { className: 'na-page' },
          pageNoticeTop(),
          pageHead('itemsTitle', 'itemsSubtitle', h('div', { className: 'na-row' },
            h('button', { type: 'button', className: 'na-btn na-btn-sm na-btn-ai', disabled: !!aiBusy || saving, onClick: () => { void runAiFill('items') } }, aiBusy === 'items' ? t('aiGenerating') : t('aiGenerateItems')),
            h('button', { type: 'button', className: 'na-btn na-btn-sm', onClick: () => updateDraft(prev => [...prev, { name: '', category: '', rarity: '', significance: '', aliases: [], appearance: '', description: '', effects: '', current_level: '', status: '', growth_path: [], evolution_conditions: '', abilities: [], requirements: '', owner: '', binding_type: '', origin: '' }]) }, t('addItem')),
            h('button', { type: 'button', className: 'na-btn na-btn-primary na-btn-sm', disabled: saving || !draftDirty, onClick: () => { void saveCurrent() } }, saving ? t('saving') : t('saveAll')))),
          list.length === 0
            ? h('div', { className: 'na-empty' }, h('p', null, t('itemsEmpty')), h('button', { type: 'button', className: 'na-btn na-btn-ai', onClick: () => { void runAiFill('items') } }, t('aiGenerateItems')))
            : list.map((item, index) => h('section', { key: index, className: 'na-card na-item-card' },
                h('div', { className: 'na-item-head' },
                  h('div', { className: 'na-item-head-title' }, h('span', { className: 'na-item-badge' }, String(index + 1).padStart(2, '0')), item.name || t('fieldName')),
                  h('button', { type: 'button', className: 'na-btn na-btn-sm na-btn-danger', onClick: () => updateDraft(prev => prev.filter((_, i) => i !== index)) }, t('remove'))),
                h('div', { className: 'na-grid-2' },
                  h(Field, { label: t('fieldName') }, h('input', { className: 'na-input', value: item.name, placeholder: t('placeholderItemName'), onChange: e => setItem(index, { name: e.target.value }) })),
                  h(Field, { label: t('fieldCategory') }, h('input', { className: 'na-input', value: item.category, placeholder: t('placeholderCategory'), onChange: e => setItem(index, { category: e.target.value }) }))),
                h('div', { className: 'na-grid-3' },
                  h(Field, { label: t('fieldRarity') }, h('input', { className: 'na-input', value: item.rarity, placeholder: t('placeholderRarity'), onChange: e => setItem(index, { rarity: e.target.value }) })),
                  h(Field, { label: t('fieldSignificance') }, h('input', { className: 'na-input', value: item.significance, placeholder: t('placeholderSignificance'), onChange: e => setItem(index, { significance: e.target.value }) })),
                  h(Field, { label: t('fieldStatus') }, h('input', { className: 'na-input', value: item.status, placeholder: t('placeholderStatus'), onChange: e => setItem(index, { status: e.target.value }) }))),
                h('div', { className: 'na-grid-3' },
                  h(Field, { label: t('fieldOwner') }, h('input', { className: 'na-input', value: item.owner, placeholder: t('placeholderOwner'), onChange: e => setItem(index, { owner: e.target.value }) })),
                  h(Field, { label: t('fieldCurrentLevel') }, h('input', { className: 'na-input', value: item.current_level, placeholder: t('placeholderCurrentLevel'), onChange: e => setItem(index, { current_level: e.target.value }) })),
                  h(Field, { label: t('fieldBindingType') }, h('input', { className: 'na-input', value: item.binding_type, placeholder: t('placeholderBindingType'), onChange: e => setItem(index, { binding_type: e.target.value }) }))),
                h(Field, { label: t('fieldAliases') }, h('input', { className: 'na-input', value: item.aliases.join('、'), placeholder: t('placeholderAliases'), onChange: e => setItem(index, { aliases: splitList(e.target.value) }) })),
                h(Field, { label: t('fieldAppearance') }, h('textarea', { className: 'na-textarea', rows: 2, value: item.appearance, placeholder: t('placeholderAppearance'), onChange: e => setItem(index, { appearance: e.target.value }) })),
                h(Field, { label: t('fieldDescription') }, h('textarea', { className: 'na-textarea', rows: 2, value: item.description, placeholder: t('placeholderItemDesc'), onChange: e => setItem(index, { description: e.target.value }) })),
                h(Field, { label: t('fieldEffects') }, h('textarea', { className: 'na-textarea', rows: 2, value: item.effects, placeholder: t('placeholderEffects'), onChange: e => setItem(index, { effects: e.target.value }) })),
                h('div', { className: 'na-grid-2' },
                  h(Field, { label: t('fieldGrowthPath') }, h('input', { className: 'na-input', value: item.growth_path.join('、'), placeholder: t('placeholderGrowthPath'), onChange: e => setItem(index, { growth_path: splitList(e.target.value) }) })),
                  h(Field, { label: t('fieldAbilities') }, h('input', { className: 'na-input', value: item.abilities.join('、'), placeholder: t('placeholderAbilities'), onChange: e => setItem(index, { abilities: splitList(e.target.value) }) }))),
                h(Field, { label: t('fieldEvolution') }, h('textarea', { className: 'na-textarea', rows: 2, value: item.evolution_conditions, placeholder: t('placeholderEvolution'), onChange: e => setItem(index, { evolution_conditions: e.target.value }) })),
                h(Field, { label: t('fieldRequirements') }, h('textarea', { className: 'na-textarea', rows: 2, value: item.requirements, placeholder: t('placeholderRequirements'), onChange: e => setItem(index, { requirements: e.target.value }) })),
                h(Field, { label: t('fieldOrigin') }, h('input', { className: 'na-input', value: item.origin, placeholder: t('placeholderOrigin'), onChange: e => setItem(index, { origin: e.target.value }) })))))
      }

      function renderWorldPage() {
        if (!draft) return null
        const world = draft.worldbuilding
        const setWorld = (field, value) => updateDraft(d => ({ ...d, worldbuilding: { ...d.worldbuilding, [field]: value } }))
        const setFaction = (index, patch) => updateDraft(d => ({ ...d, factions: d.factions.map((f, i) => i === index ? { ...f, ...patch } : f) }))
        const setLocation = (index, patch) => updateDraft(d => ({ ...d, locations: d.locations.map((l, i) => i === index ? { ...l, ...patch } : l) }))
        return h('div', { className: 'na-page' },
          pageNoticeTop(),
          pageHead('worldTitle', 'worldSubtitle', h('button', { type: 'button', className: 'na-btn na-btn-primary na-btn-sm', disabled: saving || !draftDirty, onClick: () => { void saveCurrent() } }, saving ? t('saving') : t('saveAll'))),
          h('section', { className: 'na-card' },
            h('div', { className: 'na-card-head' },
              h('h3', { className: 'na-card-title' }, t('worldBasic')),
              h('button', { type: 'button', className: 'na-btn na-btn-sm na-btn-ai', disabled: !!aiBusy || saving, onClick: () => { void runAiFill('worldbuilding') } }, aiBusy === 'worldbuilding' ? t('aiGenerating') : t('aiGenerateWorld'))),
            h('div', { className: 'na-grid-2' },
              h(Field, { label: t('fieldEra') }, h('textarea', { className: 'na-textarea', rows: 2, value: world.era, placeholder: t('placeholderEra'), onChange: e => setWorld('era', e.target.value) })),
              h(Field, { label: t('fieldGeography') }, h('textarea', { className: 'na-textarea', rows: 2, value: world.geography, placeholder: t('placeholderGeography'), onChange: e => setWorld('geography', e.target.value) })),
              h(Field, { label: t('fieldHistory') }, h('textarea', { className: 'na-textarea', rows: 2, value: world.history, placeholder: t('placeholderHistory'), onChange: e => setWorld('history', e.target.value) })),
              h(Field, { label: t('fieldTech') }, h('textarea', { className: 'na-textarea', rows: 2, value: world.tech_level, placeholder: t('placeholderTech'), onChange: e => setWorld('tech_level', e.target.value) })),
              h(Field, { label: t('fieldMagic') }, h('textarea', { className: 'na-textarea', rows: 2, value: world.magic_system, placeholder: t('placeholderMagic'), onChange: e => setWorld('magic_system', e.target.value) })),
              h(Field, { label: t('fieldSociety') }, h('textarea', { className: 'na-textarea', rows: 2, value: world.social_structure, placeholder: t('placeholderSociety'), onChange: e => setWorld('social_structure', e.target.value) })))),
          h('section', { className: 'na-card' },
            h('div', { className: 'na-card-head' },
              h('h3', { className: 'na-card-title' }, t('worldFactions')),
              h('div', { className: 'na-row' },
                h('button', { type: 'button', className: 'na-btn na-btn-sm na-btn-ai', disabled: !!aiBusy || saving, onClick: () => { void runAiFill('factions') } }, aiBusy === 'factions' ? t('aiGenerating') : t('aiGenerateFactions')),
                h('button', { type: 'button', className: 'na-btn na-btn-sm', onClick: () => updateDraft(d => ({ ...d, factions: [...d.factions, { name: '', description: '', goals: '', leader: '', relationships: '' }] })) }, t('addFaction')))),
            draft.factions.length === 0
              ? h('p', { className: 'na-empty-inline' }, t('factionsEmpty'))
              : draft.factions.map((f, index) => h('div', { key: index, className: 'na-nested-card' },
                  h('div', { className: 'na-item-head' },
                    h('div', { className: 'na-item-head-title' }, h('span', { className: 'na-item-badge' }, String(index + 1).padStart(2, '0')), f.name || t('worldFactions')),
                    h('button', { type: 'button', className: 'na-btn na-btn-sm na-btn-danger', onClick: () => updateDraft(d => ({ ...d, factions: d.factions.filter((_, i) => i !== index) })) }, t('remove'))),
                  h('div', { className: 'na-grid-2' },
                    h(Field, { label: t('fieldName') }, h('input', { className: 'na-input', value: f.name, placeholder: t('placeholderFactionName'), onChange: e => setFaction(index, { name: e.target.value }) })),
                    h(Field, { label: t('fieldRole') }, h('input', { className: 'na-input', value: f.leader, placeholder: t('placeholderFactionLeader'), onChange: e => setFaction(index, { leader: e.target.value }) }))),
                  h(Field, { label: t('fieldDescription') }, h('textarea', { className: 'na-textarea', rows: 2, value: f.description, placeholder: t('placeholderFactionDesc'), onChange: e => setFaction(index, { description: e.target.value }) })),
                  h('div', { className: 'na-grid-2' },
                    h(Field, { label: t('fieldGoals') }, h('input', { className: 'na-input', value: f.goals, placeholder: t('placeholderFactionGoals'), onChange: e => setFaction(index, { goals: e.target.value }) })),
                    h(Field, { label: t('fieldRelationships') }, h('input', { className: 'na-input', value: f.relationships, placeholder: t('placeholderFactionRelationships'), onChange: e => setFaction(index, { relationships: e.target.value }) })))))),
          h('section', { className: 'na-card' },
            h('div', { className: 'na-card-head' },
              h('h3', { className: 'na-card-title' }, t('worldLocations')),
              h('div', { className: 'na-row' },
                h('button', { type: 'button', className: 'na-btn na-btn-sm na-btn-ai', disabled: !!aiBusy || saving, onClick: () => { void runAiFill('locations') } }, aiBusy === 'locations' ? t('aiGenerating') : t('aiGenerateLocations')),
                h('button', { type: 'button', className: 'na-btn na-btn-sm', onClick: () => updateDraft(d => ({ ...d, locations: [...d.locations, { name: '', description: '', significance: '' }] })) }, t('addLocation')))),
            draft.locations.length === 0
              ? h('p', { className: 'na-empty-inline' }, t('locationsEmpty'))
              : draft.locations.map((l, index) => h('div', { key: index, className: 'na-nested-card' },
                  h('div', { className: 'na-item-head' },
                    h('div', { className: 'na-item-head-title' }, h('span', { className: 'na-item-badge' }, String(index + 1).padStart(2, '0')), l.name || t('worldLocations')),
                    h('button', { type: 'button', className: 'na-btn na-btn-sm na-btn-danger', onClick: () => updateDraft(d => ({ ...d, locations: d.locations.filter((_, i) => i !== index) })) }, t('remove'))),
                  h('div', { className: 'na-grid-2' },
                    h(Field, { label: t('fieldName') }, h('input', { className: 'na-input', value: l.name, placeholder: t('placeholderLocationName'), onChange: e => setLocation(index, { name: e.target.value }) })),
                    h(Field, { label: t('fieldSignificance') }, h('input', { className: 'na-input', value: l.significance, placeholder: t('placeholderLocationSignificance'), onChange: e => setLocation(index, { significance: e.target.value }) }))),
                  h(Field, { label: t('fieldDescription') }, h('textarea', { className: 'na-textarea', rows: 2, value: l.description, placeholder: t('placeholderLocationDesc'), onChange: e => setLocation(index, { description: e.target.value }) }))))))
      }

      function renderPlotPage() {
        if (!draft) return null
        const setField = (field, value) => updateDraft(d => ({ ...d, [field]: value }))
        const setArc = (index, patch) => updateDraft(d => ({ ...d, arcs: d.arcs.map((arc, i) => i === index ? { ...arc, ...patch } : arc) }))
        return h('div', { className: 'na-page' },
          pageNoticeTop(),
          pageHead('plotTitle', 'plotSubtitle', h('div', { className: 'na-row' },
            h('button', { type: 'button', className: 'na-btn na-btn-sm na-btn-ai', disabled: !!aiBusy || saving, onClick: () => { void runAiFill('plot') } }, aiBusy === 'plot' ? t('aiGenerating') : t('aiGeneratePlot')),
            h('button', { type: 'button', className: 'na-btn na-btn-primary na-btn-sm', disabled: saving || !draftDirty, onClick: () => { void saveCurrent() } }, saving ? t('saving') : t('saveAll')))),
          h('section', { className: 'na-card' },
            h(Field, { label: t('fieldPremise') }, h('textarea', { className: 'na-textarea', rows: 3, value: draft.premise, placeholder: t('placeholderPremise'), onChange: e => setField('premise', e.target.value) })),
            h(Field, { label: t('fieldCentralConflict') }, h('textarea', { className: 'na-textarea', rows: 3, value: draft.central_conflict, placeholder: t('placeholderCentralConflict'), onChange: e => setField('central_conflict', e.target.value) })),
            h(Field, { label: t('fieldEndingHint') }, h('textarea', { className: 'na-textarea', rows: 3, value: draft.ending_hint, placeholder: t('placeholderEndingHint'), onChange: e => setField('ending_hint', e.target.value) }))),
          h('section', { className: 'na-card' },
            h('div', { className: 'na-card-head' },
              h('h3', { className: 'na-card-title' }, t('navPlot')),
              h('button', { type: 'button', className: 'na-btn na-btn-sm', onClick: () => updateDraft(d => ({ ...d, arcs: [...d.arcs, { name: '', description: '', key_points: [] }] })) }, t('addArc'))),
            draft.arcs.length === 0
              ? h('p', { className: 'na-empty-inline' }, t('arcsEmpty'))
              : draft.arcs.map((arc, index) => h('div', { key: index, className: 'na-nested-card' },
                  h('div', { className: 'na-item-head' },
                    h('div', { className: 'na-item-head-title' }, h('span', { className: 'na-item-badge' }, String(index + 1).padStart(2, '0')), arc.name || t('fieldArcName')),
                    h('button', { type: 'button', className: 'na-btn na-btn-sm na-btn-danger', onClick: () => updateDraft(d => ({ ...d, arcs: d.arcs.filter((_, i) => i !== index) })) }, t('remove'))),
                  h(Field, { label: t('fieldArcName') }, h('input', { className: 'na-input', value: arc.name, placeholder: t('placeholderArcName'), onChange: e => setArc(index, { name: e.target.value }) })),
                  h(Field, { label: t('fieldArcDesc') }, h('textarea', { className: 'na-textarea', rows: 2, value: arc.description, placeholder: t('placeholderArcDesc'), onChange: e => setArc(index, { description: e.target.value }) })),
                  h(Field, { label: t('fieldKeyPoints') }, h('textarea', { className: 'na-textarea', rows: 3, value: arc.key_points.join('\n'), placeholder: t('placeholderKeyPoints'), onChange: e => setArc(index, { key_points: linesOf(e.target.value) }) }))))))
      }

      function renderStylePage() {
        if (!draft) return null
        const style = draft.style
        const constraints = draft.constraints
        const setStyle = (field, value) => updateDraft(d => ({ ...d, style: { ...d.style, [field]: value } }))
        const setConstraint = (field, value) => updateDraft(d => ({ ...d, constraints: { ...d.constraints, [field]: value } }))
        return h('div', { className: 'na-page' },
          pageNoticeTop(),
          pageHead('styleTitle', 'styleSubtitle', h('div', { className: 'na-row' },
            h('button', { type: 'button', className: 'na-btn na-btn-sm na-btn-ai', disabled: !!aiBusy || saving, onClick: () => { void runAiFill('style') } }, aiBusy === 'style' ? t('aiGenerating') : t('aiGenerateStyle')),
            h('button', { type: 'button', className: 'na-btn na-btn-primary na-btn-sm', disabled: saving || !draftDirty, onClick: () => { void saveCurrent() } }, saving ? t('saving') : t('saveAll')))),
          h('section', { className: 'na-card' },
            h('div', { className: 'na-card-head' }, h('h3', { className: 'na-card-title' }, t('styleSection'))),
            h('div', { className: 'na-grid-2' },
              h(Field, { label: t('fieldVoice') }, h('input', { className: 'na-input', value: style.narrative_voice, placeholder: t('placeholderVoice'), onChange: e => setStyle('narrative_voice', e.target.value) })),
              h(Field, { label: t('fieldLanguageStyle') }, h('input', { className: 'na-input', value: style.language_style, placeholder: t('placeholderLanguageStyle'), onChange: e => setStyle('language_style', e.target.value) })),
              h(Field, { label: t('fieldDialogueStyle') }, h('input', { className: 'na-input', value: style.dialogue_style, placeholder: t('placeholderDialogueStyle'), onChange: e => setStyle('dialogue_style', e.target.value) })),
              h(Field, { label: t('fieldRhythm') }, h('input', { className: 'na-input', value: style.sentence_rhythm, placeholder: t('placeholderRhythm'), onChange: e => setStyle('sentence_rhythm', e.target.value) }))),
            h(Field, { label: t('fieldDescriptionPref') }, h('textarea', { className: 'na-textarea', rows: 2, value: style.description_preference, placeholder: t('placeholderDescriptionPref'), onChange: e => setStyle('description_preference', e.target.value) })),
            h(Field, { label: t('fieldStyleNotes') }, h('textarea', { className: 'na-textarea', rows: 2, value: style.style_notes, placeholder: t('placeholderStyleNotes'), onChange: e => setStyle('style_notes', e.target.value) })),
            h(Field, { label: t('fieldCustomInstructions') }, h('textarea', { className: 'na-textarea', rows: 2, value: style.custom_instructions, placeholder: t('placeholderCustomInstructions'), onChange: e => setStyle('custom_instructions', e.target.value) }))),
          h('section', { className: 'na-card' },
            h('div', { className: 'na-card-head' }, h('h3', { className: 'na-card-title' }, t('constraintSection'))),
            h('div', { className: 'na-grid-3' },
              h(Field, { label: t('fieldRating') }, h('input', { className: 'na-input', value: constraints.rating, placeholder: t('placeholderRating'), onChange: e => setConstraint('rating', e.target.value) })),
              h(Field, { label: t('fieldMinWords') }, h('input', { className: 'na-input', type: 'number', min: 0, value: constraints.min_words, onChange: e => setConstraint('min_words', Number(e.target.value) || 0) })),
              h(Field, { label: t('fieldMaxWords') }, h('input', { className: 'na-input', type: 'number', min: 0, value: constraints.max_words, onChange: e => setConstraint('max_words', Number(e.target.value) || 0) }))),
            h(Field, { label: t('fieldForbiddenTopics') }, h('textarea', { className: 'na-textarea', rows: 2, value: constraints.forbidden_topics.join('\n'), placeholder: t('placeholderForbiddenTopics'), onChange: e => setConstraint('forbidden_topics', linesOf(e.target.value)) })),
            h(Field, { label: t('fieldConsistencyRules') }, h('textarea', { className: 'na-textarea', rows: 2, value: constraints.consistency_rules.join('\n'), placeholder: t('placeholderConsistencyRules'), onChange: e => setConstraint('consistency_rules', linesOf(e.target.value)) })),
            h(Field, { label: t('fieldCustomRules') }, h('textarea', { className: 'na-textarea', rows: 2, value: constraints.custom_rules.join('\n'), placeholder: t('placeholderCustomRules'), onChange: e => setConstraint('custom_rules', linesOf(e.target.value)) }))))
      }

      function renderSkillsPage() {
        const list = Array.isArray(draft) ? draft : []
        const templates = [
          ['enhance', 'after_chapter', 'templateEnhanceName', 'templateEnhanceDesc', 'templateEnhancePrompt'],
          ['dialogue', 'after_chapter', 'templateDialogueName', 'templateDialogueDesc', 'templateDialoguePrompt'],
          ['outline', 'after_outline', 'templateOutlineName', 'templateOutlineDesc', 'templateOutlinePrompt'],
          ['summary', 'after_summary', 'templateSummaryName', 'templateSummaryDesc', 'templateSummaryPrompt'],
        ]
        const setSkill = (index, patch) => updateDraft(prev => prev.map((item, i) => i === index ? { ...item, ...patch } : item))
        const addTemplate = template => {
          const [, trigger, nameKey, descKey, promptKey] = template
          updateDraft(prev => [...prev, {
            id: `skill-${Date.now().toString(36)}`,
            name: t(nameKey),
            trigger,
            description: t(descKey),
            prompt: t(promptKey),
            enabled: true,
          }])
        }
        return h('div', { className: 'na-page' },
          pageNoticeTop(),
          pageHead('skillsTitle', 'skillsSubtitle', h('div', { className: 'na-row' },
            h('button', { type: 'button', className: 'na-btn na-btn-sm', onClick: () => updateDraft(prev => [...prev, { id: `skill-${Date.now().toString(36)}`, name: '', trigger: 'after_chapter', description: '', prompt: '', enabled: true }]) }, t('addSkill')),
            h('button', { type: 'button', className: 'na-btn na-btn-primary na-btn-sm', disabled: saving || !draftDirty, onClick: () => { void saveCurrent() } }, saving ? t('saving') : t('saveAll')))),
          h('section', { className: 'na-card' },
            h('div', { className: 'na-card-head' }, h('h3', { className: 'na-card-title' }, t('skillTemplates'))),
            h('div', { className: 'na-template-grid' },
              templates.map(template => h('div', { key: template[0], className: 'na-template-card' },
                h('div', { className: 'na-template-name' }, t(template[2])),
                h('div', { className: 'na-template-desc' }, t(template[3])),
                h('button', { type: 'button', className: 'na-btn na-btn-sm', onClick: () => addTemplate(template) }, t('skillTemplateApply')))))),
          list.length === 0
            ? h('div', { className: 'na-empty' }, h('p', null, t('skillsEmpty')))
            : list.map((skill, index) => h('section', { key: skill.id || index, className: 'na-card na-item-card' },
                h('div', { className: 'na-item-head' },
                  h('label', { className: 'na-check' },
                    h('input', { type: 'checkbox', checked: skill.enabled !== false, onChange: e => setSkill(index, { enabled: e.target.checked }) }),
                    h('span', null, skill.name || t('fieldSkillName'))),
                  h('button', { type: 'button', className: 'na-btn na-btn-sm na-btn-danger', onClick: () => updateDraft(prev => prev.filter((_, i) => i !== index)) }, t('remove'))),
                h('div', { className: 'na-grid-3' },
                  h(Field, { label: t('fieldSkillName') }, h('input', { className: 'na-input', value: skill.name, placeholder: t('placeholderSkillName'), onChange: e => setSkill(index, { name: e.target.value }) })),
                  h(Field, { label: t('fieldTrigger') },
                    h('select', { className: 'na-select', value: skill.trigger, onChange: e => setSkill(index, { trigger: e.target.value }) },
                      h('option', { value: 'after_outline' }, t('triggerOutline')),
                      h('option', { value: 'after_chapter' }, t('triggerChapter')),
                      h('option', { value: 'after_summary' }, t('triggerSummary')))),
                  h(Field, { label: t('fieldSkillDescription') }, h('input', { className: 'na-input', value: skill.description, placeholder: t('placeholderSkillDescription'), onChange: e => setSkill(index, { description: e.target.value }) }))),
                h(Field, { label: t('fieldSkillPrompt') }, h('textarea', { className: 'na-textarea na-mono', rows: 5, value: skill.prompt, placeholder: t('placeholderSkillPrompt'), onChange: e => setSkill(index, { prompt: e.target.value }) })))))
      }

      function renderMemoryPage() {
        const mem = project.memory
        const active = mem.foreshadowing.filter(item => item.status === 'active')
        const resolved = mem.foreshadowing.filter(item => item.status !== 'active')
        return h('div', { className: 'na-page' },
          pageNoticeTop(),
          pageHead('memoryTitle', 'memorySubtitle', h('button', {
            type: 'button', className: 'na-btn na-btn-ai na-btn-sm', disabled: aiBusy === 'memory',
            onClick: () => { void refreshMemoryAction() },
          }, aiBusy === 'memory' ? t('refreshingMemory') : t('refreshMemory'))),
          h('section', { className: 'na-card' },
            h('div', { className: 'na-card-head' }, h('h3', { className: 'na-card-title' }, t('storySummary'))),
            mem.story_summary ? h('p', { className: 'na-memory-summary' }, mem.story_summary) : h('p', { className: 'na-empty-inline' }, t('noSummary'))),
          h('section', { className: 'na-card' },
            h('div', { className: 'na-card-head' }, h('h3', { className: 'na-card-title' }, t('characterStates'))),
            mem.character_states.length === 0
              ? h('p', { className: 'na-empty-inline' }, t('noCharacterStates'))
              : h('div', { className: 'na-state-grid' }, mem.character_states.map((state, index) => h('div', { key: index, className: 'na-state-card' },
                  h('div', { className: 'na-state-head' }, h('strong', null, state.character_name), h('span', { className: 'na-tag' }, `第${state.as_of_chapter || '?'}章`)),
                  h('div', { className: 'na-state-row' }, h('span', null, t('fieldLocation')), h('span', null, state.location || '—')),
                  h('div', { className: 'na-state-row' }, h('span', null, t('fieldMood')), h('span', null, state.mood || '—')),
                  h('div', { className: 'na-state-row' }, h('span', null, t('fieldStatus')), h('span', null, state.status || '—')),
                  state.power_level ? h('div', { className: 'na-state-row' }, h('span', null, t('fieldCurrentLevel')), h('span', null, state.power_level)) : null,
                  state.relationship_changes ? h('div', { className: 'na-state-row' }, h('span', null, t('fieldRelationshipChanges')), h('span', null, state.relationship_changes)) : null,
                  state.notes ? h('div', { className: 'na-state-row' }, h('span', null, t('fieldNotes')), h('span', null, state.notes)) : null)))),
          h('section', { className: 'na-card' },
            h('div', { className: 'na-card-head' }, h('h3', { className: 'na-card-title' }, t('foreshadowing'))),
            mem.foreshadowing.length === 0
              ? h('p', { className: 'na-empty-inline' }, t('noForeshadowing'))
              : h('div', { className: 'na-clue-list' }, mem.foreshadowing.map(item => h('div', { key: item.id, className: 'na-clue-item' + (item.status === 'active' ? '' : ' resolved') },
                  h('div', { className: 'na-clue-dot' }),
                  h('div', { className: 'na-clue-main' },
                    h('p', { className: 'na-clue-text' }, item.description),
                    h('div', { className: 'na-clue-meta' },
                      h('span', null, `${t('fieldPlantedChapter')}：${item.planted_chapter || '?'}`),
                      item.resolved_chapter ? h('span', null, `${t('fieldResolvedChapter')}：${item.resolved_chapter}`) : null,
                      h('span', { className: 'na-tag ' + (item.status === 'active' ? 'na-tag-gold' : 'na-tag-green') }, item.status === 'active' ? t('foreshadowingActive') : t('foreshadowingResolved')),
                      item.related_characters.length ? h('span', null, item.related_characters.join('、')) : null)),
                  item.status === 'active'
                    ? h('button', { type: 'button', className: 'na-btn na-btn-sm', onClick: () => { void resolveForeshadowingAction(item.id) } }, t('resolveForeshadowing'))
                    : null)))),
          h('section', { className: 'na-card' },
            h('div', { className: 'na-card-head' }, h('h3', { className: 'na-card-title' }, t('keyChapters'))),
            mem.key_chapters.length === 0
              ? h('p', { className: 'na-empty-inline' }, t('noKeyChapters'))
              : mem.key_chapters.map((item, index) => h('div', { key: index, className: 'na-key-chapter' },
                  h('span', { className: 'na-key-num' }, `第${item.chapter_num}章`),
                  h('span', { className: 'na-tag' }, item.importance || '—'),
                  h('span', { className: 'na-key-reason' }, item.reason || '')))))
      }

      async function refreshMemoryAction() {
        if (!project || aiBusy) return
        setAiBusy('memory')
        setNotice(null)
        try {
          const data = await api(`projects/${encodeURIComponent(project.id)}/memory/refresh`, { method: 'POST', body: {} })
          setProject(data.project)
          setNotice({ kind: 'success', text: t('memoryRefreshed') })
          void loadProjects()
        } catch (error) {
          showError(error)
        } finally {
          setAiBusy('')
        }
      }

      async function resolveForeshadowingAction(fid) {
        if (!project) return
        const raw = window.prompt(t('resolvePrompt'), String(project.chapters.length || 1))
        if (raw === null) return
        const resolvedChapter = Number(raw)
        if (!Number.isInteger(resolvedChapter) || resolvedChapter < 1 || resolvedChapter > 9999) {
          setNotice({ kind: 'error', text: t('resolveInvalid') })
          return
        }
        try {
          const data = await api(`projects/${encodeURIComponent(project.id)}/memory/foreshadowing/${encodeURIComponent(fid)}/resolve`, {
            method: 'PUT', body: { resolved_chapter: resolvedChapter },
          })
          setProject(data.project)
          setNotice({ kind: 'success', text: t('saved') })
        } catch (error) {
          showError(error)
        }
      }

      function renderFreeWritePage() {
        const busy = !!fwBusy
        return h('div', { className: 'na-page' },
          pageNoticeTop(),
          pageHead('freeWriteTitle', 'freeWriteSubtitle', h('button', { type: 'button', className: 'na-btn na-btn-sm', disabled: busy, onClick: nextFreeWriteNumber }, t('fwNextNum'))),
          h('section', { className: 'na-card na-freewrite-card' },
            h('div', { className: 'na-grid-2' },
              h(Field, { label: t('fwChapterNum') },
                h('input', { className: 'na-input', type: 'number', min: 1, max: 9999, value: fwNumber, disabled: busy, onChange: e => setFwNumber(e.target.value) })),
              h(Field, { label: t('fwChapterTitle') },
                h('input', { className: 'na-input', type: 'text', value: fwTitle, placeholder: t('fwTitlePlaceholder'), disabled: busy, onChange: e => setFwTitle(e.target.value) }))),
            h(Field, { label: t('fwOutline') },
              h('textarea', { className: 'na-textarea', rows: 2, value: fwOutline, placeholder: t('fwOutlinePlaceholder'), disabled: busy, onChange: e => setFwOutline(e.target.value) })),
            h(Field, { label: `${t('fieldDescription')} · ${countWords(fwContent)} ${t('wordsUnit')}` },
              h('textarea', { className: 'na-textarea na-prose-editor', rows: 18, value: fwContent, placeholder: t('fwContentPlaceholder'), disabled: fwBusy === 'saving', onChange: e => { setFwContent(e.target.value); if (fwPolished) setFwPolished('') } })),
            h('div', { className: 'na-actions na-actions-wrap' },
              h('button', { type: 'button', className: 'na-btn na-btn-primary', disabled: busy || !fwContent.trim(), onClick: () => { void saveFreeWrite() } }, fwBusy === 'saving' ? t('saving') : t('fwSave')),
              h('button', { type: 'button', className: 'na-btn na-btn-ai', disabled: busy || !fwContent.trim(), onClick: () => { void polishFreeWrite() } }, fwBusy === 'polishing' ? t('fwPolishing') : t('fwPolish')),
              h('button', { type: 'button', className: 'na-btn na-btn-ai', disabled: busy || !fwContent.trim(), onClick: () => { void continueFreeWrite() } }, fwBusy === 'continuing' ? t('fwContinuing') : t('fwContinue')),
              busy
                ? h('button', { type: 'button', className: 'na-btn na-btn-danger', onClick: stopFreeWrite }, t('fwStop'))
                : null)),
          fwPolished
            ? h('section', { className: 'na-card na-polish-panel' },
                h('div', { className: 'na-card-head' },
                  h('h3', { className: 'na-card-title' }, t('fwPolishTitle')),
                  h('div', { className: 'na-row' },
                    h('button', { type: 'button', className: 'na-btn na-btn-primary na-btn-sm', onClick: () => { setFwContent(fwPolished); setFwPolished('') } }, t('fwAccept')),
                    h('button', { type: 'button', className: 'na-btn na-btn-sm', onClick: () => setFwPolished('') }, t('fwDiscard')))),
                h('pre', { className: 'na-polish-text' }, fwPolished))
            : null)
      }

      function nextFreeWriteNumber() {
        if (!project) return
        const next = project.chapters.reduce((max, ch) => Math.max(max, ch.chapter_num), 0) + 1
        setFwNumber(String(next))
        setFwTitle(`第${next}章`)
        setFwOutline('')
        setFwContent('')
        setFwPolished('')
      }

      async function saveFreeWrite() {
        if (!project || fwBusy) return
        const num = Number(fwNumber)
        if (!Number.isInteger(num) || num < 1 || num > 9999) {
          setNotice({ kind: 'error', text: t('fwChapterInvalid') })
          return
        }
        if (!fwContent.trim()) {
          setNotice({ kind: 'error', text: t('fwContentRequired') })
          return
        }
        setFwBusy('saving')
        setNotice(null)
        try {
          const data = await api(`projects/${encodeURIComponent(project.id)}/chapters`, {
            method: 'POST',
            body: { chapter_num: num, title: fwTitle.trim() || `第${num}章`, content: fwContent, outline: fwOutline, summary: '' },
          })
          const updated = data.project
          setProject(updated)
          setFwPolished('')
          const next = updated.chapters.reduce((max, ch) => Math.max(max, ch.chapter_num), 0) + 1
          setFwNumber(String(next))
          setFwTitle(`第${next}章`)
          setFwOutline('')
          setFwContent('')
          setNotice({ kind: 'success', text: t('fwSaveSuccess') })
          void loadProjects()
        } catch (error) {
          showError(error)
        } finally {
          setFwBusy('')
        }
      }

      async function polishFreeWrite() {
        if (!project || fwBusy) return
        if (!fwContent.trim()) {
          setNotice({ kind: 'error', text: t('fwContentRequired') })
          return
        }
        setFwBusy('polishing')
        setNotice(null)
        const controller = new AbortController()
        fwAbortRef.current = controller
        try {
          const data = await api(`projects/${encodeURIComponent(project.id)}/polish`, {
            method: 'POST',
            body: { content: fwContent, title: fwTitle, outline: fwOutline },
            signal: controller.signal,
          })
          setFwPolished(data.content || '')
        } catch (error) {
          if (error && error.name === 'AbortError') setNotice({ kind: 'info', text: t('fwStop') })
          else showError(error)
        } finally {
          fwAbortRef.current = null
          setFwBusy('')
        }
      }

      async function continueFreeWrite() {
        if (!project || fwBusy) return
        if (!fwContent.trim()) {
          setNotice({ kind: 'error', text: t('fwContentRequired') })
          return
        }
        setFwBusy('continuing')
        setNotice(null)
        const controller = new AbortController()
        fwAbortRef.current = controller
        try {
          const data = await api(`projects/${encodeURIComponent(project.id)}/continue`, {
            method: 'POST',
            body: { content: fwContent, title: fwTitle, outline: fwOutline, max_words: 800 },
            signal: controller.signal,
          })
          if (data.text) setFwContent(prev => (prev.endsWith('\n') ? prev + '\n' + data.text : prev + '\n\n' + data.text))
        } catch (error) {
          if (error && error.name === 'AbortError') setNotice({ kind: 'info', text: t('fwStop') })
          else showError(error)
        } finally {
          fwAbortRef.current = null
          setFwBusy('')
        }
      }

      function stopFreeWrite() {
        if (fwAbortRef.current) fwAbortRef.current.abort()
      }

      function renderPlotChainPage() {
        const chapters = project.chapters
        const chainMap = new Map(project.plot_chains.map(item => [item.chapter_num, item]))
        const missing = chapters.filter(ch => ch.content.trim() && !chainMap.has(ch.chapter_num))
        return h('div', { className: 'na-page' },
          pageNoticeTop(),
          pageHead('plotChainTitle', 'plotChainSubtitle', h('div', { className: 'na-row' },
            h('button', { type: 'button', className: 'na-btn na-btn-sm', onClick: () => { void loadProject(selectedId, { keepPage: true }) }, disabled: chainBusy }, t('refreshButton')),
            h('button', { type: 'button', className: 'na-btn na-btn-sm na-btn-ai', disabled: chainBusy || missing.length === 0, onClick: () => { void generateMissingChains() } }, chainBusy ? t('plotChainGenerating') : t('plotChainGenerateAll')))),
          chapters.length === 0
            ? h('div', { className: 'na-empty' }, h('p', null, t('plotChainEmpty')))
            : chapters.map(ch => {
                const chain = chainMap.get(ch.chapter_num)
                return h('section', { key: ch.chapter_num, className: 'na-card na-chain-card' },
                  h('div', { className: 'na-card-head' },
                    h('div', null,
                      h('h3', { className: 'na-card-title' }, `第${ch.chapter_num}章 · ${ch.title}`),
                      h('span', { className: 'na-muted' }, chain ? t('plotChainNodes', { count: chain.nodes.length }) : t('plotChainNone'))),
                    h('div', { className: 'na-row' },
                      chain ? h('button', { type: 'button', className: 'na-btn na-btn-sm', onClick: () => jumpToChapter(ch.chapter_num) }, t('view')) : null,
                      h('button', {
                        type: 'button', className: 'na-btn na-btn-sm na-btn-ai',
                        disabled: chainBusy || !ch.content.trim(),
                        onClick: () => { void generateChainFor(ch.chapter_num) },
                      }, chainBusy ? t('plotChainGenerating') : (chain ? t('plotChainRegenerate') : t('plotChainGenerate'))))),
                  chain
                    ? h('div', { className: 'na-chain-nodes' },
                        chain.nodes.map((node, index) => h('div', { key: index, className: 'na-chain-node' },
                          h('div', { className: 'na-chain-index' }, String(index + 1)),
                          h('div', { className: 'na-chain-main' },
                            h('div', { className: 'na-chain-event' }, node.event),
                            (node.type || node.characters.length > 0)
                              ? h('div', { className: 'na-chain-meta' },
                                  node.type ? h('span', { className: 'na-tag na-tag-gold' }, node.type) : null,
                                  node.characters.map(name => h('span', { key: name, className: 'na-tag' }, name)))
                              : null))))
                    : null)
              }))
      }

      async function generateChainFor(number) {
        if (!project || chainBusy) return
        setChainBusy(true)
        setNotice(null)
        try {
          const data = await api(`projects/${encodeURIComponent(project.id)}/plot-chain/${number}`, { method: 'POST', body: {} })
          setProject(data.project)
          setNotice({ kind: 'success', text: t('plotChainUpdated') })
          void loadProjects()
        } catch (error) {
          showError(error)
        } finally {
          setChainBusy(false)
        }
      }

      async function generateMissingChains() {
        if (!project || chainBusy) return
        const chainSet = new Set(project.plot_chains.map(item => item.chapter_num))
        const targets = project.chapters.filter(ch => ch.content.trim() && !chainSet.has(ch.chapter_num))
        if (targets.length === 0) {
          setNotice({ kind: 'info', text: t('noData') })
          return
        }
        setChainBusy(true)
        setNotice(null)
        try {
          for (const chapter of targets) {
            const data = await api(`projects/${encodeURIComponent(project.id)}/plot-chain/${chapter.chapter_num}`, { method: 'POST', body: {} })
            setProject(data.project)
          }
          setNotice({ kind: 'success', text: t('plotChainUpdated') })
          void loadProjects()
        } catch (error) {
          showError(error)
        } finally {
          setChainBusy(false)
        }
      }

      function jumpToChapter(number) {
        if (draftDirty && !window.confirm(t('confirmDiscard'))) return
        setDraft(null)
        setDraftDirty(false)
        setPage('chapters')
        setNotice(null)
        void openChapter(number)
      }

      function renderChaptersPage() {
        const chapters = project.chapters
        const paragraphs = reading && reading.content ? reading.content.split(/\n+/).map(item => item.trim()).filter(Boolean) : []
        const versionValue = readingVersion || (reading ? String(reading.selected_version || reading.active_version || '') : '')
        return h('div', { className: 'na-page na-chapters-page' },
          pageNoticeTop(),
          pageHead('chaptersTitle', '', h('div', { className: 'na-row' },
            h('a', { className: 'na-btn na-btn-sm', href: `/novelagent-api/projects/${encodeURIComponent(project.id)}/export?format=md`, download: true }, t('chaptersExport')),
            h('button', { type: 'button', className: 'na-btn na-btn-sm', onClick: () => { const last = chapters[chapters.length - 1]; if (last) void openChapter(last.chapter_num) } }, t('chaptersRefresh')))),
          h('div', { className: 'na-chapters-layout' },
            h('aside', { className: 'na-card na-toc' },
              h('div', { className: 'na-card-head' }, h('h3', { className: 'na-card-title' }, t('chaptersToc'))),
              chapters.length === 0
                ? h('p', { className: 'na-empty-inline' }, t('chaptersEmpty'))
                : h('div', { className: 'na-toc-list' }, chapters.map(ch => h('button', {
                    key: ch.chapter_num, type: 'button',
                    className: 'na-toc-item' + (readingNum === ch.chapter_num ? ' active' : ''),
                    onClick: () => { void openChapter(ch.chapter_num) },
                  },
                    h('span', { className: 'na-toc-num' }, `第${ch.chapter_num}章`),
                    h('span', { className: 'na-toc-title' }, ch.title),
                    h('span', { className: 'na-toc-meta' }, `${ch.word_count || 0} ${t('wordsUnit')} · v${ch.active_version}`))))),
            h('section', { className: 'na-card na-reader-card' },
              readingLoading
                ? h('div', { className: 'na-loading' }, h('div', { className: 'na-spinner' }), h('p', null, t('loading')))
                : !reading
                  ? h('div', { className: 'na-empty' }, h('p', null, chapters.length === 0 ? t('chaptersEmpty') : t('chaptersSelect')))
                  : h('article', { className: 'na-reader-article' },
                      h('div', { className: 'na-reader-top' },
                        h('div', null,
                          h('div', { className: 'na-reader-kicker' }, `第 ${reading.chapter_num} 章`),
                          h('h2', { className: 'na-reader-title' }, reading.title || `第${reading.chapter_num}章`),
                          h('div', { className: 'na-reader-meta' }, `${reading.word_count || 0} ${t('wordsUnit')} · ${reading.active_version ? `v${reading.active_version}` : ''}`)),
                        reading.versions && reading.versions.length > 0
                          ? h('div', { className: 'na-reader-version' },
                              h('span', { className: 'na-label' }, t('chaptersVersion')),
                              h('select', {
                                className: 'na-select', value: versionValue,
                                onChange: event => { void openChapter(reading.chapter_num, event.target.value) },
                              }, reading.versions.slice().reverse().map(version => h('option', { key: version.version, value: String(version.version) },
                                  `v${version.version}${version.version === reading.active_version ? ` (${t('activeVersion')})` : ''}`))))
                          : null),
                      reading.summary ? h('div', { className: 'na-reader-summary' }, h('span', { className: 'na-reader-summary-label' }, t('chaptersSummary')), h('p', null, reading.summary)) : null,
                      reading.outline
                        ? h('details', { className: 'na-reader-outline' }, h('summary', null, t('chaptersOutline')), h('p', null, reading.outline))
                        : null,
                      paragraphs.length > 0
                        ? h('div', { className: 'na-reader-body' }, paragraphs.map((paragraph, index) => h('p', { key: index }, paragraph)))
                        : h('p', { className: 'na-empty-inline' }, t('chaptersNoContent'))))))
      }

      function renderGeneratePage() {
        const job = genJob
        const running = !!(job && job.status === 'running')
        const percent = job && job.totalChapters > 0
          ? Math.min(100, Math.round(((job.completedChapters || 0) / job.totalChapters) * 100))
          : 0
        const setConfig = (field, value) => setGenConfig(prev => ({ ...prev, [field]: value }))
        const phaseKey = phase => {
          const map = { queued: 'phaseQueued', outline: 'phaseOutline', chapter: 'phaseChapter', harness: 'phaseHarness', revision: 'phaseRevision', summary: 'phaseSummary', memory: 'phaseMemory', plot_chain: 'phasePlotChain', completed: 'phaseCompleted', cancelled: 'phaseCancelled', failed: 'phaseFailed' }
          return map[phase] || 'generateIdle'
        }
        const statusKey = status => {
          const map = { running: 'statusRunning', completed: 'statusCompleted', cancelled: 'statusCancelled', failed: 'statusFailed' }
          return map[status] || ''
        }
        return h('div', { className: 'na-page' },
          pageNoticeTop(),
          pageHead('generateTitle', 'generateSubtitle'),
          h('section', { className: 'na-card' },
            h('div', { className: 'na-card-head' }, h('h3', { className: 'na-card-title' }, t('generateSettings'))),
            h('div', { className: 'na-grid-3' },
              h(Field, { label: t('generateStartFrom') },
                h('input', { className: 'na-input', type: 'number', min: 1, max: 9999, value: genConfig.start_from, disabled: running || genStarting, onChange: e => setConfig('start_from', e.target.value) })),
              h(Field, { label: t('generateNumChapters') },
                h('input', { className: 'na-input', type: 'number', min: 1, max: 30, value: genConfig.num_chapters, disabled: running || genStarting, onChange: e => setConfig('num_chapters', e.target.value) })),
              h(Field, { label: t('generateTargetWords') },
                h('input', { className: 'na-input', type: 'number', min: 500, max: 10000, step: 100, value: genConfig.target_words, disabled: running || genStarting, onChange: e => setConfig('target_words', e.target.value) }))),
            h('label', { className: 'na-check na-check-box' },
              h('input', { type: 'checkbox', checked: genConfig.harness, disabled: running || genStarting, onChange: e => setConfig('harness', e.target.checked) }),
              h('span', null, t('generateHarness'))),
            genConfig.harness
              ? h('div', { className: 'na-grid-2 na-harness-row' },
                  h(Field, { label: t('generateMaxRounds') },
                    h('input', { className: 'na-input', type: 'number', min: 0, max: 5, value: genConfig.max_rounds, disabled: running || genStarting, onChange: e => setConfig('max_rounds', e.target.value) })),
                  h(Field, { label: t('generateThreshold') },
                    h('input', { className: 'na-input', type: 'number', min: 1, max: 10, step: 0.5, value: genConfig.threshold, disabled: running || genStarting, onChange: e => setConfig('threshold', e.target.value) })))
              : null,
            h('div', { className: 'na-actions' },
              running
                ? h('button', { type: 'button', className: 'na-btn na-btn-danger', onClick: () => { void stopGeneration() } }, t('generateStop'))
                : h('button', { type: 'button', className: 'na-btn na-btn-ai', disabled: genStarting, onClick: () => { void startGeneration() } }, genStarting ? t('generateStarting') : t('generateStart'))),
            h('p', { className: 'na-muted' }, modelLabel ? `${t('modelLabel')}：${modelLabel}` : t('modelInfo'))),
          job
            ? h('section', { className: 'na-card' },
                h('div', { className: 'na-card-head' },
                  h('h3', { className: 'na-card-title' }, t('generateProgress')),
                  h('span', { className: 'na-status na-status-' + job.status }, t(statusKey(job.status)))),
                h('div', { className: 'na-progress-track' }, h('div', { className: 'na-progress-fill', style: { width: `${percent}%` } })),
                h('div', { className: 'na-job-meta' },
                  h('span', null, t('jobCounts', { done: job.completedChapters || 0, total: job.totalChapters || 0 })),
                  h('span', null, t('generatePhase') + '：' + t(phaseKey(job.phase))),
                  job.currentChapter ? h('span', null, t('jobCurrent', { number: job.currentChapter })) : null,
                  job.lastScore !== null && job.lastScore !== undefined ? h('span', null, t('jobScore', { score: Number(job.lastScore).toFixed(1) })) : null),
                job.error ? h('p', { className: 'na-error-text' }, job.error) : null,
                job.logs && job.logs.length > 0
                  ? h('div', { className: 'na-log-panel' },
                      h('div', { className: 'na-log-title' }, t('generateLogs')),
                      job.logs.slice(-60).map((entry, index) => h('div', { key: index, className: 'na-log-line na-log-' + (entry.level || 'info') },
                        h('span', { className: 'na-log-time' }, formatTime(entry.time)),
                        h('span', null, entry.message))))
                  : null)
            : h('p', { className: 'na-empty-inline' }, t('generateIdle')),
          h('section', { className: 'na-card' },
            h('div', { className: 'na-card-head' }, h('h3', { className: 'na-card-title' }, t('generateExisting'))),
            project.chapters.length === 0
              ? h('p', { className: 'na-empty-inline' }, t('generateNoChapters'))
              : h('div', { className: 'na-table' },
                  project.chapters.slice().reverse().map(ch => h('div', { key: ch.chapter_num, className: 'na-table-row' },
                    h('span', { className: 'na-col-num' }, `第${ch.chapter_num}章`),
                    h('span', { className: 'na-col-title' }, ch.title),
                    h('span', { className: 'na-col-meta' }, `${ch.word_count || 0} ${t('wordsUnit')} · v${ch.active_version}`),
                    h('span', { className: 'na-col-actions' },
                      h('button', { type: 'button', className: 'na-btn na-btn-sm', onClick: () => jumpToChapter(ch.chapter_num) }, t('generateView')),
                      h('button', {
                        type: 'button', className: 'na-btn na-btn-sm na-btn-danger',
                        disabled: running || genStarting,
                        onClick: () => {
                          if (!window.confirm(t('confirmRegenerate'))) return
                          void startGeneration({ start_from: ch.chapter_num, num_chapters: 1 })
                        },
                      }, t('generateRewrite'))))))))
      }

      async function startGeneration(overrides = {}) {
        if (!project || genStarting) return
        if (genJob && genJob.status === 'running') return
        const cfg = { ...genConfig, ...overrides }
        const startFrom = Number(cfg.start_from)
        const numChapters = Number(cfg.num_chapters)
        const targetWords = Number(cfg.target_words)
        if (!Number.isInteger(startFrom) || startFrom < 1 || startFrom > 9999) {
          setNotice({ kind: 'error', text: t('fwChapterInvalid') })
          return
        }
        if (!Number.isInteger(numChapters) || numChapters < 1 || numChapters > 30) {
          setNotice({ kind: 'error', text: t('noData') })
          return
        }
        setGenStarting(true)
        setNotice(null)
        try {
          const data = await api(`projects/${encodeURIComponent(project.id)}/generate`, {
            method: 'POST',
            body: {
              start_from: startFrom,
              num_chapters: numChapters,
              target_words: Number(targetWords) || 3000,
              harness: cfg.harness === true,
              max_rounds: Number(cfg.max_rounds) || 2,
              threshold: Number(cfg.threshold) || 7.5,
            },
          })
          setGenJob(data.job || null)
          setNotice({ kind: 'success', text: t('generateStarted') })
        } catch (error) {
          showError(error)
        } finally {
          setGenStarting(false)
        }
      }

      async function stopGeneration() {
        if (!project || !genJob || genJob.status !== 'running') {
          setNotice({ kind: 'info', text: t('generateStopUnavailable') })
          return
        }
        try {
          const data = await api(`projects/${encodeURIComponent(project.id)}/generate`, { method: 'DELETE' })
          setGenJob(data.job || genJob)
        } catch (error) {
          showError(error)
        }
      }

      useEffect(() => {
        if (page !== 'generate' || !project || !genJob || genJob.status !== 'running') return undefined
        const id = project.id
        let stopped = false
        const timer = setInterval(async () => {
          try {
            const data = await api(`projects/${encodeURIComponent(id)}/generate`)
            if (stopped) return
            const job = data.job || null
            setGenJob(job)
            if (job && job.status !== 'running') {
              try {
                const fresh = await api(`projects/${encodeURIComponent(id)}`)
                if (stopped) return
                setProject(fresh.project)
                if (typeof fresh.model === 'string') setModelLabel(fresh.model)
              } catch { /* keep current project if refresh fails */ }
              if (stopped) return
              if (job.status === 'completed') {
                setNotice({ kind: 'success', text: t('generateCompleted') })
                setGenConfig(prev => ({ ...prev, start_from: (Number(prev.start_from) || 1) + (job.completedChapters || 0) }))
              } else if (job.status === 'cancelled') {
                setNotice({ kind: 'info', text: t('generateCancelled') })
              } else if (job.status === 'failed') {
                setNotice({ kind: 'error', text: t('generateFailed') + (job.error || '') })
              }
              void loadProjects()
            }
          } catch {
            // Transient polling failure: the next tick retries.
          }
        }, 1500)
        return () => { stopped = true; clearInterval(timer) }
      }, [page, project && project.id, genJob && genJob.status])

      /* GENERATE_EFFECT */

      return h('div', { className: 'na-shell' },
        h('style', null, CSS),
        h('div', { className: 'na-root' },
          renderTopbar(),
          renderNavbar(),
          h('main', { className: 'na-main' },
            h('div', { className: 'na-content' }, loading ? h('div', { className: 'na-loading' }, h('div', { className: 'na-spinner' }), h('p', null, t('loading'))) : renderPage()),
          )),
      )
    }

    function sectionLabel(section, t) {
      const map = { novel_basics: 'sectionNovel', characters: 'sectionCharacters', worldbuilding: 'sectionWorld', plot: 'sectionPlot', style: 'sectionStyle', factions: 'sectionWorld', locations: 'sectionWorld', constraints: 'sectionStyle', items: 'sectionItems', all: 'logsTitle' }
      return t(map[section] || section)
    }

    const CSS = `

.na-shell{height:100%;width:100%;min-height:0;container-type:inline-size;container-name:na;box-sizing:border-box}
.na-shell,.na-shell *{box-sizing:border-box}
.na-shell button,.na-shell input,.na-shell textarea,.na-shell select{font:inherit}
.na-root{height:100%;min-height:0;display:flex;flex-direction:column;background:var(--dsw-alias-bg-base);color:var(--dsw-alias-label-primary);font-family:inherit;font-size:13px;line-height:1.55}
.na-topbar{flex:none;display:flex;align-items:center;justify-content:space-between;gap:12px;min-height:48px;padding:7px 18px;border-bottom:1px solid var(--dsw-alias-border-l1);background:var(--dsw-alias-bg-layer-1)}
.na-brand{display:flex;align-items:center;gap:8px;min-width:0;flex:none}
.na-brand-mark{width:28px;height:28px;flex:none;border-radius:8px;display:flex;align-items:center;justify-content:center;color:var(--dsw-alias-brand-primary);background:color-mix(in srgb,var(--dsw-alias-brand-primary) 12%,transparent)}
.na-brand-text{display:flex;align-items:baseline;gap:8px;min-width:0}
.na-brand-title{font-size:14px;line-height:20px;font-weight:600;white-space:nowrap}
.na-brand-sub{font-size:12px;line-height:17px;color:var(--dsw-alias-label-secondary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.na-topbar-right{display:flex;align-items:center;gap:8px;justify-content:flex-end;flex-wrap:wrap;min-width:0}
.na-project-picker{display:flex;align-items:center;gap:6px;min-width:0}
.na-project-picker-label{font-size:11px;line-height:16px;color:var(--dsw-alias-label-secondary);white-space:nowrap}
.na-project-select{width:auto;min-width:132px;max-width:220px;height:30px;padding:0 8px;font-size:12.5px;border-radius:7px;background:var(--dsw-alias-bg-base);border:1px solid var(--dsw-alias-border-l2);color:var(--dsw-alias-label-primary)}
.na-model-wrap{position:relative;display:flex;align-items:center}
.na-model-btn{display:inline-flex;align-items:center;gap:5px;height:30px;max-width:230px;padding:0 9px;border:1px solid var(--dsw-alias-border-l2);border-radius:999px;background:var(--dsw-alias-bg-base);color:var(--dsw-alias-label-primary);font-size:11.5px;line-height:16px;cursor:pointer;transition:border-color .12s,background .12s}
.na-model-btn:hover,.na-model-btn[aria-expanded="true"]{border-color:color-mix(in srgb,var(--dsw-alias-brand-primary) 50%,var(--dsw-alias-border-l2));background:var(--dsw-alias-bg-layer-2)}
.na-model-dot{flex:none;width:6px;height:6px;border-radius:50%;background:var(--dsw-alias-label-secondary)}
.na-model-btn.custom .na-model-dot{background:var(--dsw-alias-brand-primary)}
.na-model-btn-text{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.na-caret{flex:none;font-size:10px;color:var(--dsw-alias-label-secondary)}
.na-model-popover{position:absolute;right:0;top:calc(100% + 7px);z-index:60;width:340px;max-width:calc(100vw - 24px);display:flex;flex-direction:column;gap:9px;padding:12px;border:1px solid var(--dsw-alias-border-l2);border-radius:11px;background:var(--dsw-alias-bg-layer-1);box-shadow:0 10px 28px color-mix(in srgb,var(--dsw-alias-label-primary) 16%,transparent);color:var(--dsw-alias-label-primary)}
.na-model-popover-head{display:flex;align-items:center;justify-content:space-between;gap:8px}
.na-model-popover-head strong{font-size:13px;line-height:19px;font-weight:600}
.na-popover-close{flex:none;width:24px;height:24px;padding:0;border:0;border-radius:6px;background:transparent;color:var(--dsw-alias-label-secondary);font-size:17px;line-height:22px;cursor:pointer}
.na-popover-close:hover{background:color-mix(in srgb,var(--dsw-alias-label-primary) 7%,transparent);color:var(--dsw-alias-label-primary)}
.na-model-fields{display:flex;flex-direction:column;gap:8px}
.na-model-popover-hint{margin:0;font-size:11.5px;line-height:1.6;color:var(--dsw-alias-label-secondary);overflow-wrap:anywhere}
.na-model-popover-error{margin:0;font-size:12px;line-height:1.6;color:var(--dsw-alias-state-error-primary);overflow-wrap:anywhere}
.na-model-popover-actions{display:flex;justify-content:flex-end;gap:7px;flex-wrap:wrap;padding-top:2px}
.na-navbar{flex:none;display:flex;align-items:center;padding:0 14px;border-bottom:1px solid var(--dsw-alias-border-l1);background:var(--dsw-alias-bg-base);overflow-x:auto;scrollbar-width:none}
.na-navbar::-webkit-scrollbar{display:none}
.na-nav-group{display:flex;align-items:center;flex:none;padding:0 5px;border-right:1px solid var(--dsw-alias-border-l1)}
.na-nav-group:first-child{padding-left:0}
.na-nav-group:last-child{border-right:0}
.na-nav-btn{height:37px;padding:0 10px;margin-bottom:-1px;border:0;border-bottom:2px solid transparent;border-radius:0;background:transparent;color:var(--dsw-alias-label-secondary);font-size:12.5px;line-height:18px;white-space:nowrap;cursor:pointer;transition:color .12s,border-color .12s}
.na-nav-btn:hover:not(:disabled){color:var(--dsw-alias-label-primary)}
.na-nav-btn:disabled{opacity:.4;cursor:default}
.na-nav-btn.active{color:var(--dsw-alias-label-primary);border-bottom-color:var(--dsw-alias-brand-primary);font-weight:600}
.na-nav-btn:focus-visible,.na-btn:focus-visible,.na-input:focus-visible,.na-textarea:focus-visible,.na-select:focus-visible{outline:2px solid var(--dsw-alias-brand-primary);outline-offset:1px}
.na-main{flex:1;min-width:0;min-height:0;display:flex}
.na-content{flex:1;min-width:0;min-height:0;overflow:auto;padding:18px 22px 34px}
.na-page{width:100%;max-width:1040px;margin:0 auto;display:flex;flex-direction:column;gap:12px}
.na-page-narrow{max-width:740px}
.na-page-head{display:flex;align-items:flex-end;justify-content:space-between;gap:12px;flex-wrap:wrap;padding-top:2px}
.na-page-head-actions{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.na-page-title{margin:0;font-size:19px;line-height:27px;font-weight:600;letter-spacing:-.01em}
.na-page-sub{margin:3px 0 0;color:var(--dsw-alias-label-secondary);font-size:12.5px;line-height:1.65;max-width:720px}
.na-card{display:flex;flex-direction:column;gap:11px;padding:14px 16px;border:1px solid var(--dsw-alias-border-l1);border-radius:12px;background:var(--dsw-alias-bg-layer-1)}
.na-card-head{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap}
.na-card-title{margin:0;font-size:14px;line-height:20px;font-weight:600}
.na-row{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.na-actions{display:flex;align-items:center;gap:8px;flex-wrap:wrap;padding-top:2px}
.na-muted{color:var(--dsw-alias-label-secondary);font-size:12px;line-height:1.6}
.na-input,.na-textarea,.na-select{width:100%;min-width:0;border:1px solid var(--dsw-alias-border-l2);border-radius:8px;background:var(--dsw-alias-bg-base);color:var(--dsw-alias-label-primary);padding:6px 9px;font-size:13px;line-height:1.55}
.na-input,.na-select{height:32px}
.na-textarea{resize:vertical;display:block;min-height:36px}
.na-input::placeholder,.na-textarea::placeholder{color:var(--dsw-alias-label-secondary);opacity:.72}
.na-select option{background:var(--dsw-alias-bg-base);color:var(--dsw-alias-label-primary)}
.na-prose-editor{font-family:Georgia,"Songti SC","Noto Serif CJK SC",SimSun,serif;font-size:15px;line-height:1.9}
.na-mono{font-family:ui-monospace,SFMono-Regular,Consolas,monospace;font-size:12px}
.na-field{display:flex;flex-direction:column;gap:5px;min-width:0}
.na-label{font-size:12px;line-height:17px;font-weight:500;color:var(--dsw-alias-label-secondary)}
.na-hint{font-size:11px;line-height:1.55;color:var(--dsw-alias-label-secondary)}
.na-form-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px 12px;align-items:start}
.na-grid-2{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px 12px;align-items:start}
.na-grid-3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px 12px;align-items:start}
.na-btn{display:inline-flex;align-items:center;justify-content:center;gap:6px;height:32px;padding:0 12px;border:1px solid var(--dsw-alias-border-l2);border-radius:8px;background:transparent;color:var(--dsw-alias-label-primary);font-size:13px;line-height:20px;font-weight:500;white-space:nowrap;cursor:pointer;text-decoration:none;transition:background .12s,border-color .12s,color .12s,opacity .12s}
.na-btn:hover:not(:disabled){background:color-mix(in srgb,var(--dsw-alias-label-primary) 7%,transparent)}
.na-btn:disabled{opacity:.45;cursor:default}
.na-btn-sm{height:27px;padding:0 9px;font-size:12px;line-height:18px;border-radius:7px}
.na-btn-primary{border-color:var(--dsw-alias-brand-primary);background:var(--dsw-alias-brand-primary);color:var(--dsw-alias-bg-base);font-weight:600}
.na-btn-primary:hover:not(:disabled){background:var(--dsw-alias-brand-primary);border-color:var(--dsw-alias-brand-primary);opacity:.86;color:var(--dsw-alias-bg-base)}
.na-btn-ai{border-color:color-mix(in srgb,var(--dsw-alias-brand-primary) 46%,var(--dsw-alias-border-l1));background:color-mix(in srgb,var(--dsw-alias-brand-primary) 8%,transparent);color:var(--dsw-alias-brand-primary);font-weight:600}
.na-btn-ai:hover:not(:disabled){background:color-mix(in srgb,var(--dsw-alias-brand-primary) 14%,transparent);border-color:color-mix(in srgb,var(--dsw-alias-brand-primary) 64%,var(--dsw-alias-border-l1));color:var(--dsw-alias-brand-primary)}
.na-btn-danger{color:var(--dsw-alias-state-error-primary);border-color:color-mix(in srgb,var(--dsw-alias-state-error-primary) 42%,var(--dsw-alias-border-l1))}
.na-btn-danger:hover:not(:disabled){background:color-mix(in srgb,var(--dsw-alias-state-error-primary) 10%,transparent);border-color:var(--dsw-alias-state-error-primary);color:var(--dsw-alias-state-error-primary)}
.na-btn-ghost{border-color:transparent;color:var(--dsw-alias-label-secondary)}
.na-btn-ghost:hover:not(:disabled){color:var(--dsw-alias-label-primary)}
.na-tag{display:inline-flex;align-items:center;height:20px;padding:0 7px;border-radius:999px;border:1px solid var(--dsw-alias-border-l1);background:var(--dsw-alias-bg-base);color:var(--dsw-alias-label-secondary);font-size:11px;line-height:1;white-space:nowrap}
.na-tag-gold{color:var(--dsw-alias-brand-primary);border-color:color-mix(in srgb,var(--dsw-alias-brand-primary) 38%,var(--dsw-alias-border-l1))}
.na-tag-green{color:var(--dsw-alias-state-success-primary);border-color:color-mix(in srgb,var(--dsw-alias-state-success-primary) 38%,var(--dsw-alias-border-l1))}
.na-tags{display:flex;align-items:center;gap:6px;flex-wrap:wrap}
.na-notice{flex:none;display:flex;align-items:flex-start;justify-content:space-between;gap:10px;padding:8px 10px 8px 12px;border:1px solid var(--dsw-alias-border-l1);border-radius:8px;background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-primary);font-size:12.5px;line-height:1.55}
.na-notice-success{border-color:color-mix(in srgb,var(--dsw-alias-state-success-primary) 42%,var(--dsw-alias-border-l1))}
.na-notice-error{border-color:color-mix(in srgb,var(--dsw-alias-state-error-primary) 50%,var(--dsw-alias-border-l1));color:var(--dsw-alias-state-error-primary)}
.na-notice-info{border-color:color-mix(in srgb,var(--dsw-alias-brand-primary) 36%,var(--dsw-alias-border-l1))}
.na-notice-close{flex:none;width:22px;height:22px;padding:0;border:0;border-radius:6px;background:transparent;color:currentColor;font-size:16px;line-height:20px;cursor:pointer}
.na-notice-close:hover{background:color-mix(in srgb,var(--dsw-alias-label-primary) 8%,transparent)}
.na-loading{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;min-height:220px;color:var(--dsw-alias-label-secondary)}
.na-spinner{width:22px;height:22px;border-radius:50%;border:2px solid var(--dsw-alias-border-l2);border-top-color:var(--dsw-alias-brand-primary);animation:na-spin .8s linear infinite}
@keyframes na-spin{to{transform:rotate(360deg)}}
.na-empty{min-height:150px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;padding:22px;text-align:center;color:var(--dsw-alias-label-secondary);border:1px dashed var(--dsw-alias-border-l2);border-radius:12px;background:var(--dsw-alias-bg-layer-1)}
.na-empty h3{margin:0;color:var(--dsw-alias-label-primary);font-size:15px;line-height:22px;font-weight:600}
.na-empty p{margin:0;max-width:460px;font-size:12.5px;line-height:1.7}
.na-empty-inline{margin:0;color:var(--dsw-alias-label-secondary);font-size:12.5px;line-height:1.65}
.na-search{width:190px}
.na-hero-card{display:flex;flex-direction:column;gap:8px;padding:18px 20px;border:1px solid var(--dsw-alias-border-l1);border-radius:12px;background:var(--dsw-alias-bg-layer-1)}
.na-hero-kicker{font-size:11px;line-height:16px;font-weight:600;letter-spacing:.08em;text-transform:uppercase;color:var(--dsw-alias-brand-primary)}
.na-hero-title{margin:0;font-size:20px;line-height:28px;font-weight:600;letter-spacing:-.015em;color:var(--dsw-alias-label-primary)}
.na-hero-text{margin:0;color:var(--dsw-alias-label-secondary);font-size:13px;line-height:1.7;max-width:700px}
.na-hero-actions{display:flex;gap:8px;flex-wrap:wrap;margin-top:4px}
.na-quick-create{margin-top:6px;display:flex;align-items:flex-end;gap:8px;flex-wrap:wrap;padding:10px;border:1px solid var(--dsw-alias-border-l1);border-radius:9px;background:var(--dsw-alias-bg-base)}
.na-quick-create .na-field{flex:1 1 220px}
.na-project-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:10px}
.na-project-card{display:flex;flex-direction:column;gap:7px;padding:13px 14px;border:1px solid var(--dsw-alias-border-l1);border-radius:11px;background:var(--dsw-alias-bg-base);transition:border-color .15s}
.na-project-card:hover{border-color:color-mix(in srgb,var(--dsw-alias-brand-primary) 42%,var(--dsw-alias-border-l1))}
.na-project-card-glow{display:none}
.na-project-card-head{display:flex;align-items:center;justify-content:space-between;gap:8px}
.na-project-index{font-size:10.5px;line-height:16px;color:var(--dsw-alias-label-secondary);font-family:ui-monospace,SFMono-Regular,Consolas,monospace;letter-spacing:.04em}
.na-project-card-title{margin:0;font-size:15px;line-height:22px;font-weight:600;overflow-wrap:anywhere}
.na-project-card-name{font-size:12px;line-height:17px;color:var(--dsw-alias-label-secondary)}
.na-project-card-stats{display:flex;gap:10px;flex-wrap:wrap;color:var(--dsw-alias-label-secondary);font-size:11.5px;line-height:17px}
.na-project-card-foot{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;padding-top:6px;border-top:1px solid var(--dsw-alias-border-l1)}
.na-ai-banner{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;padding:11px 12px;border:1px dashed color-mix(in srgb,var(--dsw-alias-brand-primary) 42%,var(--dsw-alias-border-l1));border-radius:10px;background:color-mix(in srgb,var(--dsw-alias-brand-primary) 6%,var(--dsw-alias-bg-layer-1))}
.na-ai-banner-title{font-size:13px;font-weight:600;color:var(--dsw-alias-label-primary)}
.na-ai-banner-hint{margin-top:3px;font-size:11.5px;line-height:1.6;color:var(--dsw-alias-label-secondary)}
.na-log-panel{display:flex;flex-direction:column;gap:3px;max-height:260px;overflow:auto;padding:8px 10px;border:1px solid var(--dsw-alias-border-l1);border-radius:8px;background:var(--dsw-alias-bg-base)}
.na-log-title{font-size:11px;color:var(--dsw-alias-label-secondary);margin-bottom:2px}
.na-log-line{display:flex;gap:7px;font-size:12px;line-height:1.6;color:var(--dsw-alias-label-secondary);overflow-wrap:anywhere}
.na-log-time{flex:none;font-size:10px;line-height:17px;color:var(--dsw-alias-label-secondary);opacity:.75;font-family:ui-monospace,SFMono-Regular,Consolas,monospace}
.na-log-success{color:var(--dsw-alias-state-success-primary)}
.na-log-error{color:var(--dsw-alias-state-error-primary)}
.na-log-warn{color:var(--dsw-alias-state-warn-primary)}
.na-log-progress{color:var(--dsw-alias-brand-primary)}
.na-dashboard-hero{display:flex;justify-content:space-between;gap:16px;flex-wrap:wrap;padding:16px 18px;border:1px solid var(--dsw-alias-border-l1);border-radius:12px;background:var(--dsw-alias-bg-layer-1)}
.na-dashboard-hero-main{flex:1 1 420px;min-width:0;display:flex;flex-direction:column;gap:6px}
.na-dashboard-title{margin:0;font-size:21px;line-height:29px;font-weight:600;letter-spacing:-.015em;overflow-wrap:anywhere}
.na-dashboard-synopsis{margin:0;color:var(--dsw-alias-label-secondary);font-size:13px;line-height:1.7;white-space:pre-wrap}
.na-dashboard-actions{display:flex;flex-direction:row;flex-wrap:wrap;align-items:flex-start;gap:7px;max-width:330px}
.na-stats-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(118px,1fr));gap:8px}
.na-stat-card{display:flex;flex-direction:column;align-items:flex-start;gap:2px;padding:10px 11px;text-align:left;border:1px solid var(--dsw-alias-border-l1);border-radius:10px;background:var(--dsw-alias-bg-layer-1);color:inherit;cursor:pointer;transition:border-color .12s,background .12s}
.na-stat-card:hover{border-color:color-mix(in srgb,var(--dsw-alias-brand-primary) 40%,var(--dsw-alias-border-l1));background:var(--dsw-alias-bg-layer-2)}
.na-stat-label{font-size:11px;line-height:16px;color:var(--dsw-alias-label-secondary)}
.na-stat-value{font-size:20px;line-height:26px;font-weight:600;color:var(--dsw-alias-label-primary)}
.na-stat-hint{font-size:10.5px;line-height:15px;color:var(--dsw-alias-label-secondary)}
.na-recent-list{display:flex;flex-direction:column;gap:2px}
.na-recent-item{width:100%;display:flex;align-items:center;gap:8px;padding:6px 7px;border:0;border-radius:7px;background:transparent;color:var(--dsw-alias-label-primary);text-align:left;font-size:12.5px;cursor:pointer}
.na-recent-item:hover{background:color-mix(in srgb,var(--dsw-alias-label-primary) 6%,transparent)}
.na-recent-num{flex:none;color:var(--dsw-alias-brand-primary);font-size:11.5px}
.na-recent-title{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.na-recent-words{flex:none;color:var(--dsw-alias-label-secondary);font-size:11px}
.na-export-links{display:flex;gap:7px;flex-wrap:wrap}
.na-item-card{gap:9px}
.na-item-head{display:flex;align-items:center;justify-content:space-between;gap:8px;padding-bottom:3px;border-bottom:1px solid var(--dsw-alias-border-l1)}
.na-item-head-title{display:flex;align-items:center;gap:7px;min-width:0;font-size:13px;font-weight:600;overflow-wrap:anywhere}
.na-item-badge{flex:none;width:22px;height:22px;display:inline-flex;align-items:center;justify-content:center;border:1px solid var(--dsw-alias-border-l1);border-radius:6px;background:var(--dsw-alias-bg-base);color:var(--dsw-alias-label-secondary);font-size:10px;font-family:ui-monospace,SFMono-Regular,Consolas,monospace}
.na-nested-card{display:flex;flex-direction:column;gap:9px;padding:11px;border:1px solid var(--dsw-alias-border-l1);border-radius:9px;background:var(--dsw-alias-bg-base)}
.na-rel-list{display:flex;flex-direction:column;gap:6px}
.na-rel-row{display:grid;grid-template-columns:minmax(0,.8fr) minmax(0,1.2fr) auto;gap:7px;align-items:center}
.na-check{display:inline-flex;align-items:center;gap:6px;color:var(--dsw-alias-label-primary);font-size:12.5px;line-height:20px;cursor:pointer;user-select:none}
.na-check input{width:14px;height:14px;margin:0;accent-color:var(--dsw-alias-brand-primary)}
.na-check-box{padding:1px 0}
.na-harness-row{padding:9px 10px;border:1px solid var(--dsw-alias-border-l1);border-radius:9px;background:var(--dsw-alias-bg-base)}
.na-template-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:8px}
.na-template-card{display:flex;flex-direction:column;gap:6px;padding:10px;border:1px solid var(--dsw-alias-border-l1);border-radius:9px;background:var(--dsw-alias-bg-base)}
.na-template-name{font-size:12.5px;font-weight:600;color:var(--dsw-alias-label-primary)}
.na-template-desc{flex:1;font-size:11.5px;line-height:1.6;color:var(--dsw-alias-label-secondary)}
.na-memory-summary{margin:0;padding:10px 12px;border-left:3px solid var(--dsw-alias-brand-primary);border-radius:0 8px 8px 0;background:color-mix(in srgb,var(--dsw-alias-brand-primary) 6%,var(--dsw-alias-bg-base));font-size:13px;line-height:1.75;white-space:pre-wrap}
.na-state-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:8px}
.na-state-card{display:flex;flex-direction:column;gap:4px;padding:10px;border:1px solid var(--dsw-alias-border-l1);border-radius:9px;background:var(--dsw-alias-bg-base)}
.na-state-head{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:2px;font-size:13px}
.na-state-row{display:grid;grid-template-columns:72px minmax(0,1fr);gap:7px;font-size:11.5px;line-height:1.55;color:var(--dsw-alias-label-primary)}
.na-state-row span:first-child{color:var(--dsw-alias-label-secondary)}
.na-clue-list{display:flex;flex-direction:column;gap:6px}
.na-clue-item{display:flex;align-items:flex-start;gap:8px;padding:9px 10px;border:1px solid var(--dsw-alias-border-l1);border-radius:9px;background:var(--dsw-alias-bg-base)}
.na-clue-item.resolved{opacity:.6}
.na-clue-dot{flex:none;width:7px;height:7px;margin-top:6px;border-radius:50%;background:var(--dsw-alias-brand-primary)}
.na-clue-main{flex:1;min-width:0;display:flex;flex-direction:column;gap:4px}
.na-clue-text{margin:0;font-size:12.5px;line-height:1.65}
.na-clue-meta{display:flex;align-items:center;gap:7px;flex-wrap:wrap;font-size:11px;color:var(--dsw-alias-label-secondary)}
.na-key-chapter{display:flex;align-items:baseline;gap:7px;flex-wrap:wrap;padding:6px 0;border-bottom:1px solid var(--dsw-alias-border-l1);font-size:12px;line-height:1.6}
.na-key-chapter:last-child{border-bottom:0}
.na-key-num{font-weight:600;color:var(--dsw-alias-brand-primary)}
.na-key-reason{color:var(--dsw-alias-label-secondary)}
.na-polish-panel{border-color:color-mix(in srgb,var(--dsw-alias-brand-primary) 36%,var(--dsw-alias-border-l1))}
.na-polish-text{margin:0;max-height:380px;overflow:auto;padding:11px;border:1px solid var(--dsw-alias-border-l1);border-radius:8px;background:var(--dsw-alias-bg-base);white-space:pre-wrap;overflow-wrap:anywhere;font-family:Georgia,"Songti SC","Noto Serif CJK SC",SimSun,serif;font-size:14px;line-height:1.85;color:var(--dsw-alias-label-primary)}
.na-chain-card{gap:9px}
.na-chain-nodes{display:flex;flex-direction:column;padding-left:2px}
.na-chain-node{position:relative;display:flex;align-items:flex-start;gap:9px;padding-bottom:11px}
.na-chain-node:last-child{padding-bottom:0}
.na-chain-node:not(:last-child)::before{content:"";position:absolute;left:11px;top:23px;bottom:-1px;width:1px;background:var(--dsw-alias-border-l2)}
.na-chain-index{position:relative;z-index:1;flex:none;width:23px;height:23px;display:grid;place-items:center;border:1px solid var(--dsw-alias-brand-primary);border-radius:50%;background:var(--dsw-alias-bg-base);color:var(--dsw-alias-brand-primary);font-size:10px}
.na-chain-main{flex:1;min-width:0;display:flex;flex-direction:column;gap:4px;padding-top:1px}
.na-chain-event{font-size:12.5px;line-height:1.7}
.na-chain-meta{display:flex;align-items:center;gap:5px;flex-wrap:wrap}
.na-chapters-layout{display:grid;grid-template-columns:228px minmax(0,1fr);gap:12px;align-items:start}
.na-toc{max-height:calc(100vh - 200px);overflow:hidden;padding:11px;gap:7px}
.na-toc-list{display:flex;flex-direction:column;gap:2px;overflow:auto;max-height:calc(100vh - 265px);padding-right:2px}
.na-toc-item{width:100%;display:flex;flex-direction:column;align-items:flex-start;gap:2px;padding:7px 8px;border:1px solid transparent;border-radius:7px;background:transparent;color:var(--dsw-alias-label-primary);text-align:left;cursor:pointer}
.na-toc-item:hover{background:color-mix(in srgb,var(--dsw-alias-label-primary) 6%,transparent)}
.na-toc-item.active{border-color:var(--dsw-alias-border-l1);background:var(--dsw-alias-bg-layer-2)}
.na-toc-num{font-size:10.5px;line-height:15px;color:var(--dsw-alias-label-secondary)}
.na-toc-item.active .na-toc-num{color:var(--dsw-alias-brand-primary)}
.na-toc-title{font-size:12.5px;line-height:17px;font-weight:600}
.na-toc-meta{font-size:10.5px;line-height:15px;color:var(--dsw-alias-label-secondary)}
.na-reader-card{min-height:420px;max-height:calc(100vh - 190px);overflow:auto;padding:16px 20px;align-items:stretch}
.na-reader-article{width:100%;max-width:820px;margin:0 auto;display:flex;flex-direction:column;gap:12px}
.na-reader-top{display:flex;align-items:flex-end;justify-content:space-between;gap:10px;flex-wrap:wrap;padding-bottom:10px;border-bottom:1px solid var(--dsw-alias-border-l1)}
.na-reader-kicker{font-size:10.5px;line-height:16px;font-weight:600;letter-spacing:.08em;color:var(--dsw-alias-brand-primary)}
.na-reader-title{margin:4px 0 3px;font-size:21px;line-height:29px;font-weight:600;overflow-wrap:anywhere}
.na-reader-meta{font-size:11px;line-height:16px;color:var(--dsw-alias-label-secondary)}
.na-reader-version{display:flex;align-items:center;gap:6px}
.na-reader-version .na-select{width:auto;min-width:120px;height:28px;padding:0 8px;font-size:11.5px}
.na-reader-summary{padding:9px 11px;border-left:3px solid var(--dsw-alias-brand-primary);border-radius:0 8px 8px 0;background:color-mix(in srgb,var(--dsw-alias-brand-primary) 6%,var(--dsw-alias-bg-base))}
.na-reader-summary-label{display:block;margin-bottom:3px;font-size:10.5px;line-height:16px;font-weight:600;color:var(--dsw-alias-brand-primary);letter-spacing:.04em}
.na-reader-summary p{margin:0;font-size:12.5px;line-height:1.7;color:var(--dsw-alias-label-primary)}
.na-reader-outline{padding:7px 10px;border:1px solid var(--dsw-alias-border-l1);border-radius:8px;background:var(--dsw-alias-bg-base);font-size:12px;line-height:1.7;color:var(--dsw-alias-label-secondary)}
.na-reader-outline summary{cursor:pointer;color:var(--dsw-alias-label-primary);font-weight:500}
.na-reader-outline p{margin:6px 0 0;white-space:pre-wrap}
.na-reader-body{display:flex;flex-direction:column;gap:.95em;padding:4px 2px 12px;font-family:Georgia,"Songti SC","Noto Serif CJK SC",SimSun,serif;font-size:16px;line-height:1.95;letter-spacing:.01em;color:var(--dsw-alias-label-primary)}
.na-reader-body p{margin:0;text-indent:2em;white-space:pre-wrap;overflow-wrap:anywhere}
.na-status{display:inline-flex;align-items:center;height:20px;padding:0 7px;border:1px solid var(--dsw-alias-border-l1);border-radius:999px;background:var(--dsw-alias-bg-base);color:var(--dsw-alias-label-secondary);font-size:10.5px;line-height:1;white-space:nowrap}
.na-status-running{color:var(--dsw-alias-brand-primary);border-color:color-mix(in srgb,var(--dsw-alias-brand-primary) 38%,var(--dsw-alias-border-l1))}
.na-status-completed{color:var(--dsw-alias-state-success-primary);border-color:color-mix(in srgb,var(--dsw-alias-state-success-primary) 38%,var(--dsw-alias-border-l1))}
.na-status-cancelled{color:var(--dsw-alias-state-warn-primary);border-color:color-mix(in srgb,var(--dsw-alias-state-warn-primary) 38%,var(--dsw-alias-border-l1))}
.na-status-failed{color:var(--dsw-alias-state-error-primary);border-color:color-mix(in srgb,var(--dsw-alias-state-error-primary) 38%,var(--dsw-alias-border-l1))}
.na-progress-track{height:7px;border:1px solid var(--dsw-alias-border-l1);border-radius:999px;background:var(--dsw-alias-bg-base);overflow:hidden}
.na-progress-fill{height:100%;border-radius:999px;background:var(--dsw-alias-brand-primary);transition:width .25s ease}
.na-job-meta{display:flex;gap:4px 12px;flex-wrap:wrap;font-size:12px;line-height:1.6;color:var(--dsw-alias-label-secondary)}
.na-error-text{margin:0;color:var(--dsw-alias-state-error-primary);font-size:12.5px;line-height:1.65}
.na-table{display:flex;flex-direction:column}
.na-table-row{display:flex;align-items:center;gap:9px;padding:7px 2px;border-bottom:1px solid var(--dsw-alias-border-l1);font-size:12.5px;line-height:1.5}
.na-table-row:last-child{border-bottom:0}
.na-col-num{flex:0 0 58px;color:var(--dsw-alias-brand-primary);font-size:11.5px}
.na-col-title{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:500}
.na-col-meta{flex:none;color:var(--dsw-alias-label-secondary);font-size:11px}
.na-col-actions{flex:none;display:flex;gap:5px}
.na-content::-webkit-scrollbar,.na-log-panel::-webkit-scrollbar,.na-toc-list::-webkit-scrollbar,.na-reader-card::-webkit-scrollbar,.na-polish-text::-webkit-scrollbar{width:7px;height:7px}
.na-content::-webkit-scrollbar-thumb,.na-log-panel::-webkit-scrollbar-thumb,.na-toc-list::-webkit-scrollbar-thumb,.na-reader-card::-webkit-scrollbar-thumb,.na-polish-text::-webkit-scrollbar-thumb{background:var(--dsw-alias-border-l2);border-radius:4px}
@container na (max-width: 780px){
  .na-topbar{padding:7px 12px;flex-wrap:wrap}
  .na-brand-sub{display:none}
  .na-model-btn{max-width:165px}
  .na-navbar{padding:0 6px}
  .na-nav-group{padding:0 3px}
  .na-content{padding:14px 12px 28px}
  .na-page-head{align-items:flex-start}
  .na-form-grid,.na-grid-2,.na-grid-3{grid-template-columns:1fr}
  .na-dashboard-actions{max-width:none}
  .na-chapters-layout{grid-template-columns:1fr}
  .na-toc{max-height:210px}
  .na-toc-list{max-height:150px;flex-direction:row;overflow-x:auto;overflow-y:hidden;padding-bottom:2px}
  .na-toc-item{flex:0 0 165px;width:auto}
  .na-reader-card{max-height:none;padding:14px}
  .na-rel-row{grid-template-columns:1fr}
  .na-search{width:140px}
  .na-project-picker-label{display:none}
  .na-project-select{max-width:190px;min-width:120px}
}
@container na (max-width: 560px){
  .na-page-title{font-size:17px;line-height:24px}
  .na-hero-title,.na-dashboard-title{font-size:18px;line-height:25px}
  .na-project-grid{grid-template-columns:1fr}
  .na-col-meta{display:none}
  .na-table-row{flex-wrap:wrap}
  .na-topbar-right{justify-content:flex-start}
  .na-brand{flex:1 1 160px}
}
@media (pointer: coarse){
  .na-input,.na-textarea,.na-select{font-size:16px}
}
`

    return {
      inject: ['slots', 'locale'],
      apply(ctx) {
        ctx.effect(() => ctx.locale.register(NS, { zh: dictZh, en: dictEn }), 'novelagent: dictionaries')
        const t = ctx.locale.bind(NS)
        ctx.slots.inject('main', () => ctx.slots.register({ name: 'main', key: 'novelagent', locale: NS }, Studio))
        ctx.slots.inject('sidebar.panellist', () => ctx.slots.register({
          name: 'sidebar.panellist',
          id: 'novelagent',
          order: 25,
          locale: NS,
          label: () => t('panel'),
        }, BookIcon))
      },
    }

    function BookIcon(props) {
      const size = props.size || 18
      return h('svg', { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true },
        h('path', { d: 'M4 5.5A2.5 2.5 0 0 1 6.5 3H12v18H6.5A2.5 2.5 0 0 1 4 18.5v-13Z' }),
        h('path', { d: 'M20 5.5A2.5 2.5 0 0 0 17.5 3H12v18h5.5a2.5 2.5 0 0 0 2.5-2.5v-13Z' }),
        h('path', { d: 'M7.5 7.5h2M14.5 7.5h2M7.5 11h2M14.5 11h2' }))
    }
  },
})
