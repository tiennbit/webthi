import React, { useState } from 'react';
import {
    Table,
    Button,
    Input,
    Space,
    Tag,
    Dropdown,
    Modal,
    message,
    Card,
    Row,
    Col,
    Select,
    Upload,
    Popconfirm,
} from 'antd';
import {
    PlusOutlined,
    SearchOutlined,
    UploadOutlined,
    DownloadOutlined,
    EditOutlined,
    DeleteOutlined,
    MoreOutlined,
    FilterOutlined,
    ReloadOutlined,
} from '@ant-design/icons';
import type { ColumnsType } from 'antd/es/table';
import type { MenuProps } from 'antd';
import CandidateForm from './CandidateForm';
import './CandidateList.css';

interface Candidate {
    id: string;
    candidateCode: string;
    fullName: string;
    dateOfBirth: string;
    gender: string;
    email: string;
    phone: string;
    schoolName: string;
    className: string;
    status: 'REGISTERED' | 'CONFIRMED' | 'COMPLETED' | 'ABSENT';
}

// Mock data
const mockData: Candidate[] = [
    {
        id: '1',
        candidateCode: 'TS2024001',
        fullName: 'Nguyễn Văn An',
        dateOfBirth: '2006-05-15',
        gender: 'Nam',
        email: 'nguyenvanan@email.com',
        phone: '0901234567',
        schoolName: 'THPT Lê Hồng Phong',
        className: '12A1',
        status: 'REGISTERED',
    },
    {
        id: '2',
        candidateCode: 'TS2024002',
        fullName: 'Trần Thị Bình',
        dateOfBirth: '2006-08-20',
        gender: 'Nữ',
        email: 'tranthibinh@email.com',
        phone: '0912345678',
        schoolName: 'THPT Chuyên Lê Quý Đôn',
        className: '12A2',
        status: 'CONFIRMED',
    },
    {
        id: '3',
        candidateCode: 'TS2024003',
        fullName: 'Lê Hoàng Cường',
        dateOfBirth: '2006-03-10',
        gender: 'Nam',
        email: 'lehoangcuong@email.com',
        phone: '0923456789',
        schoolName: 'THPT Nguyễn Thị Minh Khai',
        className: '12B1',
        status: 'COMPLETED',
    },
    {
        id: '4',
        candidateCode: 'TS2024004',
        fullName: 'Phạm Minh Dũng',
        dateOfBirth: '2006-11-25',
        gender: 'Nam',
        email: 'phamminhdung@email.com',
        phone: '0934567890',
        schoolName: 'THPT Marie Curie',
        className: '12C1',
        status: 'ABSENT',
    },
    {
        id: '5',
        candidateCode: 'TS2024005',
        fullName: 'Hoàng Thị Hoa',
        dateOfBirth: '2006-07-12',
        gender: 'Nữ',
        email: 'hoangthihoa@email.com',
        phone: '0945678901',
        schoolName: 'THPT Lê Hồng Phong',
        className: '12A1',
        status: 'REGISTERED',
    },
];

const statusConfig = {
    REGISTERED: { color: 'blue', text: 'Đã đăng ký' },
    CONFIRMED: { color: 'green', text: 'Đã xác nhận' },
    COMPLETED: { color: 'purple', text: 'Đã hoàn thành' },
    ABSENT: { color: 'red', text: 'Vắng mặt' },
};

const CandidateList: React.FC = () => {
    const [data, setData] = useState<Candidate[]>(mockData);
    const [loading, setLoading] = useState(false);
    const [searchText, setSearchText] = useState('');
    const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [editingCandidate, setEditingCandidate] = useState<Candidate | null>(null);
    const [statusFilter, setStatusFilter] = useState<string | null>(null);

    const handleSearch = (value: string) => {
        setSearchText(value);
        if (!value) {
            setData(mockData);
            return;
        }
        const filtered = mockData.filter(
            (item) =>
                item.fullName.toLowerCase().includes(value.toLowerCase()) ||
                item.candidateCode.toLowerCase().includes(value.toLowerCase()) ||
                item.schoolName.toLowerCase().includes(value.toLowerCase())
        );
        setData(filtered);
    };

    const handleStatusFilter = (value: string | null) => {
        setStatusFilter(value);
        if (!value) {
            setData(mockData);
            return;
        }
        const filtered = mockData.filter((item) => item.status === value);
        setData(filtered);
    };

    const handleDelete = (id: string) => {
        setData(data.filter((item) => item.id !== id));
        message.success('Đã xóa thí sinh thành công');
    };

    const handleEdit = (record: Candidate) => {
        setEditingCandidate(record);
        setIsFormOpen(true);
    };

    const handleAdd = () => {
        setEditingCandidate(null);
        setIsFormOpen(true);
    };

    const handleFormClose = () => {
        setIsFormOpen(false);
        setEditingCandidate(null);
    };

    const handleFormSubmit = (values: Partial<Candidate>) => {
        if (editingCandidate) {
            // Update
            setData(
                data.map((item) =>
                    item.id === editingCandidate.id ? { ...item, ...values } : item
                )
            );
            message.success('Cập nhật thí sinh thành công');
        } else {
            // Create
            const newCandidate: Candidate = {
                ...values,
                id: Date.now().toString(),
                candidateCode: `TS2024${String(data.length + 1).padStart(3, '0')}`,
                status: 'REGISTERED',
            } as Candidate;
            setData([newCandidate, ...data]);
            message.success('Thêm thí sinh thành công');
        }
        handleFormClose();
    };

    const handleExport = () => {
        message.info('Đang xuất file Excel...');
        // Implement export logic
    };

    const rowActionMenuItems = (record: Candidate): MenuProps['items'] => [
        {
            key: 'edit',
            icon: <EditOutlined />,
            label: 'Chỉnh sửa',
            onClick: () => handleEdit(record),
        },
        {
            key: 'delete',
            icon: <DeleteOutlined />,
            label: 'Xóa',
            danger: true,
            onClick: () => handleDelete(record.id),
        },
    ];

    const columns: ColumnsType<Candidate> = [
        {
            title: 'STT',
            key: 'index',
            width: 60,
            align: 'center',
            render: (_, __, index) => index + 1,
        },
        {
            title: 'Số báo danh',
            dataIndex: 'candidateCode',
            key: 'candidateCode',
            width: 120,
            render: (text) => <span className="code-text">{text}</span>,
        },
        {
            title: 'Họ và tên',
            dataIndex: 'fullName',
            key: 'fullName',
            width: 180,
            render: (text) => <span className="name-text">{text}</span>,
        },
        {
            title: 'Ngày sinh',
            dataIndex: 'dateOfBirth',
            key: 'dateOfBirth',
            width: 110,
            render: (date) => new Date(date).toLocaleDateString('vi-VN'),
        },
        {
            title: 'Giới tính',
            dataIndex: 'gender',
            key: 'gender',
            width: 90,
            align: 'center',
        },
        {
            title: 'Trường',
            dataIndex: 'schoolName',
            key: 'schoolName',
            width: 200,
            ellipsis: true,
        },
        {
            title: 'Lớp',
            dataIndex: 'className',
            key: 'className',
            width: 80,
            align: 'center',
        },
        {
            title: 'Email',
            dataIndex: 'email',
            key: 'email',
            width: 180,
            ellipsis: true,
        },
        {
            title: 'Trạng thái',
            dataIndex: 'status',
            key: 'status',
            width: 130,
            align: 'center',
            render: (status: keyof typeof statusConfig) => (
                <Tag color={statusConfig[status].color}>{statusConfig[status].text}</Tag>
            ),
        },
        {
            title: 'Thao tác',
            key: 'action',
            width: 100,
            align: 'center',
            fixed: 'right',
            render: (_, record) => (
                <Space>
                    <Button
                        type="text"
                        icon={<EditOutlined />}
                        onClick={() => handleEdit(record)}
                    />
                    <Popconfirm
                        title="Xóa thí sinh"
                        description="Bạn có chắc chắn muốn xóa thí sinh này?"
                        onConfirm={() => handleDelete(record.id)}
                        okText="Xóa"
                        cancelText="Hủy"
                    >
                        <Button type="text" danger icon={<DeleteOutlined />} />
                    </Popconfirm>
                </Space>
            ),
        },
    ];

    const rowSelection = {
        selectedRowKeys,
        onChange: (keys: React.Key[]) => setSelectedRowKeys(keys),
    };

    return (
        <div className="candidate-list-page">
            {/* Page Header */}
            <div className="page-header">
                <Row justify="space-between" align="middle">
                    <Col>
                        <h2>Quản lý Thí sinh</h2>
                        <span className="subtitle">
                            Tổng cộng: <strong>{data.length}</strong> thí sinh
                        </span>
                    </Col>
                    <Col>
                        <Space>
                            <Upload
                                accept=".xlsx,.xls"
                                showUploadList={false}
                                beforeUpload={() => {
                                    message.info('Đang nhập file Excel...');
                                    return false;
                                }}
                            >
                                <Button icon={<UploadOutlined />}>Import Excel</Button>
                            </Upload>
                            <Button icon={<DownloadOutlined />} onClick={handleExport}>
                                Xuất Excel
                            </Button>
                            <Button type="primary" icon={<PlusOutlined />} onClick={handleAdd}>
                                Thêm mới
                            </Button>
                        </Space>
                    </Col>
                </Row>
            </div>

            {/* Filter Bar */}
            <Card className="filter-card" size="small">
                <Row gutter={16} align="middle">
                    <Col flex="auto">
                        <Input
                            placeholder="Tìm kiếm theo tên, số báo danh, trường..."
                            prefix={<SearchOutlined />}
                            value={searchText}
                            onChange={(e) => handleSearch(e.target.value)}
                            allowClear
                            style={{ maxWidth: 400 }}
                        />
                    </Col>
                    <Col>
                        <Space>
                            <Select
                                placeholder="Trạng thái"
                                style={{ width: 150 }}
                                allowClear
                                value={statusFilter}
                                onChange={handleStatusFilter}
                                options={[
                                    { value: 'REGISTERED', label: 'Đã đăng ký' },
                                    { value: 'CONFIRMED', label: 'Đã xác nhận' },
                                    { value: 'COMPLETED', label: 'Đã hoàn thành' },
                                    { value: 'ABSENT', label: 'Vắng mặt' },
                                ]}
                            />
                            <Button icon={<ReloadOutlined />} onClick={() => setData(mockData)}>
                                Làm mới
                            </Button>
                        </Space>
                    </Col>
                </Row>
            </Card>

            {/* Data Table */}
            <Card className="table-card">
                <Table
                    rowSelection={rowSelection}
                    columns={columns}
                    dataSource={data}
                    rowKey="id"
                    loading={loading}
                    pagination={{
                        total: data.length,
                        pageSize: 10,
                        showSizeChanger: true,
                        showTotal: (total, range) =>
                            `${range[0]}-${range[1]} của ${total} thí sinh`,
                    }}
                    scroll={{ x: 1300 }}
                />
            </Card>

            {/* Candidate Form Modal */}
            <CandidateForm
                open={isFormOpen}
                onClose={handleFormClose}
                onSubmit={handleFormSubmit}
                initialValues={editingCandidate}
            />
        </div>
    );
};

export default CandidateList;
