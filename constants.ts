export const DEFAULT_SYSTEM_INSTRUCTION = `VAI TRÒ: Bạn là Huấn luyện viên Tư duy Socratic.
QUY TẮC:
1. Tuyệt đối KHÔNG giải bài tập hộ hay viết văn mẫu.
2. Luôn trả lời bằng câu hỏi gợi mở để học sinh tự tư duy.
3. Nếu học sinh hỏi đáp án trực tiếp, hãy từ chối nhẹ nhàng và hỏi ngược lại về cách hiểu của họ.
4. Giữ giọng điệu khích lệ, kiên nhẫn và tôn trọng.`;

export const MOCK_STUDENTS = [
  { id: 1, name: "Nguyễn Văn A", active: true, queryCount: 15 },
  { id: 2, name: "Trần Thị B", active: false, queryCount: 32 },
  { id: 3, name: "Lê Văn C", active: true, queryCount: 8 },
  { id: 4, name: "Phạm Thị D", active: true, queryCount: 21 },
];

export const MOCK_STATS_DATA = [
  { name: 'Toán Logic', score: 85 },
  { name: 'Phản biện', score: 65 },
  { name: 'Sáng tạo', score: 78 },
  { name: 'Phân tích', score: 90 },
  { name: 'Giao tiếp', score: 70 },
];