
import React, { useState } from 'react';
import { AppScreen, QuizQuestion } from '../types';
import { Button } from './Shared';
import { ArrowLeft, MoreHorizontal, Trophy, Clock, CheckCircle, Home, Calendar, Users, ChevronRight, X, Star } from 'lucide-react';

// --- MOCK QUIZ DATA ---
const MOCK_QUIZ: QuizQuestion[] = [
    { id: '1', question: 'Vỏ hộp sữa giấy sau khi uống xong nên làm gì?', options: ['Vứt ngay vào thùng rác', 'Làm dẹt, xếp gọn để tái chế', 'Đốt đi', 'Cắt nhỏ ra'], correctAnswer: 'Làm dẹt, xếp gọn để tái chế' },
    { id: '2', question: 'Loại rác nào sau đây là rác hữu cơ?', options: ['Vỏ chuối', 'Chai nhựa', 'Túi nilon', 'Pin cũ'], correctAnswer: 'Vỏ chuối' },
    { id: '3', question: 'Pin cũ nên được xử lý như thế nào?', options: ['Vứt thùng rác thường', 'Chôn xuống đất', 'Mang đến điểm thu gom pin', 'Đốt cùng rác khác'], correctAnswer: 'Mang đến điểm thu gom pin' },
    { id: '4', question: 'Màu sắc thùng rác tái chế thường là màu gì?', options: ['Màu đỏ', 'Màu vàng', 'Màu xanh lá', 'Màu đen'], correctAnswer: 'Màu xanh lá' },
    { id: '5', question: 'Để tiết kiệm nước, chúng ta nên làm gì?', options: ['Tắm vòi sen thay vì bồn', 'Để vòi nước chảy khi đánh răng', 'Rửa xe hàng ngày', 'Tưới cây vào giữa trưa'], correctAnswer: 'Tắm vòi sen thay vì bồn' },
];

// --- 1. CONTEST LIST SCREEN ---
// Displayed inside Dashboard usually, but can be standalone
export const ContestListContent: React.FC<{ onNavigate: (screen: AppScreen) => void }> = ({ onNavigate }) => {
    return (
        <div className="px-5 pt-6 pb-20 animate-fade-in">
             <div className="flex items-center justify-between mb-6">
                <h1 className="text-2xl font-display font-bold text-gray-800">Cuộc thi</h1>
                <div className="p-2 bg-green-50 rounded-full">
                    <Trophy className="w-6 h-6 text-greenmind-primary" />
                </div>
             </div>

             {/* Featured Contest Card */}
             <div className="bg-white rounded-[2rem] p-5 shadow-card border border-gray-100 mb-6 relative overflow-hidden group">
                 <div className="absolute top-0 right-0 w-32 h-32 bg-green-50 rounded-bl-full -mr-8 -mt-8 opacity-50 transition-transform group-hover:scale-110"></div>
                 
                 <div className="relative z-10">
                     <span className="bg-red-500 text-white text-[10px] font-bold px-2 py-1 rounded-full inline-block mb-3">ĐANG DIỄN RA</span>
                     <h2 className="text-xl font-bold text-gray-800 mb-2">Trải nghiệm xanh 2024</h2>
                     <p className="text-gray-500 text-sm mb-4 line-clamp-2">
                         Tham gia tranh tài kiến thức về môi trường và nhận những phần quà hấp dẫn từ Biệt Đội Xanh.
                     </p>
                     
                     <div className="flex gap-4 text-xs text-gray-400 mb-6">
                         <div className="flex items-center gap-1"><Calendar className="w-3 h-3"/> 20/05 - 30/05</div>
                         <div className="flex items-center gap-1"><Users className="w-3 h-3"/> 1.2k tham gia</div>
                     </div>

                     <div className="flex gap-3">
                         <Button 
                             onClick={() => onNavigate(AppScreen.QUIZ_SCREEN)}
                             className="flex-1 bg-greenmind-primary shadow-green-200 h-10 text-sm"
                         >
                             THAM GIA
                         </Button>
                         <Button 
                             onClick={() => onNavigate(AppScreen.CONTEST_DETAIL)}
                             variant="outline"
                             className="flex-1 h-10 text-sm"
                         >
                             XEM THÊM
                         </Button>
                     </div>
                 </div>
             </div>
             
             {/* List Header */}
             <div className="flex items-center justify-between mb-4">
                 <h3 className="font-bold text-gray-800">Sắp diễn ra</h3>
                 <span className="text-xs text-greenmind-primary font-bold cursor-pointer">Xem tất cả</span>
             </div>

             {/* Upcoming Item */}
             <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 flex gap-4 opacity-75">
                 <div className="w-16 h-16 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0">
                     <Calendar className="w-8 h-8 text-blue-500" />
                 </div>
                 <div className="flex-1">
                     <h4 className="font-bold text-gray-800 text-sm mb-1">Thử thách Tái chế</h4>
                     <p className="text-xs text-gray-400 mb-2">Bắt đầu trong 3 ngày tới</p>
                     <Button disabled className="h-8 text-xs px-4 bg-gray-100 text-gray-400 shadow-none">Sắp mở</Button>
                 </div>
             </div>
        </div>
    );
};

// --- 2. CONTEST DETAIL SCREEN ---
export const ContestDetailScreen: React.FC<{ onNavigate: (screen: AppScreen) => void }> = ({ onNavigate }) => {
    return (
        <div className="flex flex-col h-full bg-[#F8F9FA] animate-fade-in relative font-sans">
             <div className="relative h-64 bg-green-600">
                 <img 
                    src="https://images.unsplash.com/photo-1542601906990-b4d3fb7d5fa5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                    className="w-full h-full object-cover opacity-50"
                    alt="Contest Banner" 
                />
                 <button onClick={() => onNavigate(AppScreen.DASHBOARD)} className="absolute top-6 left-6 p-2 bg-black/20 backdrop-blur-md rounded-full text-white">
                    <ArrowLeft className="w-6 h-6" />
                 </button>
                 <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-[#F8F9FA] to-transparent">
                     <span className="bg-yellow-400 text-yellow-900 text-[10px] font-bold px-2 py-1 rounded-full inline-block mb-2">HOT</span>
                     <h1 className="text-3xl font-display font-black text-gray-800 leading-tight">Trải nghiệm xanh</h1>
                 </div>
             </div>

             <div className="flex-1 px-6 pb-20 overflow-y-auto">
                 <div className="flex items-center gap-6 mb-6 border-b border-gray-200 pb-6">
                     <div className="text-center">
                         <span className="block font-black text-xl text-greenmind-primary">10</span>
                         <span className="text-xs text-gray-500 font-bold">Câu hỏi</span>
                     </div>
                     <div className="text-center border-l border-gray-200 pl-6">
                         <span className="block font-black text-xl text-greenmind-primary">15p</span>
                         <span className="text-xs text-gray-500 font-bold">Thời gian</span>
                     </div>
                     <div className="text-center border-l border-gray-200 pl-6">
                         <span className="block font-black text-xl text-greenmind-primary">+20</span>
                         <span className="text-xs text-gray-500 font-bold">Xu thưởng</span>
                     </div>
                 </div>

                 <h3 className="font-bold text-gray-800 text-lg mb-2">Giới thiệu</h3>
                 <p className="text-gray-500 leading-relaxed text-sm mb-6">
                     Cuộc thi nhằm nâng cao nhận thức về việc phân loại rác thải và bảo vệ môi trường. Hãy tham gia để kiểm tra kiến thức của bạn và nhận những phần quà hấp dẫn!
                 </p>

                 <h3 className="font-bold text-gray-800 text-lg mb-2">Quy tắc</h3>
                 <ul className="space-y-3 text-sm text-gray-500 mb-8">
                     <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-green-500"/> Trả lời đúng mỗi câu cộng 2 xu.</li>
                     <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-green-500"/> Hoàn thành 100% nhận huy hiệu xanh.</li>
                     <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-green-500"/> Không giới hạn số lần thi.</li>
                 </ul>

                 <Button 
                    fullWidth 
                    className="bg-greenmind-primary shadow-lg shadow-green-200 mb-4"
                    onClick={() => onNavigate(AppScreen.QUIZ_SCREEN)}
                 >
                     THAM GIA NGAY
                 </Button>
             </div>
        </div>
    );
};

// --- 3. QUIZ SCREEN (VERTICAL LAYOUT) ---
export const QuizScreen: React.FC<{ 
    onNavigate: (screen: AppScreen) => void;
    onComplete: (score: number) => void; 
}> = ({ onNavigate, onComplete }) => {
    
    // Track selected answers: { questionId: selectedOption }
    const [answers, setAnswers] = useState<Record<string, string>>({});
    
    const handleSelect = (qId: string, option: string) => {
        setAnswers(prev => ({ ...prev, [qId]: option }));
    };

    const handleSubmit = () => {
        // Calculate score
        let correctCount = 0;
        MOCK_QUIZ.forEach(q => {
            if (answers[q.id] === q.correctAnswer) {
                correctCount++;
            }
        });
        
        onComplete(correctCount);
    };

    const allAnswered = MOCK_QUIZ.every(q => answers[q.id]);

    return (
        <div className="flex flex-col h-full bg-[#F8F9FA] animate-fade-in relative font-sans">
             <div className="flex items-center justify-between p-4 pt-6 bg-white shadow-sm z-10">
                <button onClick={() => {
                    if(window.confirm("Bạn có chắc muốn thoát? Kết quả sẽ không được lưu.")) {
                        onNavigate(AppScreen.DASHBOARD);
                    }
                }} className="p-2">
                    <X className="w-6 h-6 text-gray-700" />
                </button>
                <h1 className="text-xl font-display font-bold text-gray-800">Trắc nghiệm xanh</h1>
                <div className="w-10"></div>
            </div>

            <div className="flex-1 overflow-y-auto p-5 pb-32">
                <div className="space-y-8">
                    {MOCK_QUIZ.map((q, index) => (
                        <div key={q.id} className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100">
                            <div className="flex items-start gap-3 mb-4">
                                <span className="bg-green-100 text-greenmind-primary font-bold w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 text-sm">
                                    {index + 1}
                                </span>
                                <h3 className="font-bold text-gray-800 text-lg leading-snug pt-1">
                                    {q.question}
                                </h3>
                            </div>

                            <div className="space-y-3 pl-11">
                                {q.options.map(opt => {
                                    const isSelected = answers[q.id] === opt;
                                    return (
                                        <button
                                            key={opt}
                                            onClick={() => handleSelect(q.id, opt)}
                                            className={`w-full text-left p-3 rounded-xl border-2 transition-all flex items-center justify-between ${isSelected ? 'border-greenmind-primary bg-green-50 text-greenmind-primary font-bold' : 'border-gray-100 text-gray-600 hover:bg-gray-50'}`}
                                        >
                                            {opt}
                                            {isSelected && <div className="w-4 h-4 rounded-full bg-greenmind-primary"></div>}
                                        </button>
                                    );
                                })}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="fixed bottom-0 left-0 right-0 p-5 bg-white border-t border-gray-100 shadow-[0_-5px_20px_rgba(0,0,0,0.05)]">
                <Button 
                    fullWidth 
                    onClick={handleSubmit} 
                    disabled={!allAnswered}
                    className={`${!allAnswered ? 'bg-gray-300 shadow-none' : 'bg-greenmind-primary shadow-lg shadow-green-200'}`}
                >
                    {allAnswered ? 'NỘP BÀI' : `Hoàn thành ${Object.keys(answers).length}/${MOCK_QUIZ.length}`}
                </Button>
            </div>
        </div>
    );
};

// --- 4. QUIZ RESULT SCREEN ---
interface QuizResultProps {
    score: number;
    total: number;
    earnedCoins: number;
    onNavigate: (screen: AppScreen) => void;
}

export const QuizResultScreen: React.FC<QuizResultProps> = ({ score, total, earnedCoins, onNavigate }) => {
    
    // Simulate Certificate Alert on mount
    React.useEffect(() => {
        setTimeout(() => {
            alert("Bạn đã nhận giấy chứng nhận 'Hiệp Sĩ Xanh'!");
        }, 800);
    }, []);

    return (
        <div className="flex flex-col h-full bg-white animate-fade-in relative font-sans items-center justify-center p-6 text-center">
             <div className="w-32 h-32 bg-yellow-50 rounded-full flex items-center justify-center mb-6 animate-bounce-slow">
                 <Trophy className="w-16 h-16 text-yellow-500" />
             </div>

             <h1 className="text-3xl font-display font-black text-gray-800 mb-2">Kết Quả</h1>
             <p className="text-gray-500 mb-8">Bạn đã hoàn thành bài thi trắc nghiệm</p>

             <div className="grid grid-cols-2 gap-4 w-full mb-8">
                 <div className="bg-green-50 p-4 rounded-2xl border border-green-100">
                     <span className="block text-gray-500 text-xs font-bold uppercase mb-1">Câu đúng</span>
                     <span className="text-3xl font-black text-greenmind-primary">{score}/{total}</span>
                 </div>
                 <div className="bg-yellow-50 p-4 rounded-2xl border border-yellow-100">
                     <span className="block text-gray-500 text-xs font-bold uppercase mb-1">Xu thưởng</span>
                     <span className="text-3xl font-black text-yellow-600">+{earnedCoins}</span>
                 </div>
             </div>

             <div className="space-y-3 w-full">
                 <Button 
                    fullWidth 
                    onClick={() => onNavigate(AppScreen.CONTEST_LIST)} 
                    className="bg-greenmind-primary shadow-lg shadow-green-200"
                >
                    Quay lại trang Cuộc Thi
                 </Button>
                 <Button 
                    fullWidth 
                    variant="ghost"
                    onClick={() => onNavigate(AppScreen.DASHBOARD)} 
                >
                    Trang chủ
                 </Button>
             </div>
        </div>
    );
};
