import React from 'react';
import { AppScreen } from '../types';
import { Button } from './Shared';
import { ArrowLeft, Search, MoreHorizontal, Lock, Play, Clock, FileText, Home, Trophy, Coins, Users, User, Moon } from 'lucide-react';

// ==========================================
// 1. BAO LI XI FLOW
// ==========================================

// --- A. BOOK LOCKED SCREEN ---
interface BookLockedProps {
  onNavigate: (screen: AppScreen) => void;
  onUnlock: (cost: number, onSuccess: () => void) => void;
}

export const BookLockedScreen: React.FC<BookLockedProps> = ({ onNavigate, onUnlock }) => {
  return (
    <div className="flex flex-col h-full bg-[#F8F9FA] animate-fade-in relative font-sans">
      {/* Header */}
      <div className="flex items-center justify-between p-4 pt-6 bg-white shadow-sm z-30 sticky top-0">
        <button onClick={() => onNavigate(AppScreen.DASHBOARD)} className="p-2">
          <ArrowLeft className="w-6 h-6 text-gray-700" />
        </button>
        <h1 className="text-xl font-display font-bold text-gray-800">Đọc sách</h1>
        <button className="p-2">
          <MoreHorizontal className="w-6 h-6 text-gray-700" />
        </button>
      </div>

      <div className="flex-1 p-5 pb-20">
        {/* Search Bar */}
        <div className="relative mb-6">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input 
            type="text" 
            placeholder="Tìm kiếm" 
            className="w-full h-12 rounded-full border border-gray-200 pl-12 pr-4 outline-none focus:border-greenmind-primary"
          />
        </div>

        {/* Locked Card */}
        <div className="bg-white rounded-[2rem] p-6 shadow-card flex flex-col items-center text-center relative overflow-hidden mb-6">
          {/* Cover Image Placeholder */}
          <div className="w-48 h-64 bg-red-100 rounded-xl mb-4 relative flex items-center justify-center border-4 border-white shadow-sm">
             {/* Mock Book Cover Art */}
             <div className="absolute inset-0 flex flex-col items-center justify-center opacity-50">
                <span className="text-red-500 font-display font-black text-2xl rotate-[-10deg]">LÌ XÌ</span>
                <span className="text-yellow-600 font-display font-bold text-lg">TẾT 2024</span>
             </div>
             
             {/* Lock Overlay */}
             <div className="absolute inset-0 bg-black/40 rounded-xl flex items-center justify-center backdrop-blur-[2px]">
                <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-md border border-white/50">
                    <Lock className="w-8 h-8 text-white" />
                </div>
             </div>
          </div>

          <h2 className="text-red-500 font-bold text-lg mb-1">TẬP TRUYỆN ĐẶC BIỆT:</h2>
          <h3 className="text-yellow-600 font-bold text-xl mb-2">Bao lì xì may mắn</h3>
          
          <div className="flex items-center gap-2 mb-6">
            <span className="text-gray-400 text-sm">Mở khóa để đọc</span>
            <span className="text-orange-500 font-black text-xl">50 xu</span>
          </div>

          <p className="text-gray-500 text-sm leading-relaxed mb-4 text-left">
            Câu chuyện kể về hành trình của Biệt Đội Xanh trong dịp Tết Nguyên Đán. Các bạn nhỏ học cách làm bao lì xì từ giấy tái chế để tặng ông bà, vừa ý nghĩa vừa bảo vệ môi trường.
          </p>
        </div>
      </div>

      {/* Bottom Action */}
      <div className="p-6 bg-white border-t border-gray-100 sticky bottom-0 z-20">
        <Button 
            fullWidth 
            className="bg-red-500 shadow-red-200 hover:bg-red-600"
            onClick={() => onUnlock(50, () => onNavigate(AppScreen.EPISODE_DETAIL))}
        >
            MỞ KHÓA NGAY
        </Button>
      </div>
    </div>
  );
};

// --- B. EPISODE DETAIL SCREEN ---
interface EpisodeDetailProps {
  onNavigate: (screen: AppScreen) => void;
}

export const EpisodeDetailScreen: React.FC<EpisodeDetailProps> = ({ onNavigate }) => {
  return (
    <div className="flex flex-col h-full bg-[#F8F9FA] animate-fade-in relative font-sans">
      {/* Header */}
      <div className="flex items-center justify-between p-4 pt-6 bg-white shadow-sm z-30 sticky top-0">
        <button onClick={() => onNavigate(AppScreen.BOOK_LOCKED)} className="p-2">
          <ArrowLeft className="w-6 h-6 text-gray-700" />
        </button>
        <h1 className="text-xl font-display font-bold text-gray-800">TẬP ĐẶC BIỆT</h1>
        <button className="p-2">
          <MoreHorizontal className="w-6 h-6 text-gray-700" />
        </button>
      </div>

      <div className="pb-20">
         {/* Decorative Title */}
         <div className="text-center py-6 relative">
            <div className="absolute top-2 left-10 text-2xl opacity-50">🌸</div>
            <div className="absolute bottom-2 right-10 text-2xl opacity-50">🌼</div>
            <h2 className="text-red-500 font-bold text-lg">TẬP TRUYỆN ĐẶC BIỆT</h2>
            <h3 className="text-orange-500 font-bold text-2xl font-display">Bao lì xì may mắn</h3>
         </div>

         {/* Video Thumbnail */}
         <div className="px-5 mb-6">
            <div 
                className="w-full aspect-video bg-gray-800 rounded-2xl shadow-lg relative overflow-hidden group cursor-pointer"
                onClick={() => onNavigate(AppScreen.FULL_STORY)}
            >
                {/* Mock Thumbnail Image */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex flex-col items-center justify-center">
                    <img 
                        src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" 
                        className="absolute w-20 h-20 left-10 opacity-50 blur-sm" 
                        alt=""
                    />
                     <img 
                        src="https://api.dicebear.com/7.x/avataaars/svg?seed=Annie" 
                        className="absolute w-20 h-20 right-10 opacity-50 blur-sm" 
                        alt=""
                    />
                </div>

                {/* Play Button */}
                <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center border border-white/50 group-hover:scale-110 transition-transform">
                        <Play className="w-8 h-8 text-white fill-current ml-1" />
                    </div>
                </div>
                
                <span className="absolute bottom-3 right-3 bg-black/70 text-white text-xs font-bold px-2 py-1 rounded-md">
                    05:15
                </span>
            </div>
         </div>

         {/* Info Section */}
         <div className="px-6 space-y-4">
            <div className="flex items-start gap-2">
                <Clock className="w-5 h-5 text-yellow-600 mt-0.5" />
                <div>
                    <span className="font-bold text-yellow-600 block mb-1">Thời lượng:</span>
                    <span className="text-gray-600 text-sm">5 phút 15 giây</span>
                </div>
            </div>
            
            <div className="flex items-start gap-2">
                <FileText className="w-5 h-5 text-yellow-600 mt-0.5" />
                <div>
                    <span className="font-bold text-yellow-600 block mb-1">Nội dung:</span>
                    <p className="text-gray-600 text-sm leading-relaxed">
                        Câu chuyện kể về hành trình của Biệt Đội Xanh trong dịp Tết Nguyên Đán. Các bạn nhỏ học cách làm bao lì xì từ giấy tái chế để tặng ông bà, vừa ý nghĩa vừa bảo vệ môi trường.
                    </p>
                </div>
            </div>
         </div>
      </div>
    </div>
  );
};

// --- C. FULL STORY SCREEN ---
interface FullStoryProps {
  onNavigate: (screen: AppScreen) => void;
}

export const FullScreenStoryScreen: React.FC<FullStoryProps> = ({ onNavigate }) => {
  return (
    <div className="flex flex-col h-full bg-[#E8F5E9] animate-fade-in relative font-sans">
       {/* Header */}
       <div className="flex items-center justify-between p-4 pt-6 bg-transparent z-10 absolute top-0 left-0 right-0">
        <button onClick={() => onNavigate(AppScreen.DASHBOARD)} className="p-2 bg-white/50 rounded-full backdrop-blur-sm shadow-sm">
          <ArrowLeft className="w-6 h-6 text-gray-800" />
        </button>
        <h1 className="text-xl font-display font-bold text-gray-800 bg-white/50 px-4 py-1 rounded-full backdrop-blur-sm">TẬP ĐẶC BIỆT</h1>
        <button className="p-2 bg-white/50 rounded-full backdrop-blur-sm shadow-sm">
          <MoreHorizontal className="w-6 h-6 text-gray-800" />
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col items-center justify-center p-4">
          <div className="w-full h-full max-h-[80vh] bg-white rounded-2xl shadow-xl overflow-hidden relative">
              {/* Scene Illustration */}
              <div className="absolute inset-0 bg-gradient-to-b from-yellow-100 to-red-50 flex flex-col items-center justify-center">
                 <div className="text-center mb-8">
                     <h2 className="text-3xl font-display font-black text-red-500 mb-2">CHÚC MỪNG NĂM MỚI</h2>
                     <div className="flex justify-center gap-4 mt-8">
                        {/* Mock Characters in Ao Dai */}
                        <div className="w-20 h-32 bg-red-400 rounded-t-full rounded-b-xl shadow-md relative">
                            <div className="absolute -top-6 left-2 w-16 h-16 bg-black/80 rounded-full"></div>
                        </div>
                         <div className="w-20 h-32 bg-blue-400 rounded-t-full rounded-b-xl shadow-md relative">
                            <div className="absolute -top-6 left-2 w-16 h-16 bg-black/80 rounded-full"></div>
                        </div>
                     </div>
                 </div>
                 <p className="px-8 text-center text-gray-600 font-medium">
                     "Biệt Đội Xanh cùng nhau khoe những chiếc bao lì xì handmade xinh xắn..."
                 </p>
              </div>
          </div>
      </div>
    </div>
  );
};


// ==========================================
// 2. TRUNG THU FLOW
// ==========================================

// --- D. TRUNG THU LOCKED SCREEN ---
interface TrungThuLockedProps {
  onNavigate: (screen: AppScreen) => void;
  onUnlock: (cost: number, onSuccess: () => void) => void;
}

export const TrungThuLockedScreen: React.FC<TrungThuLockedProps> = ({ onNavigate, onUnlock }) => {
  return (
    <div className="flex flex-col h-full bg-[#F8F9FA] animate-fade-in relative font-sans">
      {/* Header */}
      <div className="flex items-center justify-between p-4 pt-6 bg-white shadow-sm z-30 sticky top-0">
        <button onClick={() => onNavigate(AppScreen.DASHBOARD)} className="p-2">
          <ArrowLeft className="w-6 h-6 text-gray-700" />
        </button>
        <h1 className="text-xl font-display font-bold text-gray-800">Đọc sách</h1>
        <button className="p-2">
          <MoreHorizontal className="w-6 h-6 text-gray-700" />
        </button>
      </div>

      <div className="flex-1 p-5 pb-20">
        {/* Search Bar */}
        <div className="relative mb-6">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input 
            type="text" 
            placeholder="Tìm kiếm" 
            className="w-full h-12 rounded-full border border-gray-200 pl-12 pr-4 outline-none focus:border-greenmind-primary"
          />
        </div>

        {/* Locked Card */}
        <div className="bg-white rounded-[2rem] p-6 shadow-card flex flex-col items-center text-center relative overflow-hidden mb-6">
          {/* Cover Image Placeholder */}
          <div className="w-48 h-64 bg-indigo-100 rounded-xl mb-4 relative flex items-center justify-center border-4 border-white shadow-sm">
             {/* Mock Book Cover Art */}
             <div className="absolute inset-0 flex flex-col items-center justify-center opacity-50">
                <Moon className="w-16 h-16 text-yellow-400 fill-current mb-2" />
                <span className="text-indigo-800 font-display font-black text-lg">TRUNG THU</span>
             </div>
             
             {/* Lock Overlay */}
             <div className="absolute inset-0 bg-black/40 rounded-xl flex items-center justify-center backdrop-blur-[2px]">
                <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-md border border-white/50">
                    <Lock className="w-8 h-8 text-white" />
                </div>
             </div>
          </div>

          <h2 className="text-red-500 font-bold text-lg mb-1">TẬP TRUYỆN ĐẶC BIỆT:</h2>
          <h3 className="text-yellow-600 font-bold text-xl mb-2">Đêm trung thu đáng nhớ</h3>
          
          <div className="flex items-center gap-2 mb-6">
            <span className="text-gray-400 text-sm">Mở khóa để đọc</span>
            <span className="text-orange-500 font-black text-xl">50 xu</span>
          </div>

          <p className="text-gray-500 text-sm leading-relaxed mb-4 text-left">
            Cùng Biệt Đội Xanh khám phá nguồn gốc của Tết Trung Thu và tự tay làm những chiếc đèn lồng lung linh từ vỏ lon nước ngọt. Một đêm trăng rằm đầy niềm vui và tiếng cười!
          </p>
        </div>
      </div>

      {/* Bottom Action */}
      <div className="p-6 bg-white border-t border-gray-100 sticky bottom-0 z-20">
        <Button 
            fullWidth 
            className="bg-red-500 shadow-red-200 hover:bg-red-600"
            onClick={() => onUnlock(50, () => onNavigate(AppScreen.TRUNG_THU_EPISODE))}
        >
            MỞ KHÓA NGAY
        </Button>
      </div>
    </div>
  );
};

// --- E. TRUNG THU EPISODE DETAIL SCREEN ---
interface TrungThuEpisodeDetailProps {
  onNavigate: (screen: AppScreen) => void;
}

export const TrungThuEpisodeDetailScreen: React.FC<TrungThuEpisodeDetailProps> = ({ onNavigate }) => {
  return (
    <div className="flex flex-col h-full bg-[#F8F9FA] animate-fade-in relative font-sans">
      {/* Header */}
      <div className="flex items-center justify-between p-4 pt-6 bg-white shadow-sm z-30 sticky top-0">
        <button onClick={() => onNavigate(AppScreen.TRUNG_THU_LOCKED)} className="p-2">
          <ArrowLeft className="w-6 h-6 text-gray-700" />
        </button>
        <h1 className="text-xl font-display font-bold text-gray-800">TẬP ĐẶC BIỆT</h1>
        <button className="p-2">
          <MoreHorizontal className="w-6 h-6 text-gray-700" />
        </button>
      </div>

      <div className="pb-20">
         {/* Decorative Title */}
         <div className="text-center py-6 relative">
            <div className="absolute top-2 left-10 text-2xl opacity-50">🌟</div>
            <div className="absolute bottom-2 right-10 text-2xl opacity-50">🌕</div>
            <h2 className="text-red-500 font-bold text-lg">TẬP TRUYỆN ĐẶC BIỆT</h2>
            <h3 className="text-orange-500 font-bold text-2xl font-display">Đêm trung thu đáng nhớ</h3>
         </div>

         {/* Video Thumbnail */}
         <div className="px-5 mb-6">
            <div 
                className="w-full aspect-video bg-indigo-900 rounded-2xl shadow-lg relative overflow-hidden group cursor-pointer"
                onClick={() => onNavigate(AppScreen.TRUNG_THU_FULL)}
            >
                {/* Mock Thumbnail Image */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex flex-col items-center justify-center">
                    <Moon className="absolute top-4 right-8 w-12 h-12 text-yellow-200 opacity-80" />
                    <img 
                        src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" 
                        className="absolute w-20 h-20 left-10 opacity-50 blur-sm" 
                        alt=""
                    />
                </div>

                {/* Play Button */}
                <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center border border-white/50 group-hover:scale-110 transition-transform">
                        <Play className="w-8 h-8 text-white fill-current ml-1" />
                    </div>
                </div>
                
                <span className="absolute bottom-3 right-3 bg-black/70 text-white text-xs font-bold px-2 py-1 rounded-md">
                    06:30
                </span>
            </div>
         </div>

         {/* Info Section */}
         <div className="px-6 space-y-4">
            <div className="flex items-start gap-2">
                <Clock className="w-5 h-5 text-yellow-600 mt-0.5" />
                <div>
                    <span className="font-bold text-yellow-600 block mb-1">Thời lượng:</span>
                    <span className="text-gray-600 text-sm">6 phút 30 giây</span>
                </div>
            </div>
            
            <div className="flex items-start gap-2">
                <FileText className="w-5 h-5 text-yellow-600 mt-0.5" />
                <div>
                    <span className="font-bold text-yellow-600 block mb-1">Nội dung:</span>
                    <p className="text-gray-600 text-sm leading-relaxed">
                        Cùng Biệt Đội Xanh khám phá nguồn gốc của Tết Trung Thu và tự tay làm những chiếc đèn lồng lung linh từ vỏ lon nước ngọt. Một đêm trăng rằm đầy niềm vui và tiếng cười!
                    </p>
                </div>
            </div>
         </div>
      </div>
    </div>
  );
};

// --- F. TRUNG THU FULL STORY SCREEN ---
interface TrungThuFullStoryProps {
  onNavigate: (screen: AppScreen) => void;
}

export const TrungThuFullScreenStory: React.FC<TrungThuFullStoryProps> = ({ onNavigate }) => {
  return (
    <div className="flex flex-col h-full bg-indigo-50 animate-fade-in relative font-sans">
       {/* Header */}
       <div className="flex items-center justify-between p-4 pt-6 bg-transparent z-10 absolute top-0 left-0 right-0">
        <button onClick={() => onNavigate(AppScreen.DASHBOARD)} className="p-2 bg-white/50 rounded-full backdrop-blur-sm shadow-sm">
          <ArrowLeft className="w-6 h-6 text-gray-800" />
        </button>
        <h1 className="text-xl font-display font-bold text-gray-800 bg-white/50 px-4 py-1 rounded-full backdrop-blur-sm">TẬP ĐẶC BIỆT</h1>
        <button className="p-2 bg-white/50 rounded-full backdrop-blur-sm shadow-sm">
          <MoreHorizontal className="w-6 h-6 text-gray-800" />
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col items-center justify-center p-4">
          <div className="w-full h-full max-h-[80vh] bg-white rounded-2xl shadow-xl overflow-hidden relative">
              {/* Scene Illustration */}
              <div className="absolute inset-0 bg-gradient-to-b from-indigo-900 to-purple-800 flex flex-col items-center justify-center">
                 <div className="text-center mb-8">
                     <Moon className="w-20 h-20 text-yellow-300 mx-auto mb-4 animate-pulse" />
                     <h2 className="text-3xl font-display font-black text-yellow-300 mb-2">ĐÊM TRĂNG RẰM</h2>
                     <div className="flex justify-center gap-4 mt-8">
                        {/* Mock Characters with Lanterns */}
                        <div className="w-16 h-24 bg-red-400 rounded-t-full rounded-b-xl shadow-md relative opacity-80"></div>
                        <div className="w-16 h-24 bg-green-400 rounded-t-full rounded-b-xl shadow-md relative opacity-80"></div>
                     </div>
                 </div>
                 <p className="px-8 text-center text-indigo-100 font-medium">
                     "Ánh trăng sáng rọi xuống sân đình, nơi các bạn nhỏ đang rước đèn..."
                 </p>
              </div>
          </div>
      </div>
    </div>
  );
};