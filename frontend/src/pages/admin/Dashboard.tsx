import React from 'react';
import { Row, Col, Card, Statistic, Typography, Table, Tag, Progress, Space } from 'antd';
import {
    UserOutlined,
    FileTextOutlined,
    FormOutlined,
    BarChartOutlined,
    ArrowUpOutlined,
    ClockCircleOutlined,
    CheckCircleOutlined,
    TeamOutlined,
} from '@ant-design/icons';
import './Dashboard.css';

const { Title, Text } = Typography;

const recentExams = [
    {
        key: '1',
        name: 'Đề thi ĐGNL - Toán học Đợt 1',
        date: '15/03/2024',
        candidates: 520,
        status: 'COMPLETED',
    },
    {
        key: '2',
        name: 'Đề thi ĐGNL - Ngữ văn Đợt 1',
        date: '15/03/2024',
        candidates: 480,
        status: 'COMPLETED',
    },
    {
        key: '3',
        name: 'Đề thi ĐGNL - Tiếng Anh Đợt 2',
        date: '22/03/2024',
        candidates: 350,
        status: 'IN_PROGRESS',
    },
    {
        key: '4',
        name: 'Đề thi thử - Toán học',
        date: '25/03/2024',
        candidates: 0,
        status: 'SCHEDULED',
    },
];

const statusMap: Record<string, { color: string; text: string }> = {
    COMPLETED: { color: 'green', text: 'Đã kết thúc' },
    IN_PROGRESS: { color: 'blue', text: 'Đang diễn ra' },
    SCHEDULED: { color: 'orange', text: 'Sắp diễn ra' },
};

const topSchools = [
    { key: '1', school: 'THPT Lê Hồng Phong', province: 'TP.HCM', candidates: 120, avgScore: 85 },
    { key: '2', school: 'THPT Chuyên Lê Quý Đôn', province: 'Đà Nẵng', candidates: 95, avgScore: 82 },
    { key: '3', school: 'THPT Chuyên Hà Nội - Amsterdam', province: 'Hà Nội', candidates: 88, avgScore: 80 },
    { key: '4', school: 'THPT Nguyễn Thị Minh Khai', province: 'TP.HCM', candidates: 75, avgScore: 78 },
    { key: '5', school: 'THPT Marie Curie', province: 'TP.HCM', candidates: 65, avgScore: 76 },
];

const Dashboard: React.FC = () => {
    return (
        <div className="dashboard-page">
            <div className="page-header">
                <Title level={3} style={{ margin: 0 }}>Tổng quan hệ thống</Title>
                <Text type="secondary">Cập nhật lần cuối: 09/02/2024 16:00</Text>
            </div>

            {/* Stats Cards */}
            <Row gutter={[20, 20]} className="stats-row">
                <Col xs={24} sm={12} lg={6}>
                    <Card className="stat-card stat-primary">
                        <Statistic
                            title="Tổng thí sinh"
                            value={24850}
                            prefix={<TeamOutlined />}
                            suffix={<span className="stat-change up"><ArrowUpOutlined /> 12%</span>}
                        />
                    </Card>
                </Col>
                <Col xs={24} sm={12} lg={6}>
                    <Card className="stat-card stat-success">
                        <Statistic
                            title="Câu hỏi trong ngân hàng"
                            value={3240}
                            prefix={<FormOutlined />}
                        />
                    </Card>
                </Col>
                <Col xs={24} sm={12} lg={6}>
                    <Card className="stat-card stat-warning">
                        <Statistic
                            title="Đề thi đã tạo"
                            value={156}
                            prefix={<FileTextOutlined />}
                        />
                    </Card>
                </Col>
                <Col xs={24} sm={12} lg={6}>
                    <Card className="stat-card stat-info">
                        <Statistic
                            title="Kíp thi đã tổ chức"
                            value={42}
                            prefix={<ClockCircleOutlined />}
                        />
                    </Card>
                </Col>
            </Row>

            <Row gutter={[20, 20]}>
                {/* Recent Exams */}
                <Col xs={24} lg={14}>
                    <Card title="Kỳ thi gần đây" className="dashboard-card">
                        <Table
                            dataSource={recentExams}
                            pagination={false}
                            size="small"
                            columns={[
                                {
                                    title: 'Tên kỳ thi',
                                    dataIndex: 'name',
                                    key: 'name',
                                    render: (text: string) => <Text strong>{text}</Text>,
                                },
                                {
                                    title: 'Ngày thi',
                                    dataIndex: 'date',
                                    key: 'date',
                                    width: 110,
                                },
                                {
                                    title: 'Thí sinh',
                                    dataIndex: 'candidates',
                                    key: 'candidates',
                                    width: 90,
                                    align: 'center' as const,
                                },
                                {
                                    title: 'Trạng thái',
                                    dataIndex: 'status',
                                    key: 'status',
                                    width: 130,
                                    render: (status: string) => (
                                        <Tag color={statusMap[status].color}>{statusMap[status].text}</Tag>
                                    ),
                                },
                            ]}
                        />
                    </Card>
                </Col>

                {/* Quick Stats */}
                <Col xs={24} lg={10}>
                    <Card title="Phân bố câu hỏi theo độ khó" className="dashboard-card">
                        <div className="difficulty-stats">
                            <div className="difficulty-item">
                                <div className="difficulty-label">
                                    <span>Dễ</span>
                                    <span>1,200 câu</span>
                                </div>
                                <Progress percent={37} strokeColor="#52c41a" />
                            </div>
                            <div className="difficulty-item">
                                <div className="difficulty-label">
                                    <span>Trung bình</span>
                                    <span>1,540 câu</span>
                                </div>
                                <Progress percent={47} strokeColor="#faad14" />
                            </div>
                            <div className="difficulty-item">
                                <div className="difficulty-label">
                                    <span>Khó</span>
                                    <span>500 câu</span>
                                </div>
                                <Progress percent={16} strokeColor="#ff4d4f" />
                            </div>
                        </div>
                    </Card>

                    <Card title="Trạng thái hệ thống" className="dashboard-card" style={{ marginTop: 20 }}>
                        <Space direction="vertical" style={{ width: '100%' }}>
                            <div className="system-status-item">
                                <CheckCircleOutlined style={{ color: '#52c41a', fontSize: 18 }} />
                                <Text>Hệ thống hoạt động bình thường</Text>
                            </div>
                            <div className="system-status-item">
                                <CheckCircleOutlined style={{ color: '#52c41a', fontSize: 18 }} />
                                <Text>Database: Kết nối ổn định</Text>
                            </div>
                            <div className="system-status-item">
                                <CheckCircleOutlined style={{ color: '#52c41a', fontSize: 18 }} />
                                <Text>Server: CPU 23% | RAM 45%</Text>
                            </div>
                        </Space>
                    </Card>
                </Col>
            </Row>

            {/* Top Schools */}
            <Row gutter={[20, 20]} style={{ marginTop: 20 }}>
                <Col span={24}>
                    <Card title="Top trường có nhiều thí sinh đăng ký" className="dashboard-card">
                        <Table
                            dataSource={topSchools}
                            pagination={false}
                            size="small"
                            columns={[
                                { title: 'STT', key: 'index', width: 60, align: 'center' as const, render: (_: any, __: any, i: number) => i + 1 },
                                { title: 'Trường', dataIndex: 'school', key: 'school', render: (t: string) => <Text strong>{t}</Text> },
                                { title: 'Tỉnh/TP', dataIndex: 'province', key: 'province', width: 120 },
                                { title: 'Số thí sinh', dataIndex: 'candidates', key: 'candidates', width: 100, align: 'center' as const },
                                {
                                    title: 'Điểm trung bình',
                                    dataIndex: 'avgScore',
                                    key: 'avgScore',
                                    width: 150,
                                    render: (score: number) => (
                                        <Progress percent={score} size="small" strokeColor={score >= 80 ? '#52c41a' : '#faad14'} />
                                    ),
                                },
                            ]}
                        />
                    </Card>
                </Col>
            </Row>
        </div>
    );
};

export default Dashboard;
