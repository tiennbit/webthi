import React, { useState } from 'react';
import {
    Card, Row, Col, Typography, Statistic, Progress, Table, Tag, Select,
    DatePicker, Space, Button, Descriptions,
} from 'antd';
import {
    BarChartOutlined, TrophyOutlined, UserOutlined, PercentageOutlined,
    DownloadOutlined, FileExcelOutlined, FilePdfOutlined,
} from '@ant-design/icons';
import './Reports.css';

const { Title, Text } = Typography;

const examResults = [
    { key: '1', candidateCode: 'TS2024001', fullName: 'Nguyễn Văn An', school: 'THPT Lê Hồng Phong', examName: 'Toán Đợt 1', score: 85, totalQuestions: 50, correct: 42, time: '78 phút', rank: 'A' },
    { key: '2', candidateCode: 'TS2024002', fullName: 'Trần Thị Bình', school: 'THPT Chuyên Lê Quý Đôn', examName: 'Toán Đợt 1', score: 92, totalQuestions: 50, correct: 46, time: '65 phút', rank: 'A+' },
    { key: '3', candidateCode: 'TS2024003', fullName: 'Lê Hoàng Cường', school: 'THPT Nguyễn Thị Minh Khai', examName: 'Toán Đợt 1', score: 68, totalQuestions: 50, correct: 34, time: '88 phút', rank: 'B' },
    { key: '4', candidateCode: 'TS2024004', fullName: 'Phạm Minh Dũng', school: 'THPT Marie Curie', examName: 'Toán Đợt 1', score: 54, totalQuestions: 50, correct: 27, time: '90 phút', rank: 'C' },
    { key: '5', candidateCode: 'TS2024005', fullName: 'Hoàng Thị Hoa', school: 'THPT Lê Hồng Phong', examName: 'Toán Đợt 1', score: 76, totalQuestions: 50, correct: 38, time: '82 phút', rank: 'B+' },
    { key: '6', candidateCode: 'TS2024006', fullName: 'Vũ Đức Huy', school: 'THPT Nguyễn Du', examName: 'Toán Đợt 1', score: 45, totalQuestions: 50, correct: 22, time: '90 phút', rank: 'D' },
];

const rankColors: Record<string, string> = {
    'A+': '#52c41a', 'A': '#73d13d', 'B+': '#1890ff', 'B': '#40a9ff', 'C': '#faad14', 'D': '#ff4d4f',
};

const scoreDistribution = [
    { range: '90-100', count: 1, percent: 17 },
    { range: '80-89', count: 1, percent: 17 },
    { range: '70-79', count: 1, percent: 17 },
    { range: '60-69', count: 1, percent: 17 },
    { range: '50-59', count: 1, percent: 17 },
    { range: '0-49', count: 1, percent: 15 },
];

const Reports: React.FC = () => {
    return (
        <div className="reports-page">
            <div className="page-header">
                <Row justify="space-between" align="middle">
                    <Col>
                        <h2>Báo cáo & Thống kê</h2>
                        <Text type="secondary">Phân tích kết quả thi</Text>
                    </Col>
                    <Col>
                        <Space>
                            <Button icon={<FileExcelOutlined />}>Xuất Excel</Button>
                            <Button icon={<FilePdfOutlined />} type="primary">Xuất PDF</Button>
                        </Space>
                    </Col>
                </Row>
            </div>

            {/* Summary Stats */}
            <Row gutter={[16, 16]}>
                <Col xs={24} sm={12} lg={6}>
                    <Card className="report-stat" style={{ borderTop: '3px solid #1890ff' }}>
                        <Statistic title="Tổng thí sinh dự thi" value={520} prefix={<UserOutlined />} />
                    </Card>
                </Col>
                <Col xs={24} sm={12} lg={6}>
                    <Card className="report-stat" style={{ borderTop: '3px solid #52c41a' }}>
                        <Statistic title="Điểm trung bình" value={72.5} prefix={<BarChartOutlined />} suffix="/ 100" />
                    </Card>
                </Col>
                <Col xs={24} sm={12} lg={6}>
                    <Card className="report-stat" style={{ borderTop: '3px solid #faad14' }}>
                        <Statistic title="Điểm cao nhất" value={98} prefix={<TrophyOutlined />} suffix="/ 100" />
                    </Card>
                </Col>
                <Col xs={24} sm={12} lg={6}>
                    <Card className="report-stat" style={{ borderTop: '3px solid #722ed1' }}>
                        <Statistic title="Tỉ lệ đạt (≥50)" value={78.2} prefix={<PercentageOutlined />} suffix="%" />
                    </Card>
                </Col>
            </Row>

            <Row gutter={[16, 16]}>
                {/* Score Distribution */}
                <Col xs={24} lg={10}>
                    <Card title="Phân bố điểm" className="report-card">
                        {scoreDistribution.map((item) => (
                            <div key={item.range} className="score-bar">
                                <div className="score-range">{item.range}</div>
                                <Progress
                                    percent={item.percent}
                                    size="small"
                                    strokeColor={
                                        parseInt(item.range) >= 80 ? '#52c41a' :
                                            parseInt(item.range) >= 60 ? '#1890ff' :
                                                parseInt(item.range) >= 50 ? '#faad14' : '#ff4d4f'
                                    }
                                    format={() => `${item.count} TS`}
                                />
                            </div>
                        ))}
                    </Card>
                </Col>

                {/* Quick Stats */}
                <Col xs={24} lg={14}>
                    <Card title="Thống kê nhanh" className="report-card">
                        <Descriptions bordered size="small" column={2}>
                            <Descriptions.Item label="Kỳ thi">Đề thi ĐGNL - Toán học Đợt 1</Descriptions.Item>
                            <Descriptions.Item label="Ngày thi">15/03/2024</Descriptions.Item>
                            <Descriptions.Item label="Thời gian">90 phút</Descriptions.Item>
                            <Descriptions.Item label="Số câu">50 câu</Descriptions.Item>
                            <Descriptions.Item label="Đăng ký">520 thí sinh</Descriptions.Item>
                            <Descriptions.Item label="Tham dự">498 thí sinh (95.8%)</Descriptions.Item>
                            <Descriptions.Item label="Điểm TB">72.5</Descriptions.Item>
                            <Descriptions.Item label="Độ lệch chuẩn">14.2</Descriptions.Item>
                            <Descriptions.Item label="Xếp loại A/A+">85 (17.1%)</Descriptions.Item>
                            <Descriptions.Item label="Xếp loại D/F">32 (6.4%)</Descriptions.Item>
                        </Descriptions>
                    </Card>
                </Col>
            </Row>

            {/* Result Table */}
            <Card title="Bảng kết quả chi tiết" className="report-card">
                <Table
                    dataSource={examResults}
                    scroll={{ x: 1000 }}
                    pagination={{ pageSize: 10, showTotal: (t, r) => `${r[0]}-${r[1]} của ${t} kết quả` }}
                    columns={[
                        { title: 'SBD', dataIndex: 'candidateCode', key: 'candidateCode', width: 110, render: (t: string) => <Text code>{t}</Text> },
                        { title: 'Họ và tên', dataIndex: 'fullName', key: 'fullName', width: 160, render: (t: string) => <Text strong>{t}</Text> },
                        { title: 'Trường', dataIndex: 'school', key: 'school', width: 200, ellipsis: true },
                        { title: 'Đúng/Tổng', key: 'correct', width: 100, align: 'center' as const, render: (_: any, r: any) => `${r.correct}/${r.totalQuestions}` },
                        {
                            title: 'Điểm', dataIndex: 'score', key: 'score', width: 80, align: 'center' as const,
                            sorter: (a: any, b: any) => a.score - b.score,
                            render: (s: number) => <Text strong style={{ color: s >= 50 ? '#52c41a' : '#ff4d4f', fontSize: 16 }}>{s}</Text>,
                        },
                        { title: 'Thời gian', dataIndex: 'time', key: 'time', width: 100, align: 'center' as const },
                        {
                            title: 'Xếp loại', dataIndex: 'rank', key: 'rank', width: 90, align: 'center' as const,
                            render: (r: string) => <Tag color={rankColors[r] || '#d9d9d9'} style={{ fontWeight: 600 }}>{r}</Tag>,
                        },
                    ]}
                />
            </Card>
        </div>
    );
};

export default Reports;
