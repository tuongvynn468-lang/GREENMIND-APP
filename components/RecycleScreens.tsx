
import React, { useState, useEffect } from 'react';
import { AppScreen, RecycleShop, DIYItem } from '../types';
import { Button } from './Shared';
import { ArrowLeft, MoreHorizontal, MapPin, Navigation, ChevronRight, Clock, Locate } from 'lucide-react';

// --- MOCK DATA ---
const MOCK_SHOPS: RecycleShop[] = [
    { id: '1', name: 'Tạp hóa cô Thu', address: '15 An Thượng 16', distance: '150m', time: '2 phút', lat: 16.060123, lng: 108.240321 },
    { id: '2', name: 'Mini Mart Hello', address: '123 Châu Thị Vĩnh Tế', distance: '500m', time: '6 phút', lat: 16.055123, lng: 108.235321 },
    { id: '3', name: 'Siêu thị Xanh', address: '45 Ngô Quyền', distance: '1.2km', time: '15 phút', lat: 16.070123, lng: 108.220321 },
];

const MOCK_DIY: DIYItem[] = [
    { 
        id: '1', 
        title: 'HỘP BÚT ĐỂ BÀN CHO BÉ', 
        image: 'https://images.unsplash.com/photo-1513530534585-c7b1394c6d51?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        intro: 'Tận dụng vỏ hộp sữa cũ để làm hộp bút xinh xắn, giúp bàn học gọn gàng hơn.',
        steps: [
            'Bước 1: Rửa sạch và phơi khô vỏ hộp sữa 1 lít.',
            'Bước 2: Cắt bỏ phần đầu hộp, giữ lại chiều cao khoảng 10-15cm.',
            'Bước 3: Dùng giấy màu hoặc vải bọc quanh vỏ hộp.',
            'Bước 4: Trang trí thêm sticker hoặc vẽ hình ngộ nghĩnh.',
            'Bước 5: Đặt bút, thước kẻ vào và sử dụng thôi!'
        ]
    },
    { 
        id: '2', 
        title: 'THÙNG RÁC MINI', 
        image: 'https://images.unsplash.com/photo-1595475267226-304d44490228?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        intro: 'Làm thùng rác nhỏ để bàn từ hộp carton cũ.',
        steps: [
            'Bước 1: Chuẩn bị một hộp carton vuông.',
            'Bước 2: Cắt nắp hộp tạo thành cửa lật.',
            'Bước 3: Dán giấy báo cũ xung quanh để trang trí.',
            'Bước 4: Lót túi nilon nhỏ bên trong để đựng rác vụn.'
        ]
    },
    { 
        id: '3', 
        title: 'TỦ NGĂN KÉO ĐỂ BÀN', 
        image: 'https://images.unsplash.com/photo-1591123720617-d8543afcc00d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        intro: 'Hệ thống ngăn kéo mini từ vỏ hộp diêm hoặc hộp thuốc nhỏ.',
        steps: [
            'Bước 1: Dán 3-4 vỏ hộp thuốc lại với nhau thành chồng.',
            'Bước 2: Bọc viền ngoài bằng bìa cứng.',
            'Bước 3: Gắn hạt cườm làm tay nắm kéo.',
            'Bước 4: Phân loại hạt, ghim, kẹp giấy vào từng ngăn.'
        ]
    },
    { 
        id: '4', 
        title: 'HỘP ĐỰNG KHĂN GIẤY', 
        image: 'https://images.unsplash.com/photo-1585832770485-e68a5db8e156?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        intro: 'Biến vỏ hộp bánh thành hộp đựng khăn giấy rút tiện lợi.',
        steps: [
            'Bước 1: Cắt một khe hở hình chữ nhật trên mặt nắp hộp bánh.',
            'Bước 2: Sơn màu hoặc dán giấy trang trí bên ngoài.',
            'Bước 3: Cho xấp khăn giấy vào bên trong.',
            'Bước 4: Đóng nắp lại và rút khăn giấy qua khe hở.'
        ]
    },
];

// --- 1. RECYCLE SCREEN (Tabs) ---
interface RecycleScreenProps {
    onNavigate: (screen: AppScreen) => void;
    onSelectDIY: (item: DIYItem) => void;
}

export const RecycleScreen: React.FC<RecycleScreenProps> = ({ onNavigate, onSelectDIY }) => {
    const [activeTab, setActiveTab] = useState<'nearby' | 'diy'>('nearby');

    return (
        <div className="flex flex-col h-full bg-[#F8F9FA] animate-fade-in relative font-sans">
            {/* Header */}
            <div className="bg-white shadow-sm z-20">
                <div className="flex items-center justify-between p-4 pt-6">
                    <button onClick={() => onNavigate(AppScreen.EARN_COINS)} className="p-2">
                        <ArrowLeft className="w-6 h-6 text-gray-700" />
                    </button>
                    <h1 className="text-xl font-display font-bold text-gray-800">THU GOM VỎ HỘP</h1>
                    <button className="p-2">
                        <MoreHorizontal className="w-6 h-6 text-gray-700" />
                    </button>
                </div>
                
                {/* Tabs */}
                <div className="flex px-4">
                    <button 
                        onClick={() => setActiveTab('nearby')}
                        className={`flex-1 py-3 text-sm font-bold border-b-2 transition-colors ${activeTab === 'nearby' ? 'border-greenmind-primary text-greenmind-primary' : 'border-transparent text-gray-400'}`}
                    >
                        Gần bạn
                    </button>
                    <button 
                        onClick={() => setActiveTab('diy')}
                        className={`flex-1 py-3 text-sm font-bold border-b-2 transition-colors ${activeTab === 'diy' ? 'border-greenmind-primary text-greenmind-primary' : 'border-transparent text-gray-400'}`}
                    >
                        Tự tái chế
                    </button>
                </div>
            </div>

            {/* Content Area */}
            <div className="flex-1 overflow-hidden relative">
                {activeTab === 'nearby' ? (
                    <NearbyTab />
                ) : (
                    <DIYTab onSelect={onSelectDIY} onNavigate={onNavigate} />
                )}
            </div>
        </div>
    );
};

const NearbyTab: React.FC = () => {
    const [currentPos, setCurrentPos] = useState<{lat: number, lng: number} | null>(null);
    const [mapCenter, setMapCenter] = useState<{lat: number, lng: number} | null>(null);
    const [error, setError] = useState<string>('');

    // Init Geolocation
    useEffect(() => {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                (pos) => {
                    const { latitude, longitude } = pos.coords;
                    const posObj = { lat: latitude, lng: longitude };
                    setCurrentPos(posObj);
                    setMapCenter(posObj);
                },
                (err) => {
                    console.error(err);
                    setError('Không thể lấy vị trí hiện tại. Đang hiển thị mặc định.');
                    // Default to Da Nang
                    setMapCenter({ lat: 16.0544, lng: 108.2022 });
                }
            );
        } else {
             setMapCenter({ lat: 16.0544, lng: 108.2022 });
        }
    }, []);

    const handleSelectShop = (shop: RecycleShop) => {
        // 1. Center map on shop
        setMapCenter({ lat: shop.lat, lng: shop.lng });
        
        // 2. Open directions in new tab
        const destination = `${shop.lat},${shop.lng}`;
        window.open(`https://www.google.com/maps/dir/?api=1&destination=${destination}`, "_blank");
    };

    // Google Maps Embed URL
    // Use the specific center coordinate. If we had a key, we'd use the Embed API with markers.
    // Without a key, we use the simple maps query output=embed which is robust but limited.
    const mapUrl = mapCenter 
        ? `https://maps.google.com/maps?q=${mapCenter.lat},${mapCenter.lng}&z=15&output=embed&hl=vi`
        : '';

    return (
        <div className="h-full w-full relative flex flex-col">
            {/* Real Map Iframe */}
            <div className="flex-1 bg-gray-200 relative">
                {mapUrl ? (
                    <iframe
                        width="100%"
                        height="100%"
                        frameBorder="0"
                        style={{ border: 0 }}
                        src={mapUrl}
                        allowFullScreen
                        title="Google Map"
                    ></iframe>
                ) : (
                    <div className="w-full h-full flex items-center justify-center bg-gray-100 text-gray-400">
                        <span className="animate-pulse">Đang tải bản đồ...</span>
                    </div>
                )}
                
                {/* Location Button */}
                <button 
                    onClick={() => currentPos && setMapCenter(currentPos)}
                    className="absolute top-4 right-4 p-3 bg-white rounded-full shadow-lg text-gray-700 hover:text-greenmind-primary transition-colors"
                >
                    <Locate className="w-6 h-6" />
                </button>
            </div>

            {/* Bottom Sheet List */}
            <div className="bg-white rounded-t-[2rem] shadow-[0_-5px_20px_rgba(0,0,0,0.1)] p-5 pb-8 relative -mt-6 z-10">
                <div className="w-12 h-1.5 bg-gray-200 rounded-full mx-auto mb-6"></div>
                <div className="flex justify-between items-center px-2 mb-4">
                     <h3 className="font-bold text-gray-800 text-lg">Gần bạn nhất</h3>
                     {error && <span className="text-xs text-orange-500 max-w-[150px] text-right truncate">{error}</span>}
                </div>
                
                <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide px-2">
                    {MOCK_SHOPS.map(shop => (
                        <div 
                            key={shop.id} 
                            onClick={() => handleSelectShop(shop)}
                            className="min-w-[260px] bg-green-800 p-5 rounded-3xl shadow-lg active:scale-95 transition-transform cursor-pointer relative overflow-hidden group"
                        >
                            {/* Decorative Circle */}
                            <div className="absolute -right-6 -top-6 w-24 h-24 bg-white/10 rounded-full group-hover:scale-110 transition-transform"></div>
                            
                            <div className="relative z-10">
                                <h4 className="font-bold text-white text-lg mb-1">{shop.name}</h4>
                                <p className="text-green-200 text-xs mb-4 flex items-center gap-1 opacity-90 truncate">
                                    <MapPin className="w-3.5 h-3.5" /> {shop.address}
                                </p>
                                
                                <div className="flex items-center gap-3">
                                    <span className="bg-yellow-400 text-yellow-900 text-xs font-bold px-2.5 py-1 rounded-lg flex items-center gap-1.5">
                                        <Clock className="w-3.5 h-3.5" /> {shop.time}
                                    </span>
                                    <span className="text-white text-sm font-bold opacity-80">{shop.distance}</span>
                                </div>
                            </div>

                            <div className="absolute bottom-4 right-4 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-md">
                                <Navigation className="w-5 h-5 text-green-800" />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

const DIYTab: React.FC<{ onSelect: (item: DIYItem) => void; onNavigate: (screen: AppScreen) => void }> = ({ onSelect, onNavigate }) => {
    return (
        <div className="h-full bg-green-50 overflow-y-auto p-4 pb-20">
            <div className="space-y-4">
                {MOCK_DIY.map(item => (
                    <div key={item.id} className="bg-white p-3 rounded-2xl shadow-sm border border-green-100 flex gap-4">
                        <img 
                            src={item.image} 
                            alt={item.title} 
                            className="w-24 h-24 rounded-xl object-cover bg-gray-100"
                        />
                        <div className="flex-1 flex flex-col justify-between py-1">
                            <h4 className="font-bold text-green-700 text-sm leading-tight">{item.title}</h4>
                            <p className="text-xs text-gray-500 line-clamp-2">{item.intro}</p>
                            <button 
                                onClick={() => {
                                    onSelect(item);
                                    onNavigate(AppScreen.RECYCLE_DETAIL);
                                }}
                                className="bg-greenmind-primary text-white text-xs font-bold py-1.5 px-4 rounded-full self-start shadow-sm hover:opacity-90 transition-opacity"
                            >
                                XEM CHI TIẾT
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};


// --- 2. RECYCLE DETAIL SCREEN ---
interface RecycleDetailProps {
    onNavigate: (screen: AppScreen) => void;
    item: DIYItem | null;
}

export const RecycleDetailScreen: React.FC<RecycleDetailProps> = ({ onNavigate, item }) => {
    if (!item) return <div className="p-10 text-center">Không tìm thấy dữ liệu</div>;

    return (
        <div className="flex flex-col h-full bg-[#F8F9FA] animate-fade-in relative font-sans">
            {/* Header (Mimic Tab Selection) */}
            <div className="bg-white shadow-sm z-20">
                <div className="flex items-center justify-between p-4 pt-6">
                    <button onClick={() => onNavigate(AppScreen.RECYCLE_SCREEN)} className="p-2">
                        <ArrowLeft className="w-6 h-6 text-gray-700" />
                    </button>
                    <h1 className="text-xl font-display font-bold text-gray-800">THU GOM VỎ HỘP</h1>
                    <div className="w-10"></div>
                </div>
                
                {/* Tabs Visual (Static) */}
                <div className="flex px-4 pointer-events-none">
                    <div className="flex-1 py-3 text-sm font-bold border-b-2 border-transparent text-gray-400 text-center">
                        Gần bạn
                    </div>
                    <div className="flex-1 py-3 text-sm font-bold border-b-2 border-greenmind-primary text-greenmind-primary text-center">
                        Tự tái chế
                    </div>
                </div>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-5 pb-10">
                <div className="bg-white rounded-[2rem] p-5 shadow-card overflow-hidden">
                    <img 
                        src={item.image} 
                        alt={item.title} 
                        className="w-full h-48 object-cover rounded-xl mb-4"
                    />
                    
                    <h2 className="text-green-700 font-black text-xl mb-2 uppercase">{item.title}</h2>
                    <p className="text-gray-500 text-sm mb-6 border-l-4 border-yellow-400 pl-3 italic">
                        {item.intro}
                    </p>

                    <h3 className="font-bold text-gray-800 mb-4">Hướng dẫn thực hiện:</h3>
                    
                    <div className="space-y-4">
                        {item.steps.map((step, index) => (
                            <div key={index} className="flex gap-3">
                                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-greenmind-primary text-white flex items-center justify-center text-xs font-bold mt-0.5">
                                    {index + 1}
                                </div>
                                <p className="text-gray-600 text-sm leading-relaxed pt-0.5">{step}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};
