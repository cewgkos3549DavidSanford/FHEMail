import React from 'react';
import { Layout, Card, Empty, Button } from 'antd';
import { FileTextOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';

const { Content } = Layout;

export const Drafts: React.FC = () => {
  const navigate = useNavigate();

  return (
    <Content style={{ padding: 24, minHeight: 'calc(100vh - 64px)' }}>
      <Card>
        <Empty
          image={<FileTextOutlined style={{ fontSize: 64, color: '#d9d9d9' }} />}
          description="No drafts yet"
        >
          <Button type="primary" onClick={() => navigate('/compose')}>
            Compose Email
          </Button>
        </Empty>
      </Card>
    </Content>
  );
};
