import React, { useState, useEffect } from 'react';
import { AppScreen, CartItem, ParentUser, Order } from '../types';
import { Button, Input } from './Shared';
import { ArrowLeft, MoreHorizontal, ShoppingCart, Plus, Minus, Coins, Ticket, Trash2, Package, Gift, CheckCircle, MapPin, Truck, CreditCard, ChevronRight, Store, Star } from 'lucide-react';

// --- MOCK DATA ---
const STORE_PRODUCTS = [
  { id: 'p1', name: 'BDX – Tập Đặc Biệt 1', price: 59000, img: 'bg-gradient-to-br from-red-400 to-orange-300' },
  { id: 'p2', name: 'BDX – Bao lì xì may mắn', price: 59000, img: 'bg-gradient-to-br from-red-500 to-yellow-400' },
  { id: 'p3', name: 'BDX – Đêm trung thu đáng nhớ', price: 59000, img: 'bg-gradient-to-br from-indigo-500 to-purple-400' },
  { id: 'p4', name: 'Combo 3 tập Biệt Đội Xanh', price: 159000, img: 'bg-gradient-to-br from-green-400 to-blue-300' },
  { id: 'p5', name: 'BDX – Giải cứu đại dương', price: 59000, img: 'bg-gradient-to-br from-blue-400 to-cyan-300' },
  { id: 'p6', name: 'BDX – Bí mật khu rừng già', price: 59000, img: 'bg-gradient-to-br from-emerald-500 to-lime-400' },
];

const REDEEM_ITEMS = [
  { id: 'r1', name: 'Biệt Đội Xanh – Tập đặc biệt', price: 50, img: 'bg-green-100', type: 'book' },
  { id: 'r2', name: 'Bao Lì Xì May Mắn', price: 50, img: 'bg-red-100', type: 'book' },
  { id: 'r3', name: 'Sticker Tí Ròm', price: 25, img: 'bg-orange-100', type: 'sticker' },
  { id: 'r4', name: 'Sticker Tý Tít', price: 25, img: 'bg-blue-100', type: 'sticker' },
];

const VOUCHERS = [
  { id: 'v1', title: 'Voucher giảm giá 20%', desc: 'Áp dụng cho đơn hàng từ 200k', price: 30 },
  { id: 'v2', title: 'Voucher miễn phí ship', desc: 'Tối đa 30k cho mọi đơn hàng', price: 30 },
];

// 1. STORE SCREEN (Cửa hàng - Real Money)
interface StoreScreenProps {
  onNavigate: (screen: AppScreen) => void;
  cart: CartItem[];
  onAddToCart: (product: any) => void;
}

export const StoreScreen: React.FC<StoreScreenProps> = ({ onNavigate, cart, onAddToCart }) => {
  const cartItemCount = cart.reduce((acc, item) => acc + item.qty, 0);

  return (
    <div className="flex flex-col bg-[#F8F9FA] animate-fade-in relative font-sans min-h-full">
      {/* Sticky Header inside Scrollable App Content */}
      <div className="flex items-center justify-between p-4 pt-6 bg-white shadow-sm z-30 sticky top-0">
        <h1 className="text-xl font-display font-bold text-gray-800">Cửa hàng</h1>
        <button 
            onClick={() => onNavigate(AppScreen.CART_SCREEN)}
            className="p-2 relative bg-gray-50 rounded-full hover:bg-gray-100"
        >
            <ShoppingCart className="w-6 h-6 text-gray-700" />
            {cartItemCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                    {cartItemCount}
                </span>
            )}
        </button>
      </div>

      <div className="p-4 pb-20">
         <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
             {STORE_PRODUCTS.map(product => (
                 <div key={product.id} className="bg-white rounded-2xl p-3 shadow-sm border border-gray-100 flex flex-col">
                     <div className={`aspect-[3/4] ${product.img} rounded-xl mb-3 relative shadow-inner overflow-hidden group`}>
                        <div className="absolute inset-0 bg-gradient-to-tr from-white/20 to-transparent"></div>
                        <div className="absolute bottom-2 left-2 right-2">
                            <span className="bg-white/90 text-gray-800 text-[10px] font-black px-1.5 py-0.5 rounded inline-block mb-1 shadow-sm">
                                GREENMIND
                            </span>
                            <h4 className="text-white font-black text-sm leading-tight drop-shadow-md uppercase">
                                {product.name.replace('BDX – ', '')}
                            </h4>
                        </div>
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                            <Star className="w-10 h-10 text-white/80 fill-current" />
                        </div>
                     </div>

                     <h3 className="font-bold text-gray-800 text-sm mb-1 line-clamp-2 h-10">{product.name}</h3>
                     <p className="text-greenmind-primary font-black text-base mb-3">
                         {product.price.toLocaleString('vi-VN')}đ
                     </p>
                     <Button 
                        onClick={() => onAddToCart(product)}
                        className="mt-auto h-9 text-xs bg-gray-800 shadow-none hover:bg-gray-900"
                    >
                        Thêm vào giỏ
                     </Button>
                 </div>
             ))}
         </div>
      </div>
    </div>
  );
};

// 2. CART SCREEN
interface CartScreenProps {
    onNavigate: (screen: AppScreen) => void;
    cart: CartItem[];
    onUpdateQty: (id: string, delta: number) => void;
    onToggleSelect: (id: string) => void;
    onSelectAll: (select: boolean) => void;
    onRemoveItem: (id: string) => void;
}

export const CartScreen: React.FC<CartScreenProps> = ({ onNavigate, cart, onUpdateQty, onToggleSelect, onSelectAll, onRemoveItem }) => {
    
    const selectedItems = cart.filter(item => item.isSelected);
    const subtotal = selectedItems.reduce((acc, item) => acc + (item.price * item.qty), 0);
    const isAllSelected = cart.length > 0 && cart.every(item => item.isSelected);

    return (
        <div className="flex flex-col bg-[#F5F5F5] animate-fade-in relative font-sans min-h-full">
            <div className="flex items-center justify-between p-4 pt-6 bg-white shadow-sm z-30 sticky top-0">
                <button onClick={() => onNavigate(AppScreen.DASHBOARD)} className="p-2">
                    <ArrowLeft className="w-6 h-6 text-gray-700" />
                </button>
                <h1 className="text-xl font-display font-bold text-gray-800">Giỏ hàng ({cart.length})</h1>
                <div className="w-10"></div>
            </div>

            <div className="pb-48">
                {cart.length === 0 ? (
                    <div className="flex flex-col items-center justify-center h-64 text-gray-400">
                        <ShoppingCart className="w-16 h-16 mb-4 opacity-50" />
                        <p>Giỏ hàng của bạn đang trống.</p>
                        <Button variant="ghost" onClick={() => onNavigate(AppScreen.STORE_SCREEN)} className="mt-4">
                            Đến Cửa hàng
                        </Button>
                    </div>
                ) : (
                    <div className="p-4 space-y-4">
                        <div className="bg-white rounded-t-2xl p-3 border-b border-gray-100 flex items-center gap-2 sticky top-[72px] z-20 shadow-sm">
                             <input 
                                type="checkbox" 
                                checked={isAllSelected}
                                onChange={(e) => onSelectAll(e.target.checked)}
                                className="w-5 h-5 accent-greenmind-primary rounded cursor-pointer"
                             />
                             <Store className="w-4 h-4 text-gray-700" />
                             <span className="font-bold text-sm text-gray-800">GREENMIND Official</span>
                        </div>

                        <div className="bg-white rounded-b-2xl p-2 space-y-4 shadow-sm">
                            {cart.map(item => (
                                <div key={item.id} className="flex gap-3 py-2 border-b border-gray-50 last:border-0">
                                    <div className="flex items-center">
                                        <input 
                                            type="checkbox" 
                                            checked={item.isSelected}
                                            onChange={() => onToggleSelect(item.id)}
                                            className="w-5 h-5 accent-greenmind-primary rounded cursor-pointer"
                                        />
                                    </div>
                                    <div className={`w-16 h-20 ${item.thumbnail} rounded-lg flex-shrink-0 relative overflow-hidden shadow-sm`}>
                                         <div className="absolute inset-0 bg-black/10"></div>
                                         <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                                            <Star className="w-6 h-6 text-white/80 fill-current" />
                                         </div>
                                    </div>
                                    <div className="flex-1 flex flex-col justify-between py-1">
                                        <div className="flex justify-between items-start">
                                            <h3 className="font-medium text-gray-800 text-sm line-clamp-2">{item.name}</h3>
                                            <button onClick={() => onRemoveItem(item.id)} className="text-gray-400 p-1">
                                                <Trash2 className="w-4 h-4" />
                                            </button>
                                        </div>
                                        <div className="flex justify-between items-end mt-2">
                                            <p className="text-greenmind-primary font-bold text-sm">{item.price.toLocaleString('vi-VN')}đ</p>
                                            <div className="flex items-center border border-gray-200 rounded">
                                                <button 
                                                    onClick={() => onUpdateQty(item.id, -1)}
                                                    className="w-7 h-7 flex items-center justify-center text-gray-600 bg-gray-50 active:bg-gray-200"
                                                >
                                                    <Minus className="w-3 h-3"/>
                                                </button>
                                                <span className="text-sm font-medium w-8 text-center">{item.qty}</span>
                                                <button 
                                                    onClick={() => onUpdateQty(item.id, 1)}
                                                    className="w-7 h-7 flex items-center justify-center text-gray-600 bg-gray-50 active:bg-gray-200"
                                                >
                                                    <Plus className="w-3 h-3"/>
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>

            {/* Footer Summary - Constrained to Container Width in Desktop */}
            {cart.length > 0 && (
                <div 
                    className="fixed bottom-0 left-0 right-0 w-full z-40 px-4 pb-4 lg:sticky lg:bottom-0 lg:bg-white lg:border-t lg:border-gray-100 lg:px-6 lg:py-4 pointer-events-none lg:pointer-events-auto"
                >
                    <div className="pointer-events-auto w-full bg-white rounded-[24px] p-4 box-border shadow-[0_-5px_30px_rgba(0,0,0,0.1)] border border-gray-100 lg:shadow-none lg:border-none lg:p-0">
                        <div className="flex justify-between items-center mb-2 text-sm">
                            <span className="text-gray-500">Tạm tính</span>
                            <span className="text-gray-800">{subtotal.toLocaleString('vi-VN')}đ</span>
                        </div>
                        <div className="flex justify-between items-center">
                            <span className="text-gray-500">Thành tiền</span>
                            <span className="text-xl font-black text-greenmind-primary">{subtotal.toLocaleString('vi-VN')}đ</span>
                        </div>
                        <button 
                            onClick={() => onNavigate(AppScreen.CHECKOUT)} 
                            disabled={selectedItems.length === 0}
                            className={`block w-full mt-3 px-4 py-3 rounded-full border-none text-white font-bold transition-transform active:scale-95 ${selectedItems.length === 0 ? 'bg-gray-300' : 'bg-greenmind-primary shadow-lg shadow-green-200'}`}
                        >
                            Thanh toán ({selectedItems.length})
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

// 3. CHECKOUT SCREEN
interface CheckoutProps {
    onNavigate: (screen: AppScreen) => void;
    cart: CartItem[];
    user: ParentUser;
    onPlaceOrder: (orderData: any) => void;
}

export const CheckoutScreen: React.FC<CheckoutProps> = ({ onNavigate, cart, user, onPlaceOrder }) => {
    const selectedItems = cart.filter(item => item.isSelected);
    const merchandiseSubtotal = selectedItems.reduce((acc, item) => acc + (item.price * item.qty), 0);
    
    const [shippingMethod, setShippingMethod] = useState<'standard' | 'express'>('standard');
    const [address, setAddress] = useState(user.address || "Chưa có địa chỉ");
    const [voucherCode, setVoucherCode] = useState('');
    const [appliedVoucher, setAppliedVoucher] = useState<{code: string, discount: number} | null>(null);
    const [useCoins, setUseCoins] = useState(false);
    const [paymentMethod, setPaymentMethod] = useState('cod');

    const shippingFee = shippingMethod === 'standard' ? 20000 : 30000;
    
    const handleApplyVoucher = () => {
        if (voucherCode === 'GREEN10') {
            const discount = Math.floor(merchandiseSubtotal * 0.1);
            setAppliedVoucher({ code: 'GREEN10', discount });
            alert(`Áp dụng mã GREEN10: Giảm ${discount.toLocaleString()}đ`);
        } else if (voucherCode === 'FREESHIP') {
             setAppliedVoucher({ code: 'FREESHIP', discount: shippingFee });
             alert("Áp dụng mã FREESHIP: Miễn phí vận chuyển");
        } else {
            alert("Mã không hợp lệ");
            setAppliedVoucher(null);
        }
    };

    const voucherDiscount = appliedVoucher ? appliedVoucher.discount : 0;
    const maxCoinDiscount = Math.min(user.greenPoints, Math.max(0, merchandiseSubtotal + shippingFee - voucherDiscount));
    const coinDiscount = useCoins ? maxCoinDiscount : 0;
    const coinsUsed = coinDiscount; 

    const finalTotal = Math.max(0, merchandiseSubtotal + shippingFee - voucherDiscount - coinDiscount);

    const handlePlaceOrder = () => {
        const orderData = {
            items: selectedItems,
            subtotal: merchandiseSubtotal,
            shippingFee,
            discountVoucher: voucherDiscount,
            discountCoins: coinDiscount,
            finalTotal,
            address,
            paymentMethod: paymentMethod === 'cod' ? 'Thanh toán khi nhận hàng' : 'Ví điện tử',
            coinsUsed
        };
        onPlaceOrder(orderData);
    };

    return (
        <div className="flex flex-col bg-[#F5F5F5] animate-fade-in relative font-sans min-h-full">
            <div className="flex items-center justify-between p-4 pt-6 bg-white shadow-sm z-30 sticky top-0">
                <button onClick={() => onNavigate(AppScreen.CART_SCREEN)} className="p-2">
                    <ArrowLeft className="w-6 h-6 text-gray-700" />
                </button>
                <h1 className="text-xl font-display font-bold text-gray-800">Thanh toán</h1>
                <div className="w-10"></div>
            </div>

            <div className="p-4 pb-48 space-y-4">
                <div className="bg-white p-4 rounded-xl shadow-sm">
                    <div className="flex items-center gap-2 mb-2 text-greenmind-primary font-bold">
                        <MapPin className="w-5 h-5" /> Địa chỉ nhận hàng
                    </div>
                    <div className="pl-7 text-sm text-gray-600 border-l-2 border-gray-100">
                        <p className="font-bold text-gray-800">{user.name} | {user.phoneNumber}</p>
                        <p>{address}</p>
                    </div>
                    <button onClick={() => {
                        const newAddr = prompt("Nhập địa chỉ mới:", address);
                        if(newAddr) setAddress(newAddr);
                    }} className="text-xs font-bold text-blue-500 ml-7 mt-2 uppercase">Thay đổi</button>
                </div>

                <div className="bg-white p-4 rounded-xl shadow-sm">
                     <h3 className="font-bold text-gray-800 mb-3 text-sm">Sản phẩm ({selectedItems.length})</h3>
                     {selectedItems.map(item => (
                         <div key={item.id} className="flex justify-between items-center py-2 border-b border-gray-50 last:border-0">
                             <div className="flex items-center gap-3 overflow-hidden">
                                 <div className={`w-10 h-10 ${item.thumbnail} rounded bg-gray-50 flex-shrink-0`}></div>
                                 <span className="text-sm text-gray-700 truncate max-w-[150px]">{item.name}</span>
                             </div>
                             <div className="text-right">
                                 <p className="text-sm font-medium">x{item.qty}</p>
                                 <p className="text-sm font-bold">{(item.price * item.qty).toLocaleString()}đ</p>
                             </div>
                         </div>
                     ))}
                     <div className="flex justify-between mt-3 pt-2 border-t border-gray-100 text-sm">
                         <span className="text-gray-500">Tạm tính:</span>
                         <span className="font-bold">{merchandiseSubtotal.toLocaleString()}đ</span>
                     </div>
                </div>

                <div className="bg-white p-4 rounded-xl shadow-sm">
                    <div className="flex items-center gap-2 mb-3 text-green-700 font-bold">
                        <Truck className="w-5 h-5" /> Phương thức vận chuyển
                    </div>
                    <label className="flex items-center justify-between p-3 border border-gray-100 rounded-lg mb-2 cursor-pointer bg-gray-50">
                        <div className="flex items-center gap-3">
                             <input type="radio" name="shipping" checked={shippingMethod === 'standard'} onChange={() => setShippingMethod('standard')} className="accent-greenmind-primary" />
                             <span className="text-sm font-medium">Tiêu chuẩn</span>
                        </div>
                        <span className="text-sm font-bold">20.000đ</span>
                    </label>
                    <label className="flex items-center justify-between p-3 border border-gray-100 rounded-lg cursor-pointer bg-gray-50">
                        <div className="flex items-center gap-3">
                             <input type="radio" name="shipping" checked={shippingMethod === 'express'} onChange={() => setShippingMethod('express')} className="accent-greenmind-primary" />
                             <span className="text-sm font-medium">Hỏa tốc</span>
                        </div>
                        <span className="text-sm font-bold">30.000đ</span>
                    </label>
                </div>

                <div className="bg-white p-4 rounded-xl shadow-sm">
                    <div className="flex items-center gap-2 mb-3 text-orange-500 font-bold">
                        <Ticket className="w-5 h-5" /> GreenMind Voucher
                    </div>
                    <div className="flex gap-2">
                        <input 
                            value={voucherCode} 
                            onChange={(e) => setVoucherCode(e.target.value)}
                            placeholder="Nhập mã giảm giá" 
                            className="flex-1 border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-greenmind-primary"
                        />
                        <button onClick={handleApplyVoucher} className="bg-greenmind-primary text-white text-sm font-bold px-4 rounded-lg">Áp dụng</button>
                    </div>
                    {appliedVoucher && <p className="text-green-600 text-xs mt-2 font-bold">Đã áp dụng: -{appliedVoucher.discount.toLocaleString()}đ</p>}
                </div>

                 <div className="bg-white p-4 rounded-xl shadow-sm">
                    <div className="flex items-center justify-between">
                         <div className="flex items-center gap-2 text-yellow-600 font-bold">
                            <Coins className="w-5 h-5" /> Dùng xu xanh
                        </div>
                        <div className="flex items-center gap-2">
                             <span className="text-xs text-gray-500">Bạn có {user.greenPoints} xu</span>
                             <div className={`w-12 h-6 rounded-full p-1 cursor-pointer transition-colors ${useCoins ? 'bg-greenmind-primary' : 'bg-gray-300'}`} onClick={() => setUseCoins(!useCoins)}>
                                  <div className={`bg-white w-4 h-4 rounded-full shadow-md transition-transform ${useCoins ? 'translate-x-6' : ''}`}></div>
                             </div>
                        </div>
                    </div>
                    {useCoins && (
                        <div className="mt-3 bg-yellow-50 p-2 rounded text-xs text-yellow-800">
                             Quy đổi: 1 Xu = 1 đ. Đã dùng {coinsUsed} xu để giảm {coinDiscount.toLocaleString()}đ.
                        </div>
                    )}
                </div>

                <div className="bg-white p-4 rounded-xl shadow-sm">
                    <div className="flex items-center gap-2 mb-3 text-blue-600 font-bold">
                        <CreditCard className="w-5 h-5" /> Phương thức thanh toán
                    </div>
                     <label className="flex items-center gap-3 p-2 cursor-pointer">
                         <input type="radio" name="payment" checked={paymentMethod === 'cod'} onChange={() => setPaymentMethod('cod')} className="accent-greenmind-primary" />
                         <span className="text-sm">Thanh toán khi nhận hàng (COD)</span>
                    </label>
                    <label className="flex items-center gap-3 p-2 cursor-pointer">
                         <input type="radio" name="payment" checked={paymentMethod === 'momo'} onChange={() => setPaymentMethod('momo')} className="accent-greenmind-primary" />
                         <span className="text-sm">Ví Momo / ZaloPay</span>
                    </label>
                </div>
            </div>

            {/* Footer Place Order - Constrained to Container Width in Desktop */}
            <div className="fixed bottom-0 left-0 right-0 w-full z-40 px-4 pb-4 lg:sticky lg:bottom-0 lg:bg-white lg:border-t lg:border-gray-100 lg:px-6 lg:py-4 pointer-events-none lg:pointer-events-auto">
                <div className="pointer-events-auto w-full bg-white rounded-[24px] p-4 pb-6 overflow-hidden box-border shadow-[0_-5px_30px_rgba(0,0,0,0.1)] border border-gray-100 space-y-2 lg:shadow-none lg:border-none lg:p-0">
                    <div className="flex justify-between text-xs text-gray-500">
                        <span>Tổng tiền hàng</span>
                        <span>{merchandiseSubtotal.toLocaleString()}đ</span>
                    </div>
                    <div className="flex justify-between text-xs text-gray-500">
                        <span>Phí vận chuyển</span>
                        <span>+{shippingFee.toLocaleString()}đ</span>
                    </div>
                    {(voucherDiscount > 0 || coinDiscount > 0) && (
                         <div className="flex justify-between text-xs text-green-600">
                            <span>Giảm giá</span>
                            <span>-{(voucherDiscount + coinDiscount).toLocaleString()}đ</span>
                        </div>
                    )}
                    <div className="flex justify-between items-center pt-2 border-t border-gray-100">
                        <span className="font-bold text-gray-800">Tổng thanh toán</span>
                        <span className="text-xl font-black text-red-500">{finalTotal.toLocaleString()}đ</span>
                    </div>
                    <button 
                        onClick={handlePlaceOrder} 
                        className="block w-full mt-3 px-4 py-3 rounded-full border-none box-border text-white font-bold bg-greenmind-primary shadow-lg shadow-green-200 transition-transform active:scale-95"
                    >
                        Đặt hàng
                    </button>
                </div>
            </div>
        </div>
    );
};

// 4. ORDER SUCCESS SCREEN
export const OrderSuccessScreen: React.FC<{ onNavigate: (screen: AppScreen) => void }> = ({ onNavigate }) => {
    const orderCode = `GM${Math.floor(Math.random() * 1000000)}`;

    return (
        <div className="flex flex-col h-full bg-white animate-fade-in items-center justify-center p-8 text-center font-sans">
             <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mb-6 animate-bounce">
                 <CheckCircle className="w-12 h-12 text-green-500" />
             </div>
             <h2 className="text-2xl font-bold text-gray-800 mb-2">Đặt hàng thành công!</h2>
             <p className="text-gray-500 mb-8">Mã đơn hàng: <span className="font-bold text-gray-800">{orderCode}</span></p>

             <div className="w-full space-y-3">
                 <Button fullWidth onClick={() => onNavigate(AppScreen.ORDER_LIST)} variant="outline">
                     Xem đơn hàng
                 </Button>
                 <Button fullWidth onClick={() => onNavigate(AppScreen.DASHBOARD)}>
                     Về Trang chủ
                 </Button>
             </div>
        </div>
    );
};

// 5. REDEEM REWARDS SCREEN
interface RedeemProps {
    onNavigate: (screen: AppScreen) => void;
    currentPoints: number;
    onRedeem: (price: number, name: string) => void;
}

export const RedeemRewardsScreen: React.FC<RedeemProps> = ({ onNavigate, currentPoints, onRedeem }) => {
    
    const handleRedeemClick = (item: any) => {
        const confirm = window.confirm(`Bạn muốn đổi món quà "${item.name}" với ${item.price} xu không?`);
        if (confirm) {
            onRedeem(item.price, item.name);
        }
    };

    return (
        <div className="flex flex-col bg-[#F8F9FA] animate-fade-in relative font-sans min-h-full">
            <div className="flex items-center justify-between p-4 pt-6 bg-white shadow-sm z-30 sticky top-0">
                <button onClick={() => onNavigate(AppScreen.DASHBOARD)} className="p-2">
                    <ArrowLeft className="w-6 h-6 text-gray-700" />
                </button>
                <h1 className="text-xl font-display font-bold text-gray-800">Đổi xu – Lấy quà</h1>
                <button className="p-2">
                    <MoreHorizontal className="w-6 h-6 text-gray-700" />
                </button>
            </div>

            <div className="p-4 pb-20">
                <div className="flex justify-end mb-4">
                    <div className="bg-yellow-100 text-yellow-800 px-4 py-2 rounded-full font-bold flex items-center gap-2">
                        <span>Ví của bạn:</span>
                        <span className="text-xl">{currentPoints}</span>
                        <Coins className="w-5 h-5 fill-current" />
                    </div>
                </div>

                <h3 className="font-bold text-gray-800 text-lg mb-4">Quà tặng đặc biệt</h3>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                    {REDEEM_ITEMS.map(item => (
                        <div key={item.id} className="bg-white rounded-2xl p-3 shadow-sm border border-gray-100 flex flex-col cursor-pointer active:scale-95 transition-transform" onClick={() => handleRedeemClick(item)}>
                            <div className={`aspect-square ${item.img} rounded-xl mb-3 flex items-center justify-center`}>
                                <Gift className="w-12 h-12 text-white/50" />
                            </div>
                            <h4 className="font-bold text-gray-800 text-sm mb-2 line-clamp-2 min-h-[2.5em]">{item.name}</h4>
                            <div className="mt-auto flex justify-center">
                                <span className="bg-yellow-400 text-yellow-900 text-sm font-black px-3 py-1 rounded-full flex items-center gap-1">
                                    {item.price} <Coins className="w-3 h-3 fill-current" />
                                </span>
                            </div>
                        </div>
                    ))}
                </div>

                <h3 className="font-bold text-gray-800 text-lg mb-4">Voucher ưu đãi</h3>
                <div className="space-y-3 lg:grid lg:grid-cols-2 lg:gap-4 lg:space-y-0">
                    {VOUCHERS.map(voucher => (
                        <div key={voucher.id} className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between cursor-pointer active:scale-[0.98] transition-transform" onClick={() => handleRedeemClick({name: voucher.title, price: voucher.price})}>
                            <div className="flex items-center gap-3">
                                <div className="w-12 h-12 bg-red-50 rounded-xl flex items-center justify-center text-red-500">
                                    <Ticket className="w-6 h-6" />
                                </div>
                                <div>
                                    <h4 className="font-bold text-gray-800 text-sm">{voucher.title}</h4>
                                    <p className="text-xs text-gray-500">{voucher.desc}</p>
                                </div>
                            </div>
                            <span className="font-black text-yellow-600 flex items-center gap-1">
                                {voucher.price} <Coins className="w-4 h-4 fill-current" />
                            </span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};