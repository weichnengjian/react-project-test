import React, { useState } from 'react';
import { Input, Button, Card, List, Empty, Row, Col, Typography } from 'antd';
import { SearchOutlined } from '@ant-design/icons';

const { Title, Paragraph } = Typography;

interface SearchResult {
  id: number;
  title: string;
  description: string;
}

interface HistoryItem {
  id: string;
  title: string;
  content: string;
  timestamp: Date;
}

interface SearchProps {
  selectedItem?: HistoryItem | null;
}

const Search: React.FC<SearchProps> = ({ selectedItem }) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResult[]>([]);
  const [loading, setLoading] = useState(false);

  // 模拟搜索功能
  const handleSearch = (searchQuery: string) => {
    setLoading(true);
    
    // 模拟 API 请求延迟
    setTimeout(() => {
      if (searchQuery.trim() === '') {
        setResults([]);
      } else {
        // 模拟数据，实际应用中应替换为真实的搜索API调用
        const mockResults: SearchResult[] = searchQuery.length > 2 ? [
          { id: 1, title: `结果包含 "${searchQuery}"`, description: '这是第一个搜索结果' },
          { id: 2, title: `另一个 "${searchQuery}" 相关结果`, description: '这是第二个搜索结果' },
          { id: 3, title: `"${searchQuery}" 的相关内容`, description: '这是第三个搜索结果' },
          { id: 4, title: `"${searchQuery}" 的相关内容`, description: '这是第四个搜索结果' },
        ] : [];
        
        setResults(mockResults);
      }
      setLoading(false);
    }, 500);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setQuery(value);
  };

  const handleButtonClick = () => {
    handleSearch(query);
  };

  const handlePressEnter = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSearch(query);
    }
  };

  // 如果有选中的历史项目，则显示该项目的详细内容
  if (selectedItem) {
    return (
      <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
        <Card style={{ marginBottom: '20px' }}>
          <Title level={3}>{selectedItem.title}</Title>
          <Paragraph type="secondary">
            保存时间: {selectedItem.timestamp.toLocaleString()}
          </Paragraph>
          <Paragraph>
            {selectedItem.content}
          </Paragraph>
        </Card>
      </div>
    );
  }

  return (
    <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
      <Card 
        style={{ marginBottom: '20px' }} 
        styles={{ body: { padding: '20px' } }}
      >
        <Row gutter={12} align="middle">
          <Col flex="auto">
            <Input
              size="large"
              placeholder="请输入搜索关键词..."
              value={query}
              onChange={handleInputChange}
              onPressEnter={handlePressEnter}
              suffix={<SearchOutlined />}
            />
          </Col>
          <Col flex="none">
            <Button 
              type="primary" 
              size="large" 
              loading={loading}
              onClick={handleButtonClick}
            >
              搜索
            </Button>
          </Col>
        </Row>
      </Card>

      <Card>
        <List
          header={
            <div style={{ fontWeight: 'bold', fontSize: '16px' }}>
              搜索结果 ({results.length})
            </div>
          }
          itemLayout="vertical"
          size="small"
          pagination={{
            pageSize: 5,
            hideOnSinglePage: true,
          }}
          dataSource={results}
          renderItem={(item) => (
            <List.Item
              key={item.id}
              actions={[
                <Button type="link" size="small" key={`view-${item.id}`}>
                  查看详情
                </Button>,
              ]}
            >
              <List.Item.Meta
                title={<a href="#" style={{ color: '#1890ff' }}>{item.title}</a>}
                description={item.description}
              />
            </List.Item>
          )}
          locale={{
            emptyText: (
              <Empty
                image={Empty.PRESENTED_IMAGE_SIMPLE}
                description={
                  <span>
                    {query ? `没有找到与 "${query}" 相关的结果` : '请输入关键词开始搜索'}
                  </span>
                }
              >
                {query && (
                  <Button 
                    type="primary" 
                    onClick={() => setQuery('')}
                  >
                    清空搜索
                  </Button>
                )}
              </Empty>
            )
          }}
          loading={loading}
        />
      </Card>
    </div>
  );
};

export default Search;