import React, { useState, useEffect } from 'react';
import {
  Layout,
  Card,
  Form,
  Input,
  Button,
  Space,
  Typography,
  message,
  Select,
  Row,
  Col,
  Divider
} from 'antd';
import {
  SendOutlined,
  SaveOutlined,
  CloseOutlined,
  LockOutlined,
  UserOutlined,
  MailOutlined
} from '@ant-design/icons';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { ComposeEmailForm, Email } from '../types';
import { useWallet } from '../contexts/WalletContext';
import { mockApi } from '../services/api';

const { Content } = Layout;
const { Title, Text } = Typography;
const { TextArea } = Input;
const { Option } = Select;

export const ComposeEmail: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { isConnected } = useWallet();
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [replyToEmail, setReplyToEmail] = useState<Email | null>(null);

  const replyId = searchParams.get('reply');

  useEffect(() => {
    if (!isConnected) {
      message.warning('Please connect your wallet first');
      navigate('/inbox');
      return;
    }

    if (replyId) {
      // Load email to reply to
      loadReplyEmail(replyId);
    }
  }, [isConnected, replyId, navigate]);

  const loadReplyEmail = async (emailId: string) => {
    try {
      const email = await mockApi.getEmail(emailId);
      setReplyToEmail(email);
      
      // Pre-fill form with reply data
      form.setFieldsValue({
        to: email.from,
        subject: `Re: ${email.subject}`,
        content: `\n\n--- Original Message ---\nFrom: ${email.from}\nSubject: ${email.subject}\n\n${email.content}`
      });
    } catch (error) {
      message.error('Failed to load email for reply');
    }
  };

  const handleSend = async (values: ComposeEmailForm) => {
    if (!isConnected) {
      message.error('Please connect your wallet first');
      return;
    }

    setLoading(true);
    try {
      // In a real implementation, this would encrypt the email content
      const encryptedEmail = {
        to: values.to,
        subject: values.subject,
        content: values.content,
        encryptedSubject: `encrypted_${values.subject}`,
        encryptedContent: `encrypted_${values.content}`,
        recipientPublicKey: 'mock_public_key'
      };

      await mockApi.sendEmail(encryptedEmail);
      message.success('Email sent successfully!');
      navigate('/inbox');
    } catch (error) {
      message.error('Failed to send email');
    } finally {
      setLoading(false);
    }
  };

  const handleSaveDraft = async () => {
    const values = form.getFieldsValue();
    if (!values.to || !values.subject || !values.content) {
      message.warning('Please fill in all required fields');
      return;
    }

    setSaving(true);
    try {
      await mockApi.saveDraft(values);
      message.success('Draft saved successfully!');
    } catch (error) {
      message.error('Failed to save draft');
    } finally {
      setSaving(false);
    }
  };

  const handleCancel = () => {
    navigate('/inbox');
  };

  const validateEmail = (_: any, value: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (value && !emailRegex.test(value)) {
      return Promise.reject('Please enter a valid email address');
    }
    return Promise.resolve();
  };

  if (!isConnected) {
    return null;
  }

  return (
    <Content style={{ padding: 24, minHeight: 'calc(100vh - 64px)' }}>
      <div style={{ maxWidth: 800, margin: '0 auto' }}>
        <Card className="compose-container">
          <div className="compose-header">
            <Space>
              <MailOutlined style={{ fontSize: 20, color: '#1890ff' }} />
              <Title level={4} style={{ margin: 0 }}>
                {replyToEmail ? 'Reply to Email' : 'Compose New Email'}
              </Title>
            </Space>
            {replyToEmail && (
              <Text type="secondary" style={{ marginLeft: 16 }}>
                Replying to: {replyToEmail.from}
              </Text>
            )}
          </div>

          <div className="compose-body">
            <Form
              form={form}
              layout="vertical"
              onFinish={handleSend}
              initialValues={{
                priority: 'normal'
              }}
            >
              <Row gutter={16}>
                <Col span={24}>
                  <Form.Item
                    label="To"
                    name="to"
                    rules={[
                      { required: true, message: 'Please enter recipient email' },
                      { validator: validateEmail }
                    ]}
                  >
                    <Input
                      prefix={<UserOutlined />}
                      placeholder="recipient@example.com"
                      size="large"
                    />
                  </Form.Item>
                </Col>
              </Row>

              <Row gutter={16}>
                <Col span={18}>
                  <Form.Item
                    label="Subject"
                    name="subject"
                    rules={[{ required: true, message: 'Please enter email subject' }]}
                  >
                    <Input
                      placeholder="Email subject"
                      size="large"
                    />
                  </Form.Item>
                </Col>
                <Col span={6}>
                  <Form.Item
                    label="Priority"
                    name="priority"
                  >
                    <Select size="large">
                      <Option value="low">Low</Option>
                      <Option value="normal">Normal</Option>
                      <Option value="high">High</Option>
                      <Option value="urgent">Urgent</Option>
                    </Select>
                  </Form.Item>
                </Col>
              </Row>

              <Form.Item
                label="Message"
                name="content"
                rules={[{ required: true, message: 'Please enter email content' }]}
              >
                <TextArea
                  rows={12}
                  placeholder="Type your message here..."
                  style={{ resize: 'none' }}
                />
              </Form.Item>

              <Divider />

              <div style={{ 
                background: '#f6ffed', 
                padding: 16, 
                borderRadius: 8, 
                marginBottom: 16 
              }}>
                <Space>
                  <LockOutlined style={{ color: '#52c41a' }} />
                  <Text type="secondary">
                    This email will be encrypted using Fully Homomorphic Encryption. 
                    Only the recipient can decrypt and read the content.
                  </Text>
                </Space>
              </div>
            </Form>
          </div>

          <div className="compose-actions">
            <Space>
              <Button
                icon={<SaveOutlined />}
                onClick={handleSaveDraft}
                loading={saving}
              >
                Save Draft
              </Button>
              <Button
                icon={<CloseOutlined />}
                onClick={handleCancel}
              >
                Cancel
              </Button>
            </Space>

            <Space>
              <Button
                type="primary"
                icon={<SendOutlined />}
                onClick={() => form.submit()}
                loading={loading}
                size="large"
              >
                Send Email
              </Button>
            </Space>
          </div>
        </Card>
      </div>
    </Content>
  );
};
