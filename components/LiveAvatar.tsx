import React from 'react';
import { AgentState } from '../types';

interface LiveAvatarProps {
  state: AgentState;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const LiveAvatar: React.FC<LiveAvatarProps> = ({ state, size = 'md', className = '' }) => {
  const sizeClasses = {
    sm: 'w-6 h-6',
    md: 'w-8 h-8',
    lg: 'w-12 h-12'
  };

  // Base container styles
  const getContainerStyles = () => {
    switch (state) {
      case AgentState.THINKING:
        return 'bg-stone-900 border-stone-800 shadow-md';
      case AgentState.BLOCKED:
        return 'bg-orange-100 border-orange-200';
      case AgentState.WAITING:
      case AgentState.IDLE:
      default:
        return 'bg-stone-100 border-stone-200 hover:bg-stone-200';
    }
  };

  // Eye color styles
  const getEyeColor = () => {
    switch (state) {
      case AgentState.THINKING:
        return 'bg-stone-50'; // White eyes on dark background
      case AgentState.BLOCKED:
        return 'bg-orange-500';
      default:
        return 'bg-stone-800';
    }
  };

  return (
    <div 
      className={`
        relative rounded-xl border flex items-center justify-center overflow-hidden transition-all duration-500
        ${sizeClasses[size]} 
        ${getContainerStyles()}
        ${className}
      `}
    >
        {/* Face Container */}
        <div className={`
           flex gap-[4px] items-center justify-center transition-transform duration-500
           ${state === AgentState.THINKING ? 'animate-scan' : ''}
           ${state === AgentState.BLOCKED ? 'animate-wiggle' : ''}
        `}>
            {/* Left Eye */}
            <div 
                className={`w-[3px] h-[3px] rounded-full ${getEyeColor()} animate-blink`} 
                style={{ animationDelay: '0.2s' }} 
            />
            {/* Right Eye */}
            <div 
                className={`w-[3px] h-[3px] rounded-full ${getEyeColor()} animate-blink`} 
                style={{ animationDelay: '2s' }} 
            />
        </div>

        {/* Thinking Indicator (Subtle ring for active state) */}
        {state === AgentState.THINKING && (
            <div className="absolute inset-0 border-[2px] border-t-stone-500/30 border-r-transparent border-b-transparent border-l-transparent rounded-full animate-spin-slow"></div>
        )}
    </div>
  );
};

export default LiveAvatar;
