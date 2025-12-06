import React from 'react';
import { AppScreen, Transaction } from '../types';
import { Button } from './Shared';
import { ArrowLeft, MoreHorizontal, Medal, ChevronRight, Wallet, History, PlusCircle, MinusCircle, ShoppingBag, Gift, Trophy, Coins, Users, User, Home } from 'lucide-react';

// --- 1. EARN COINS SCREEN ---
interface EarnCoinsProps {
  onNavigate: (screen: AppScreen) => void;
  currentPoints: number;
}

export const EarnCoinsScreen: React.FC<EarnCoinsProps> = ({ onNavigate, currentPoints }) => {
  
  const getTier = (points: number) => {
    if (points >= 200) return { name: 'Kim Cương', color: 'text-cyan-500', iconColor: 'text-cyan-500' };
    if (points >= 100) return { name: 'Vàng', color: 'text-yellow-500', iconColor: 'text-yellow-500' };
    if (points >= 50) return { name: 'Bạc', color: 'text-gray-400', iconColor: 'text-gray-400' };
    return { name: 'Đồng', color: 'text-orange-700', iconColor: 'text-orange-700' };
  };

  const tier = getTier(currentPoints);

  return (
    <div className="flex flex-col bg-[#F8F9FA] animate-fade-in relative font-sans min-h-full">
      {/* Sticky Header */}
      <div className="flex items-center justify-between p-4 pt-6 bg-white shadow-sm z-30 sticky top-0">
        <button onClick={() => onNavigate(AppScreen.DASHBOARD)} className="p-2">
          <ArrowLeft className="w-6 h-6 text-gray-700" />
        </button>
        <h1 className="text-xl font-display font-bold text-gray-800">Tích xu</h1>
        <button className="p-2">
          <MoreHorizontal className="w-6 h-6 text-gray-700" />
        </button>
      </div>

      <div className="pb-10">
        
        {/* Top Wallet Card */}
        <div className="m-5 bg-white rounded-[2rem] p-6 shadow-card relative overflow-hidden">
            <div className="relative z-10 text-center">
                <p className="text-gray-500 font-bold text-sm mb-2 uppercase tracking-wide">Ví xanh của bạn</p>
                <div className="text-5xl font-display font-black text-greenmind-accent mb-4 drop-shadow-sm">
                    {currentPoints}
                </div>
                
                <div className="inline-flex items-center gap-2 bg-gray-50 px-4 py-2 rounded-full border border-gray-100">
                    <Medal className={`w-5 h-5 ${tier.iconColor}`} />
                    <span className="text-gray-600 text-sm font-bold">Hạng thành viên: <span className={`${tier.color} uppercase`}>{tier.name}</span></span>
                </div>
            </div>
            
            <div className="absolute -top-10 -left-10 w-32 h-32 bg-green-50 rounded-full opacity-50"></div>
            <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-yellow-50 rounded-full opacity-50"></div>
        </div>

        {/* Action Section */}
        <div className="px-5 pb-5">
            <h3 className="text-gray-800 font-bold text-lg mb-4 flex items-center gap-2">
                <PlusCircle className="w-5 h-5 text-greenmind-primary" /> Tích thêm xu ngay
            </h3>
            
            <div className="space-y-4">
                
                {/* Card 1: Buy Coins */}
                <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 flex items-center gap-4">
                     <div className="w-14 h-14 bg-red-100 rounded-full flex items-center justify-center flex-shrink-0">
                        <Wallet className="w-7 h-7 text-red-500" />
                    </div>
                    <div className="flex-1">
                        <h4 className="font-bold text-gray-800 text-base mb-1">Mua xu ngay</h4>
                        <p className="text-gray-500 text-xs mb-2">Trăm điều hay, tích xu liền tay.</p>
                        <Button 
                            onClick={() => onNavigate(AppScreen.BUY_COINS)}
                            className="bg-red-500 shadow-red-200 hover:bg-red-600 h-9 text-xs px-4"
                        >
                            MUA XU NGAY
                        </Button>
                    </div>
                </div>

                {/* Card 2: Contest */}
                <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 flex items-center gap-4">
                     <div className="w-14 h-14 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                        <Trophy className="w-7 h-7 text-green-600" />
                    </div>
                    <div className="flex-1">
                        <h4 className="font-bold text-gray-800 text-base mb-1">Cuộc thi: Trải nghiệm xanh</h4>
                        <p className="text-gray-500 text-xs mb-2">Tham gia thử thách, nhận xu thưởng.</p>
                        <Button 
                            onClick={() => onNavigate(AppScreen.CONTEST_DETAIL)}
                            className="bg-green-600 shadow-green-200 hover:bg-green-700 h-9 text-xs px-4"
                        >
                            THAM GIA NGAY
                        </Button>
                    </div>
                </div>

                 {/* Card 3: Recycle */}
                 <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 flex items-center gap-4">
                     <div className="w-14 h-14 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                        <History className="w-7 h-7 text-blue-600" />
                    </div>
                    <div className="flex-1">
                        <h4 className="font-bold text-gray-800 text-base mb-1">Thu hồi vỏ hộp</h4>
                        <p className="text-gray-500 text-xs mb-2">Gom vỏ hộp, đổi xu xanh.</p>
                         <Button 
                            onClick={() => onNavigate(AppScreen.RECYCLE_SCREEN)}
                            className="bg-blue-600 shadow-blue-200 hover:bg-blue-700 h-9 text-xs px-4"
                        >
                            THAM GIA NGAY
                        </Button>
                    </div>
                </div>

            </div>
        </div>

      </div>
    </div>
  );
};

// --- 2. BUY COINS SCREEN ---
interface BuyCoinsProps {
    onNavigate: (screen: AppScreen) => void;
    currentPoints: number;
    transactions: Transaction[];
    onBuyCoins: () => void;
}

export const BuyCoinsScreen: React.FC<BuyCoinsProps> = ({ onNavigate, currentPoints, transactions, onBuyCoins }) => {
    return (
        <div className="flex flex-col bg-[#F8F9FA] animate-fade-in relative font-sans min-h-full">
             {/* Header */}
            <div className="flex items-center justify-between p-4 pt-6 bg-greenmind-primary shadow-sm z-30 sticky top-0 text-white">
                <button onClick={() => onNavigate(AppScreen.EARN_COINS)} className="p-2 hover:bg-white/10 rounded-full">
                    <ArrowLeft className="w-6 h-6 text-white" />
                </button>
                <h1 className="text-xl font-display font-bold">Mua xu</h1>
                <button className="p-2 hover:bg-white/10 rounded-full">
                    <MoreHorizontal className="w-6 h-6 text-white" />
                </button>
            </div>

            {/* Top Green Section */}
            <div className="bg-greenmind-primary px-6 pb-8 pt-2 rounded-b-[2.5rem] shadow-md flex flex-col items-center sticky top-[72px] z-20">
                <span className="text-green-100 font-bold text-sm mb-1 uppercase tracking-widest opacity-80">Ví xanh của bạn</span>
                <span className="text-5xl font-display font-black text-yellow-300 drop-shadow-md mb-6">{currentPoints}</span>
                
                {/* Toggle Buttons */}
                <div className="flex bg-black/20 p-1.5 rounded-full w-full max-w-xs backdrop-blur-sm">
                    <button 
                        onClick={onBuyCoins}
                        className="flex-1 py-2.5 rounded-full bg-white text-greenmind-primary font-bold text-sm shadow-sm transition-transform active:scale-95"
                    >
                        Tích xu
                    </button>
                    <button 
                        onClick={() => onNavigate(AppScreen.REDEEM_REWARDS)}
                        className="flex-1 py-2.5 rounded-full text-white font-bold text-sm hover:bg-white/10 transition-colors"
                    >
                        Dùng xu
                    </button>
                </div>
            </div>

            {/* History Section */}
            <div className="flex-1 px-5 py-6">
                <h3 className="text-gray-800 font-bold text-lg mb-4 flex items-center gap-2">
                    <History className="w-5 h-5 text-gray-500" /> Lịch sử biến động xu
                </h3>

                <div className="space-y-3 pb-20">
                    {transactions.length === 0 ? (
                        <p className="text-center text-gray-400 py-10 italic">Chưa có giao dịch nào</p>
                    ) : (
                        transactions.map(tx => (
                            <div key={tx.id} className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${tx.amount > 0 ? 'bg-green-100' : 'bg-red-100'}`}>
                                        {tx.amount > 0 ? (
                                            <PlusCircle className="w-5 h-5 text-green-600" />
                                        ) : (
                                            <MinusCircle className="w-5 h-5 text-red-500" />
                                        )}
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-gray-800 text-sm">{tx.title}</h4>
                                        <p className="text-xs text-gray-400">{tx.date}</p>
                                    </div>
                                </div>
                                <span className={`font-black text-lg ${tx.amount > 0 ? 'text-green-600' : 'text-gray-800'}`}>
                                    {tx.amount > 0 ? `+${tx.amount}` : tx.amount}
                                </span>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
};

// --- 3. SHOP SCREEN (Placeholder) ---
interface ShopProps {
    onNavigate: (screen: AppScreen) => void;
    currentPoints: number;
}
export const ShopScreen: React.FC<ShopProps> = ({ onNavigate, currentPoints }) => {
    return (
        <div className="flex flex-col bg-[#F8F9FA] animate-fade-in relative font-sans min-h-full">
            <div className="flex items-center justify-between p-4 pt-6 bg-white shadow-sm z-30 sticky top-0">
                <button onClick={() => onNavigate(AppScreen.BUY_COINS)} className="p-2">
                    <ArrowLeft className="w-6 h-6 text-gray-700" />
                </button>
                <h1 className="text-xl font-display font-bold text-gray-800">Cửa hàng</h1>
                 <div className="w-10"></div>
            </div>

            <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
               <p className="text-gray-500">Màn hình này đang được thay thế bởi Tab Cửa hàng mới.</p>
               <Button onClick={() => onNavigate(AppScreen.DASHBOARD)}>Về Trang chủ</Button>
            </div>
        </div>
    )
}