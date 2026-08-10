import React, { useState } from 'react';
import Sidebar from './componets/sidebar';
import Search from './search';

interface HistoryItem {
  id: string;
  title: string;
  content: string;
  timestamp: Date;
}

const Index: React.FC = () => {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [selectedHistoryItem, setSelectedHistoryItem] = useState<HistoryItem | null>(null);

  const toggleSidebar = () => {
    setIsSidebarCollapsed(!isSidebarCollapsed);
  };

  const handleHistoryItemClick = (item: HistoryItem) => {
    setSelectedHistoryItem(item);
  };

  return (
    <div style={{ display: 'flex', height: '100vh' }}>
      <Sidebar 
        isCollapsed={isSidebarCollapsed} 
        onCollapse={toggleSidebar} 
        onHistoryItemClick={handleHistoryItemClick}
      />

      {/* 当侧边栏收起时，搜索区域占满整个屏幕 */}
      <div 
        style={{ 
          flex: 1, 
          overflow: 'auto', 
          padding: '20px',
          width: isSidebarCollapsed ? 'calc(100% - 48px)' : 'calc(100% - 256px)', // 48px 是收起时侧边栏的宽度
          transition: 'width 0.2s ease' // 添加过渡动画
        }}
      >
        <Search selectedItem={selectedHistoryItem} />
      </div>
    </div>
  );
};

export default Index;