import React, { useState } from 'react';
import {
  Layout,
  Row,
  Col,
  Card,
  Space,
  Typography,
  Button,
  Input,
  Select,
  Pagination,
  Empty,
  Spin,
  Statistic,
  Tag,
  message
} from 'antd';
import {
  PlusOutlined,
  SearchOutlined,
  MailOutlined,
  InboxOutlined,
  SendOutlined,
  FilterOutlined
} from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { EmailCard } from '../components/EmailCard';
import { mockApi } from '../services/api';
import { useWallet } from '../contexts/WalletContext';

const { Content } = Layout;
const { Title, Text } = Typography;
const { Search } = Input;
const { Option } = Select;

export const EmailInbox: React.FC = () => {
  const navigate = useNavigate();
  const { isConnected } = useWallet();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 10;

  // Mock data for demonstration
  const { data: emailData, isLoading, refetch } = useQuery({
    queryKey: ['emails', searchTerm, filterStatus, currentPage],
    queryFn: () => mockApi.getEmails({ 
      query: searchTerm, 
      status: filterStatus, 
      page: currentPage, 
      pageSize 
    }),
    enabled: isConnected,
  });

  const emails = emailData?.data || [];
  const totalEmails = emailData?.total || 0;

  // Calculate statistics
  const unreadCount = emails.filter((email: any) => !email.isRead).length;
  const totalReceived = emails.length;

  const handleSearch = (value: string) => {
    setSearchTerm(value);
    setCurrentPage(1);
  };

  const handleFilterChange = (value: string) => {
    setFilterStatus(value);
    setCurrentPage(1);
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const handleCompose = () => {
    if (!isConnected) {
      message.warning('Please connect your wallet first');
      return;
    }
    navigate('/compose');
  };

  const handleEmailRead = (emailId: string) => {
    // Mark email as read
    mockApi.markEmailAsRead(emailId);
    refetch();
    message.success('Email marked as read');
  };

  const handleEmailDelete = (emailId: string) => {
    // Delete email
    mockApi.deleteEmail(emailId);
    refetch();
    message.success('Email deleted');
  };

  const handleEmailReply = (emailId: string) => {
    navigate(`/compose?reply=${emailId}`);
  };

  if (!isConnected) {
    return (
      <Content style={{ padding: 24, minHeight: 'calc(100vh - 64px)' }}>
        <Card style={{ textAlign: 'center', padding: 48 }}>
          <Empty
            image={<MailOutlined style={{ fontSize: 64, color: '#d9d9d9' }} />}
            description={
              <Space direction="vertical" size={16}>
                <Title level={4}>Connect Your Wallet</Title>
                <Text type="secondary">
                  Please connect your MetaMask wallet to access your encrypted emails
                </Text>
                <Button type="primary" size="large">
                  Connect Wallet
                </Button>
              </Space>
            }
          />
        </Card>
      </Content>
    );
  }

  return (
    <Content style={{ padding: 24, minHeight: 'calc(100vh - 64px)' }}>
      <Space direction="vertical" size={24} style={{ width: '100%' }}>
        {/* Header Section */}
        <Card
          style={{
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            borderRadius: 16,
            border: 'none',
            overflow: 'hidden',
          }}
        >
          <Row gutter={24} align="middle">
            <Col xs={24} lg={16}>
              <Space direction="vertical" size={16}>
                <Title level={2} style={{ color: '#FFFFFF', margin: 0 }}>
                  FHEMail Inbox
                </Title>
                <Text style={{ color: '#F3F4F6', fontSize: 16 }}>
                  Your privacy-preserving encrypted email system. All emails are encrypted using 
                  Fully Homomorphic Encryption technology.
                </Text>
                <Space size={12}>
                  <Button
                    type="primary"
                    size="large"
                    icon={<PlusOutlined />}
                    onClick={handleCompose}
                    style={{
                      background: '#FFFFFF',
                      color: '#764ba2',
                      border: 'none',
                      height: 44,
                    }}
                  >
                    Compose Email
                  </Button>
                  <Button
                    size="large"
                    ghost
                    style={{
                      color: '#FFFFFF',
                      borderColor: '#FFFFFF',
                      height: 44,
                    }}
                    onClick={() => navigate('/settings')}
                  >
                    Settings
                  </Button>
                </Space>
              </Space>
            </Col>
            <Col xs={24} lg={8}>
              <div style={{ textAlign: 'center' }}>
                <MailOutlined style={{ fontSize: 120, color: '#FFFFFF', opacity: 0.8 }} />
              </div>
            </Col>
          </Row>
        </Card>

        {/* Statistics */}
        <Row gutter={16}>
          <Col xs={24} sm={12} lg={6}>
            <Card>
              <Statistic
                title="Total Emails"
                value={totalEmails}
                prefix={<InboxOutlined />}
                valueStyle={{ color: '#2563EB' }}
              />
            </Card>
          </Col>
          <Col xs={24} sm={12} lg={6}>
            <Card>
              <Statistic
                title="Unread"
                value={unreadCount}
                prefix={<MailOutlined />}
                valueStyle={{ color: '#f5222d' }}
              />
            </Card>
          </Col>
          <Col xs={24} sm={12} lg={6}>
            <Card>
              <Statistic
                title="Received"
                value={totalReceived}
                prefix={<InboxOutlined />}
                valueStyle={{ color: '#10B981' }}
              />
            </Card>
          </Col>
          <Col xs={24} sm={12} lg={6}>
            <Card>
              <Statistic
                title="Sent"
                value={0}
                prefix={<SendOutlined />}
                valueStyle={{ color: '#F59E0B' }}
              />
            </Card>
          </Col>
        </Row>

        {/* Search and Filter */}
        <Card>
          <Row gutter={16} align="middle">
            <Col xs={24} sm={12} md={8}>
              <Search
                placeholder="Search emails..."
                allowClear
                onSearch={handleSearch}
                style={{ width: '100%' }}
                prefix={<SearchOutlined />}
              />
            </Col>
            <Col xs={24} sm={12} md={6}>
              <Select
                value={filterStatus}
                onChange={handleFilterChange}
                style={{ width: '100%' }}
                prefix={<FilterOutlined />}
              >
                <Option value="all">All Emails</Option>
                <Option value="unread">Unread</Option>
                <Option value="read">Read</Option>
                <Option value="important">Important</Option>
              </Select>
            </Col>
            <Col xs={24} sm={24} md={10}>
              <Space>
                <Text type="secondary">Privacy Protection:</Text>
                <Tag color="green">End-to-End Encryption</Tag>
                <Tag color="blue">Homomorphic Search</Tag>
                <Tag color="purple">Zero-Knowledge Proof</Tag>
              </Space>
            </Col>
          </Row>
        </Card>

        {/* Email List */}
        <div>
          <div style={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center',
            marginBottom: 16,
          }}>
            <Title level={3} style={{ margin: 0 }}>
              Inbox
            </Title>
            <Text type="secondary">
              {totalEmails} emails total
            </Text>
          </div>

          {isLoading ? (
            <div style={{ textAlign: 'center', padding: '50px 0' }}>
              <Spin size="large" />
            </div>
          ) : emails && emails.length > 0 ? (
            <>
              <div className="email-list">
                {emails.map((email: any) => (
                  <EmailCard
                    key={email.id}
                    email={email}
                    onRead={handleEmailRead}
                    onDelete={handleEmailDelete}
                    onReply={handleEmailReply}
                  />
                ))}
              </div>
              
              {/* Pagination */}
              <div style={{ textAlign: 'center', marginTop: 24 }}>
                <Pagination
                  current={currentPage}
                  total={totalEmails}
                  pageSize={pageSize}
                  onChange={handlePageChange}
                  showSizeChanger={false}
                  showQuickJumper
                />
              </div>
            </>
          ) : (
            <Card>
              <Empty
                description="No emails found"
                image={Empty.PRESENTED_IMAGE_SIMPLE}
              >
                <Button type="primary" onClick={handleCompose}>
                  Compose First Email
                </Button>
              </Empty>
            </Card>
          )}
        </div>
      </Space>
    </Content>
  );
};
