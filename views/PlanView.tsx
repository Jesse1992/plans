import React, { useState } from 'react';
import {
  Plus,
  ChevronLeft,
  ChevronRight,
  Clock,
  CheckCircle2,
  Circle,
  Target,
  Zap,
  Flag,
  Scale,
  Edit2,
  Sparkles,
} from 'lucide-react';
import { Task } from '../types';

interface CalendarTask extends Task {
  date: string;
  time?: string;
}

const PlanView: React.FC = () => {
  const [currentWeekStart] = useState(new Date('2024-10-21'));

  const weekDays = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(currentWeekStart);
    d.setDate(d.getDate() + i);
    return {
      date: d,
      dayName: d.toLocaleDateString('zh-CN', { weekday: 'short' }),
      dayNum: d.getDate(),
      isoDate: d.toISOString().split('T')[0],
      isToday: d.toISOString().split('T')[0] === '2024-10-23',
    };
  });

  const tasks: CalendarTask[] = [
    { id: '1', title: '自动抓取：本周算力股热点 Top 10', status: 'done', tag: 'Auto', date: '2024-10-21', time: '09:00' },
    { id: '2', title: '选题：光环新网 Q3 财报深度解读', status: 'done', tag: 'Research', date: '2024-10-21', time: '10:30' },
    { id: '3', title: '排期确认：本周 3 份简报发布计划', status: 'done', tag: 'Plan', date: '2024-10-21', time: '14:00' },
    { id: '4', title: '自动生成：中际旭创 800G 出货趋势图', status: 'done', tag: 'Asset', date: '2024-10-22', time: '09:30' },
    { id: '5', title: '撰写：算力股本周操作复盘 v1', status: 'done', tag: 'Draft', date: '2024-10-22', time: '15:00' },
    { id: '6', title: '日报生成：光环新网跌停分析', status: 'in-progress', tag: 'Auto', date: '2024-10-23', time: '08:45' },
    { id: '7', title: '情绪面 vs 基本面判断报告', status: 'in-progress', tag: 'Research', date: '2024-10-23', time: '11:00' },
    { id: '8', title: '发布：中际旭创研报对比摘要', status: 'todo', tag: 'Publish', date: '2024-10-23', time: '18:00' },
    { id: '9', title: '自动生成：光模块供应链图谱', status: 'todo', tag: 'Auto', date: '2024-10-24', time: '09:00' },
    { id: '10', title: '深度：工业富联 AI 服务器收入拆解', status: 'todo', tag: 'Research', date: '2024-10-24', time: '14:00' },
    { id: '11', title: '周报：主力资金净流向汇总', status: 'todo', tag: 'Auto', date: '2024-10-25', time: '10:00' },
    { id: '12', title: '周复盘：标的涨跌与预警触发分析', status: 'todo', tag: 'Review', date: '2024-10-25', time: '16:00' },
    { id: '13', title: '素材：新易盛公告关键词整理', status: 'todo', tag: 'Asset', date: '2024-10-26' },
    { id: '14', title: '下周监控规则更新', status: 'blocked', tag: 'Plan', date: '2024-10-27', time: '20:00' },
  ];

  const tagColors: Record<string, string> = {
    Auto:     'bg-stone-100 text-stone-500 border-stone-200',
    Research: 'bg-stone-100 text-stone-600 border-stone-200',
    Asset:    'bg-stone-100 text-stone-500 border-stone-200',
    Draft:    'bg-stone-100 text-stone-500 border-stone-200',
    Plan:     'bg-stone-100 text-stone-600 border-stone-200',
    Publish:  'bg-stone-900 text-stone-50 border-stone-900',
    Review:   'bg-stone-100 text-stone-500 border-stone-200',
  };

  const getTaskStyle = (status: Task['status']) => {
    switch (status) {
      case 'done':        return 'opacity-50 line-through decoration-stone-300';
      case 'in-progress': return 'ring-1 ring-stone-900/10';
      case 'blocked':     return 'border-amber-200 bg-amber-50/50';
      default:            return '';
    }
  };

  return (
    <div className="flex h-full bg-stone-50 overflow-hidden">

      {/* LEFT: Strategy panel */}
      <div className="w-[280px] shrink-0 border-r border-stone-200 flex flex-col h-full bg-white overflow-y-auto scrollbar-hide">

        {/* North Star */}
        <div className="px-6 py-6 border-b border-stone-200">
          <div className="flex items-center gap-1.5 mb-3">
            <Target size={12} strokeWidth={1.5} className="text-stone-400" />
            <span className="text-[11px] font-semibold text-stone-400 uppercase tracking-wider">North Star</span>
          </div>
          <h2 className="font-serif text-xl text-stone-900 leading-snug">
            构建字节算力全链路跟踪体系，提前捕捉机构调仓信号
          </h2>
          <p className="mt-3 text-xs text-stone-400 leading-relaxed italic font-serif">
            "Information asymmetry is the only sustainable edge."
          </p>
        </div>

        <div className="flex-1 px-6 py-6 space-y-8">

          {/* Live Snapshot */}
          <section>
            <div className="flex items-center gap-1.5 mb-3">
              <Zap size={12} strokeWidth={1.5} className="text-stone-400" />
              <span className="text-[11px] font-semibold text-stone-400 uppercase tracking-wider">本周快照</span>
            </div>
            <div className="rounded-lg border border-stone-200 p-4 text-sm text-stone-700 leading-relaxed space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-xs text-stone-400">本周触发预警</span>
                <span className="text-xs font-semibold text-stone-900 bg-stone-100 px-1.5 py-0.5 rounded">3 次</span>
              </div>
              <p className="text-sm font-medium text-stone-900">光环新网跌停后连续两日小幅反弹，龙虎榜出现游资进场。</p>
              <p className="text-xs text-stone-400">中际旭创三份研报同日看多，机构共识度较高。</p>
              <div className="pt-2 border-t border-stone-100 flex justify-between items-center text-[11px] text-stone-400">
                <span className="flex items-center gap-1"><Sparkles size={10} strokeWidth={1.5} /> Agent 摘要</span>
                <span>1 小时前更新</span>
              </div>
            </div>
          </section>

          {/* Milestones */}
          <section>
            <div className="flex items-center gap-1.5 mb-3">
              <Flag size={12} strokeWidth={1.5} className="text-stone-400" />
              <span className="text-[11px] font-semibold text-stone-400 uppercase tracking-wider">阶段目标</span>
            </div>
            <div className="space-y-2">
              {[
                { label: '完成 5 只标的基础档案建立', done: true },
                { label: '首次触发预警并形成操作记录（11月）', done: false, current: true },
                { label: '积累 30 天跟踪数据，生成首份复盘', done: false },
              ].map((m, i) => (
                <div key={i} className={`flex items-start gap-2.5 p-2 rounded-md ${m.current ? 'bg-stone-50 border border-stone-200' : ''}`}>
                  {m.done
                    ? <CheckCircle2 size={14} strokeWidth={1.5} className="text-stone-400 mt-0.5 shrink-0" />
                    : <Circle size={14} strokeWidth={1.5} className={`mt-0.5 shrink-0 ${m.current ? 'text-stone-700' : 'text-stone-300'}`} />
                  }
                  <span className={`text-sm leading-snug ${m.done ? 'line-through text-stone-400' : m.current ? 'text-stone-800 font-medium' : 'text-stone-500'}`}>
                    {m.label}
                  </span>
                </div>
              ))}
            </div>
          </section>

          {/* Protocol */}
          <section>
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-1.5">
                <Scale size={12} strokeWidth={1.5} className="text-stone-400" />
                <span className="text-[11px] font-semibold text-stone-400 uppercase tracking-wider">执行规则</span>
              </div>
              <button className="p-1 rounded hover:bg-stone-100 text-stone-400 hover:text-stone-600 transition-colors">
                <Edit2 size={12} strokeWidth={1.5} />
              </button>
            </div>
            <div className="rounded-lg border border-stone-200 divide-y divide-stone-100">
              {[
                '单日跌幅 ≥ 5% 触发即时分析简报',
                '研报必须注明机构、目标价、评级',
                '每周五 16:00 生成复盘周报',
              ].map((rule, i) => (
                <div key={i} className="flex gap-2.5 px-3 py-2.5">
                  <span className="text-[11px] font-semibold text-stone-300 mt-px">{i + 1}.</span>
                  <span className="text-xs text-stone-600 leading-relaxed">{rule}</span>
                </div>
              ))}
            </div>
          </section>

        </div>
      </div>

      {/* RIGHT: Weekly calendar */}
      <div className="flex-1 flex flex-col h-full min-w-0">

        {/* Toolbar */}
        <div className="h-14 border-b border-stone-200 bg-white flex items-center justify-between px-6 shrink-0">
          <div className="flex items-center gap-4">
            <h1 className="text-sm font-semibold text-stone-900">Sprint 4 · 内容稳定期</h1>
            <div className="flex items-center rounded-md border border-stone-200 overflow-hidden">
              <button className="p-1.5 hover:bg-stone-50 text-stone-400 hover:text-stone-700 transition-colors border-r border-stone-200">
                <ChevronLeft size={14} strokeWidth={1.5} />
              </button>
              <span className="px-3 text-xs font-medium text-stone-600">10月 21 – 27</span>
              <button className="p-1.5 hover:bg-stone-50 text-stone-400 hover:text-stone-700 transition-colors border-l border-stone-200">
                <ChevronRight size={14} strokeWidth={1.5} />
              </button>
            </div>
          </div>
          <button className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-stone-900 text-stone-50 text-xs font-medium hover:bg-stone-800 transition-colors">
            <Plus size={13} strokeWidth={1.5} /> 添加任务
          </button>
        </div>

        {/* Grid */}
        <div className="flex-1 overflow-auto p-4 scrollbar-hide">
          <div className="grid grid-cols-7 gap-2 min-w-[700px] h-full min-h-[500px]">
            {weekDays.map(day => {
              const dayTasks = tasks.filter(t => t.date === day.isoDate);
              return (
                <div
                  key={day.isoDate}
                  className={`flex flex-col rounded-lg border min-h-[420px] overflow-hidden
                    ${day.isToday ? 'border-stone-900/20 bg-white' : 'border-stone-200 bg-white/60'}
                  `}
                >
                  {/* Column header */}
                  <div className={`px-3 py-2.5 border-b flex items-center justify-between
                    ${day.isToday ? 'border-stone-900/10 bg-stone-900' : 'border-stone-100'}`}>
                    <span className={`text-[11px] font-semibold uppercase tracking-wide
                      ${day.isToday ? 'text-stone-300' : 'text-stone-400'}`}>
                      {day.dayName}
                    </span>
                    <span className={`text-sm font-semibold
                      ${day.isToday ? 'text-stone-50' : 'text-stone-700'}`}>
                      {day.dayNum}
                    </span>
                  </div>

                  {/* Tasks */}
                  <div className="flex-1 p-2 space-y-1.5">
                    {dayTasks.map(task => (
                      <div
                        key={task.id}
                        className={`p-2.5 rounded-md border border-stone-200 bg-white cursor-pointer hover:border-stone-300 transition-colors ${getTaskStyle(task.status)}`}
                      >
                        <p className={`text-xs font-medium leading-snug ${task.status === 'done' ? 'text-stone-400' : 'text-stone-800'}`}>
                          {task.title}
                        </p>
                        <div className="flex items-center justify-between mt-2">
                          <span className={`text-[10px] font-medium px-1.5 py-0.5 rounded border ${tagColors[task.tag] || 'bg-stone-100 text-stone-500 border-stone-200'}`}>
                            {task.tag}
                          </span>
                          {task.time && (
                            <span className={`flex items-center gap-0.5 text-[10px] ${task.status === 'done' ? 'text-stone-300' : 'text-stone-400'}`}>
                              <Clock size={9} strokeWidth={1.5} /> {task.time}
                            </span>
                          )}
                        </div>
                      </div>
                    ))}
                    <button className="w-full mt-1 py-1.5 rounded-md border border-dashed border-stone-200 text-stone-300 hover:text-stone-500 hover:border-stone-300 transition-colors flex items-center justify-center">
                      <Plus size={12} strokeWidth={1.5} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PlanView;
