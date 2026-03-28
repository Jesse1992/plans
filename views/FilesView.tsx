import React, { useState } from 'react';
import {
  Folder,
  FileText,
  Image as ImageIcon,
  Link as LinkIcon,
  MoreHorizontal,
  Search,
  Filter,
  Grid,
  List,
  ChevronRight,
  ChevronDown,
  Download,
  X,
  Check,
  History,
  Plus,
} from 'lucide-react';

interface FileNode {
  id: string;
  name: string;
  type: 'folder' | 'doc' | 'sheet' | 'image' | 'link';
  version?: string;
  lastModified: string;
  status?: 'draft' | 'final';
  size?: string;
  children?: FileNode[];
}

const FilesView: React.FC = () => {
  const fileSystem: FileNode[] = [
    {
      id: 'f1', name: 'Sprint 3 · 机构调仓追踪', type: 'folder', lastModified: '今天',
      children: [
        { id: '11', name: '中际旭创_研报对比_20241210', type: 'doc', version: 'v1 ★', lastModified: '10:23', status: 'draft', size: '48 KB' },
        { id: '12', name: '光环新网跌停复盘', type: 'doc', version: 'v2', lastModified: '09:15', status: 'final', size: '32 KB' },
        { id: '13', name: '算力股监控规则', type: 'sheet', version: 'v2', lastModified: '昨天', status: 'final', size: '12 KB' },
        { id: '14', name: '龙虎榜机构名单', type: 'link', version: '-', lastModified: '昨天', status: 'final' },
      ]
    },
    {
      id: 'f2', name: 'Sprint 2 · 标的档案建立', type: 'folder', lastModified: '10月20日',
      children: [
        { id: '21', name: '光环新网_基础档案', type: 'doc', version: 'v3', lastModified: '10月19日', status: 'final', size: '56 KB' },
        { id: '22', name: '中际旭创_基础档案', type: 'doc', version: 'v2', lastModified: '10月18日', status: 'final', size: '52 KB' },
        { id: '23', name: '供应链图谱', type: 'image', version: 'v1', lastModified: '10月17日', status: 'draft', size: '4.2 MB' },
      ]
    },
    {
      id: 'f3', name: 'Sprint 1 · 计划初始化', type: 'folder', lastModified: '10月12日',
      children: [
        { id: '31', name: '字节算力概念股_标的清单_v1', type: 'sheet', version: 'v1', lastModified: '10月10日', status: 'final', size: '18 KB' },
        { id: '32', name: '监控规则_初始配置', type: 'doc', version: 'v1', lastModified: '10月10日', status: 'final', size: '8 KB' },
      ]
    },
  ];

  const [expandedFolders, setExpandedFolders] = useState<Set<string>>(new Set(['f1']));
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFile, setSelectedFile] = useState<FileNode | null>(null);

  const toggleFolder = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const next = new Set(expandedFolders);
    next.has(id) ? next.delete(id) : next.add(id);
    setExpandedFolders(next);
  };

  const getIcon = (type: FileNode['type'], size = 15) => {
    switch (type) {
      case 'folder': return <Folder size={size} strokeWidth={1.5} className="text-stone-400" />;
      case 'doc':    return <FileText size={size} strokeWidth={1.5} className="text-stone-500" />;
      case 'sheet':  return <span className="text-[10px] font-bold text-emerald-600 border border-emerald-200 bg-emerald-50 px-1 rounded">XLS</span>;
      case 'image':  return <ImageIcon size={size} strokeWidth={1.5} className="text-violet-500" />;
      case 'link':   return <LinkIcon size={size} strokeWidth={1.5} className="text-blue-400" />;
      default:       return <FileText size={size} strokeWidth={1.5} />;
    }
  };

  const renderRows = (nodes: FileNode[], level = 0): React.ReactNode[] => {
    let rows: React.ReactNode[] = [];
    nodes.forEach(node => {
      const isFolder = node.type === 'folder';
      const isExpanded = expandedFolders.has(node.id);
      const isSelected = selectedFile?.id === node.id;

      rows.push(
        <tr
          key={node.id}
          onClick={(e) => isFolder ? toggleFolder(node.id, e) : setSelectedFile(node)}
          className={`border-b border-stone-100 last:border-0 cursor-pointer group transition-colors
            ${isSelected ? 'bg-stone-50' : 'hover:bg-stone-50/70'}`}
        >
          <td className="py-2.5 px-4">
            <div className="flex items-center gap-2" style={{ paddingLeft: `${level * 20}px` }}>
              <div className="w-4 flex justify-center shrink-0">
                {isFolder && (
                  <button className="text-stone-400 hover:text-stone-600 transition-colors">
                    {isExpanded ? <ChevronDown size={13} strokeWidth={1.5} /> : <ChevronRight size={13} strokeWidth={1.5} />}
                  </button>
                )}
              </div>
              <div className={`w-7 h-7 rounded-md flex items-center justify-center shrink-0
                ${isFolder ? 'bg-stone-100' : isSelected ? 'bg-stone-100' : 'bg-stone-50 group-hover:bg-stone-100'} transition-colors`}>
                {getIcon(node.type)}
              </div>
              <span className={`text-sm truncate max-w-[220px] ${isFolder ? 'font-semibold text-stone-700' : 'font-medium text-stone-800'}`}>
                {node.name}
              </span>
            </div>
          </td>
          <td className="py-2.5 px-4 hidden md:table-cell">
            {node.version && (
              <span className={`inline-flex items-center px-1.5 py-0.5 rounded border text-[11px] font-medium
                ${node.status === 'final'
                  ? 'bg-stone-900 text-stone-50 border-stone-900'
                  : 'bg-white text-stone-500 border-stone-200'}`}>
                {node.version}
              </span>
            )}
          </td>
          <td className="py-2.5 px-4 hidden lg:table-cell">
            <span className="text-[11px] font-medium text-stone-400 uppercase tracking-wide">{node.type}</span>
          </td>
          <td className="py-2.5 px-4 text-xs text-stone-400 hidden sm:table-cell">{node.lastModified}</td>
          <td className="py-2.5 px-4">
            <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
              {!isFolder && (
                <button className="p-1.5 rounded-md hover:bg-stone-100 text-stone-400 hover:text-stone-700 transition-colors">
                  <Download size={13} strokeWidth={1.5} />
                </button>
              )}
              <button className="p-1.5 rounded-md hover:bg-stone-100 text-stone-400 hover:text-stone-700 transition-colors">
                <MoreHorizontal size={13} strokeWidth={1.5} />
              </button>
            </div>
          </td>
        </tr>
      );

      if (isFolder && isExpanded && node.children) {
        rows = rows.concat(renderRows(node.children, level + 1));
      }
    });
    return rows;
  };

  const filtered = searchTerm
    ? fileSystem.map(f => ({
        ...f,
        children: f.children?.filter(c => c.name.toLowerCase().includes(searchTerm.toLowerCase()))
      })).filter(f => f.children && f.children.length > 0)
    : fileSystem;

  return (
    <div className="flex h-full bg-stone-50 overflow-hidden">

      {/* LEFT: Stats sidebar */}
      <div className={`bg-white border-r border-stone-200 flex flex-col transition-all duration-300 overflow-y-auto scrollbar-hide
        ${selectedFile ? 'w-0 opacity-0 border-none overflow-hidden' : 'w-64 p-6'}`}>

        <div className="mb-8">
          <p className="text-[11px] font-semibold text-stone-400 uppercase tracking-wider mb-2">数字资产总览</p>
          <h1 className="font-serif text-2xl text-stone-900 leading-tight">Documents<br />& Assets</h1>
          <p className="text-xs text-stone-400 mt-2 leading-relaxed">Agent 持续生产的知识积累，构成你的信息护城河。</p>
        </div>

        <div className="space-y-6">
          {[
            { value: '21', label: '追踪天数' },
            { value: '9', label: '核心文档' },
            { value: '32.4k', label: '字数生成' },
            { value: '6', label: '图表资产' },
          ].map((s, i) => (
            <div key={i} className="group cursor-default">
              <div className="text-3xl font-serif text-stone-900 group-hover:translate-x-1 transition-transform duration-200">{s.value}</div>
              <div className="h-px w-6 bg-stone-300 my-1.5 group-hover:w-10 transition-all duration-200" />
              <div className="text-[11px] font-semibold text-stone-400 uppercase tracking-wider">{s.label}</div>
            </div>
          ))}
        </div>

        <div className="mt-auto pt-8">
          <div className="rounded-lg border border-stone-200 p-4">
            <div className="flex justify-between items-center mb-2">
              <p className="text-xs font-semibold text-stone-600">存储空间</p>
              <p className="text-[11px] text-stone-400">5 GB</p>
            </div>
            <div className="h-1.5 bg-stone-100 rounded-full overflow-hidden">
              <div className="h-full bg-stone-900 rounded-full w-[45%]" />
            </div>
            <p className="text-[11px] text-stone-400 mt-1.5">已使用 2.1 GB</p>
          </div>
        </div>
      </div>

      {/* MAIN: File table */}
      <div className="flex-1 flex flex-col bg-white min-w-0">

        {/* Toolbar */}
        <div className="h-14 border-b border-stone-200 flex items-center gap-3 px-5 shrink-0">
          <div className="relative flex-1 max-w-sm">
            <Search size={14} strokeWidth={1.5} className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" />
            <input
              type="text"
              placeholder="搜索文件..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-8 pr-3 py-1.5 text-sm rounded-md border border-stone-200 bg-stone-50 outline-none focus:border-stone-400 focus:bg-white transition-colors placeholder-stone-400"
            />
          </div>
          <div className="flex items-center gap-2 ml-auto">
            <button className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-stone-200 text-xs font-medium text-stone-600 hover:bg-stone-50 transition-colors">
              <Filter size={12} strokeWidth={1.5} /> 筛选
            </button>
            <div className="flex rounded-md border border-stone-200 overflow-hidden">
              <button className="p-1.5 bg-stone-900 text-stone-50"><List size={14} strokeWidth={1.5} /></button>
              <button className="p-1.5 text-stone-400 hover:bg-stone-50 border-l border-stone-200 transition-colors"><Grid size={14} strokeWidth={1.5} /></button>
            </div>
            <button className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-stone-900 text-stone-50 text-xs font-medium hover:bg-stone-800 transition-colors">
              <Plus size={13} strokeWidth={1.5} /> 上传
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="flex-1 overflow-y-auto scrollbar-hide">
          <table className="w-full text-left border-collapse">
            <thead className="sticky top-0 bg-white z-10 border-b border-stone-200">
              <tr className="text-[11px] font-semibold text-stone-400 uppercase tracking-wider">
                <th className="py-2.5 px-4 w-[42%]">名称</th>
                <th className="py-2.5 px-4 w-[14%] hidden md:table-cell">版本</th>
                <th className="py-2.5 px-4 w-[14%] hidden lg:table-cell">类型</th>
                <th className="py-2.5 px-4 w-[18%] hidden sm:table-cell">修改时间</th>
                <th className="py-2.5 px-4 w-[12%]" />
              </tr>
            </thead>
            <tbody>{renderRows(filtered)}</tbody>
          </table>
        </div>
      </div>

      {/* RIGHT: Preview panel */}
      <div className={`bg-white flex flex-col border-l border-stone-200 transition-all duration-300 ease-in-out z-10
        ${selectedFile ? 'w-[55%]' : 'w-0 opacity-0 overflow-hidden'}`}>

        <div className="h-14 border-b border-stone-200 flex items-center justify-between px-5 shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-7 h-7 rounded-md bg-stone-100 flex items-center justify-center shrink-0">
              {selectedFile && getIcon(selectedFile.type, 14)}
            </div>
            <div className="min-w-0">
              <p className="text-sm font-semibold text-stone-900 truncate max-w-[260px]">{selectedFile?.name}</p>
              <div className="flex items-center gap-2 text-[11px] text-stone-400">
                {selectedFile?.version && <span className="font-medium">{selectedFile.version}</span>}
                <span className="flex items-center gap-0.5"><Check size={10} strokeWidth={1.5} /> 已同步</span>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-1 shrink-0">
            <button className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md border border-stone-200 text-xs font-medium text-stone-600 hover:bg-stone-50 transition-colors">
              <History size={12} strokeWidth={1.5} /> 历史
            </button>
            <button onClick={() => setSelectedFile(null)} className="p-1.5 rounded-md hover:bg-stone-100 text-stone-400 hover:text-stone-700 transition-colors ml-1">
              <X size={15} strokeWidth={1.5} />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-8 bg-stone-50 scrollbar-hide flex justify-center">
          {selectedFile && (
            <div className="bg-white w-full max-w-[680px] border border-stone-200 rounded-lg p-10 text-stone-800">
              {selectedFile.type === 'image' ? (
                <div className="flex flex-col items-center justify-center h-full gap-4">
                  <div className="w-full h-80 bg-stone-50 rounded-lg flex items-center justify-center text-stone-300 border border-dashed border-stone-200">
                    <ImageIcon size={40} strokeWidth={1.5} />
                  </div>
                  <p className="text-sm text-stone-400 italic">{selectedFile.name}</p>
                </div>
              ) : (
                <>
                  <h1 className="font-serif text-2xl font-medium text-stone-900 mb-2">
                    {selectedFile.name.replace(/_/g, ' ')}
                  </h1>
                  <div className="flex items-center gap-3 text-[11px] text-stone-400 pb-5 border-b border-stone-100 mb-6">
                    <span>Agent 生成</span>
                    <span>·</span>
                    <span>{selectedFile.lastModified}</span>
                    {selectedFile.size && <><span>·</span><span>{selectedFile.size}</span></>}
                  </div>
                  <div className="space-y-3">
                    <div className="h-3.5 bg-stone-100 rounded w-3/4" />
                    <div className="h-3.5 bg-stone-100 rounded w-full" />
                    <div className="h-3.5 bg-stone-100 rounded w-5/6" />
                    <div className="h-3.5 bg-stone-100 rounded w-4/5" />
                    <div className="h-3.5 bg-stone-100 rounded w-2/3" />
                  </div>
                  <div className="mt-8 p-5 bg-stone-50 rounded-lg border border-stone-200 text-sm text-stone-500 leading-relaxed italic">
                    "完整内容将在真实环境中渲染。"
                  </div>
                </>
              )}
            </div>
          )}
        </div>
      </div>

    </div>
  );
};

export default FilesView;
