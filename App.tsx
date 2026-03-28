
import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import ExecutionView from './views/ExecutionView';
import PlanView from './views/PlanView';
import FilesView from './views/FilesView';
import { TabType, AgentState } from './types';

function App() {
  const [currentTab, setCurrentTab] = useState<TabType>('execution');
  const [agentState, setAgentState] = useState<AgentState>(AgentState.WAITING);
  const [agentActivity, setAgentActivity] = useState<string>("Ready to help");
  const [isSidebarCollapsed, setSidebarCollapsed] = useState(false);

  // Simulate Agent lifecycle for demo purposes
  useEffect(() => {
    if (currentTab === 'execution') {
        const sequence = [
            { state: AgentState.WAITING, text: "Ready to help", duration: 3000 },
            { state: AgentState.THINKING, text: "Scanning recent docs...", duration: 2000 },
            { state: AgentState.THINKING, text: "Drafting response...", duration: 3000 },
            { state: AgentState.WAITING, text: "Awaiting approval", duration: 4000 },
            { state: AgentState.BLOCKED, text: "Need clarification", duration: 3000 }
        ];

        let currentIndex = 0;

        const interval = setInterval(() => {
            const current = sequence[currentIndex];
            setAgentState(current.state);
            setAgentActivity(current.text);
            
            currentIndex = (currentIndex + 1) % sequence.length;
        }, 3000); // Simple cycle for demo visuals

        return () => clearInterval(interval);
    } else {
        setAgentState(AgentState.IDLE);
        setAgentActivity("Watching updates...");
    }
  }, [currentTab]);

  const renderContent = () => {
    switch (currentTab) {
      case 'execution':
        return <ExecutionView 
            isSidebarCollapsed={isSidebarCollapsed} 
            setSidebarCollapsed={setSidebarCollapsed} 
        />;
      case 'plan':
        return <PlanView />;
      case 'files':
        return <FilesView />;
      default:
        return <ExecutionView 
            isSidebarCollapsed={isSidebarCollapsed} 
            setSidebarCollapsed={setSidebarCollapsed}
        />;
    }
  };

  return (
    <Layout 
      currentTab={currentTab} 
      onSwitchTab={setCurrentTab}
      agentState={agentState}
      agentActivity={agentActivity}
      isSidebarCollapsed={isSidebarCollapsed}
      setSidebarCollapsed={setSidebarCollapsed}
    >
      {renderContent()}
    </Layout>
  );
}

export default App;
