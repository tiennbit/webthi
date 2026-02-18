import React, { useState } from 'react';
import { Card, Form, Input, Button, Typography, message } from 'antd';
import { UserOutlined, LockOutlined, SafetyCertificateOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import './ExamLogin.css';

const { Title, Text } = Typography;

const ExamLogin: React.FC = () => {
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const onFinish = async (values: { candidateCode: string; password: string }) => {
        setLoading(true);
        try {
            // Simulate API call
            await new Promise((resolve) => setTimeout(resolve, 1000));

            // Mock validation
            if (values.candidateCode && values.password) {
                message.success('Đăng nhập thành công!');
                navigate('/exam/taking');
            } else {
                message.error('Thông tin đăng nhập không chính xác');
            }
        } catch (error) {
            message.error('Có lỗi xảy ra, vui lòng thử lại');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="exam-login-page">
            <div className="login-background">
                <div className="gradient-overlay"></div>
            </div>

            <Card className="login-card">
                <div className="login-header">
                    <div className="logo-icon">
                        <SafetyCertificateOutlined />
                    </div>
                    <Title level={3}>Đăng nhập Phòng thi</Title>
                    <Text type="secondary">
                        Kỳ thi Đánh giá Năng lực 2024
                    </Text>
                </div>

                <Form
                    name="exam-login"
                    onFinish={onFinish}
                    layout="vertical"
                    size="large"
                    className="login-form"
                >
                    <Form.Item
                        name="candidateCode"
                        label="Số báo danh"
                        rules={[
                            { required: true, message: 'Vui lòng nhập số báo danh!' },
                        ]}
                    >
                        <Input
                            prefix={<UserOutlined />}
                            placeholder="Nhập số báo danh của bạn"
                        />
                    </Form.Item>

                    <Form.Item
                        name="password"
                        label="Mật khẩu"
                        rules={[
                            { required: true, message: 'Vui lòng nhập mật khẩu!' },
                        ]}
                    >
                        <Input.Password
                            prefix={<LockOutlined />}
                            placeholder="Nhập mật khẩu"
                        />
                    </Form.Item>

                    <Form.Item style={{ marginBottom: 0, marginTop: 24 }}>
                        <Button
                            type="primary"
                            htmlType="submit"
                            loading={loading}
                            block
                            className="login-button"
                        >
                            Đăng nhập
                        </Button>
                    </Form.Item>
                </Form>

                <div className="login-footer">
                    <Text type="secondary">
                        Nếu gặp vấn đề, vui lòng liên hệ Giám thị
                    </Text>
                </div>
            </Card>
        </div>
    );
};

export default ExamLogin;
