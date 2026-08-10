import React, { useState } from 'react';

interface FileItem {
  id: string;
  file: File;
  previewUrl?: string; // 用于图片预览
  name: string;
}

interface HistoryItem {
  id: string;
  title: string;
  content: string;
  timestamp: Date;
}

interface SidebarProps {
  onCollapse?: () => void;
  isCollapsed?: boolean;
  onHistoryItemClick?: (item: HistoryItem) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ onCollapse, isCollapsed, onHistoryItemClick }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [theme, setTheme] = useState('');
  const [content, setContent] = useState('');
  const [files, setFiles] = useState<FileItem[]>([]);
  const [historyItems, setHistoryItems] = useState<HistoryItem[]>([
    { id: '1', title: '项目计划书', content: '这是一个项目计划书的内容...', timestamp: new Date(Date.now() - 86400000) },
    { id: '2', title: '会议纪要', content: '这是会议纪要的内容...', timestamp: new Date(Date.now() - 172800000) },
    { id: '3', title: '需求文档', content: '这是需求文档的内容...', timestamp: new Date() },
  ]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files) return;
    
    const newFiles: FileItem[] = [];
    for (let i = 0; i < e.target.files.length; i++) {
      const file = e.target.files[i];
      const fileItem: FileItem = {
        id: Date.now().toString() + i,
        file: file,
        name: file.name,
      };
      
      // 为图片生成预览URL
      if (file.type.startsWith('image/')) {
        fileItem.previewUrl = URL.createObjectURL(file);
      }
      
      newFiles.push(fileItem);
    }
    
    setFiles(prev => [...prev, ...newFiles]);
  };

  const removeFile = (id: string) => {
    setFiles(prev => {
      const fileToRemove = prev.find(f => f.id === id);
      // 释放预览URL资源
      if (fileToRemove && fileToRemove.previewUrl) {
        URL.revokeObjectURL(fileToRemove.previewUrl);
      }
      return prev.filter(f => f.id !== id);
    });
  };

  const handleSave = () => {
    // 这里可以处理保存逻辑
    if (theme.trim()) {
      const newItem: HistoryItem = {
        id: Date.now().toString(),
        title: theme,
        content: content,
        timestamp: new Date(),
      };
      setHistoryItems(prev => [newItem, ...prev]); // 新项目添加到顶部
    }
    
    // 重置表单
    setTheme('');
    setContent('');
    setFiles([]);
    
    // 关闭弹窗
    setIsModalOpen(false);
  };

  const handleCancel = () => {
    // 清理预览URL
    files.forEach(file => {
      if (file.previewUrl) {
        URL.revokeObjectURL(file.previewUrl);
      }
    });
    
    // 重置表单
    setTheme('');
    setContent('');
    setFiles([]);
    
    setIsModalOpen(false);
  };

  const handleHistoryItemClick = (item: HistoryItem) => {
    // 传递历史记录项给父组件
    if (onHistoryItemClick) {
      onHistoryItemClick(item);
    }
  };

  if (isCollapsed) {
    // 折叠状态下的侧边栏，仅显示一个窄条和展开按钮
    return (
      <div className="w-12 bg-gray-800 text-white h-full flex flex-col">
        <div className="p-2 border-b border-gray-700 flex justify-center">
          <button 
            onClick={onCollapse}
            className="text-gray-300 hover:text-white focus:outline-none transform rotate-180"
            title="展开侧边栏"
          >
            ▶
          </button>
        </div>
        <div className="flex-1 flex items-center justify-center">
          <button 
            onClick={onCollapse}
            className="text-gray-400 hover:text-white focus:outline-none transform -rotate-90"
            title="展开侧边栏"
          >
            ▶
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="w-64 bg-gray-800 text-white h-full flex flex-col">
      {/* 侧边栏头部，包含折叠按钮和标题 */}
      <div className="p-4 border-b border-gray-700 flex justify-between items-center">
        <h2 className="text-xl font-bold">侧边栏</h2>
        <button 
          onClick={onCollapse}
          className="text-gray-300 hover:text-white focus:outline-none transform rotate-180"
          title="收起侧边栏"
        >
          ▶
        </button>
      </div>

      {/* 新建按钮 */}
      <div className="p-4 border-b border-gray-700">
        <button 
          onClick={() => setIsModalOpen(true)}
          className="w-full py-2 px-4 bg-blue-600 hover:bg-blue-700 rounded-md transition-colors"
        >
          新建
        </button>
      </div>

      {/* 历史记录列表 */}
      <div className="flex-1 p-4 overflow-y-auto">
        <h3 className="text-lg font-semibold mb-3">历史记录</h3>
        {historyItems.length > 0 ? (
          <ul className="space-y-2">
            {historyItems.map((item) => (
              <li 
                key={item.id}
                onClick={() => handleHistoryItemClick(item)}
                className="p-2 rounded hover:bg-gray-700 cursor-pointer truncate"
                title={item.title}
              >
                <div className="font-medium truncate">{item.title}</div>
                <div className="text-xs text-gray-400">
                  {item.timestamp.toLocaleDateString()}
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <div className="text-gray-400 italic">暂无历史记录</div>
        )}
      </div>

      {/* 新建窗口模态框 */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white text-gray-800 rounded-lg w-96 max-w-[90vw] max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <h3 className="text-xl font-bold mb-4">新建项目</h3>
              
              {/* 主题输入 */}
              <div className="mb-4">
                <label className="block text-sm font-medium mb-1">主题</label>
                <input
                  type="text"
                  value={theme}
                  onChange={(e) => setTheme(e.target.value)}
                  className="w-full p-2 border border-gray-300 rounded-md"
                  placeholder="请输入主题"
                />
              </div>
              
              {/* 内容输入 */}
              <div className="mb-4">
                <label className="block text-sm font-medium mb-1">内容</label>
                <textarea
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  className="w-full p-2 border border-gray-300 rounded-md h-24 resize-none"
                  placeholder="请输入内容"
                />
              </div>
              
              {/* 文件上传 */}
              <div className="mb-4">
                <label className="block text-sm font-medium mb-1">上传文件</label>
                <div className="border border-dashed border-gray-300 rounded-md p-4">
                  <input
                    type="file"
                    multiple
                    onChange={handleFileChange}
                    className="hidden"
                    id="file-upload"
                  />
                  <label
                    htmlFor="file-upload"
                    className="cursor-pointer block text-center py-2 px-4 bg-gray-100 hover:bg-gray-200 rounded-md transition-colors"
                  >
                    选择文件（支持图片和文件）
                  </label>
                  
                  {/* 已选文件列表 */}
                  {files.length > 0 && (
                    <div className="mt-2">
                      <p className="text-sm font-medium mb-1">已选择的文件:</p>
                      <ul className="space-y-2 max-h-40 overflow-y-auto">
                        {files.map((fileItem) => (
                          <li key={fileItem.id} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                            {fileItem.previewUrl ? (
                              <div className="flex items-center space-x-2">
                                <img 
                                  src={fileItem.previewUrl} 
                                  alt={fileItem.name} 
                                  className="w-10 h-10 object-cover rounded" 
                                />
                                <span className="truncate max-w-[120px]">{fileItem.name}</span>
                              </div>
                            ) : (
                              <span className="truncate max-w-[160px]">{fileItem.name}</span>
                            )}
                            <button
                              onClick={() => removeFile(fileItem.id)}
                              className="text-red-500 hover:text-red-700"
                            >
                              删除
                            </button>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
              
              {/* 按钮组 */}
              <div className="flex justify-end space-x-3 mt-6">
                <button
                  onClick={handleCancel}
                  className="py-2 px-4 border border-gray-300 rounded-md hover:bg-gray-100 transition-colors"
                >
                  取消
                </button>
                <button
                  onClick={handleSave}
                  className="py-2 px-4 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
                >
                  保存
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Sidebar;