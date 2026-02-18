import React, { useEffect } from 'react';
import {
    Modal,
    Form,
    Input,
    DatePicker,
    Select,
    Row,
    Col,
} from 'antd';
import dayjs from 'dayjs';

interface CandidateFormProps {
    open: boolean;
    onClose: () => void;
    onSubmit: (values: any) => void;
    initialValues?: any;
}

const CandidateForm: React.FC<CandidateFormProps> = ({
    open,
    onClose,
    onSubmit,
    initialValues,
}) => {
    const [form] = Form.useForm();
    const isEditing = !!initialValues;

    useEffect(() => {
        if (open) {
            if (initialValues) {
                form.setFieldsValue({
                    ...initialValues,
                    dateOfBirth: initialValues.dateOfBirth
                        ? dayjs(initialValues.dateOfBirth)
                        : null,
                });
            } else {
                form.resetFields();
            }
        }
    }, [open, initialValues, form]);

    const handleOk = () => {
        form.validateFields().then((values) => {
            onSubmit({
                ...values,
                dateOfBirth: values.dateOfBirth?.format('YYYY-MM-DD'),
            });
        });
    };

    return (
        <Modal
            title={isEditing ? 'Chỉnh sửa thí sinh' : 'Thêm thí sinh mới'}
            open={open}
            onCancel={onClose}
            onOk={handleOk}
            okText={isEditing ? 'Cập nhật' : 'Thêm mới'}
            cancelText="Hủy"
            width={700}
            destroyOnClose
        >
            <Form
                form={form}
                layout="vertical"
                style={{ marginTop: 24 }}
            >
                <Row gutter={16}>
                    <Col span={12}>
                        <Form.Item
                            name="fullName"
                            label="Họ và tên"
                            rules={[{ required: true, message: 'Vui lòng nhập họ tên' }]}
                        >
                            <Input placeholder="Nhập họ và tên" />
                        </Form.Item>
                    </Col>
                    <Col span={12}>
                        <Form.Item
                            name="dateOfBirth"
                            label="Ngày sinh"
                            rules={[{ required: true, message: 'Vui lòng chọn ngày sinh' }]}
                        >
                            <DatePicker
                                style={{ width: '100%' }}
                                format="DD/MM/YYYY"
                                placeholder="Chọn ngày sinh"
                            />
                        </Form.Item>
                    </Col>
                </Row>

                <Row gutter={16}>
                    <Col span={12}>
                        <Form.Item
                            name="gender"
                            label="Giới tính"
                            rules={[{ required: true, message: 'Vui lòng chọn giới tính' }]}
                        >
                            <Select placeholder="Chọn giới tính">
                                <Select.Option value="Nam">Nam</Select.Option>
                                <Select.Option value="Nữ">Nữ</Select.Option>
                                <Select.Option value="Khác">Khác</Select.Option>
                            </Select>
                        </Form.Item>
                    </Col>
                    <Col span={12}>
                        <Form.Item
                            name="phone"
                            label="Số điện thoại"
                            rules={[
                                { pattern: /^[0-9]{10}$/, message: 'Số điện thoại không hợp lệ' },
                            ]}
                        >
                            <Input placeholder="Nhập số điện thoại" />
                        </Form.Item>
                    </Col>
                </Row>

                <Row gutter={16}>
                    <Col span={24}>
                        <Form.Item
                            name="email"
                            label="Email"
                            rules={[
                                { type: 'email', message: 'Email không hợp lệ' },
                            ]}
                        >
                            <Input placeholder="Nhập email" />
                        </Form.Item>
                    </Col>
                </Row>

                <Row gutter={16}>
                    <Col span={16}>
                        <Form.Item
                            name="schoolName"
                            label="Trường"
                            rules={[{ required: true, message: 'Vui lòng nhập tên trường' }]}
                        >
                            <Input placeholder="Nhập tên trường" />
                        </Form.Item>
                    </Col>
                    <Col span={8}>
                        <Form.Item
                            name="className"
                            label="Lớp"
                            rules={[{ required: true, message: 'Vui lòng nhập lớp' }]}
                        >
                            <Input placeholder="VD: 12A1" />
                        </Form.Item>
                    </Col>
                </Row>

                {isEditing && (
                    <Row gutter={16}>
                        <Col span={12}>
                            <Form.Item name="status" label="Trạng thái">
                                <Select>
                                    <Select.Option value="REGISTERED">Đã đăng ký</Select.Option>
                                    <Select.Option value="CONFIRMED">Đã xác nhận</Select.Option>
                                    <Select.Option value="COMPLETED">Đã hoàn thành</Select.Option>
                                    <Select.Option value="ABSENT">Vắng mặt</Select.Option>
                                </Select>
                            </Form.Item>
                        </Col>
                    </Row>
                )}
            </Form>
        </Modal>
    );
};

export default CandidateForm;
