
import React, { useState, useRef, useEffect, useMemo } from 'react';
import { 
  Send, 
  Paperclip, 
  Check, 
  FileText, 
  X, 
  ArrowDown, 
  ArrowRight,
  Image as ImageIcon,
  Bell,
  CornerDownRight,
  GitBranch,
  Clock
} from 'lucide-react';
import { Message, Thread } from '../types';

// --- Simple Markdown Renderer ---
const SimpleMarkdown: React.FC<{ text: string }> = ({ text }) => {
  const parseBold = (str: string) => {
    const parts = str.split(/(\*\*.*?\*\*)/g);
    return parts.map((part, index) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return <strong key={index} className="font-semibold text-stone-900">{part.slice(2, -2)}</strong>;
      }
      return part;
    });
  };

  return (
    <div className="space-y-2 text-stone-700 leading-[1.8]">
      {text.split('\n').map((line, i) => {
        const trimmed = line.trim();
        if (!trimmed) return <div key={i} className="h-2" />; 
        
        if (trimmed.startsWith('- ')) {
          return (
            <div key={i} className="flex gap-2 ml-1">
              <span className="text-stone-400 mt-1.5 w-1.5 h-1.5 rounded-full bg-stone-300 shrink-0 block" />
              <span>{parseBold(trimmed.substring(2))}</span>
            </div>
          );
        }
        
        if (trimmed.startsWith('## ')) {
            return <h3 key={i} className="text-lg font-bold text-stone-900 mt-4 mb-2">{parseBold(trimmed.substring(3))}</h3>;
        }

        return <p key={i}>{parseBold(line)}</p>;
      })}
    </div>
  );
};

interface ExecutionViewProps {
  isSidebarCollapsed: boolean;
  setSidebarCollapsed: (collapsed: boolean) => void;
}

// Right Panel State Definition
type RightPanelState = 
  | { type: 'none' }
  | { type: 'file'; file: NonNullable<Message['meta']> }
  | { type: 'thread'; threadId: string }; // Changed to store ID for live lookup

const ExecutionView: React.FC<ExecutionViewProps> = ({ 
  isSidebarCollapsed, 
  setSidebarCollapsed 
}) => {
  // --- MOCK DATA ---
  const NOW = new Date();
  const getOldDate = (minsAgo: number) => new Date(NOW.getTime() - minsAgo * 60000);

  const initialThreads: Thread[] = [
    // Thread 1: QA — 计划初始化，梳理标的
    {
      id: 't1', type: 'qa',
      messages: [
        {
          id: '1', role: 'user', type: 'text', timestamp: getOldDate(2880),
          content: '我想长期追踪字节算力相关的概念股。帮我梳理一下核心标的，然后制定一个持续监控的计划。'
        },
        {
          id: '2', role: 'agent', type: 'text', timestamp: getOldDate(2878),
          content: '好的，我将从三个维度整理核心标的：\n\n## IDC / 数据中心\n- **光环新网**（300383）：字节最重要的 IDC 合作商，已签约北京、廊坊多个园区，直接受益算力扩张。\n- **万国数据**（GDS）：高端数据中心，字节客户占比超 30%，弹性扩容能力强。\n\n## 光模块 / 互联\n- **中际旭创**（300308）：800G 光模块龙头，已进入字节供应链，出货量持续爬坡。\n- **新易盛**（300502）：高速光模块，字节/阿里双客户背书，估值相对合理。\n\n## 算力服务器\n- **工业富联**（601138）：AI 服务器 ODM 龙头，字节 GPU 服务器重要代工方。\n\n建议设定每日早盘前自动简报，重点跟踪**光环新网**和**中际旭创**。是否现在配置监控规则？'
        },
        {
          id: '3', role: 'user', type: 'text', timestamp: getOldDate(2870),
          content: '先重点盯光环新网和中际旭创，每天早上 9 点前给我一份简报，包括涨跌、消息面、机构动向。'
        },
        {
          id: '4', role: 'agent', type: 'text', timestamp: getOldDate(2868),
          content: '已配置完成。每日 **08:45** 触发简报任务，覆盖：\n- 前一日收盘涨跌幅 & 换手率\n- 盘后公告 & 相关新闻摘要\n- 主力资金净流入/流出\n- 机构席位变动（若有龙虎榜数据）\n\n首份简报将在明天早上 08:45 准时推送。',
          actions: [{ id: 'cfg_1', label: '查看监控配置', type: 'secondary', status: 'idle' }]
        },
      ]
    },

    // Thread 2: Task — 光环新网跌停预警（未读）
    {
      id: 't2', type: 'task', isUnread: true,
      trigger: { title: '光环新网跌停预警', source: 'Daily Monitor', icon: '⚠️', timestamp: getOldDate(180) },
      messages: [
        {
          id: '5', role: 'agent', type: 'text', timestamp: getOldDate(180),
          content: '**光环新网**（300383）今日早盘跌停，现价 ¥9.74，跌幅 **−10.02%**，成交额 4.3 亿，换手率 6.8%。\n\n初步判断触发因素：昨日盘后披露 Q3 业绩预告，营收同比持平但净利润下滑 12%，低于市场预期。'
        },
        {
          id: '6', role: 'user', type: 'text', timestamp: getOldDate(170),
          content: '这个跌幅是情绪过度反应还是基本面真出问题了？值得加仓吗？'
        },
        {
          id: '7', role: 'agent', type: 'text', timestamp: getOldDate(168),
          content: '综合来看，**倾向于情绪面过度反应**，但需等待确认信号：\n\n- 净利润下滑主因是折旧摊销加速，并非主营萎缩，IDC 满载率仍维持在 82% 以上。\n- 字节廊坊二期续约已有公开报道支撑，核心客户关系稳定。\n- 跌停板封单约 1.2 亿，非大规模机构出逃信号。\n\n**建议**：观察明后两日是否打开跌停，若 ¥9.5 附近企稳可分批建仓，现在加仓风险偏高。',
          actions: [
            { id: 'alert_1', label: '设置 ¥9.5 企稳提醒', type: 'primary', status: 'idle' },
            { id: 'alert_2', label: '暂不操作', type: 'secondary', status: 'idle' },
          ]
        },
      ]
    },

    // Thread 3: QA — 追加预警规则
    {
      id: 't3', type: 'qa',
      messages: [
        {
          id: '10', role: 'user', type: 'text', timestamp: getOldDate(90),
          content: '帮我把中际旭创的预警也加上，跌幅超 5% 或涨幅超 8% 都要通知我。'
        },
        {
          id: '11', role: 'agent', type: 'text', timestamp: getOldDate(88),
          content: '已为**中际旭创**（300308）新增双向预警规则：\n- 单日跌幅 ≥ 5% → 立即推送分析简报\n- 单日涨幅 ≥ 8% → 推送并附上近期研报摘要\n\n所有规则已同步至计划文件。'
        },
        {
          id: '12', role: 'agent', type: 'card', timestamp: getOldDate(87),
          content: '预警规则已同步文件。',
          meta: { fileName: '算力股监控规则_v2.sheet', fileType: 'sheet', version: 'v2', status: 'final' }
        },
      ]
    },

    // Thread 4: Task — 研报更新推送（最新）
    {
      id: 't4', type: 'task',
      trigger: { title: '中际旭创研报更新 × 3', source: 'Research Monitor', icon: '📄', timestamp: getOldDate(12) },
      messages: [
        {
          id: '20', role: 'agent', type: 'text', timestamp: getOldDate(12),
          content: '今日共检测到 **3 份新研报**覆盖中际旭创（300308）：\n\n- 中信证券：维持"买入"，目标价上调至 ¥85，800G 订单超预期。\n- 国泰君安：首次覆盖"增持"，预计 2025 年净利润同比增长 62%。\n- 东方证券：维持"增持"，关注 1.6T 产品线量产节点。\n\n三家机构目标价均值 ¥82.3，相对现价 ¥71.2 存在 **15.6% 上行空间**。',
          actions: [
            { id: 'rpt_1', label: '查看研报摘要', type: 'primary', status: 'idle' },
            { id: 'rpt_2', label: '加入下周复盘', type: 'secondary', status: 'idle' },
          ]
        },
        {
          id: '21', role: 'user', type: 'text', timestamp: getOldDate(5),
          content: '三家都看多，加入下周复盘，顺便生成一份对比分析。'
        },
        {
          id: '22', role: 'agent', type: 'text', timestamp: getOldDate(3),
          content: '已加入 **12月16日** 周复盘议程，并生成研报对比分析文档。'
        },
        {
          id: '23', role: 'agent', type: 'card', timestamp: getOldDate(2),
          content: '研报对比分析已生成。',
          meta: { fileName: '中际旭创_研报对比_20241210.docx', fileType: 'doc', version: 'v1', status: 'draft' }
        },
      ]
    },
  ];
  
  const [threads, setThreads] = useState<Thread[]>(initialThreads);
  const [activePanel, setActivePanel] = useState<RightPanelState>({ type: 'none' });
  const [inputValue, setInputValue] = useState('');
  const [threadInputValue, setThreadInputValue] = useState(''); // New state for sidebar input
  const [showScrollButton, setShowScrollButton] = useState(false);
  
  const scrollRef = useRef<HTMLDivElement>(null);
  const threadScrollRef = useRef<HTMLDivElement>(null); // Ref for sidebar scroll
  const unreadRef = useRef<HTMLDivElement>(null);

  // --- Helpers to get live data ---
  const activeThread = useMemo(() => {
    if (activePanel.type !== 'thread') return null;
    return threads.find(t => t.id === activePanel.threadId) || null;
  }, [threads, activePanel]);

  // --- Flatten Logic ---
  const flatMessages = useMemo(() => {
    const all = threads.flatMap(thread => 
        thread.messages.map(msg => ({
            ...msg,
            threadId: thread.id,
            threadType: thread.type,
            threadTrigger: thread.trigger,
            isUnreadMarker: thread.isUnread && msg.id === thread.messages[0].id
        }))
    );
    return all.sort((a, b) => a.timestamp.getTime() - b.timestamp.getTime());
  }, [threads]);

  // Initial Scroll
  useEffect(() => {
    if (unreadRef.current) {
        unreadRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
    } else {
        scrollToBottom();
    }
  }, []);

  // Scroll active thread to bottom when messages change
  useEffect(() => {
    if (activePanel.type === 'thread' && threadScrollRef.current) {
        threadScrollRef.current.scrollTo({ top: threadScrollRef.current.scrollHeight, behavior: 'smooth' });
    }
  }, [activeThread?.messages]);

  const handleScroll = () => {
    if (scrollRef.current) {
        const { scrollTop, scrollHeight, clientHeight } = scrollRef.current;
        setShowScrollButton(scrollHeight - scrollTop - clientHeight > 200);
    }
  };

  const scrollToBottom = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
    }
  };

  const handleSend = () => {
    if (!inputValue.trim()) return;
    
    const newMessage: Message = {
        id: Date.now().toString(), role: 'user', content: inputValue, timestamp: new Date(), type: 'text'
    };
    
    // Append to last thread for simplicity in this demo
    setThreads(prev => {
        const last = prev[prev.length - 1];
        const updatedLast = { ...last, messages: [...last.messages, newMessage] };
        return [...prev.slice(0, -1), updatedLast];
    });

    setInputValue('');
    setTimeout(scrollToBottom, 100);

    // Mock Response
    setTimeout(() => {
       setThreads(prev => {
           const last = prev[prev.length - 1];
           const responseMsg: Message = { id: (Date.now() + 1).toString(), role: 'agent', content: '好的，正在执行...', timestamp: new Date(), type: 'text' };
           const updatedLast = { ...last, messages: [...last.messages, responseMsg] };
           return [...prev.slice(0, -1), updatedLast];
       });
       setTimeout(scrollToBottom, 100);
    }, 1000);
  };

  const handleThreadSend = () => {
    if (!threadInputValue.trim() || activePanel.type !== 'thread') return;
    
    const threadId = activePanel.threadId;
    const newMessage: Message = {
        id: Date.now().toString(), role: 'user', content: threadInputValue, timestamp: new Date(), type: 'text'
    };

    setThreads(prev => prev.map(t => {
        if (t.id !== threadId) return t;
        return { ...t, messages: [...t.messages, newMessage] };
    }));

    setThreadInputValue('');

    // Mock Agent Reply in Thread
    setTimeout(() => {
        setThreads(prev => prev.map(t => {
            if (t.id !== threadId) return t;
            const responseMsg: Message = { 
                id: (Date.now() + 1).toString(), 
                role: 'agent', 
                content: '收到了，已记录到该事项中。', 
                timestamp: new Date(), 
                type: 'text' 
            };
            return { ...t, messages: [...t.messages, responseMsg] };
        }));
    }, 1000);
  };

  const handleActionClick = (threadId: string, messageId: string, actionId: string) => {
    // 1. Update Action Status
    setThreads(prev => prev.map(t => {
      if (t.id !== threadId) return t;
      return {
        ...t,
        messages: t.messages.map(m => {
          if (m.id !== messageId) return m;
          return {
            ...m,
            actions: m.actions?.map(a => 
              a.id === actionId ? { ...a, status: 'completed' as const } : { ...a, status: 'disabled' as const }
            )
          }
        })
      };
    }));

    // 2. Mock Reply
    setTimeout(() => {
        setThreads(prev => prev.map(t => {
            if (t.id !== threadId) return t;
            const cfm: Message = { id: Date.now().toString(), role: 'agent', content: '已确认。', timestamp: new Date(), type: 'text' };
            return { ...t, messages: [...t.messages, cfm] };
        }));
        scrollToBottom();
    }, 500);
  };

  const handleOpenArtifact = (meta: NonNullable<Message['meta']>) => {
    setActivePanel({ type: 'file', file: meta });
    setSidebarCollapsed(true);
  };

  const handleOpenThread = (threadId: string) => {
    // Store ID instead of object to keep data fresh
    setActivePanel({ type: 'thread', threadId });
    setSidebarCollapsed(true);
  };

  const handleClosePanel = () => {
    setActivePanel({ type: 'none' });
    setSidebarCollapsed(false);
  };

  return (
    <div className="flex flex-1 h-full overflow-hidden bg-stone-50">
      
      {/* LEFT: Chat Stream (Main) */}
      <div className={`relative flex flex-col border-r border-stone-200 h-full transition-all duration-300 ease-in-out ${activePanel.type !== 'none' ? 'w-[35%] min-w-[350px]' : 'w-full max-w-3xl mx-auto border-none'}`}>
        
        {/* Messages List */}
        <div 
            ref={scrollRef} 
            onScroll={handleScroll}
            className="flex-1 overflow-y-auto scrollbar-hide px-4 py-6 space-y-6 relative"
        >
          <div className="flex items-center gap-3 py-4">
            <div className="flex-1 h-px bg-stone-200" />
            <span className="text-[11px] font-medium text-stone-400 tracking-wide">昨天</span>
            <div className="flex-1 h-px bg-stone-200" />
          </div>
          
          {flatMessages.map((msg, index) => {
             const isAgent = msg.role === 'agent';
             const isUser = msg.role === 'user';
             const prevMsg = flatMessages[index - 1];
             const isConsecutive = index > 0 && prevMsg.role === msg.role && prevMsg.threadId === msg.threadId && !msg.isUnreadMarker;
             
             // Determine if we should show the context pill
             const showContextPill = msg.threadType === 'task' && msg.threadTrigger && (!isConsecutive || (index > 0 && prevMsg.threadId !== msg.threadId));

             return (
               <React.Fragment key={msg.id}>
                 {/* Unread Divider */}
                 {msg.isUnreadMarker && (
                    <div ref={unreadRef} className="flex items-center gap-3 my-6">
                        <div className="flex-1 h-px bg-stone-200" />
                        <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-stone-200 bg-white text-[11px] font-medium text-stone-500">
                            <Bell size={11} strokeWidth={1.5} /> 22 条新消息
                        </div>
                        <div className="flex-1 h-px bg-stone-200" />
                    </div>
                 )}

                 <div className={`flex flex-col ${isUser ? 'items-end' : 'items-start'} ${isConsecutive ? 'mt-1.5' : 'mt-7'}`}>
                    
                    {/* Context pill */}
                    {showContextPill && (
                        <button
                            onClick={() => handleOpenThread(msg.threadId)}
                            className={`flex items-center gap-1.5 mb-2 px-2 py-1 rounded-md border border-stone-200 bg-white hover:bg-stone-50 transition-colors text-[11px] font-medium text-stone-500 hover:text-stone-800 ${isUser ? 'mr-0.5' : 'ml-0.5'}`}
                        >
                            <CornerDownRight size={11} strokeWidth={1.5} className="text-stone-400" />
                            <span className="uppercase tracking-wider text-stone-400">{msg.threadTrigger!.source}</span>
                            <span className="text-stone-300">·</span>
                            <span className="text-stone-700 max-w-[180px] truncate">{msg.threadTrigger!.title}</span>
                        </button>
                    )}

                    {/* User bubble */}
                    {isUser && (
                        <div className="max-w-[75%] bg-stone-200 text-stone-800 rounded-lg px-4 py-2.5 text-sm leading-relaxed">
                            {msg.content}
                        </div>
                    )}

                    {/* Agent message */}
                    {isAgent && (
                        <div className="max-w-[85%] space-y-3">
                            {msg.type === 'text' && (
                                <>
                                    <div className="text-sm text-stone-700 leading-[1.75]">
                                        <SimpleMarkdown text={msg.content} />
                                    </div>
                                    {msg.actions && (
                                        <div className="flex flex-wrap gap-2">
                                            {msg.actions.map(a => (
                                                <button
                                                    key={a.id}
                                                    onClick={() => handleActionClick(msg.threadId, msg.id, a.id)}
                                                    disabled={a.status !== 'idle'}
                                                    className={`
                                                        inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border text-xs font-medium transition-colors
                                                        ${a.status === 'completed'
                                                            ? 'border-stone-200 bg-stone-50 text-stone-400 cursor-default'
                                                            : a.type === 'primary'
                                                                ? 'border-stone-900 bg-stone-900 text-stone-50 hover:bg-stone-800 disabled:opacity-40'
                                                                : 'border-stone-200 bg-white text-stone-700 hover:bg-stone-50 disabled:opacity-40'}
                                                    `}
                                                >
                                                    {a.status === 'completed' && <Check size={11} strokeWidth={1.5} />}
                                                    {a.label}
                                                </button>
                                            ))}
                                        </div>
                                    )}
                                </>
                            )}

                            {msg.type === 'card' && msg.meta && (
                                <button
                                    onClick={() => handleOpenArtifact(msg.meta!)}
                                    className="flex items-center gap-3 px-3 py-2.5 rounded-md border border-stone-200 bg-white hover:bg-stone-50 transition-colors text-left group"
                                >
                                    <div className="w-7 h-7 rounded-md bg-stone-100 flex items-center justify-center text-stone-500 shrink-0">
                                        {msg.meta.fileType === 'image' ? <ImageIcon size={14} strokeWidth={1.5} /> : <FileText size={14} strokeWidth={1.5} />}
                                    </div>
                                    <div className="min-w-0">
                                        <div className="text-sm font-medium text-stone-800 truncate">{msg.meta.fileName}</div>
                                        <div className="text-[11px] text-stone-400 mt-0.5 capitalize">{msg.meta.fileType} · {msg.meta.version}</div>
                                    </div>
                                </button>
                            )}
                        </div>
                    )}
                 </div>
               </React.Fragment>
             );
          })}
          <div className="h-10"></div>
        </div>

        {/* Input */}
        <div className="px-4 pb-4 pt-2 bg-stone-50">
          <div className="flex items-center gap-2 px-3 py-2 rounded-md border border-stone-200 bg-white focus-within:border-stone-400 transition-colors">
            <button className="p-1 text-stone-400 hover:text-stone-600 transition-colors rounded">
              <Paperclip size={15} strokeWidth={1.5} />
            </button>
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="指令 Agent 下一步..."
              className="flex-1 py-1.5 bg-transparent outline-none text-sm text-stone-800 placeholder-stone-400"
            />
            <button
              onClick={handleSend}
              className="p-1.5 bg-stone-900 text-stone-50 rounded-md hover:bg-stone-700 transition-colors shrink-0"
            >
              <Send size={14} strokeWidth={1.5} />
            </button>
          </div>
        </div>
        
        {/* Scroll Button */}
        {showScrollButton && (
            <button 
                onClick={scrollToBottom}
                className="absolute bottom-24 right-6 z-20 bg-stone-800 text-white p-2 rounded-full shadow-lg hover:bg-stone-700 transition-all animate-bounce"
            >
                <ArrowDown size={18}  strokeWidth={1.5}/>
            </button>
        )}
      </div>

      {/* RIGHT PANEL */}
      <div className={`
        bg-white flex flex-col transition-all duration-300 ease-in-out border-l border-stone-200 z-10
        ${activePanel.type !== 'none' ? 'w-[60%]' : 'w-0 opacity-0 overflow-hidden'}
      `}>

        {/* FILE PREVIEW */}
        {activePanel.type === 'file' && (
          <>
            <div className="h-14 border-b border-stone-200 flex items-center justify-between px-5 shrink-0">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="inline-flex items-center px-2 py-0.5 rounded-md border border-stone-200 bg-stone-50 text-[11px] font-medium text-stone-500 uppercase tracking-wide shrink-0">
                  {activePanel.file.fileType}
                </span>
                <span className="text-sm font-semibold text-stone-900 truncate">{activePanel.file.fileName}</span>
                <span className="flex items-center gap-1 text-[11px] text-stone-400 shrink-0">
                  <Check size={11} strokeWidth={1.5} /> 已保存
                </span>
              </div>
              <button onClick={handleClosePanel} className="p-1.5 rounded-md hover:bg-stone-100 text-stone-400 hover:text-stone-700 transition-colors">
                <X size={16} strokeWidth={1.5} />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-8 bg-stone-50 flex justify-center scrollbar-hide">
              <div className="bg-white w-full max-w-[720px] border border-stone-200 rounded-lg p-12 text-stone-800">
                <h1 className="font-serif text-3xl font-medium mb-8 text-stone-900">中际旭创研报对比分析</h1>
                <div className="space-y-6 text-sm text-stone-600 leading-relaxed">
                  <div className="p-4 rounded-md bg-stone-50 border border-stone-200">
                    <p className="text-xs font-semibold text-stone-400 uppercase tracking-wider mb-2">中信证券</p>
                    <p>维持"买入"评级，目标价上调至 ¥85。核心逻辑：800G 光模块订单超预期，字节采购量环比增长 40%。</p>
                  </div>
                  <div className="p-4 rounded-md bg-stone-50 border border-stone-200">
                    <p className="text-xs font-semibold text-stone-400 uppercase tracking-wider mb-2">国泰君安</p>
                    <p>首次覆盖，"增持"。预计 2025 年净利润同比增长 62%，主要受益于 AI 算力基础设施高景气度持续。</p>
                  </div>
                  <div className="p-4 rounded-md bg-stone-50 border border-stone-200">
                    <p className="text-xs font-semibold text-stone-400 uppercase tracking-wider mb-2">东方证券</p>
                    <p>维持"增持"，关注 1.6T 产品线量产节点，若 Q1 放量则有望上修盈利预测。</p>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}

        {/* THREAD DETAIL */}
        {activePanel.type === 'thread' && activeThread && (
          <>
            <div className="h-14 border-b border-stone-200 flex items-center justify-between px-5 shrink-0">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-7 h-7 rounded-md bg-stone-100 flex items-center justify-center text-base shrink-0">
                  {activeThread.trigger?.icon}
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="text-[11px] font-medium text-stone-400 uppercase tracking-wide">{activeThread.trigger?.source}</span>
                    <span className="text-stone-300">·</span>
                    <span className="text-[11px] text-stone-400 flex items-center gap-1">
                      <Clock size={10} strokeWidth={1.5} />
                      {activeThread.trigger?.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                  <h2 className="text-sm font-semibold text-stone-900 truncate">{activeThread.trigger?.title}</h2>
                </div>
              </div>
              <button onClick={handleClosePanel} className="p-1.5 rounded-md hover:bg-stone-100 text-stone-400 hover:text-stone-700 transition-colors shrink-0">
                <X size={16} strokeWidth={1.5} />
              </button>
            </div>

            <div ref={threadScrollRef} className="flex-1 overflow-y-auto scrollbar-hide px-6 py-5">
              <div className="max-w-2xl mx-auto space-y-6">
                <div className="flex items-center gap-2 pb-4 border-b border-stone-100">
                  <GitBranch size={13} strokeWidth={1.5} className="text-stone-400" />
                  <span className="text-xs text-stone-400 font-medium">Thread</span>
                </div>
                {activeThread.messages.map(msg => (
                  <div key={msg.id} className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-stone-700">
                        {msg.role === 'agent' ? 'Agent' : '你'}
                      </span>
                      <span className="text-[11px] text-stone-400">
                        {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                    <div className={`text-sm leading-relaxed rounded-md px-3 py-2.5 ${msg.role === 'user' ? 'bg-stone-900 text-stone-50' : 'bg-stone-50 border border-stone-200 text-stone-700'}`}>
                      {msg.type === 'text' ? <SimpleMarkdown text={msg.content} /> : '[附件]'}
                    </div>
                    {msg.actions && (
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {msg.actions.map(a => (
                          <span key={a.id} className={`inline-flex items-center gap-1 text-[11px] px-2 py-1 rounded-md border font-medium
                            ${a.status === 'completed' ? 'border-stone-200 bg-stone-50 text-stone-400' : 'border-stone-200 bg-white text-stone-600'}`}>
                            {a.label} {a.status === 'completed' && '✓'}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="px-5 pb-4 pt-3 border-t border-stone-200">
              <div className="flex items-center gap-2 px-3 py-2 rounded-md border border-stone-200 bg-white focus-within:border-stone-400 transition-colors">
                <input
                  type="text"
                  value={threadInputValue}
                  onChange={(e) => setThreadInputValue(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleThreadSend()}
                  placeholder="回复此线程..."
                  className="flex-1 py-1 bg-transparent outline-none text-sm text-stone-800 placeholder-stone-400"
                />
                <button onClick={handleThreadSend} className="p-1.5 bg-stone-900 text-stone-50 rounded-md hover:bg-stone-700 transition-colors shrink-0">
                  <ArrowRight size={13} strokeWidth={1.5} />
                </button>
              </div>
            </div>
          </>
        )}

      </div>
    </div>
  );
};

export default ExecutionView;
