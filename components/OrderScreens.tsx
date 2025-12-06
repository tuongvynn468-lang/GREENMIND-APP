
import React, { useState } from 'react';
import { AppScreen, Order } from '../types';
import { Button } from './Shared';
import { ArrowLeft, Package, Calendar, ChevronRight, CheckCircle, Clock, Truck, MapPin, CreditCard } from 'lucide-react';

// 1. ORDER LIST SCREEN
interface OrderListProps {
    onNavigate: (screen: AppScreen) => void;
    orders: Order[];
    onSelectOrder: (order: Order) => void;
}

export const OrderListScreen: React.FC<OrderListProps> = ({ onNavigate, orders, onSelectOrder }) => {
    return (
        <div className="flex flex-col h-full bg-[#F5F5F5] animate-fade-in relative font-sans">
             {/* Header */}
            <div className="flex items-center justify-between p-4 pt-6 bg-white shadow-sm z-10 sticky top-0">
                <button onClick={() => onNavigate(AppScreen.DASHBOARD)} className="p-2">
                    <ArrowLeft className="w-6 h-6 text-gray-700" />
                </button>
                <h1 className="text-xl font-display font-bold text-gray-800">Đơn hàng của tôi</h1>
                <div className="w-10"></div>
            </div>

            <div className="flex-1 overflow-y-auto p-4 pb-20 space-y-4">
                {orders.length === 0 ? (
                    <div className="flex flex-col items-center justify-center h-64 text-gray-400">
                        <Package className="w-16 h-16 mb-4 opacity-50" />
                        <p>Bạn chưa có đơn hàng nào.</p>
                        <Button variant="ghost" onClick={() => onNavigate(AppScreen.STORE_SCREEN)} className="mt-4">
                            Mua sắm ngay
                        </Button>
                    </div>
                ) : (
                    orders.map(order => (
                        <div 
                            key={order.id} 
                            onClick={() => onSelectOrder(order)}
                            className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 active:scale-[0.99] transition-transform cursor-pointer"
                        >
                            <div className="flex justify-between items-start mb-3 border-b border-gray-50 pb-2">
                                <div className="flex items-center gap-2">
                                    <span className="font-bold text-gray-800 text-sm">#{order.id.slice(-6)}</span>
                                    <span className="text-xs text-gray-400">| {order.date}</span>
                                </div>
                                <span className={`text-xs font-bold px-2 py-1 rounded-full ${getStatusColor(order.status)}`}>
                                    {order.status}
                                </span>
                            </div>

                            <div className="flex gap-3 mb-3">
                                <div className={`w-16 h-16 ${order.items[0]?.thumbnail || 'bg-gray-100'} rounded-lg flex-shrink-0 bg-gray-50`}></div>
                                <div className="flex-1">
                                    <h4 className="font-medium text-gray-800 text-sm line-clamp-1">{order.items[0]?.name}</h4>
                                    {order.items.length > 1 && (
                                        <p className="text-xs text-gray-400">và {order.items.length - 1} sản phẩm khác</p>
                                    )}
                                </div>
                            </div>

                            <div className="flex justify-between items-end">
                                <span className="text-xs text-gray-500">{order.items.reduce((acc, i) => acc + i.qty, 0)} sản phẩm</span>
                                <div>
                                    <span className="text-xs text-gray-400 mr-2">Tổng thanh toán:</span>
                                    <span className="font-bold text-greenmind-primary">{order.finalTotal.toLocaleString()}đ</span>
                                </div>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

const getStatusColor = (status: string) => {
    switch(status) {
        case 'Hoàn thành': return 'bg-green-100 text-green-700';
        case 'Đang giao': return 'bg-blue-100 text-blue-700';
        case 'Đã hủy': return 'bg-red-100 text-red-700';
        default: return 'bg-yellow-100 text-yellow-700';
    }
}

// 2. ORDER DETAIL SCREEN
interface OrderDetailProps {
    onNavigate: (screen: AppScreen) => void;
    order: Order | null;
}

export const OrderDetailScreen: React.FC<OrderDetailProps> = ({ onNavigate, order }) => {
    if (!order) return <div>Không tìm thấy đơn hàng</div>;

    return (
        <div className="flex flex-col h-full bg-[#F5F5F5] animate-fade-in relative font-sans">
             <div className="flex items-center justify-between p-4 pt-6 bg-white shadow-sm z-10 sticky top-0">
                <button onClick={() => onNavigate(AppScreen.ORDER_LIST)} className="p-2">
                    <ArrowLeft className="w-6 h-6 text-gray-700" />
                </button>
                <h1 className="text-xl font-display font-bold text-gray-800">Chi tiết đơn hàng</h1>
                <div className="w-10"></div>
            </div>

            <div className="flex-1 overflow-y-auto p-4 pb-10 space-y-4">
                
                {/* Status Timeline (Mock) */}
                <div className="bg-gradient-to-r from-greenmind-primary to-green-600 p-6 rounded-xl text-white shadow-lg">
                    <div className="flex items-center gap-3 mb-2">
                        <Truck className="w-6 h-6" />
                        <h2 className="font-bold text-lg">{order.status}</h2>
                    </div>
                    <p className="text-green-100 text-sm opacity-90">Đơn hàng đang được xử lý và sẽ sớm được giao đến bạn.</p>
                </div>

                {/* Address */}
                <div className="bg-white p-4 rounded-xl shadow-sm">
                    <h3 className="font-bold text-gray-800 text-sm mb-3 flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-gray-500" /> Địa chỉ nhận hàng
                    </h3>
                    <p className="text-sm text-gray-600">{order.address}</p>
                </div>

                {/* Products */}
                <div className="bg-white p-4 rounded-xl shadow-sm">
                    <h3 className="font-bold text-gray-800 text-sm mb-3 flex items-center gap-2">
                        <Package className="w-4 h-4 text-gray-500" /> Sản phẩm
                    </h3>
                    <div className="space-y-4">
                        {order.items.map((item, idx) => (
                            <div key={idx} className="flex gap-3">
                                <div className={`w-12 h-12 ${item.thumbnail} rounded bg-gray-50 flex-shrink-0`}></div>
                                <div className="flex-1">
                                    <div className="flex justify-between items-start">
                                        <h4 className="text-sm font-medium text-gray-800 line-clamp-2">{item.name}</h4>
                                        <span className="text-sm text-gray-500">x{item.qty}</span>
                                    </div>
                                    <p className="text-sm font-bold text-greenmind-primary mt-1">{item.price.toLocaleString()}đ</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Payment Info */}
                <div className="bg-white p-4 rounded-xl shadow-sm space-y-2">
                    <h3 className="font-bold text-gray-800 text-sm mb-3">Chi tiết thanh toán</h3>
                    <div className="flex justify-between text-sm text-gray-500">
                        <span>Tổng tiền hàng</span>
                        <span>{order.subtotal.toLocaleString()}đ</span>
                    </div>
                    <div className="flex justify-between text-sm text-gray-500">
                        <span>Phí vận chuyển</span>
                        <span>{order.shippingFee.toLocaleString()}đ</span>
                    </div>
                    {order.discountVoucher > 0 && (
                        <div className="flex justify-between text-sm text-green-600">
                            <span>Voucher giảm giá</span>
                            <span>-{order.discountVoucher.toLocaleString()}đ</span>
                        </div>
                    )}
                    {order.discountCoins > 0 && (
                        <div className="flex justify-between text-sm text-yellow-600">
                            <span>Dùng xu tích lũy</span>
                            <span>-{order.discountCoins.toLocaleString()}đ</span>
                        </div>
                    )}
                    <div className="border-t border-gray-100 pt-2 flex justify-between items-center mt-2">
                        <span className="font-bold text-gray-800">Thành tiền</span>
                        <span className="font-black text-lg text-red-500">{order.finalTotal.toLocaleString()}đ</span>
                    </div>
                    <div className="pt-2 text-xs text-gray-400 flex items-center gap-1">
                        <CreditCard className="w-3 h-3" /> {order.paymentMethod}
                    </div>
                </div>
            </div>
        </div>
    );
};
