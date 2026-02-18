import React, { useState } from 'react';
import {
    Table, Button, Input, Space, Tag, Card, Row, Col, Select, Modal, Form,
    Radio, Popconfirm, message, Typography, Tabs, Badge,
} from 'antd';
import {
    PlusOutlined, SearchOutlined, EditOutlined, DeleteOutlined,
    EyeOutlined, CopyOutlined, FilterOutlined, ReloadOutlined,
} from '@ant-design/icons';
import type { ColumnsType } from 'antd/es/table';
import './QuestionBank.css';

const { Text } = Typography;

interface Question {
    id: string;
    code: string;
    type: string;
    subject: string;
    topic: string;
    difficulty: 'EASY' | 'MEDIUM' | 'HARD';
    content: string;
    status: 'ACTIVE' | 'DRAFT' | 'ARCHIVED';
    usageCount: number;
    correctRate: number;
    createdAt: string;
}

const mockQuestions: Question[] = [
    { id: '1', code: 'Q-TOAN-001', type: 'MULTIPLE_CHOICE', subject: 'Toán học', topic: 'Hàm số', difficulty: 'MEDIUM', content: 'Cho hàm số y = x³ - 3x² + 2. Hàm số đồng biến trên khoảng nào?', status: 'ACTIVE', usageCount: 12, correctRate: 65, createdAt: '2024-01-15' },
    { id: '2', code: 'Q-TOAN-002', type: 'MULTIPLE_CHOICE', subject: 'Toán học', topic: 'Tích phân', difficulty: 'HARD', content: 'Tính tích phân ∫₀¹ x·eˣ dx', status: 'ACTIVE', usageCount: 8, correctRate: 42, createdAt: '2024-01-16' },
    { id: '3', code: 'Q-VAN-001', type: 'MULTIPLE_CHOICE', subject: 'Ngữ văn', topic: 'Đọc hiểu', difficulty: 'EASY', content: 'Đoạn trích sau thuộc tác phẩm nào?', status: 'ACTIVE', usageCount: 15, correctRate: 78, createdAt: '2024-01-17' },
    { id: '4', code: 'Q-ANH-001', type: 'FILL_BLANK', subject: 'Tiếng Anh', topic: 'Grammar', difficulty: 'MEDIUM', content: 'Fill in the blank: She ___ (go) to school every day.', status: 'DRAFT', usageCount: 0, correctRate: 0, createdAt: '2024-01-18' },
    { id: '5', code: 'Q-TOAN-003', type: 'MULTIPLE_CHOICE', subject: 'Toán học', topic: 'Số phức', difficulty: 'MEDIUM', content: 'Cho số phức z = 3 + 4i. Tìm môđun của z.', status: 'ACTIVE', usageCount: 10, correctRate: 71, createdAt: '2024-01-19' },
    { id: '6', code: 'Q-LY-001', type: 'MULTIPLE_CHOICE', subject: 'Vật lý', topic: 'Dao động', difficulty: 'HARD', content: 'Một vật dao động điều hòa với biên độ A = 5cm, tần số f = 2Hz.', status: 'ACTIVE', usageCount: 6, correctRate: 38, createdAt: '2024-01-20' },
    { id: '7', code: 'Q-HOA-001', type: 'MULTIPLE_CHOICE', subject: 'Hóa học', topic: 'Hữu cơ', difficulty: 'EASY', content: 'Chất nào sau đây thuộc loại amin bậc hai?', status: 'ARCHIVED', usageCount: 20, correctRate: 82, createdAt: '2024-01-21' },
];

const difficultyConfig = {
    EASY: { color: 'green', text: 'Dễ' },
    MEDIUM: { color: 'orange', text: 'Trung bình' },
    HARD: { color: 'red', text: 'Khó' },
};

const statusConfig = {
    ACTIVE: { color: 'blue', text: 'Kích hoạt' },
    DRAFT: { color: 'default', text: 'Nháp' },
    ARCHIVED: { color: 'red', text: 'Lưu trữ' },
};

const typeConfig: Record<string, string> = {
    MULTIPLE_CHOICE: 'Trắc nghiệm',
    FILL_BLANK: 'Điền khuyết',
    READING: 'Đọc hiểu',
};

const QuestionBank: React.FC = () => {
    const [data, setData] = useState(mockQuestions);
    const [searchText, setSearchText] = useState('');
    const [subjectFilter, setSubjectFilter] = useState<string | null>(null);
    const [difficultyFilter, setDifficultyFilter] = useState<string | null>(null);
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [selectedQuestion, setSelectedQuestion] = useState<Question | null>(null);
    const [viewModalOpen, setViewModalOpen] = useState(false);

    const handleSearch = (value: string) => {
        setSearchText(value);
        filterData(value, subjectFilter, difficultyFilter);
    };

    const filterData = (search: string, subject: string | null, difficulty: string | null) => {
        let filtered = mockQuestions;
        if (search) {
            filtered = filtered.filter(q =>
                q.content.toLowerCase().includes(search.toLowerCase()) ||
                q.code.toLowerCase().includes(search.toLowerCase())
            );
        }
        if (subject) filtered = filtered.filter(q => q.subject === subject);
        if (difficulty) filtered = filtered.filter(q => q.difficulty === difficulty);
        setData(filtered);
    };

    const columns: ColumnsType<Question> = [
        { title: 'Mã câu hỏi', dataIndex: 'code', key: 'code', width: 130, render: (t: string) => <Text code>{t}</Text> },
        { title: 'Môn', dataIndex: 'subject', key: 'subject', width: 100 },
        { title: 'Chủ đề', dataIndex: 'topic', key: 'topic', width: 110 },
        {
            title: 'Nội dung', dataIndex: 'content', key: 'content', ellipsis: true,
            render: (t: string) => <Text>{t}</Text>,
        },
        {
            title: 'Loại', dataIndex: 'type', key: 'type', width: 110,
            render: (t: string) => typeConfig[t] || t,
        },
        {
            title: 'Độ khó', dataIndex: 'difficulty', key: 'difficulty', width: 100, align: 'center',
            render: (d: keyof typeof difficultyConfig) => <Tag color={difficultyConfig[d].color}>{difficultyConfig[d].text}</Tag>,
        },
        {
            title: 'Tỉ lệ đúng', dataIndex: 'correctRate', key: 'correctRate', width: 100, align: 'center',
            render: (rate: number) => rate > 0 ? <Text style={{ color: rate >= 60 ? '#52c41a' : '#ff4d4f' }}>{rate}%</Text> : '-',
        },
        {
            title: 'Trạng thái', dataIndex: 'status', key: 'status', width: 100, align: 'center',
            render: (s: keyof typeof statusConfig) => <Tag color={statusConfig[s].color}>{statusConfig[s].text}</Tag>,
        },
        {
            title: 'Thao tác', key: 'action', width: 120, align: 'center', fixed: 'right',
            render: (_, record) => (
                <Space>
                    <Button type="text" icon={<EyeOutlined />} onClick={() => { setSelectedQuestion(record); setViewModalOpen(true); }} />
                    <Button type="text" icon={<EditOutlined />} />
                    <Popconfirm title="Xóa câu hỏi?" description="Không thể hoàn tác" onConfirm={() => { setData(data.filter(q => q.id !== record.id)); message.success('Đã xóa'); }} okText="Xóa" cancelText="Hủy">
                        <Button type="text" danger icon={<DeleteOutlined />} />
                    </Popconfirm>
                </Space>
            ),
        },
    ];

    const subjects = [...new Set(mockQuestions.map(q => q.subject))];

    return (
        <div className="question-bank-page">
            <div className="page-header">
                <Row justify="space-between" align="middle">
                    <Col>
                        <h2>Ngân hàng Câu hỏi</h2>
                        <Text type="secondary">Tổng cộng: <strong>{data.length}</strong> câu hỏi</Text>
                    </Col>
                    <Col>
                        <Space>
                            <Button icon={<PlusOutlined />} type="primary" onClick={() => setIsFormOpen(true)}>
                                Thêm câu hỏi
                            </Button>
                        </Space>
                    </Col>
                </Row>
            </div>

            {/* Stats */}
            <Row gutter={16}>
                {['Toán học', 'Ngữ văn', 'Tiếng Anh', 'Vật lý', 'Hóa học'].map((subj, i) => {
                    const count = mockQuestions.filter(q => q.subject === subj).length;
                    const colors = ['#1890ff', '#52c41a', '#faad14', '#722ed1', '#ff4d4f'];
                    return (
                        <Col key={subj} xs={12} sm={8} lg={4}>
                            <Card size="small" className="subject-stat" style={{ borderTop: `3px solid ${colors[i]}` }}>
                                <Text type="secondary" style={{ fontSize: 12 }}>{subj}</Text>
                                <div style={{ fontSize: 24, fontWeight: 700, color: colors[i] }}>{count}</div>
                            </Card>
                        </Col>
                    );
                })}
            </Row>

            {/* Filter */}
            <Card size="small" className="filter-card">
                <Row gutter={16} align="middle">
                    <Col flex="auto">
                        <Input
                            placeholder="Tìm kiếm theo mã hoặc nội dung câu hỏi..."
                            prefix={<SearchOutlined />}
                            value={searchText}
                            onChange={(e) => handleSearch(e.target.value)}
                            allowClear
                            style={{ maxWidth: 400 }}
                        />
                    </Col>
                    <Col>
                        <Space>
                            <Select placeholder="Môn học" style={{ width: 130 }} allowClear onChange={(v) => { setSubjectFilter(v); filterData(searchText, v, difficultyFilter); }}
                                options={subjects.map(s => ({ value: s, label: s }))}
                            />
                            <Select placeholder="Độ khó" style={{ width: 130 }} allowClear onChange={(v) => { setDifficultyFilter(v); filterData(searchText, subjectFilter, v); }}
                                options={[{ value: 'EASY', label: 'Dễ' }, { value: 'MEDIUM', label: 'Trung bình' }, { value: 'HARD', label: 'Khó' }]}
                            />
                            <Button icon={<ReloadOutlined />} onClick={() => { setSearchText(''); setSubjectFilter(null); setDifficultyFilter(null); setData(mockQuestions); }}>
                                Đặt lại
                            </Button>
                        </Space>
                    </Col>
                </Row>
            </Card>

            {/* Table */}
            <Card className="table-card">
                <Table columns={columns} dataSource={data} rowKey="id" scroll={{ x: 1200 }}
                    pagination={{ pageSize: 10, showSizeChanger: true, showTotal: (t, r) => `${r[0]}-${r[1]} của ${t} câu hỏi` }}
                />
            </Card>

            {/* View Modal */}
            <Modal title="Chi tiết câu hỏi" open={viewModalOpen} onCancel={() => setViewModalOpen(false)} footer={null} width={600}>
                {selectedQuestion && (
                    <div className="question-detail">
                        <Row gutter={[16, 12]}>
                            <Col span={8}><Text type="secondary">Mã:</Text><br /><Text code>{selectedQuestion.code}</Text></Col>
                            <Col span={8}><Text type="secondary">Môn:</Text><br /><Text strong>{selectedQuestion.subject}</Text></Col>
                            <Col span={8}><Text type="secondary">Chủ đề:</Text><br /><Text>{selectedQuestion.topic}</Text></Col>
                            <Col span={8}><Text type="secondary">Độ khó:</Text><br /><Tag color={difficultyConfig[selectedQuestion.difficulty].color}>{difficultyConfig[selectedQuestion.difficulty].text}</Tag></Col>
                            <Col span={8}><Text type="secondary">Tỉ lệ đúng:</Text><br /><Text>{selectedQuestion.correctRate}%</Text></Col>
                            <Col span={8}><Text type="secondary">Đã dùng:</Text><br /><Text>{selectedQuestion.usageCount} lần</Text></Col>
                            <Col span={24}>
                                <Text type="secondary">Nội dung:</Text>
                                <Card size="small" style={{ marginTop: 8, background: '#fafafa' }}>
                                    <Text>{selectedQuestion.content}</Text>
                                </Card>
                            </Col>
                        </Row>
                    </div>
                )}
            </Modal>
        </div>
    );
};

export default QuestionBank;
