import React from 'react';
import { Layout, Card, Empty, Button } from 'antd';
import { SendOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';

const { Content } = Layout;

export const SentEmails: React.FC = () => {
  const navigate = useNavigate();

  return (
    <Content style={{ padding: 24, minHeight: 'calc(100vh - 64px)' }}>
      <Card>
        <Empty
          image={<SendOutlined style={{ fontSize: 64, color: '#d9d9d9' }} />}
          description="No sent emails yet"
        >
          <Button type="primary" onClick={() => navigate('/compose')}>
            Compose Email
          </Button>
        </Empty>
      </Card>
    </Content>
  );
};
