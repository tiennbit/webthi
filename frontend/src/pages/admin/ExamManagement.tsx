import React, { useState } from 'react';
import {
    Table, Button, Input, Space, Tag, Card, Row, Col, Select, Modal, Form,
    Popconfirm, message, Typography, Descriptions, Badge, Steps, List, InputNumber,
} from 'antd';
import {
    PlusOutlined, SearchOutlined, EditOutlined, DeleteOutlined,
    EyeOutlined, CopyOutlined, ReloadOutlined, PlayCircleOutlined,
    CheckCircleOutlined, ClockCircleOutlined, FileTextOutlined,
} from '@ant-design/icons';
import type { ColumnsType } from 'antd/es/table';
import './ExamManagement.css';

const { Text, Title } = Typography;

interface Exam {
    id: string;
    code: string;
    name: string;
    subject: string;
    totalQuestions: number;
    duration: number;
    totalScore: number;
    difficultyMix: string;
    status: 'DRAFT' | 'PUBLISHED' | 'USED' | 'ARCHIVED';
    createdAt: string;
    usageCount: number;
}

const mockExams: Exam[] = [
    { id: '1', code: 'DT-TOAN-001', name: 'Đề thi ĐGNL - Toán học Đợt 1', subject: 'Toán học', totalQuestions: 50, duration: 90, totalScore: 100, difficultyMix: '30% Dễ, 50% TB, 20% Khó', status: 'USED', createdAt: '2024-02-01', usageCount: 3 },
    { id: '2', code: 'DT-TOAN-002', name: 'Đề thi ĐGNL - Toán học Đợt 2', subject: 'Toán học', totalQuestions: 50, duration: 90, totalScore: 100, difficultyMix: '30% Dễ, 50% TB, 20% Khó', status: 'PUBLISHED', createdAt: '2024-02-15', usageCount: 0 },
    { id: '3', code: 'DT-VAN-001', name: 'Đề thi ĐGNL - Ngữ văn Đợt 1', subject: 'Ngữ văn', totalQuestions: 40, duration: 120, totalScore: 100, difficultyMix: '25% Dễ, 50% TB, 25% Khó', status: 'USED', createdAt: '2024-02-01', usageCount: 2 },
    { id: '4', code: 'DT-ANH-001', name: 'Đề thi ĐGNL - Tiếng Anh Đợt 1', subject: 'Tiếng Anh', totalQuestions: 60, duration: 90, totalScore: 100, difficultyMix: '35% Dễ, 45% TB, 20% Khó', status: 'DRAFT', createdAt: '2024-03-01', usageCount: 0 },
    { id: '5', code: 'DT-LY-001', name: 'Đề thi thử - Vật lý', subject: 'Vật lý', totalQuestions: 40, duration: 60, totalScore: 100, difficultyMix: '30% Dễ, 50% TB, 20% Khó', status: 'DRAFT', createdAt: '2024-03-05', usageCount: 0 },
    { id: '6', code: 'DT-HOA-001', name: 'Đề thi thử - Hóa học', subject: 'Hóa học', totalQuestions: 40, duration: 60, totalScore: 100, difficultyMix: '30% Dễ, 50% TB, 20% Khó', status: 'ARCHIVED', createdAt: '2023-12-10', usageCount: 5 },
];

const statusConfig = {
    DRAFT: { color: 'default', text: 'Nháp' },
    PUBLISHED: { color: 'blue', text: 'Đã duyệt' },
    USED: { color: 'green', text: 'Đã sử dụng' },
    ARCHIVED: { color: 'red', text: 'Lưu trữ' },
};

const ExamManagement: React.FC = () => {
    const [data, setData] = useState(mockExams);
    const [searchText, setSearchText] = useState('');
    const [isCreateOpen, setIsCreateOpen] = useState(false);
    const [viewExam, setViewExam] = useState<Exam | null>(null);
    const [createStep, setCreateStep] = useState(0);
    const [form] = Form.useForm();

    const handleSearch = (value: string) => {
        setSearchText(value);
        if (!value) { setData(mockExams); return; }
        setData(mockExams.filter(e => e.name.toLowerCase().includes(value.toLowerCase()) || e.code.toLowerCase().includes(value.toLowerCase())));
    };

    const columns: ColumnsType<Exam> = [
        { title: 'Mã đề', dataIndex: 'code', key: 'code', width: 130, render: (t: string) => <Text code>{t}</Text> },
        { title: 'Tên đề thi', dataIndex: 'name', key: 'name', render: (t: string) => <Text strong>{t}</Text> },
        { title: 'Môn', dataIndex: 'subject', key: 'subject', width: 100 },
        { title: 'Số câu', dataIndex: 'totalQuestions', key: 'totalQuestions', width: 80, align: 'center' },
        { title: 'Thời gian', dataIndex: 'duration', key: 'duration', width: 90, align: 'center', render: (d: number) => `${d} phút` },
        {
            title: 'Trạng thái', dataIndex: 'status', key: 'status', width: 120, align: 'center',
            render: (s: keyof typeof statusConfig) => <Tag color={statusConfig[s].color}>{statusConfig[s].text}</Tag>,
        },
        {
            title: 'Đã dùng', dataIndex: 'usageCount', key: 'usageCount', width: 80, align: 'center',
            render: (c: number) => <Badge count={c} showZero overflowCount={99} style={{ backgroundColor: c > 0 ? '#52c41a' : '#d9d9d9' }} />,
        },
        {
            title: 'Thao tác', key: 'action', width: 140, align: 'center', fixed: 'right',
            render: (_, record) => (
                <Space>
                    <Button type="text" icon={<EyeOutlined />} onClick={() => setViewExam(record)} />
                    <Button type="text" icon={<EditOutlined />} disabled={record.status === 'USED'} />
                    <Button type="text" icon={<CopyOutlined />} onClick={() => { message.success('Đã tạo bản sao'); }} />
                    <Popconfirm title="Xóa đề thi?" onConfirm={() => { setData(data.filter(e => e.id !== record.id)); message.success('Đã xóa'); }} okText="Xóa" cancelText="Hủy">
                        <Button type="text" danger icon={<DeleteOutlined />} disabled={record.status === 'USED'} />
                    </Popconfirm>
                </Space>
            ),
        },
    ];

    return (
        <div className="exam-management-page">
            <div className="page-header">
                <Row justify="space-between" align="middle">
                    <Col>
                        <h2>Quản lý Đề thi</h2>
                        <Text type="secondary">Tổng cộng: <strong>{data.length}</strong> đề thi</Text>
                    </Col>
                    <Col>
                        <Button type="primary" icon={<PlusOutlined />} onClick={() => setIsCreateOpen(true)}>
                            Tạo đề thi mới
                        </Button>
                    </Col>
                </Row>
            </div>

            {/* Stats */}
            <Row gutter={16}>
                {Object.entries(statusConfig).map(([key, { color, text }]) => {
                    const count = mockExams.filter(e => e.status === key).length;
                    return (
                        <Col key={key} xs={12} sm={6}>
                            <Card size="small" className="exam-stat">
                                <Tag color={color}>{text}</Tag>
                                <div style={{ fontSize: 24, fontWeight: 700, marginTop: 8 }}>{count}</div>
                            </Card>
                        </Col>
                    );
                })}
            </Row>

            {/* Filter & Table */}
            <Card size="small" className="filter-card">
                <Row gutter={16} align="middle">
                    <Col flex="auto">
                        <Input placeholder="Tìm kiếm theo tên hoặc mã đề..." prefix={<SearchOutlined />} value={searchText} onChange={(e) => handleSearch(e.target.value)} allowClear style={{ maxWidth: 400 }} />
                    </Col>
                    <Col>
                        <Space>
                            <Select placeholder="Môn học" style={{ width: 130 }} allowClear options={[...new Set(mockExams.map(e => e.subject))].map(s => ({ value: s, label: s }))} onChange={(v) => { if (!v) setData(mockExams); else setData(mockExams.filter(e => e.subject === v)); }} />
                            <Select placeholder="Trạng thái" style={{ width: 130 }} allowClear options={Object.entries(statusConfig).map(([k, v]) => ({ value: k, label: v.text }))} onChange={(v) => { if (!v) setData(mockExams); else setData(mockExams.filter(e => e.status === v)); }} />
                            <Button icon={<ReloadOutlined />} onClick={() => { setSearchText(''); setData(mockExams); }}>Đặt lại</Button>
                        </Space>
                    </Col>
                </Row>
            </Card>

            <Card className="table-card">
                <Table columns={columns} dataSource={data} rowKey="id" scroll={{ x: 1100 }}
                    pagination={{ pageSize: 10, showTotal: (t, r) => `${r[0]}-${r[1]} của ${t} đề thi` }}
                />
            </Card>

            {/* View Exam Modal */}
            <Modal title="Chi tiết Đề thi" open={!!viewExam} onCancel={() => setViewExam(null)} footer={null} width={650}>
                {viewExam && (
                    <Descriptions bordered column={2} size="small" style={{ marginTop: 16 }}>
                        <Descriptions.Item label="Mã đề">{viewExam.code}</Descriptions.Item>
                        <Descriptions.Item label="Trạng thái"><Tag color={statusConfig[viewExam.status].color}>{statusConfig[viewExam.status].text}</Tag></Descriptions.Item>
                        <Descriptions.Item label="Tên đề thi" span={2}>{viewExam.name}</Descriptions.Item>
                        <Descriptions.Item label="Môn">{viewExam.subject}</Descriptions.Item>
                        <Descriptions.Item label="Số câu">{viewExam.totalQuestions} câu</Descriptions.Item>
                        <Descriptions.Item label="Thời gian">{viewExam.duration} phút</Descriptions.Item>
                        <Descriptions.Item label="Tổng điểm">{viewExam.totalScore}</Descriptions.Item>
                        <Descriptions.Item label="Phân bố độ khó" span={2}>{viewExam.difficultyMix}</Descriptions.Item>
                        <Descriptions.Item label="Đã sử dụng">{viewExam.usageCount} lần</Descriptions.Item>
                        <Descriptions.Item label="Ngày tạo">{viewExam.createdAt}</Descriptions.Item>
                    </Descriptions>
                )}
            </Modal>

            {/* Create Exam Modal */}
            <Modal
                title="Tạo đề thi mới"
                open={isCreateOpen}
                onCancel={() => { setIsCreateOpen(false); setCreateStep(0); form.resetFields(); }}
                width={700}
                footer={
                    <Space>
                        {createStep > 0 && <Button onClick={() => setCreateStep(createStep - 1)}>Quay lại</Button>}
                        <Button onClick={() => { setIsCreateOpen(false); setCreateStep(0); }}>Hủy</Button>
                        {createStep < 2 ? (
                            <Button type="primary" onClick={() => setCreateStep(createStep + 1)}>Tiếp theo</Button>
                        ) : (
                            <Button type="primary" onClick={() => { message.success('Tạo đề thi thành công!'); setIsCreateOpen(false); setCreateStep(0); }}>Tạo đề thi</Button>
                        )}
                    </Space>
                }
            >
                <Steps current={createStep} size="small" style={{ marginBottom: 24 }}
                    items={[
                        { title: 'Thông tin cơ bản' },
                        { title: 'Cấu hình câu hỏi' },
                        { title: 'Xác nhận' },
                    ]}
                />
                {createStep === 0 && (
                    <Form form={form} layout="vertical">
                        <Form.Item name="name" label="Tên đề thi" rules={[{ required: true }]}>
                            <Input placeholder="VD: Đề thi ĐGNL - Toán học Đợt 3" />
                        </Form.Item>
                        <Row gutter={16}>
                            <Col span={12}>
                                <Form.Item name="subject" label="Môn" rules={[{ required: true }]}>
                                    <Select placeholder="Chọn môn" options={['Toán học', 'Ngữ văn', 'Tiếng Anh', 'Vật lý', 'Hóa học'].map(s => ({ value: s, label: s }))} />
                                </Form.Item>
                            </Col>
                            <Col span={12}>
                                <Form.Item name="duration" label="Thời gian (phút)" rules={[{ required: true }]}>
                                    <InputNumber min={15} max={240} style={{ width: '100%' }} placeholder="90" />
                                </Form.Item>
                            </Col>
                        </Row>
                        <Row gutter={16}>
                            <Col span={12}>
                                <Form.Item name="totalQuestions" label="Số câu hỏi" rules={[{ required: true }]}>
                                    <InputNumber min={5} max={200} style={{ width: '100%' }} placeholder="50" />
                                </Form.Item>
                            </Col>
                            <Col span={12}>
                                <Form.Item name="totalScore" label="Tổng điểm" rules={[{ required: true }]}>
                                    <InputNumber min={10} max={1000} style={{ width: '100%' }} placeholder="100" />
                                </Form.Item>
                            </Col>
                        </Row>
                    </Form>
                )}
                {createStep === 1 && (
                    <div className="config-step">
                        <Title level={5}>Phân bố độ khó</Title>
                        <Row gutter={16}>
                            <Col span={8}><Form.Item label="Dễ"><InputNumber min={0} max={100} style={{ width: '100%' }} defaultValue={30} addonAfter="%" /></Form.Item></Col>
                            <Col span={8}><Form.Item label="Trung bình"><InputNumber min={0} max={100} style={{ width: '100%' }} defaultValue={50} addonAfter="%" /></Form.Item></Col>
                            <Col span={8}><Form.Item label="Khó"><InputNumber min={0} max={100} style={{ width: '100%' }} defaultValue={20} addonAfter="%" /></Form.Item></Col>
                        </Row>
                        <Title level={5} style={{ marginTop: 16 }}>Cách chọn câu hỏi</Title>
                        <Form.Item>
                            <Select defaultValue="random" options={[{ value: 'random', label: 'Ngẫu nhiên từ ngân hàng' }, { value: 'manual', label: 'Chọn thủ công' }, { value: 'mixed', label: 'Kết hợp' }]} />
                        </Form.Item>
                    </div>
                )}
                {createStep === 2 && (
                    <div className="confirm-step">
                        <Card size="small" style={{ background: '#f6ffed', border: '1px solid #b7eb8f' }}>
                            <CheckCircleOutlined style={{ color: '#52c41a', fontSize: 18, marginRight: 8 }} />
                            <Text>Sẵn sàng tạo đề thi. Vui lòng xác nhận thông tin bên trên.</Text>
                        </Card>
                    </div>
                )}
            </Modal>
        </div>
    );
};

export default ExamManagement;
