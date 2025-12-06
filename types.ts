
export interface ChildProfile {
  id: string;
  name: string; // Full Name
  nickName?: string; // Tên ở nhà
  age: number;
  avatarUrl: string;
}

export interface ParentUser {
  name: string; // Full Name
  phoneNumber: string;
  job?: string; // Nghề nghiệp
  address?: string; // Địa chỉ giao hàng
  greenPoints: number;
  co2Saved: number; // in kg
  children: ChildProfile[];
}

export interface Transaction {
  id: string;
  title: string;
  amount: number; // positive for gain, negative for spent
  date: string;
}

export enum AppScreen {
  SPLASH = 'SPLASH',
  SIGNUP = 'SIGNUP',
  OTP = 'OTP',
  SUCCESS = 'SUCCESS',
  // New Onboarding Flow
  PARENT_PROFILE = 'PARENT_PROFILE',
  CHILDREN_PROFILE = 'CHILDREN_PROFILE',
  
  LOGIN = 'LOGIN',
  DASHBOARD = 'DASHBOARD',
  // Bao Li Xi Flow
  BOOK_LOCKED = 'BOOK_LOCKED',
  EPISODE_DETAIL = 'EPISODE_DETAIL',
  FULL_STORY = 'FULL_STORY',
  // Trung Thu Flow
  TRUNG_THU_LOCKED = 'TRUNG_THU_LOCKED',
  TRUNG_THU_EPISODE = 'TRUNG_THU_EPISODE',
  TRUNG_THU_FULL = 'TRUNG_THU_FULL',
  // Earn Flow
  EARN_COINS = 'EARN_COINS',
  BUY_COINS = 'BUY_COINS',
  SHOP = 'SHOP',
  // Contest Flow
  CONTEST_LIST = 'CONTEST_LIST',
  CONTEST_DETAIL = 'CONTEST_DETAIL',
  QUIZ_SCREEN = 'QUIZ_SCREEN',
  QUIZ_RESULT = 'QUIZ_RESULT',
  // Recycle Flow
  RECYCLE_SCREEN = 'RECYCLE_SCREEN',
  RECYCLE_DETAIL = 'RECYCLE_DETAIL',
  // Store Flow
  STORE_SCREEN = 'STORE_SCREEN',
  CART_SCREEN = 'CART_SCREEN',
  CHECKOUT = 'CHECKOUT',
  ORDER_SUCCESS = 'ORDER_SUCCESS',
  ORDER_LIST = 'ORDER_LIST',
  ORDER_DETAIL = 'ORDER_DETAIL',
  REDEEM_REWARDS = 'REDEEM_REWARDS',
  // Community Flow
  COMMUNITY_SCREEN = 'COMMUNITY_SCREEN',
  CREATE_POST = 'CREATE_POST',
}

export enum DashboardTab {
  HOME = 'HOME', // Trang chủ
  CONTEST = 'CONTEST', // Cuộc thi
  EARN = 'EARN',   // Tích xu
  STORE = 'STORE', // Cửa hàng
  COMMUNITY = 'COMMUNITY', // Cộng đồng
  PROFILE = 'PROFILE', // Tôi
  RULES = 'RULES',     // Internal
  QUIZ_MODE = 'QUIZ_MODE', // Internal
}

export interface Product {
  id: string;
  name: string;
  priceVnd: number;
  pricePoints: number;
  imageColor: string;
  co2Impact: string; // e.g. "-0.5kg"
  category: string;
}

export interface Post {
  id: string;
  authorName: string;
  authorAvatar: string;
  roleBadge?: string;
  content: string;
  imageUrl?: string;
  likes: number;
  comments: number;
  shares: number;
  timestamp: string;
  isLiked: boolean;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: string;
}

export interface RecycleShop {
  id: string;
  name: string;
  address: string;
  distance: string;
  time: string;
  lat: number;
  lng: number;
}

export interface DIYItem {
  id: string;
  title: string;
  image: string;
  intro: string;
  steps: string[];
}

export interface CartItem {
  id: string;
  name: string;
  price: number;
  qty: number;
  thumbnail: string;
  isSelected: boolean;
}

export interface Order {
  id: string;
  date: string;
  status: 'Đang xử lý' | 'Đang giao' | 'Hoàn thành' | 'Đã hủy';
  items: CartItem[];
  subtotal: number;
  shippingFee: number;
  discountVoucher: number;
  discountCoins: number;
  finalTotal: number;
  address: string;
  paymentMethod: string;
  coinsUsed: number;
}
