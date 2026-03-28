import React from 'react';
import { AgentState } from '../types';

interface AgentStatusProps {
  state: AgentState;
  className?: string;
}

const AgentStatus: React.FC<AgentStatusProps> = ({ state, className = '' }) => {
  const getStatusStyles = () => {
    switch (state) {
      case AgentState.WAITING:
        return 'bg-green-500/80 shadow-[0_0_15px_rgba(34,197,94,0.3)] animate-pulse-slow';
      case AgentState.THINKING:
        return 'bg-blue-600 shadow-[0_0_20px_rgba(37,99,235,0.4)] animate-spin-slow rounded-[40%]'; // Slight distortion for rotation effect
      case AgentState.BLOCKED:
        return 'bg-orange-500 shadow-[0_0_15px_rgba(249,115,22,0.4)] animate-wiggle';
      case AgentState.ERROR:
        return 'bg-red-500 shadow-[0_0_15px_rgba(239,68,68,0.4)]';
      case AgentState.IDLE:
      default:
        return 'bg-stone-300 border border-stone-400';
    }
  };

  return (
    <div className={`relative flex items-center justify-center ${className}`}>
        {/* Core Sphere */}
        <div 
            className={`w-3 h-3 rounded-full transition-all duration-500 ease-in-out ${getStatusStyles()}`}
        />
    </div>
  );
};

export default AgentStatus;