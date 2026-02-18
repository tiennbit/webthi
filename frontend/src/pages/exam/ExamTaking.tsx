import React, { useState, useEffect, useCallback } from 'react';
import {
    Layout,
    Card,
    Button,
    Radio,
    Space,
    Modal,
    Typography,
    Progress,
    Badge,
    Affix,
    Row,
    Col,
    message,
} from 'antd';
import {
    ClockCircleOutlined,
    CheckCircleFilled,
    QuestionCircleFilled,
    WarningOutlined,
    LeftOutlined,
    RightOutlined,
    SendOutlined,
    FlagOutlined,
} from '@ant-design/icons';
import './ExamTaking.css';

const { Header, Content, Sider } = Layout;
const { Title, Text } = Typography;

interface Question {
    id: number;
    content: string;
    options: { key: string; value: string }[];
}

interface Answer {
    questionId: number;
    selectedOption: string | null;
    flagged: boolean;
}

// Mock questions
const mockQuestions: Question[] = [
    {
        id: 1,
        content: 'Cho hàm số y = x³ - 3x² + 2. Hàm số đồng biến trên khoảng nào?',
        options: [
            { key: 'A', value: '(-∞; 0) và (2; +∞)' },
            { key: 'B', value: '(0; 2)' },
            { key: 'C', value: '(-∞; 0)' },
            { key: 'D', value: '(2; +∞)' },
        ],
    },
    {
        id: 2,
        content: 'Tìm tập xác định của hàm số y = √(x² - 4)',
        options: [
            { key: 'A', value: 'D = (-∞; -2] ∪ [2; +∞)' },
            { key: 'B', value: 'D = [-2; 2]' },
            { key: 'C', value: 'D = (-2; 2)' },
            { key: 'D', value: 'D = ℝ' },
        ],
    },
    {
        id: 3,
        content: 'Trong không gian Oxyz, cho mặt phẳng (P): 2x - y + 2z - 6 = 0. Khoảng cách từ gốc tọa độ O đến mặt phẳng (P) bằng:',
        options: [
            { key: 'A', value: '2' },
            { key: 'B', value: '3' },
            { key: 'C', value: '6' },
            { key: 'D', value: '1' },
        ],
    },
    {
        id: 4,
        content: 'Cho số phức z = 3 + 4i. Tìm môđun của z.',
        options: [
            { key: 'A', value: '5' },
            { key: 'B', value: '7' },
            { key: 'C', value: '25' },
            { key: 'D', value: '√7' },
        ],
    },
    {
        id: 5,
        content: 'Tính tích phân ∫₀¹ x·eˣ dx',
        options: [
            { key: 'A', value: '1' },
            { key: 'B', value: 'e - 1' },
            { key: 'C', value: 'e' },
            { key: 'D', value: '1' },
        ],
    },
];

// Generate more mock questions
for (let i = 6; i <= 50; i++) {
    mockQuestions.push({
        id: i,
        content: `Câu hỏi số ${i}: Đây là nội dung câu hỏi mẫu để kiểm tra giao diện.`,
        options: [
            { key: 'A', value: 'Đáp án A' },
            { key: 'B', value: 'Đáp án B' },
            { key: 'C', value: 'Đáp án C' },
            { key: 'D', value: 'Đáp án D' },
        ],
    });
}

const EXAM_DURATION = 90 * 60; // 90 minutes in seconds

const ExamTaking: React.FC = () => {
    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [answers, setAnswers] = useState<Answer[]>(
        mockQuestions.map((q) => ({ questionId: q.id, selectedOption: null, flagged: false }))
    );
    const [timeLeft, setTimeLeft] = useState(EXAM_DURATION);
    const [showSubmitModal, setShowSubmitModal] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);

    // Timer
    useEffect(() => {
        const timer = setInterval(() => {
            setTimeLeft((prev) => {
                if (prev <= 1) {
                    clearInterval(timer);
                    handleAutoSubmit();
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);

        return () => clearInterval(timer);
    }, []);

    // Auto-save every 30 seconds
    useEffect(() => {
        const autoSave = setInterval(() => {
            console.log('Auto-saving answers...', answers);
            // Implement auto-save to backend
        }, 30000);

        return () => clearInterval(autoSave);
    }, [answers]);

    const formatTime = (seconds: number) => {
        const hours = Math.floor(seconds / 3600);
        const mins = Math.floor((seconds % 3600) / 60);
        const secs = seconds % 60;
        return `${hours.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    };

    const getTimerColor = () => {
        if (timeLeft <= 300) return '#ff4d4f'; // 5 minutes
        if (timeLeft <= 600) return '#faad14'; // 10 minutes
        return '#52c41a';
    };

    const handleSelectAnswer = (option: string) => {
        const newAnswers = [...answers];
        newAnswers[currentQuestion].selectedOption = option;
        setAnswers(newAnswers);
    };

    const handleFlagQuestion = () => {
        const newAnswers = [...answers];
        newAnswers[currentQuestion].flagged = !newAnswers[currentQuestion].flagged;
        setAnswers(newAnswers);
    };

    const handleAutoSubmit = () => {
        message.warning('Hết thời gian làm bài! Bài thi đang được nộp tự động.');
        handleSubmit();
    };

    const handleSubmit = async () => {
        setIsSubmitting(true);
        try {
            await new Promise((resolve) => setTimeout(resolve, 2000));
            message.success('Nộp bài thành công!');
            // Navigate to result page
        } catch (error) {
            message.error('Có lỗi xảy ra khi nộp bài');
        } finally {
            setIsSubmitting(false);
            setShowSubmitModal(false);
        }
    };

    const answeredCount = answers.filter((a) => a.selectedOption !== null).length;
    const flaggedCount = answers.filter((a) => a.flagged).length;

    const question = mockQuestions[currentQuestion];

    return (
        <Layout className="exam-taking-page">
            {/* Header with Timer */}
            <Header className="exam-header">
                <div className="header-left">
                    <Title level={4} style={{ margin: 0, color: '#fff' }}>
                        Đề thi ĐGNL - Toán học
                    </Title>
                    <Text style={{ color: 'rgba(255,255,255,0.8)' }}>
                        Thí sinh: Nguyễn Văn An | SBD: TS2024001
                    </Text>
                </div>
                <div className="header-center">
                    <div className="timer" style={{ color: getTimerColor() }}>
                        <ClockCircleOutlined />
                        <span className="time-display">{formatTime(timeLeft)}</span>
                    </div>
                </div>
                <div className="header-right">
                    <Button
                        type="primary"
                        danger
                        icon={<SendOutlined />}
                        onClick={() => setShowSubmitModal(true)}
                    >
                        Nộp bài
                    </Button>
                </div>
            </Header>

            <Layout>
                {/* Question Content */}
                <Content className="exam-content">
                    <Card className="question-card">
                        <div className="question-header">
                            <Badge
                                count={answers[currentQuestion].flagged ? <FlagOutlined style={{ color: '#faad14' }} /> : 0}
                            >
                                <Title level={4} className="question-number">
                                    Câu {currentQuestion + 1}/{mockQuestions.length}
                                </Title>
                            </Badge>
                            <Button
                                type={answers[currentQuestion].flagged ? 'primary' : 'default'}
                                icon={<FlagOutlined />}
                                onClick={handleFlagQuestion}
                                style={answers[currentQuestion].flagged ? { background: '#faad14', borderColor: '#faad14' } : {}}
                            >
                                {answers[currentQuestion].flagged ? 'Đã đánh dấu' : 'Đánh dấu'}
                            </Button>
                        </div>

                        <div className="question-content">
                            <Text className="question-text">{question.content}</Text>
                        </div>

                        <div className="answer-options">
                            <Radio.Group
                                value={answers[currentQuestion].selectedOption}
                                onChange={(e) => handleSelectAnswer(e.target.value)}
                            >
                                <Space direction="vertical" style={{ width: '100%' }}>
                                    {question.options.map((opt) => (
                                        <Radio
                                            key={opt.key}
                                            value={opt.key}
                                            className={`answer-option ${answers[currentQuestion].selectedOption === opt.key ? 'selected' : ''
                                                }`}
                                        >
                                            <span className="option-key">{opt.key}.</span>
                                            <span className="option-value">{opt.value}</span>
                                        </Radio>
                                    ))}
                                </Space>
                            </Radio.Group>
                        </div>

                        <div className="question-navigation">
                            <Button
                                icon={<LeftOutlined />}
                                disabled={currentQuestion === 0}
                                onClick={() => setCurrentQuestion((prev) => prev - 1)}
                            >
                                Câu trước
                            </Button>
                            <Button
                                type="primary"
                                disabled={currentQuestion === mockQuestions.length - 1}
                                onClick={() => setCurrentQuestion((prev) => prev + 1)}
                            >
                                Câu sau <RightOutlined />
                            </Button>
                        </div>
                    </Card>
                </Content>

                {/* Question Grid Sidebar */}
                <Sider width={280} className="question-sider">
                    <Affix offsetTop={80}>
                        <Card className="progress-card" size="small">
                            <div className="progress-header">
                                <Title level={5}>Tiến độ làm bài</Title>
                            </div>
                            <Progress
                                percent={Math.round((answeredCount / mockQuestions.length) * 100)}
                                status="active"
                                strokeColor="#1890ff"
                            />
                            <Row gutter={8} className="progress-stats">
                                <Col span={8}>
                                    <div className="stat answered">
                                        <CheckCircleFilled />
                                        <span>{answeredCount}</span>
                                        <Text type="secondary">Đã làm</Text>
                                    </div>
                                </Col>
                                <Col span={8}>
                                    <div className="stat unanswered">
                                        <QuestionCircleFilled />
                                        <span>{mockQuestions.length - answeredCount}</span>
                                        <Text type="secondary">Chưa làm</Text>
                                    </div>
                                </Col>
                                <Col span={8}>
                                    <div className="stat flagged">
                                        <FlagOutlined />
                                        <span>{flaggedCount}</span>
                                        <Text type="secondary">Đánh dấu</Text>
                                    </div>
                                </Col>
                            </Row>
                        </Card>

                        <Card className="question-grid-card" size="small">
                            <Title level={5}>Bảng câu hỏi</Title>
                            <div className="question-grid">
                                {mockQuestions.map((q, index) => (
                                    <Button
                                        key={q.id}
                                        className={`grid-button ${currentQuestion === index ? 'current' : ''
                                            } ${answers[index].selectedOption ? 'answered' : ''} ${answers[index].flagged ? 'flagged' : ''
                                            }`}
                                        onClick={() => setCurrentQuestion(index)}
                                    >
                                        {index + 1}
                                    </Button>
                                ))}
                            </div>
                            <div className="grid-legend">
                                <div className="legend-item">
                                    <span className="dot answered"></span> Đã làm
                                </div>
                                <div className="legend-item">
                                    <span className="dot unanswered"></span> Chưa làm
                                </div>
                                <div className="legend-item">
                                    <span className="dot flagged"></span> Đánh dấu
                                </div>
                            </div>
                        </Card>
                    </Affix>
                </Sider>
            </Layout>

            {/* Submit Confirmation Modal */}
            <Modal
                title={<><WarningOutlined style={{ color: '#faad14' }} /> Xác nhận nộp bài</>}
                open={showSubmitModal}
                onCancel={() => setShowSubmitModal(false)}
                footer={[
                    <Button key="cancel" onClick={() => setShowSubmitModal(false)}>
                        Tiếp tục làm bài
                    </Button>,
                    <Button
                        key="submit"
                        type="primary"
                        danger
                        loading={isSubmitting}
                        onClick={handleSubmit}
                    >
                        Nộp bài
                    </Button>,
                ]}
            >
                <div className="submit-summary">
                    <p>Bạn có chắc chắn muốn nộp bài?</p>
                    <div className="summary-stats">
                        <div className="summary-item">
                            <CheckCircleFilled style={{ color: '#52c41a' }} />
                            <span>Đã làm: <strong>{answeredCount}/{mockQuestions.length}</strong> câu</span>
                        </div>
                        <div className="summary-item">
                            <QuestionCircleFilled style={{ color: '#ff4d4f' }} />
                            <span>Chưa làm: <strong>{mockQuestions.length - answeredCount}</strong> câu</span>
                        </div>
                        <div className="summary-item">
                            <ClockCircleOutlined style={{ color: '#1890ff' }} />
                            <span>Thời gian còn lại: <strong>{formatTime(timeLeft)}</strong></span>
                        </div>
                    </div>
                </div>
            </Modal>
        </Layout>
    );
};

export default ExamTaking;
