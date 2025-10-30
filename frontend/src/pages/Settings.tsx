import React from 'react';
import { Layout, Card, Tabs, Form, Input, Button, Switch, Space, Typography, Divider } from 'antd';
import { UserOutlined, LockOutlined, BellOutlined, SecurityScanOutlined } from '@ant-design/icons';

const { Content } = Layout;
const { Title, Text } = Typography;
const { TabPane } = Tabs;

export const Settings: React.FC = () => {
  const [form] = Form.useForm();

  const handleSave = (values: any) => {
    console.log('Save settings:', values);
  };

  return (
    <Content style={{ padding: 24, minHeight: 'calc(100vh - 64px)' }}>
      <div style={{ maxWidth: 800, margin: '0 auto' }}>
        <Card>
          <Title level={3}>Settings</Title>
          
          <Tabs defaultActiveKey="profile">
            <TabPane tab={<span><UserOutlined />Profile</span>} key="profile">
              <Form
                form={form}
                layout="vertical"
                onFinish={handleSave}
                initialValues={{
                  email: 'user@example.com',
                  name: 'John Doe'
                }}
              >
                <Form.Item
                  label="Display Name"
                  name="name"
                  rules={[{ required: true, message: 'Please enter your name' }]}
                >
                  <Input />
                </Form.Item>
                
                <Form.Item
                  label="Email Address"
                  name="email"
                  rules={[{ required: true, message: 'Please enter your email' }]}
                >
                  <Input disabled />
                </Form.Item>
                
                <Form.Item>
                  <Button type="primary" htmlType="submit">
                    Save Changes
                  </Button>
                </Form.Item>
              </Form>
            </TabPane>

            <TabPane tab={<span><LockOutlined />Encryption</span>} key="encryption">
              <Space direction="vertical" size={16} style={{ width: '100%' }}>
                <div>
                  <Title level={5}>FHE Key Management</Title>
                  <Text type="secondary">
                    Manage your Fully Homomorphic Encryption keys for secure email communication.
                  </Text>
                </div>
                
                <Divider />
                
                <div>
                  <Text strong>Current Key Status: </Text>
                  <Text type="success">Active</Text>
                </div>
                
                <div>
                  <Text strong>Key Generated: </Text>
                  <Text>2024-01-15 10:30:00</Text>
                </div>
                
                <div>
                  <Text strong>Key Strength: </Text>
                  <Text>256-bit</Text>
                </div>
                
                <Space>
                  <Button type="primary">Generate New Key</Button>
                  <Button>Export Key</Button>
                  <Button danger>Delete Key</Button>
                </Space>
              </Space>
            </TabPane>

            <TabPane tab={<span><BellOutlined />Notifications</span>} key="notifications">
              <Space direction="vertical" size={16} style={{ width: '100%' }}>
                <div>
                  <Title level={5}>Email Notifications</Title>
                </div>
                
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <Text strong>New Email Notifications</Text>
                    <br />
                    <Text type="secondary">Get notified when you receive new emails</Text>
                  </div>
                  <Switch defaultChecked />
                </div>
                
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <Text strong>Security Alerts</Text>
                    <br />
                    <Text type="secondary">Get notified about security-related events</Text>
                  </div>
                  <Switch defaultChecked />
                </div>
                
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <Text strong>System Updates</Text>
                    <br />
                    <Text type="secondary">Get notified about system updates and maintenance</Text>
                  </div>
                  <Switch />
                </div>
              </Space>
            </TabPane>

            <TabPane tab={<span><SecurityScanOutlined />Security</span>} key="security">
              <Space direction="vertical" size={16} style={{ width: '100%' }}>
                <div>
                  <Title level={5}>Security Settings</Title>
                </div>
                
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <Text strong>Two-Factor Authentication</Text>
                    <br />
                    <Text type="secondary">Add an extra layer of security to your account</Text>
                  </div>
                  <Button type="primary">Enable 2FA</Button>
                </div>
                
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <Text strong>Session Timeout</Text>
                    <br />
                    <Text type="secondary">Automatically log out after inactivity</Text>
                  </div>
                  <Switch defaultChecked />
                </div>
                
                <Divider />
                
                <div>
                  <Title level={5}>Privacy Settings</Title>
                </div>
                
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <Text strong>Data Encryption</Text>
                    <br />
                    <Text type="secondary">All data is encrypted using FHE technology</Text>
                  </div>
                  <Text type="success">Enabled</Text>
                </div>
                
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <Text strong>Anonymous Mode</Text>
                    <br />
                    <Text type="secondary">Hide your identity when possible</Text>
                  </div>
                  <Switch defaultChecked />
                </div>
              </Space>
            </TabPane>
          </Tabs>
        </Card>
      </div>
    </Content>
  );
};
