import React from 'react';
import {
  Plus,
  PanelLeftClose,
  PanelLeftOpen,
  Star,
  GraduationCap,
  Code,
  ChevronsUpDown,
  Dot,
} from 'lucide-react';
import { Plan, AgentState } from '../types';

interface SidebarProps {
  isCollapsed: boolean;
  toggleCollapse: () => void;
  activePlanId: string;
  onSelectPlan: (id: string) => void;
  plans: Plan[];
  agentState: AgentState;
}

const StateIndicator: React.FC<{ state: AgentState }> = ({ state }) => {
  if (state === AgentState.IDLE) return null;
  const color =
    state === AgentState.THINKING ? 'bg-stone-900 animate-pulse' :
    state === AgentState.WAITING  ? 'bg-stone-400' :
    state === AgentState.BLOCKED  ? 'bg-amber-500' : 'bg-red-500';
  return <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${color}`} />;
};

const ParsedSubtitle: React.FC<{ text: string }> = ({ text }) => {
  const parts = text.split(/(\[.*?\])/g);
  return (
    <span className="truncate block">
      {parts.map((part, i) => {
        if (part.startsWith('[') && part.endsWith(']')) {
          const isAlert = part.includes('提醒');
          return <span key={i} className={`font-medium ${isAlert ? 'text-amber-600' : 'text-stone-400'}`}>{part}</span>;
        }
        return <span key={i} className="text-stone-400">{part}</span>;
      })}
    </span>
  );
};

const Sidebar: React.FC<SidebarProps> = ({
  isCollapsed,
  toggleCollapse,
  activePlanId,
  onSelectPlan,
  plans,
  agentState,
}) => {
  const globalNavItems = [
    { label: '收藏夹', icon: Star },
    { label: '技能市场', icon: GraduationCap },
    { label: '扣子编程', icon: Code },
  ];

  const historyItems = [
    '扣子的自我介绍',
    '易烊千玺《狂野时代》怪物造型曝光',
    '原研哉风格分析',
    '干什么是什么意思',
    '怎么你觉得这很简单',
  ];

  return (
    <div className={`
      h-screen bg-stone-50 border-r border-stone-200 flex flex-col transition-all duration-200 ease-in-out shrink-0
      ${isCollapsed ? 'w-[52px]' : 'w-[256px]'}
    `}>
      {/* Header */}
      <div className={`h-14 border-b border-stone-200 flex items-center shrink-0 ${isCollapsed ? 'justify-center px-0' : 'justify-between px-4'}`}>
        {!isCollapsed && <span className="text-sm font-semibold text-stone-900 tracking-tight">Coze</span>}
        <button
          onClick={toggleCollapse}
          className="p-1.5 rounded-md text-stone-400 hover:text-stone-700 hover:bg-stone-100 transition-colors"
        >
          {isCollapsed ? <PanelLeftOpen size={16} strokeWidth={1.5} /> : <PanelLeftClose size={16} strokeWidth={1.5} />}
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto py-3 space-y-1 scrollbar-hide">

        {/* New task button */}
        <div className={`px-2 mb-3`}>
          <button className={`
            flex items-center gap-2 bg-stone-900 text-stone-50 hover:bg-stone-800 transition-colors rounded-md text-sm font-medium
            ${isCollapsed ? 'w-8 h-8 justify-center mx-auto p-0' : 'w-full px-3 py-2'}
          `}>
            <Plus size={15} strokeWidth={1.5} />
            {!isCollapsed && '新任务'}
          </button>
        </div>

        {/* Global nav */}
        <div className="px-2 space-y-px">
          {globalNavItems.map((item, i) => (
            <button key={i} className={`
              w-full flex items-center gap-2.5 rounded-md text-sm text-stone-600 hover:text-stone-900 hover:bg-stone-100 transition-colors
              ${isCollapsed ? 'justify-center p-2' : 'px-3 py-2'}
            `}>
              <item.icon size={15} strokeWidth={1.5} />
              {!isCollapsed && <span>{item.label}</span>}
            </button>
          ))}
        </div>

        {/* Divider */}
        {!isCollapsed && <div className="mx-3 my-2 h-px bg-stone-200" />}

        {/* Plans list */}
        <div className="px-2">
          {!isCollapsed && (
            <p className="px-3 py-1.5 text-xs font-medium text-stone-400 uppercase tracking-wider">我的计划</p>
          )}
          <div className="space-y-px">
            {plans.map(plan => {
              const isActive = activePlanId === plan.id;
              if (isCollapsed) {
                return (
                  <button
                    key={plan.id}
                    onClick={() => onSelectPlan(plan.id)}
                    className={`w-8 h-8 mx-auto flex items-center justify-center rounded-md transition-colors text-base relative
                      ${isActive ? 'bg-stone-100' : 'hover:bg-stone-100'}`}
                  >
                    <span>{plan.icon}</span>
                    {plan.state && plan.state !== AgentState.IDLE && (
                      <span className="absolute top-1 right-1 w-1.5 h-1.5 rounded-full bg-stone-900" />
                    )}
                  </button>
                );
              }
              return (
                <button
                  key={plan.id}
                  onClick={() => onSelectPlan(plan.id)}
                  className={`
                    w-full text-left px-3 py-2.5 rounded-md transition-colors group
                    ${isActive ? 'bg-stone-100' : 'hover:bg-stone-100/70'}
                  `}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className={`text-sm font-medium truncate ${isActive ? 'text-stone-900' : 'text-stone-700'}`}>
                      {plan.name}
                    </span>
                    <StateIndicator state={plan.state || AgentState.IDLE} />
                  </div>
                  {plan.subtitle && (
                    <div className="text-[11px] mt-0.5 leading-snug">
                      <ParsedSubtitle text={plan.subtitle} />
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* History */}
        {!isCollapsed && (
          <div className="px-2">
            <div className="mx-1 my-2 h-px bg-stone-200" />
            <p className="px-3 py-1.5 text-xs font-medium text-stone-400 uppercase tracking-wider">历史对话</p>
            <div className="space-y-px">
              {historyItems.map((item, i) => (
                <button key={i} className="w-full text-left px-3 py-2 rounded-md text-sm text-stone-500 hover:text-stone-900 hover:bg-stone-100 transition-colors truncate block">
                  {item}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className={`border-t border-stone-200 p-2 shrink-0`}>
        <button className={`w-full flex items-center gap-2.5 rounded-md hover:bg-stone-100 transition-colors p-2 ${isCollapsed ? 'justify-center' : ''}`}>
          <div className="w-7 h-7 rounded-full bg-stone-200 overflow-hidden shrink-0">
            <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Snowtree" alt="User" />
          </div>
          {!isCollapsed && (
            <>
              <div className="flex-1 text-left min-w-0">
                <div className="text-xs font-semibold text-stone-900 truncate">Snowtree</div>
                <div className="text-[11px] text-stone-400 truncate">snowlover@plans.com</div>
              </div>
              <ChevronsUpDown size={13} strokeWidth={1.5} className="text-stone-400 shrink-0" />
            </>
          )}
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
