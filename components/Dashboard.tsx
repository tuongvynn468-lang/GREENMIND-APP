import React from 'react';
import { ParentUser, DashboardTab, AppScreen, CartItem } from '../types';
import { ShoppingCart, Search, Mic, Home, Trophy, Coins, Users, User, ChevronRight, Gift, QrCode, Store, ShoppingBag, Clock, Package, Star, Plus, Truck } from 'lucide-react';
import { ContestListContent } from './ContestScreens';
import { StoreScreen } from './StoreScreens';

interface DashboardProps {
  user: ParentUser;
  activeTab: DashboardTab;
  onTabChange: (tab: DashboardTab) => void;
  onUpdatePoints: (amount: number) => void;
  onUpdateCO2: (amount: number) => void;
  onLogout: () => void;
  onNavigate: (screen: AppScreen) => void;
  cart: CartItem[];
  onAddToCart: (product: any) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ 
  user, 
  activeTab, 
  onTabChange, 
  onUpdatePoints, 
  onUpdateCO2, 
  onLogout, 
  onNavigate,
  cart,
  onAddToCart
}) => {

  const cartItemCount = cart.reduce((acc, item) => acc + item.qty, 0);

  // Render just the content of the active tab. 
  // The Shell in App.tsx handles the container and nav bar.
  
  if (activeTab === DashboardTab.HOME) {
      return (
          <HomeTab 
              user={user} 
              onNavigate={onNavigate}
              cartItemCount={cartItemCount}
          />
      );
  }
  
  if (activeTab === DashboardTab.CONTEST) {
      return <ContestListContent onNavigate={onNavigate} />;
  }
  
  if (activeTab === DashboardTab.STORE) {
      return (
          <StoreScreen 
              onNavigate={onNavigate} 
              cart={cart}
              onAddToCart={onAddToCart}
          />
      );
  }

  if (activeTab === DashboardTab.PROFILE) {
      return <ProfileTab user={user} onNavigate={onNavigate} />;
  }

  // Fallback for other tabs (EARN, COMMUNITY) if they are routed here, 
  // though App.tsx handles them as separate screens mostly.
  return (
      <div className="flex flex-col items-center justify-center h-full text-gray-400 p-8 text-center">
          <p>Đang tải nội dung cho {activeTab}...</p>
          <button className="mt-4 text-greenmind-primary underline" onClick={() => onNavigate(AppScreen.DASHBOARD)}>
              Tải lại
          </button>
      </div>
  );
};

// --- HOME TAB (Biệt Đội Xanh Layout) ---
const HomeTab: React.FC<{ user: ParentUser; onNavigate: (screen: AppScreen) => void; cartItemCount: number }> = ({ user, onNavigate, cartItemCount }) => {
    return (
        <div className="px-5 pt-6 pb-10 animate-slide-up bg-[#F8F9FA] min-h-full">
            
            {/* A. HEADER SECTION */}
            <div className="flex items-center gap-3 mb-5">
                <div className="flex-1 flex flex-col justify-center">
                    <span className="text-gray-500 text-sm font-medium">Xin chào,</span>
                    <h1 className="text-xl font-display font-bold text-gray-800 leading-tight">{user.name || 'Bạn mới'}</h1>
                </div>
                
                <div className="flex items-center gap-3">
                     <button 
                        className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm text-gray-600 active:bg-gray-50"
                        onClick={() => alert("Mở QR scanner")}
                     >
                         <QrCode className="w-6 h-6" />
                     </button>
                     <button 
                        onClick={() => onNavigate(AppScreen.CART_SCREEN)}
                        className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm text-greenmind-primary relative active:bg-gray-50"
                     >
                         <ShoppingCart className="w-6 h-6" />
                         {cartItemCount > 0 && (
                            <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full text-white text-[10px] flex items-center justify-center font-bold border-2 border-white">{cartItemCount}</span>
                         )}
                     </button>
                </div>
            </div>

            {/* B. SEARCH BAR */}
            <div 
                className="w-full h-12 bg-white rounded-full shadow-card flex items-center px-4 mb-6 transition-all ring-1 ring-gray-100"
                onClick={() => alert("Focus Search")}
            >
                <Search className="w-5 h-5 text-greenmind-primary mr-3" />
                <span className="flex-1 text-gray-400 font-medium text-sm">Tìm kiếm...</span>
                <Mic className="w-5 h-5 text-gray-400" />
            </div>

            {/* C. BANNER SECTION */}
            <div 
                className="w-full aspect-[2/1] bg-gradient-to-br from-[#A5D6A7] to-[#F0F4C3] rounded-[1.5rem] shadow-soft relative overflow-hidden mb-8 flex items-center justify-center cursor-pointer active:scale-[0.98] transition-transform"
                onClick={() => onNavigate(AppScreen.CONTEST_DETAIL)}
            >
                 <div className="absolute top-4 left-4 w-8 h-8 rounded-full bg-white/40 blur-sm"></div>
                 <div className="text-center p-4 z-10">
                    <span className="bg-green-600 text-white text-[10px] font-bold px-2 py-1 rounded-full mb-2 inline-block">SỰ KIỆN HOT</span>
                    <h3 className="text-2xl font-display font-black text-white drop-shadow-md leading-tight">
                        Cuộc thi<br/>Trải nghiệm xanh
                    </h3>
                 </div>
            </div>

            {/* D. SECTION 1: Biệt Đội Xanh */}
            <div className="mb-8">
                <div className="flex justify-between items-end mb-4">
                    <h2 className="text-lg font-bold text-gray-800 leading-tight max-w-[80%]">
                        Xem ngay "Biệt Đội Xanh" bản giới hạn
                    </h2>
                    <ChevronRight className="w-5 h-5 text-gray-400" />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                    <CardItem 
                        title="Bao lì xì may mắn" 
                        bgColor="bg-red-50" 
                        iconColor="text-red-500"
                        onClick={() => onNavigate(AppScreen.BOOK_LOCKED)}
                    />
                    <CardItem 
                        title="Sân trung thu đáng nhớ" 
                        bgColor="bg-indigo-50" 
                        iconColor="text-indigo-500"
                        onClick={() => onNavigate(AppScreen.TRUNG_THU_LOCKED)}
                    />
                </div>
            </div>

            {/* E. SECTION 2: Tích xu */}
            <div className="mb-8">
                 <div className="flex justify-between items-center mb-4">
                    <h2 className="text-lg font-bold text-gray-800">
                        Tích xu "xanh" - Đổi quà "xịn"
                    </h2>
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <CardItem 
                        title="Thể lệ tích xu" 
                        bgColor="bg-yellow-50" 
                        iconColor="text-yellow-600"
                        onClick={() => onNavigate(AppScreen.EARN_COINS)}
                    />
                    <CardItem 
                        title="Quà tặng xịn xò" 
                        bgColor="bg-green-50" 
                        iconColor="text-green-600"
                        onClick={() => onNavigate(AppScreen.REDEEM_REWARDS)}
                    />
                </div>
            </div>
        </div>
    );
}

// --- PROFILE TAB ---
export const ProfileTab: React.FC<{ user: ParentUser; onNavigate: (screen: AppScreen) => void }> = ({ user, onNavigate }) => {
    return (
        <div className="pb-10 animate-fade-in bg-gray-50 min-h-full">
             <div className="bg-white p-6 pb-8 rounded-b-[2rem] shadow-sm mb-6">
                <div className="flex items-center gap-4">
                    <div className="w-20 h-20 rounded-full bg-green-100 border-4 border-white shadow-lg overflow-hidden">
                         <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user.name}`} alt="avatar" className="w-full h-full" />
                    </div>
                    <div>
                        <h2 className="text-xl font-bold text-gray-800">{user.name || 'Bạn mới'}</h2>
                        <p className="text-gray-500 text-sm mb-2">{user.phoneNumber}</p>
                        <div className="bg-green-50 text-greenmind-primary text-xs font-bold px-3 py-1 rounded-full inline-block">
                            Thành viên Hạng Vàng
                        </div>
                    </div>
                </div>
             </div>

             <div className="px-4 space-y-4">
                 {/* Order History Link */}
                 <div className="bg-white p-4 rounded-xl shadow-sm cursor-pointer active:scale-[0.98] transition-transform" onClick={() => onNavigate(AppScreen.ORDER_LIST)}>
                    <h3 className="font-bold text-gray-800 mb-4 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <Clock className="w-5 h-5 text-blue-500" /> Đơn hàng của tôi
                        </div>
                        <ChevronRight className="w-5 h-5 text-gray-400" />
                    </h3>
                    <div className="flex justify-between px-2">
                        <div className="flex flex-col items-center gap-1">
                            <Package className="w-6 h-6 text-gray-400" />
                            <span className="text-xs text-gray-500">Chờ xác nhận</span>
                        </div>
                         <div className="flex flex-col items-center gap-1">
                            <Truck className="w-6 h-6 text-gray-400" />
                            <span className="text-xs text-gray-500">Đang giao</span>
                        </div>
                         <div className="flex flex-col items-center gap-1">
                            <Star className="w-6 h-6 text-gray-400" />
                            <span className="text-xs text-gray-500">Đánh giá</span>
                        </div>
                    </div>
                </div>

                {/* Info Card */}
                <div className="bg-white p-4 rounded-xl shadow-sm">
                    <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
                        <User className="w-5 h-5 text-greenmind-primary" /> Thông tin cá nhân
                    </h3>
                    <div className="space-y-3">
                        <div className="flex justify-between text-sm">
                            <span className="text-gray-500">Địa chỉ</span>
                            <span className="font-medium text-gray-800 text-right max-w-[200px]">{user.address || "Chưa cập nhật"}</span>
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
             </div>
        </div>
    );
};

// --- HELPER COMPONENTS ---

const CardItem: React.FC<{ title: string; bgColor: string; iconColor: string; onClick: () => void }> = ({ title, bgColor, iconColor, onClick }) => (
    <div 
        onClick={onClick}
        className="bg-white p-4 rounded-[1.5rem] shadow-card flex flex-col items-center gap-3 active:scale-95 transition-transform cursor-pointer h-40 justify-center hover:shadow-lg"
    >
        <div className={`w-14 h-14 ${bgColor} rounded-full flex items-center justify-center mb-1`}>
            <Gift className={`w-7 h-7 ${iconColor}`} />
        </div>
        <span className="text-sm font-bold text-gray-700 text-center leading-tight px-1">
            {title}
        </span>
    </div>
);