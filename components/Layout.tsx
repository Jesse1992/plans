import React, { useState } from 'react';
import { AgentState, TabType, Plan } from '../types';
import Sidebar from './Sidebar';
import { MessageSquare, Map, FolderOpen, Edit2 } from 'lucide-react';

interface LayoutProps {
  currentTab: TabType;
  onSwitchTab: (tab: TabType) => void;
  children: React.ReactNode;
  agentState: AgentState;
  agentActivity?: string;
  isSidebarCollapsed: boolean;
  setSidebarCollapsed: (v: boolean) => void;
}

const Layout: React.FC<LayoutProps> = ({
  currentTab,
  onSwitchTab,
  children,
  agentState,
  agentActivity = 'Ready to work',
  isSidebarCollapsed,
  setSidebarCollapsed,
}) => {
  const [activePlanId, setActivePlanId] = useState('1');

  const plans: Plan[] = [
    { id: '1', name: '字节算力概念股追踪', subtitle: '正在进行光环新网今日简报...', icon: '📈', isActive: true, state: AgentState.THINKING },
    { id: '2', name: 'LLM & Agent 前沿论文学习', subtitle: '[20 条] 我们已经完成2025-12-10...', icon: '🎓', isActive: false, state: AgentState.WAITING },
    { id: '3', name: '理财闺蜜公众号运营', subtitle: '[1 条提醒] 请确认下周的执行事项安排', icon: '💰', isActive: false, state: AgentState.IDLE },
    { id: '4', name: 'Tiktok工作规划', subtitle: '[3 条提醒] 资源点已达上限，仍有 3 项...', icon: '🎵', isActive: false, state: AgentState.IDLE },
  ];

  const activePlan = plans.find(p => p.id === activePlanId) || plans[0];

  const tabs = [
    { id: 'execution' as TabType, label: '执行', icon: MessageSquare },
    { id: 'plan' as TabType, label: '规划', icon: Map },
    { id: 'files' as TabType, label: '文件', icon: FolderOpen },
  ];

  return (
    <div className="flex h-screen w-full bg-stone-50 text-stone-900 font-sans overflow-hidden">
      <Sidebar
        isCollapsed={isSidebarCollapsed}
        toggleCollapse={() => setSidebarCollapsed(!isSidebarCollapsed)}
        activePlanId={activePlanId}
        onSelectPlan={setActivePlanId}
        plans={plans}
        agentState={agentState}
      />

      <div className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <header className="h-14 border-b border-stone-200 bg-stone-50 flex items-center px-5 relative shrink-0">
          {/* Left: plan name + status */}
          <div className="flex items-center gap-2 min-w-[220px] group cursor-pointer">
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-sm font-semibold text-stone-900 truncate max-w-[200px]">
                  {activePlan.name}
                </span>
                <button className="opacity-0 group-hover:opacity-100 p-0.5 rounded hover:bg-stone-100 text-stone-400 hover:text-stone-600 transition-all">
                  <Edit2 size={11} strokeWidth={1.5} />
                </button>
              </div>
              <p className="text-xs text-stone-400 truncate max-w-[220px] mt-px">{agentActivity}</p>
            </div>
          </div>

          {/* Center: Tabs */}
          <nav className="absolute left-1/2 -translate-x-1/2 flex items-center h-8 rounded-md border border-stone-200 bg-white overflow-hidden">
            {tabs.map((tab, i) => {
              const Icon = tab.icon;
              const isActive = currentTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => onSwitchTab(tab.id)}
                  className={`
                    flex items-center gap-1.5 px-4 h-full text-sm font-medium transition-colors
                    ${i > 0 ? 'border-l border-stone-200' : ''}
                    ${isActive
                      ? 'bg-stone-100 text-stone-800'
                      : 'text-stone-400 hover:text-stone-600 hover:bg-stone-50'}
                  `}
                >
                  <Icon size={14} strokeWidth={1.5} />
                  {tab.label}
                </button>
              );
            })}
          </nav>

          {/* Right: placeholder */}
          <div className="ml-auto" />
        </header>

        <main className="flex-1 relative overflow-hidden">
          {children}
        </main>
      </div>
    </div>
  );
};

export default Layout;
