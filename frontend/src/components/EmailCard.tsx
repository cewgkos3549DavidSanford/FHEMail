import React from 'react';
import { Card, Space, Typography, Button, Tag, Avatar } from 'antd';
import { 
  UserOutlined, 
  ClockCircleOutlined,
  DeleteOutlined
} from '@ant-design/icons';
import { EmailCardProps } from '../types';

const { Text, Title } = Typography;

export const EmailCard: React.FC<EmailCardProps> = ({
  email,
  onRead,
  onDelete,
  onReply
}) => {
  const formatTime = (timestamp: string) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    
    if (diff < 60000) { // Less than 1 minute
      return 'Just now';
    } else if (diff < 3600000) { // Less than 1 hour
      return `${Math.floor(diff / 60000)}m ago`;
    } else if (diff < 86400000) { // Less than 1 day
      return `${Math.floor(diff / 3600000)}h ago`;
    } else {
      return date.toLocaleDateString();
    }
  };


  const handleCardClick = () => {
    if (!email.isRead) {
      onRead(email.id);
    }
  };

  const handleReply = (e: React.MouseEvent) => {
    e.stopPropagation();
    onReply(email.id);
  };

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    onDelete(email.id);
  };

  return (
    <Card
      hoverable
      className={`email-card ${!email.isRead ? 'unread' : ''}`}
      onClick={handleCardClick}
      style={{
        marginBottom: 16,
        borderLeft: !email.isRead ? '4px solid #1890ff' : '4px solid transparent',
        backgroundColor: !email.isRead ? '#f6ffed' : '#fff'
      }}
      actions={[
        <Button
          key="reply"
          type="text"
          icon={<DeleteOutlined />}
          onClick={handleReply}
        >
          Reply
        </Button>,
        <Button
          key="delete"
          type="text"
          danger
          icon={<DeleteOutlined />}
          onClick={handleDelete}
        >
          Delete
        </Button>
      ]}
    >
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
        <Avatar 
          icon={<UserOutlined />} 
          style={{ 
            backgroundColor: !email.isRead ? '#1890ff' : '#d9d9d9',
            flexShrink: 0
          }} 
        />
        
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'flex-start',
            marginBottom: 8 
          }}>
            <Space>
              <Text strong style={{ fontSize: 16 }}>
                {email.from}
              </Text>
              {!email.isRead && (
                <Tag color="blue">New</Tag>
              )}
            </Space>
            
            <Space>
              <Text type="secondary" style={{ fontSize: 12 }}>
                <ClockCircleOutlined /> {formatTime(email.timestamp)}
              </Text>
            </Space>
          </div>
          
          <Title level={5} style={{ 
            margin: '0 0 8px 0', 
            color: !email.isRead ? '#262626' : '#8c8c8c',
            fontWeight: !email.isRead ? 600 : 400
          }}>
            {email.subject}
          </Title>
          
          <Text 
            type="secondary" 
            style={{ 
              fontSize: 14,
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
              lineHeight: 1.4
            }}
          >
            {email.content}
          </Text>
        </div>
      </div>
    </Card>
  );
};
