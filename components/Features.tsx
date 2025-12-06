
import React, { useState } from 'react';
import { Product, Post, ParentUser, QuizQuestion } from '../types';
import { Button } from './Shared';
import { Heart, MessageCircle, ShoppingBag, Plus, MapPin, Package, Clock, Share2, Check, User, Gift, X, Star } from 'lucide-react';

// --- MOCK DATA ---
const MOCK_PRODUCTS: Product[] = [
  { id: '1', name: 'Truyện Tranh GreenMind', priceVnd: 50000, pricePoints: 500, imageColor: 'bg-blue-100', co2Impact: '-0.2kg', category: 'Sách' },
  { id: '2', name: 'Bộ DIY Tái Chế', priceVnd: 100000, pricePoints: 1000, imageColor: 'bg-orange-100', co2Impact: '-1.5kg', category: 'Đồ chơi' },
  { id: '3', name: 'Sticker Biệt Đội Xanh', priceVnd: 20000, pricePoints: 200, imageColor: 'bg-green-100', co2Impact: '0kg', category: 'Phụ kiện' },
  { id: '4', name: 'Túi Vải Canvas', priceVnd: 45000, pricePoints: 450, imageColor: 'bg-yellow-100', co2Impact: '-0.8kg', category: 'Thời trang' },
];

const MOCK_POSTS: Post[] = [
  { id: '1', authorName: 'Mẹ Bé Bin', authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Felix', content: 'Hôm nay bé Bin gom được 10 hộp sữa! Tự hào quá các mẹ ơi ❤️', likes: 12, comments: 2, shares: 0, timestamp: '2 giờ trước', isLiked: false },
  { id: '2', authorName: 'Bố Tuấn Anh', authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Bob', content: 'Cuối tuần cả nhà cùng nhau làm đồ tái chế từ chai nhựa. Rất vui và ý nghĩa!', likes: 45, comments: 5, shares: 1, timestamp: '5 giờ trước', isLiked: true },
  { id: '3', authorName: 'GreenMind Admin', authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Green', content: 'Sự kiện đổi pin cũ lấy cây xanh sẽ diễn ra vào chủ nhật tuần này tại công viên Thống Nhất nhé!', likes: 156, comments: 20, shares: 12, timestamp: '1 ngày trước', isLiked: true },
];

const MOCK_QUIZ: QuizQuestion[] = [
  { id: '1', question: 'Vỏ hộp sữa giấy sau khi uống xong nên làm gì?', options: ['Vứt ngay vào thùng rác', 'Làm dẹt, xếp gọn để tái chế', 'Đốt đi'], correctAnswer: 'Làm dẹt, xếp gọn để tái chế' },
  { id: '2', question: 'Loại rác nào sau đây là rác hữu cơ?', options: ['Vỏ chuối', 'Chai nhựa', 'Túi nilon'], correctAnswer: 'Vỏ chuối' },
  { id: '3', question: 'Pin cũ nên được xử lý như thế nào?', options: ['Vứt thùng rác thường', 'Chôn xuống đất', 'Mang đến điểm thu gom pin'], correctAnswer: 'Mang đến điểm thu gom pin' },
];

// --- COMPONENTS ---

// 1. STORE COMPONENT
export const StoreTab: React.FC<{ 
  userPoints: number; 
  onBuy: (cost: number, isPoints: boolean) => void 
}> = ({ userPoints, onBuy }) => {
  const [usePoints, setUsePoints] = useState(true);
  const [cartCount, setCartCount] = useState(0);

  const handleBuy = (product: Product) => {
    const cost = usePoints ? product.pricePoints : product.priceVnd;
    if (usePoints && userPoints < cost) {
      alert("Bạn không đủ Xu!");
      return;
    }
    
    // Simple confirm logic
    const confirmed = window.confirm(`Xác nhận mua "${product.name}" với giá ${cost} ${usePoints ? 'Xu' : 'đ'}?`);
    if (confirmed) {
      onBuy(cost, usePoints);
      setCartCount(prev => prev + 1);
      alert("Đã thêm vào giỏ hàng!");
    }
  };

  return (
    <div className="pb-24 animate-fade-in">
      {/* Store Header */}
      <div className="sticky top-0 bg-white z-10 px-6 py-4 shadow-sm">
        <div className="flex justify-between items-center mb-4">
            <h2 className="text-2xl font-display font-bold text-gray-800">Cửa hàng</h2>
            <div className="relative">
                <ShoppingBag className="w-6 h-6 text-gray-700" />
                {cartCount > 0 && <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">{cartCount}</span>}
            </div>
        </div>

        {/* Currency Toggle */}
        <div className="flex bg-gray-100 p-1 rounded-xl">
            <button 
                onClick={() => setUsePoints(true)}
                className={`flex-1 py-2 text-sm font-bold rounded-lg transition-all ${usePoints ? 'bg-white text-greenmind-primary shadow-sm' : 'text-gray-500'}`}
            >
                Đổi bằng Xu
            </button>
            <button 
                onClick={() => setUsePoints(false)}
                className={`flex-1 py-2 text-sm font-bold rounded-lg transition-all ${!usePoints ? 'bg-white text-gray-800 shadow-sm' : 'text-gray-500'}`}
            >
                Mua tiền mặt
            </button>
        </div>
      </div>

      {/* Product Grid */}
      <div className="p-4 grid grid-cols-2 gap-4">
        {MOCK_PRODUCTS.map(product => (
            <div key={product.id} className="bg-white rounded-2xl p-3 shadow-sm border border-gray-100 flex flex-col">
                <div className={`aspect-square ${product.imageColor} rounded-xl mb-3 flex items-center justify-center relative`}>
                    <Package className="w-12 h-12 text-black/10" />
                    {product.co2Impact !== '0kg' && (
                        <span className="absolute top-2 left-2 bg-green-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                            Giảm {product.co2Impact} CO2
                        </span>
                    )}
                </div>
                <h3 className="font-bold text-gray-800 text-sm mb-1 line-clamp-2 min-h-[2.5em]">{product.name}</h3>
                <div className="mt-auto pt-2 flex items-center justify-between">
                    <span className={`font-bold ${usePoints ? 'text-greenmind-accent' : 'text-gray-900'}`}>
                        {usePoints ? `${product.pricePoints} Xu` : `${(product.priceVnd/1000)}k`}
                    </span>
                    <button 
                        onClick={() => handleBuy(product)}
                        className="w-8 h-8 rounded-full bg-greenmind-primary text-white flex items-center justify-center shadow-md active:scale-95"
                    >
                        <Plus className="w-5 h-5" />
                    </button>
                </div>
            </div>
        ))}
      </div>
    </div>
  );
};

// 2. COMMUNITY COMPONENT
export const CommunityTab: React.FC = () => {
    const [posts, setPosts] = useState(MOCK_POSTS);

    const handleLike = (id: string) => {
        setPosts(posts.map(post => {
            if (post.id === id) {
                return { 
                    ...post, 
                    likes: post.isLiked ? post.likes - 1 : post.likes + 1, 
                    isLiked: !post.isLiked 
                };
            }
            return post;
        }));
    };

    const handleCreatePost = () => {
        const text = prompt("Chia sẻ câu chuyện xanh của bạn:");
        if (text) {
            const newPost: Post = {
                id: Date.now().toString(),
                authorName: 'Tôi',
                authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Me',
                content: text,
                likes: 0,
                comments: 0,
                shares: 0,
                timestamp: 'Vừa xong',
                isLiked: false
            };
            setPosts([newPost, ...posts]);
        }
    };

    return (
        <div className="pb-24 animate-fade-in relative min-h-full">
            <div className="sticky top-0 bg-white z-10 px-6 py-4 border-b border-gray-100">
                <h2 className="text-2xl font-display font-bold text-gray-800">Cộng đồng xanh</h2>
            </div>

            <div className="p-4 space-y-4">
                {posts.map(post => (
                    <div key={post.id} className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100">
                        <div className="flex items-center gap-3 mb-3">
                            <img src={post.authorAvatar} alt="avatar" className="w-10 h-10 rounded-full bg-gray-100" />
                            <div>
                                <h4 className="font-bold text-gray-800 text-sm">{post.authorName}</h4>
                                <span className="text-xs text-gray-400">{post.timestamp}</span>
                            </div>
                        </div>
                        <p className="text-gray-600 text-sm mb-4 leading-relaxed">{post.content}</p>
                        
                        <div className="flex items-center gap-6 pt-2 border-t border-gray-50">
                            <button 
                                onClick={() => handleLike(post.id)}
                                className={`flex items-center gap-2 text-sm transition-colors ${post.isLiked ? 'text-red-500 font-bold' : 'text-gray-500'}`}
                            >
                                <Heart className={`w-5 h-5 ${post.isLiked ? 'fill-current' : ''}`} />
                                {post.likes}
                            </button>
                            <button className="flex items-center gap-2 text-sm text-gray-500 hover:text-gray-800">
                                <MessageCircle className="w-5 h-5" />
                                Bình luận
                            </button>
                            <button className="ml-auto text-gray-400">
                                <Share2 className="w-5 h-5" />
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {/* FAB for Create Post */}
            <button 
                onClick={handleCreatePost}
                className="fixed bottom-24 right-4 w-14 h-14 bg-greenmind-primary rounded-full text-white shadow-xl shadow-green-500/30 flex items-center justify-center animate-bounce"
            >
                <Plus className="w-8 h-8" />
            </button>
        </div>
    );
};

// 3. PROFILE COMPONENT
export const ProfileTab: React.FC<{ user: ParentUser }> = ({ user }) => {
    return (
        <div className="pb-24 animate-fade-in bg-gray-50 min-h-full">
             <div className="bg-white p-6 pb-8 rounded-b-[2rem] shadow-sm mb-6">
                <div className="flex items-center gap-4">
                    <div className="w-20 h-20 rounded-full bg-green-100 border-4 border-white shadow-lg overflow-hidden">
                         <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user.name}`} alt="avatar" className="w-full h-full" />
                    </div>
                    <div>
                        <h2 className="text-xl font-bold text-gray-800">{user.name}</h2>
                        <p className="text-gray-500 text-sm mb-2">{user.phoneNumber}</p>
                        <div className="bg-green-50 text-greenmind-primary text-xs font-bold px-3 py-1 rounded-full inline-block">
                            Thành viên Hạng Vàng
                        </div>
                    </div>
                </div>
             </div>

             <div className="px-4 space-y-4">
                {/* Info Card */}
                <div className="bg-white p-4 rounded-xl shadow-sm">
                    <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
                        <User className="w-5 h-5 text-greenmind-primary" /> Thông tin
                    </h3>
                    <div className="space-y-3">
                        <div className="flex justify-between text-sm">
                            <span className="text-gray-500">Địa chỉ</span>
                            <span className="font-medium text-gray-800 text-right max-w-[200px]">{user.address}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                             <span className="text-gray-500">Ngày tham gia</span>
                             <span className="font-medium text-gray-800">20/10/2023</span>
                        </div>
                    </div>
                </div>

                {/* Kids Profiles */}
                <div className="bg-white p-4 rounded-xl shadow-sm">
                    <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
                        <Star className="w-5 h-5 text-yellow-400 fill-current" /> Hồ sơ các bé
                    </h3>
                    <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
                        {user.children.map(child => (
                            <div key={child.id} className="flex flex-col items-center min-w-[80px]">
                                <img src={child.avatarUrl} className="w-14 h-14 rounded-full bg-gray-100 mb-2 border-2 border-green-200" alt={child.name} />
                                <span className="text-xs font-bold text-gray-700">{child.name}</span>
                            </div>
                        ))}
                         <button className="flex flex-col items-center justify-center min-w-[80px] group">
                            <div className="w-14 h-14 rounded-full bg-gray-50 border-2 border-dashed border-gray-300 flex items-center justify-center group-hover:border-greenmind-primary transition-colors">
                                <Plus className="w-6 h-6 text-gray-400 group-hover:text-greenmind-primary" />
                            </div>
                            <span className="text-xs font-medium text-gray-400 mt-2">Thêm bé</span>
                        </button>
                    </div>
                </div>

                 {/* Order History */}
                 <div className="bg-white p-4 rounded-xl shadow-sm">
                    <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
                        <Clock className="w-5 h-5 text-blue-500" /> Lịch sử đơn hàng
                    </h3>
                    <div className="space-y-4">
                        <div className="flex items-center gap-3">
                             <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                                <Package className="w-5 h-5 text-orange-500" />
                             </div>
                             <div className="flex-1">
                                <h4 className="text-sm font-bold text-gray-800">Bộ DIY Tái Chế</h4>
                                <p className="text-xs text-gray-400">Hôm qua - 1000 Xu</p>
                             </div>
                             <span className="text-xs font-bold text-green-600 bg-green-50 px-2 py-1 rounded">Hoàn thành</span>
                        </div>
                    </div>
                </div>
             </div>
        </div>
    );
};

// 4. QUIZ COMPONENT (Fullscreen Game)
export const QuizGame: React.FC<{ 
    onClose: () => void;
    onComplete: (score: number) => void;
}> = ({ onClose, onComplete }) => {
    const [currentQ, setCurrentQ] = useState(0);
    const [score, setScore] = useState(0);
    const [showResult, setShowResult] = useState(false);
    const [selected, setSelected] = useState<string | null>(null);

    const handleAnswer = (option: string) => {
        setSelected(option);
        const correct = option === MOCK_QUIZ[currentQ].correctAnswer;
        if (correct) setScore(s => s + 1);

        // Delay for feedback
        setTimeout(() => {
            if (currentQ < MOCK_QUIZ.length - 1) {
                setCurrentQ(currentQ + 1);
                setSelected(null);
            } else {
                setShowResult(true);
            }
        }, 1000);
    };

    if (showResult) {
        return (
            <div className="fixed inset-0 z-50 bg-greenmind-primary flex flex-col items-center justify-center p-8 animate-fade-in text-white">
                 <Gift className="w-24 h-24 text-yellow-300 animate-bounce mb-6" />
                 <h2 className="text-4xl font-display font-bold mb-2">Chúc mừng!</h2>
                 <p className="text-xl opacity-90 mb-8">Bạn trả lời đúng {score}/{MOCK_QUIZ.length} câu</p>
                 
                 <div className="bg-white/20 p-6 rounded-2xl w-full max-w-sm mb-8 backdrop-blur-sm">
                    <div className="flex justify-between items-center text-lg font-bold mb-2">
                        <span>Phần thưởng:</span>
                        <span className="text-yellow-300">+{score * 50} Xu</span>
                    </div>
                    <div className="w-full bg-white/30 h-2 rounded-full overflow-hidden">
                        <div className="bg-yellow-400 h-full" style={{ width: '100%' }}></div>
                    </div>
                 </div>

                 <Button 
                    variant="social" 
                    fullWidth 
                    onClick={() => onComplete(score * 50)} 
                    className="bg-white text-greenmind-primary hover:bg-gray-100 font-bold"
                >
                    Nhận thưởng ngay
                 </Button>
            </div>
        );
    }

    const question = MOCK_QUIZ[currentQ];

    return (
        <div className="fixed inset-0 z-50 bg-green-50 flex flex-col h-full">
            <div className="bg-greenmind-primary p-6 pt-12 pb-12 rounded-b-[3rem] shadow-lg relative">
                <button onClick={onClose} className="absolute top-6 left-6 text-white/80 hover:text-white">
                    <X className="w-8 h-8" />
                </button>
                <div className="text-center text-white">
                    <span className="opacity-80 font-bold tracking-widest text-sm">CÂU HỎI {currentQ + 1}/{MOCK_QUIZ.length}</span>
                    <h2 className="text-xl font-bold mt-4 leading-relaxed">{question.question}</h2>
                </div>
                {/* Timer Mock */}
                <div className="absolute bottom-[-20px] left-1/2 -translate-x-1/2 w-16 h-16 bg-white rounded-full border-4 border-yellow-400 flex items-center justify-center shadow-lg font-bold text-gray-700 text-xl">
                    15
                </div>
            </div>

            <div className="flex-1 px-6 pt-16 pb-8 flex flex-col justify-center gap-4">
                {question.options.map((opt, idx) => {
                    const isSelected = selected === opt;
                    const isCorrect = opt === question.correctAnswer;
                    let bgClass = "bg-white border-gray-200";
                    
                    if (isSelected) {
                        bgClass = isCorrect ? "bg-green-100 border-green-500" : "bg-red-100 border-red-500";
                    }

                    return (
                        <button
                            key={idx}
                            onClick={() => !selected && handleAnswer(opt)}
                            className={`w-full p-4 rounded-xl border-2 text-left font-bold transition-all ${bgClass} shadow-sm active:scale-95 text-gray-700`}
                        >
                            {opt}
                        </button>
                    )
                })}
            </div>
        </div>
    );
};
