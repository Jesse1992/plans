

export type TabType = 'execution' | 'plan' | 'files';

export enum AgentState {
  IDLE = 'IDLE',       // ⚪️ Unactive
  WAITING = 'WAITING', // 🟢 Breathing (Ready)
  THINKING = 'THINKING', // 🔵 Spinning (Working)
  BLOCKED = 'BLOCKED',   // 🟠 Shaking (Needs Input)
  ERROR = 'ERROR'      // 🔴 Error
}

export interface Action {
  id: string;
  label: string;
  type: 'primary' | 'secondary' | 'danger';
  status?: 'idle' | 'loading' | 'completed' | 'disabled';
}

export interface Message {
  id: string;
  role: 'user' | 'agent';
  content: string;
  type?: 'text' | 'card' | 'request'; // request = user input needed
  timestamp: Date;
  meta?: {
    fileName?: string;
    fileType?: string;
    version?: string;
    status?: string;
  };
  actions?: Action[];
}

// NEW: Thread Structure
export type ThreadType = 'qa' | 'task';

export interface Thread {
  id: string;
  type: ThreadType;
  // For 'task' threads, this describes the parent trigger
  trigger?: {
    title: string;
    icon?: string; // Emoji or icon name
    source: string; // e.g., "Daily Monitor", "Schedule Agent"
    timestamp: Date;
  };
  messages: Message[];
  isUnread?: boolean; // For visual divider logic
}

export interface Task {
  id: string;
  title: string;
  status: 'todo' | 'in-progress' | 'done' | 'blocked';
  tag: string;
  assignee?: string; // usually 'Agent'
}

export interface FileAsset {
  id: string;
  name: string;
  type: 'doc' | 'sheet' | 'image' | 'link';
  version: string;
  lastModified: string;
  sprint: string;
  status: 'draft' | 'final';
}

export interface Plan {
  id: string;
  name: string;
  subtitle?: string; // Added for sidebar description
  icon: string; // Keep as fallback
  isActive: boolean;
  state?: AgentState; // Added to drive specific animations
}
