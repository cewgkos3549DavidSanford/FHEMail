import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Layout,
  Card,
  Button,
  Space,
  Typography,
  Avatar,
  message,
  Spin
} from 'antd';
import {
  ArrowLeftOutlined,
  ForwardOutlined,
  DeleteOutlined,
  StarOutlined,
  MoreOutlined
} from '@ant-design/icons';
import { Email } from '../types';
import { mockApi } from '../services/api';

const { Content } = Layout;
const { Title, Text, Paragraph } = Typography;

export const EmailDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [email, setEmail] = useState<Email | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id) {
      loadEmail(id);
    }
  }, [id]);

  const loadEmail = async (emailId: string) => {
    try {
      const emailData = await mockApi.getEmail(emailId);
      setEmail(emailData);
      
      // Mark as read if not already read
      if (!emailData.isRead) {
        await mockApi.markEmailAsRead(emailId);
      }
    } catch (error) {
      message.error('Failed to load email');
      navigate('/inbox');
    } finally {
      setLoading(false);
    }
  };

  const handleReply = () => {
    navigate(`/compose?reply=${id}`);
  };

  const handleForward = () => {
    navigate(`/compose?forward=${id}`);
  };

  const handleDelete = async () => {
    if (!id) return;
    
    try {
      await mockApi.deleteEmail(id);
      message.success('Email deleted');
      navigate('/inbox');
    } catch (error) {
      message.error('Failed to delete email');
    }
  };

  const formatTime = (timestamp: string) => {
    const date = new Date(timestamp);
    return date.toLocaleString();
  };

  if (loading) {
    return (
      <Content style={{ padding: 24, textAlign: 'center' }}>
        <Spin size="large" />
      </Content>
    );
  }

  if (!email) {
    return (
      <Content style={{ padding: 24 }}>
        <Card>
          <div style={{ textAlign: 'center' }}>
            <Title level={4}>Email not found</Title>
            <Button type="primary" onClick={() => navigate('/inbox')}>
              Back to Inbox
            </Button>
          </div>
        </Card>
      </Content>
    );
  }

  return (
    <Content style={{ padding: 24, minHeight: 'calc(100vh - 64px)' }}>
      <div style={{ maxWidth: 800, margin: '0 auto' }}>
        <Card className="email-detail">
          <div className="email-detail-header">
            <div style={{ marginBottom: 16 }}>
              <Button
                icon={<ArrowLeftOutlined />}
                onClick={() => navigate('/inbox')}
                style={{ marginBottom: 16 }}
              >
                Back to Inbox
              </Button>
            </div>

            <div className="email-detail-meta">
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <Avatar 
                  icon={<StarOutlined />} 
                  style={{ backgroundColor: '#1890ff' }} 
                />
                <div>
                  <div className="email-detail-sender">{email.from}</div>
                  <Text type="secondary">to {email.to}</Text>
                </div>
              </div>
              <div className="email-detail-time">
                {formatTime(email.timestamp)}
              </div>
            </div>

            <div className="email-detail-subject">
              {email.subject}
            </div>

            <Space>
              <Button
                type="primary"
                icon={<StarOutlined />}
                onClick={handleReply}
              >
                Reply
              </Button>
              <Button
                icon={<ForwardOutlined />}
                onClick={handleForward}
              >
                Forward
              </Button>
              <Button
                danger
                icon={<DeleteOutlined />}
                onClick={handleDelete}
              >
                Delete
              </Button>
              <Button icon={<StarOutlined />}>
                Star
              </Button>
              <Button icon={<MoreOutlined />}>
                More
              </Button>
            </Space>
          </div>

          <div className="email-detail-content">
            <Paragraph style={{ whiteSpace: 'pre-wrap', margin: 0 }}>
              {email.content}
            </Paragraph>
          </div>
        </Card>
      </div>
    </Content>
  );
};
