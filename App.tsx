
import React, { useState } from 'react';
import { ParentUser, AppScreen, DashboardTab, Transaction, DIYItem, CartItem, Order, Post, ChildProfile } from './types';
import { SplashScreen, SignUpScreen, OtpScreen, SuccessScreen, LoginScreen, ParentProfileScreen, ChildrenProfileScreen } from './components/AuthScreens';
import { Dashboard } from './components/Dashboard';
import { 
  BookLockedScreen, 
  EpisodeDetailScreen, 
  FullScreenStoryScreen,
  TrungThuLockedScreen,
  TrungThuEpisodeDetailScreen,
  TrungThuFullScreenStory
} from './components/ComicScreens';
import { EarnCoinsScreen, BuyCoinsScreen, ShopScreen } from './components/EarnScreens';
import { ContestDetailScreen, QuizScreen, QuizResultScreen, ContestListContent } from './components/ContestScreens';
import { RecycleScreen, RecycleDetailScreen } from './components/RecycleScreens';
import { StoreScreen, CartScreen, RedeemRewardsScreen, CheckoutScreen, OrderSuccessScreen } from './components/StoreScreens';
import { OrderListScreen, OrderDetailScreen } from './components/OrderScreens';
import { CommunityScreen, CreatePostScreen } from './components/CommunityScreens';
import { ToastProvider, useToast } from './components/Shared';
import { Home, Trophy, Coins, Users, User, ShoppingBag } from 'lucide-react';

// Mock Initial User Data (Name is empty initially)
const INITIAL_USER: ParentUser = {
  name: "", 
  phoneNumber: "",
  job: "",
  address: "",
  greenPoints: 30, 
  co2Saved: 12.5,
  children: [] // No children initially
};

const MOCK_TRANSACTIONS: Transaction[] = [
    { id: '1', title: 'Nạp xu từ ví Momo', amount: 180, date: '20/05/2024' },
    { id: '2', title: 'Rút xu đọc sách', amount: -20, date: '19/05/2024' },
    { id: '3', title: "Thi 'Trải nghiệm xanh'", amount: 10, date: '18/05/2024' },
    { id: '4', title: 'Mua sách', amount: -70, date: '15/05/2024' },
];

const MOCK_POSTS: Post[] = [
  { id: '1', authorName: 'Mẹ Bé Bin', authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Felix', roleBadge: 'Người đóng góp tiêu biểu', content: 'Hôm nay bé Bin gom được 10 hộp sữa! Tự hào quá các mẹ ơi ❤️ #bietdoixanh', imageUrl: 'https://images.unsplash.com/photo-1595278069441-2cf29f8005a4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', likes: 12, comments: 4, shares: 1, timestamp: 'Kinh nghiệm · 2 giờ', isLiked: false },
  { id: '2', authorName: 'Kim Lan', authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Bob', roleBadge: 'Fan cứng', content: 'Cuối tuần cả nhà cùng nhau làm đồ tái chế từ chai nhựa. Rất vui và ý nghĩa!', likes: 45, comments: 10, shares: 5, timestamp: 'Vừa xong', isLiked: true },
  { id: '3', authorName: 'GreenMind Admin', authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Green', roleBadge: 'Quản trị viên', content: 'Sự kiện đổi pin cũ lấy cây xanh sẽ diễn ra vào chủ nhật tuần này tại công viên Thống Nhất nhé!', imageUrl: 'https://images.unsplash.com/photo-1542601906990-b4d3fb7d5fa5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', likes: 156, comments: 42, shares: 89, timestamp: '1 ngày trước', isLiked: true },
];

const MainApp: React.FC = () => {
  const [currentScreen, setCurrentScreen] = useState<AppScreen>(AppScreen.SPLASH);
  const [user, setUser] = useState<ParentUser>(INITIAL_USER);
  const [activeTab, setActiveTab] = useState<DashboardTab>(DashboardTab.HOME);
  
  // Earn Flow State
  const [transactions, setTransactions] = useState<Transaction[]>(MOCK_TRANSACTIONS);
  const [lastCoinPurchaseDate, setLastCoinPurchaseDate] = useState<string | null>(null);

  // Quiz State
  const [quizScore, setQuizScore] = useState(0);
  const [quizEarnedCoins, setQuizEarnedCoins] = useState(0);

  // Recycle State
  const [selectedDIYItem, setSelectedDIYItem] = useState<DIYItem | null>(null);

  // Store/Cart/Order State
  const [cart, setCart] = useState<CartItem[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  // Community State
  const [posts, setPosts] = useState<Post[]>(MOCK_POSTS);

  const { showToast } = useToast();

  // --- AUTH ACTIONS ---
  const handleSignupSuccess = (name: string, phone: string) => {
      // Pre-fill name, but let ParentProfile confirm it
      setUser(prev => ({ ...prev, name: name, phoneNumber: phone }));
  };

  const handleSaveParentProfile = (data: Partial<ParentUser>) => {
      setUser(prev => ({ ...prev, ...data }));
      setCurrentScreen(AppScreen.CHILDREN_PROFILE);
  };

  const handleSaveChildrenProfile = (children: ChildProfile[]) => {
      setUser(prev => ({ ...prev, children }));
      setCurrentScreen(AppScreen.DASHBOARD);
      showToast("Cập nhật hồ sơ thành công!", "success");
  };

  // --- GLOBAL ACTIONS ---

  const handleUpdatePoints = (amount: number) => {
    setUser(prev => ({
      ...prev,
      greenPoints: prev.greenPoints + amount
    }));
  };

  const handleUpdateCO2 = (amount: number) => {
    setUser(prev => ({
      ...prev,
      co2Saved: parseFloat((prev.co2Saved + amount).toFixed(2))
    }));
  };

  // Helper function to unlock stories
  const tryUnlockStory = (requiredCoins: number, onSuccess: () => void) => {
    if (user.greenPoints >= requiredCoins) {
        setUser(prev => ({
            ...prev,
            greenPoints: prev.greenPoints - requiredCoins
        }));
        // Add transaction for spending
        const newTx: Transaction = {
            id: Date.now().toString(),
            title: 'Mở khóa truyện',
            amount: -requiredCoins,
            date: new Date().toLocaleDateString('vi-VN')
        };
        setTransactions(prev => [newTx, ...prev]);
        showToast(`Đã mở khóa! -${requiredCoins} xu`, "success");
        onSuccess();
    } else {
        showToast(`Bạn thiếu ${requiredCoins - user.greenPoints} xu!`, "error");
        // Navigate to Earn Coins Screen
        setCurrentScreen(AppScreen.EARN_COINS);
    }
  };

  const handleBuyCoins = () => {
      const now = new Date();
      const currentMonthKey = `${now.getFullYear()}-${now.getMonth() + 1}`;

      if (lastCoinPurchaseDate === currentMonthKey) {
          showToast("Mỗi tháng chỉ được mua ưu đãi 1 lần!", "error");
          return;
      }

      // Simulate Purchase
      const amount = 100;
      setUser(prev => ({ ...prev, greenPoints: prev.greenPoints + amount }));
      setLastCoinPurchaseDate(currentMonthKey);
      
      const newTx: Transaction = {
          id: Date.now().toString(),
          title: 'Mua xu ưu đãi',
          amount: amount,
          date: now.toLocaleDateString('vi-VN')
      };
      setTransactions(prev => [newTx, ...prev]);

      showToast(`Mua thành công +${amount} xu!`, "success");
  };

  const handleQuizComplete = (score: number) => {
      const earned = score * 2;
      setQuizScore(score);
      setQuizEarnedCoins(earned);
      
      if (earned > 0) {
        setUser(prev => ({ ...prev, greenPoints: prev.greenPoints + earned }));
        const newTx: Transaction = {
            id: Date.now().toString(),
            title: "Thi 'Trải nghiệm xanh'",
            amount: earned,
            date: new Date().toLocaleDateString('vi-VN')
        };
        setTransactions(prev => [newTx, ...prev]);
      }
      
      setCurrentScreen(AppScreen.QUIZ_RESULT);
  };

  // --- CART & ORDER LOGIC ---

  const handleAddToCart = (product: any) => {
      setCart(prev => {
          const existing = prev.find(p => p.id === product.id);
          if (existing) {
              return prev.map(p => p.id === product.id ? { ...p, qty: p.qty + 1 } : p);
          } else {
              return [...prev, { id: product.id, name: product.name, price: product.price, qty: 1, thumbnail: product.img, isSelected: true }];
          }
      });
      showToast("Đã thêm vào giỏ hàng!", "success");
  };

  const handleUpdateCartQty = (id: string, delta: number) => {
      setCart(prev => {
          return prev.map(p => {
              if (p.id === id) {
                  const newQty = Math.max(0, p.qty + delta);
                  return { ...p, qty: newQty };
              }
              return p;
          }).filter(p => p.qty > 0);
      });
  };

  const handleToggleCartSelect = (id: string) => {
      setCart(prev => prev.map(item => item.id === id ? { ...item, isSelected: !item.isSelected } : item));
  };

  const handleSelectAllCart = (select: boolean) => {
      setCart(prev => prev.map(item => ({ ...item, isSelected: select })));
  };

  const handleRemoveCartItem = (id: string) => {
      setCart(prev => prev.filter(item => item.id !== id));
  };

  const handlePlaceOrder = (orderData: any) => {
      // 1. Deduct coins if used
      if (orderData.coinsUsed > 0) {
          setUser(prev => ({ ...prev, greenPoints: prev.greenPoints - orderData.coinsUsed }));
           const newTx: Transaction = {
              id: Date.now().toString(),
              title: `Dùng xu thanh toán đơn hàng`,
              amount: -orderData.coinsUsed,
              date: new Date().toLocaleDateString('vi-VN')
          };
          setTransactions(prev => [newTx, ...prev]);
      }

      // 2. Create Order Object
      const newOrder: Order = {
          id: Date.now().toString(),
          date: new Date().toLocaleDateString('vi-VN'),
          status: 'Đang xử lý',
          ...orderData
      };
      setOrders(prev => [newOrder, ...prev]);

      // 3. Clear SELECTED items from cart
      setCart(prev => prev.filter(item => !item.isSelected));

      // 4. Navigate
      setCurrentScreen(AppScreen.ORDER_SUCCESS);
  };

  const handleRedeemItem = (price: number, itemName: string) => {
      if (user.greenPoints >= price) {
          setUser(prev => ({ ...prev, greenPoints: prev.greenPoints - price }));
          const newTx: Transaction = {
              id: Date.now().toString(),
              title: `Đổi quà: ${itemName}`,
              amount: -price,
              date: new Date().toLocaleDateString('vi-VN')
          };
          setTransactions(prev => [newTx, ...prev]);
          showToast("Đổi quà thành công!", "success");
      } else {
          showToast("Bạn không đủ xu!", "error");
          setCurrentScreen(AppScreen.EARN_COINS);
      }
  };

  // --- COMMUNITY LOGIC ---
  const handleAddPost = (content: string, image?: string) => {
      const newPost: Post = {
          id: Date.now().toString(),
          authorName: user.name,
          authorAvatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${user.name}`,
          roleBadge: 'Thành viên mới',
          content,
          imageUrl: image,
          likes: 0,
          comments: 0,
          shares: 0,
          timestamp: 'Vừa xong',
          isLiked: false,
      };
      setPosts(prev => [newPost, ...prev]);
      setCurrentScreen(AppScreen.COMMUNITY_SCREEN);
      showToast("Đã đăng bài viết!", "success");
  };

  const handleLikePost = (postId: string) => {
      setPosts(prev => prev.map(p => p.id === postId ? { ...p, isLiked: !p.isLiked, likes: p.isLiked ? p.likes - 1 : p.likes + 1 } : p));
  };

  // --- RENDER SCREEN LOGIC ---
  const renderScreen = () => {
    switch (currentScreen) {
      case AppScreen.SPLASH:
        return <SplashScreen onNavigate={setCurrentScreen} />;

      case AppScreen.SIGNUP:
        return (
          <SignUpScreen 
            onNavigate={setCurrentScreen} 
            onSignupSuccess={handleSignupSuccess}
          />
        );

      case AppScreen.OTP:
        return (
          <OtpScreen 
            phoneNumber={user.phoneNumber || "..."} 
            onNavigate={setCurrentScreen}
          />
        );

      case AppScreen.SUCCESS:
        return <SuccessScreen onNavigate={setCurrentScreen} />;
      
      // New Profile Flow
      case AppScreen.PARENT_PROFILE:
        return (
            <ParentProfileScreen 
                user={user}
                onSave={handleSaveParentProfile}
            />
        );
    
      case AppScreen.CHILDREN_PROFILE:
        return (
            <ChildrenProfileScreen 
                onComplete={handleSaveChildrenProfile}
            />
        );

      case AppScreen.LOGIN:
        return <LoginScreen onNavigate={setCurrentScreen} />;
      
      case AppScreen.DASHBOARD:
        return (
          <Dashboard 
            user={user} 
            activeTab={activeTab}
            onTabChange={setActiveTab}
            onUpdatePoints={handleUpdatePoints}
            onUpdateCO2={handleUpdateCO2}
            onLogout={() => setCurrentScreen(AppScreen.LOGIN)}
            onNavigate={setCurrentScreen}
            cart={cart}
            onAddToCart={handleAddToCart}
          />
        );

      // --- Bao Li Xi Flow ---
      case AppScreen.BOOK_LOCKED:
        return (
          <BookLockedScreen 
            onNavigate={setCurrentScreen} 
            onUnlock={tryUnlockStory}
          />
        );
      
      case AppScreen.EPISODE_DETAIL:
        return <EpisodeDetailScreen onNavigate={setCurrentScreen} />;
        
      case AppScreen.FULL_STORY:
        return <FullScreenStoryScreen onNavigate={setCurrentScreen} />;

      // --- Trung Thu Flow ---
      case AppScreen.TRUNG_THU_LOCKED:
        return (
          <TrungThuLockedScreen 
            onNavigate={setCurrentScreen}
            onUnlock={tryUnlockStory}
          />
        );

      case AppScreen.TRUNG_THU_EPISODE:
        return <TrungThuEpisodeDetailScreen onNavigate={setCurrentScreen} />;

      case AppScreen.TRUNG_THU_FULL:
        return <TrungThuFullScreenStory onNavigate={setCurrentScreen} />;

      // --- Earn Flow ---
      case AppScreen.EARN_COINS:
        return (
            <EarnCoinsScreen 
                onNavigate={setCurrentScreen}
                currentPoints={user.greenPoints}
            />
        );

      case AppScreen.BUY_COINS:
        return (
            <BuyCoinsScreen 
                onNavigate={setCurrentScreen}
                currentPoints={user.greenPoints}
                transactions={transactions}
                onBuyCoins={handleBuyCoins}
            />
        );

      case AppScreen.SHOP:
        return (
            <ShopScreen 
                onNavigate={setCurrentScreen}
                currentPoints={user.greenPoints}
            />
        );
      
      // --- Contest Flow ---
      case AppScreen.CONTEST_LIST:
        return (
             <ContestListContent onNavigate={setCurrentScreen} />
        );

      case AppScreen.CONTEST_DETAIL:
        return <ContestDetailScreen onNavigate={setCurrentScreen} />;

      case AppScreen.QUIZ_SCREEN:
        return <QuizScreen onNavigate={setCurrentScreen} onComplete={handleQuizComplete} />;

      case AppScreen.QUIZ_RESULT:
        return (
            <QuizResultScreen 
                score={quizScore} 
                total={5} 
                earnedCoins={quizEarnedCoins} 
                onNavigate={(screen) => {
                    if (screen === AppScreen.DASHBOARD) {
                         setActiveTab(DashboardTab.HOME);
                         setCurrentScreen(AppScreen.DASHBOARD);
                    } else if (screen === AppScreen.CONTEST_LIST) {
                         setActiveTab(DashboardTab.CONTEST);
                         setCurrentScreen(AppScreen.DASHBOARD);
                    } else {
                        setCurrentScreen(screen);
                    }
                }}
            />
        );
      
      // --- Recycle Flow ---
      case AppScreen.RECYCLE_SCREEN:
        return (
            <RecycleScreen 
                onNavigate={setCurrentScreen} 
                onSelectDIY={setSelectedDIYItem}
            />
        );
      
      case AppScreen.RECYCLE_DETAIL:
        return <RecycleDetailScreen onNavigate={setCurrentScreen} item={selectedDIYItem} />;

      // --- Store Flow ---
      case AppScreen.STORE_SCREEN:
         return (
             <StoreScreen 
                onNavigate={setCurrentScreen}
                cart={cart}
                onAddToCart={handleAddToCart}
             />
         );
      
      case AppScreen.CART_SCREEN:
         return (
             <CartScreen 
                onNavigate={setCurrentScreen}
                cart={cart}
                onUpdateQty={handleUpdateCartQty}
                onToggleSelect={handleToggleCartSelect}
                onSelectAll={handleSelectAllCart}
                onRemoveItem={handleRemoveCartItem}
             />
         );
      
      case AppScreen.CHECKOUT:
          return (
              <CheckoutScreen 
                 onNavigate={setCurrentScreen}
                 cart={cart}
                 user={user}
                 onPlaceOrder={handlePlaceOrder}
              />
          );

      case AppScreen.ORDER_SUCCESS:
          return <OrderSuccessScreen onNavigate={setCurrentScreen} />;

      case AppScreen.ORDER_LIST:
          return (
              <OrderListScreen 
                 onNavigate={setCurrentScreen}
                 orders={orders}
                 onSelectOrder={(order) => {
                     setSelectedOrder(order);
                     setCurrentScreen(AppScreen.ORDER_DETAIL);
                 }}
              />
          );

      case AppScreen.ORDER_DETAIL:
          return <OrderDetailScreen onNavigate={setCurrentScreen} order={selectedOrder} />;

      case AppScreen.REDEEM_REWARDS:
          return (
              <RedeemRewardsScreen 
                 onNavigate={setCurrentScreen}
                 currentPoints={user.greenPoints}
                 onRedeem={handleRedeemItem}
              />
          );

      // --- Community Flow ---
      case AppScreen.COMMUNITY_SCREEN:
          return (
              <CommunityScreen 
                  onNavigate={setCurrentScreen}
                  posts={posts}
                  user={user}
                  onLikePost={handleLikePost}
              />
          );
      
      case AppScreen.CREATE_POST:
          return (
              <CreatePostScreen 
                  onNavigate={setCurrentScreen}
                  user={user}
                  onPost={handleAddPost}
              />
          );

      default:
        return <SplashScreen onNavigate={setCurrentScreen} />;
    }
  };

  // Navigation Logic
  const handleNavClick = (tab: DashboardTab, screen?: AppScreen) => {
      setActiveTab(tab);
      if (screen && screen !== currentScreen) {
          setCurrentScreen(screen);
      } else if (!screen && currentScreen !== AppScreen.DASHBOARD) {
          setCurrentScreen(AppScreen.DASHBOARD);
      }
  };

  // Determine which tab is active visually
  let currentActiveTab = activeTab;
  if (currentScreen === AppScreen.EARN_COINS) currentActiveTab = DashboardTab.EARN;
  if (currentScreen === AppScreen.COMMUNITY_SCREEN) currentActiveTab = DashboardTab.COMMUNITY;
  if (currentScreen === AppScreen.CONTEST_LIST) currentActiveTab = DashboardTab.CONTEST;
  if (currentScreen === AppScreen.STORE_SCREEN) currentActiveTab = DashboardTab.STORE;
  // If we are in Dashboard, activeTab state rules.

  // Determine if Nav should be shown
  const authScreens = [
      AppScreen.SPLASH, 
      AppScreen.LOGIN, 
      AppScreen.SIGNUP, 
      AppScreen.OTP, 
      AppScreen.SUCCESS, 
      AppScreen.PARENT_PROFILE, 
      AppScreen.CHILDREN_PROFILE
  ];
  
  const shouldShowNav = !authScreens.includes(currentScreen) && 
  (
      currentScreen === AppScreen.DASHBOARD || 
      currentScreen === AppScreen.EARN_COINS || 
      currentScreen === AppScreen.COMMUNITY_SCREEN ||
      currentScreen === AppScreen.CONTEST_LIST ||
      currentScreen === AppScreen.STORE_SCREEN
  );

  return (
    <div className="app-root lg:bg-[#f3f5f7] lg:py-8 lg:items-center">
      {/* 
         App Shell Container
         - Mobile: Full width/height, white bg
         - Desktop: Max 1100px width, centered, rounded, shadow, white bg
      */}
      <div className="app-container w-full min-h-screen bg-white lg:max-w-[1100px] lg:mx-auto lg:rounded-[24px] lg:shadow-xl lg:flex lg:flex-col lg:min-h-[calc(100vh-64px)] lg:overflow-hidden relative">
        
        {/* Main Content Area */}
        <main className="page-content flex-1 overflow-y-auto pb-[70px] lg:pb-0 scrollbar-hide">
             {renderScreen()}
        </main>

        {/* Bottom Navigation */}
        {shouldShowNav && (
            <nav className="bottom-nav fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 p-2 z-50 lg:sticky lg:bottom-0 lg:w-full lg:mt-auto">
                <div className="flex justify-between items-center px-2 max-w-[500px] mx-auto lg:max-w-none">
                    <NavButton 
                        active={currentActiveTab === DashboardTab.HOME} 
                        onClick={() => handleNavClick(DashboardTab.HOME, AppScreen.DASHBOARD)}
                        icon={<Home />} 
                        label="Trang chủ" 
                    />
                    
                    <NavButton 
                        active={currentActiveTab === DashboardTab.CONTEST} 
                        onClick={() => handleNavClick(DashboardTab.CONTEST, AppScreen.CONTEST_LIST)}
                        icon={<Trophy />} 
                        label="Cuộc thi" 
                    />

                    <NavButton 
                        active={currentActiveTab === DashboardTab.EARN} 
                        onClick={() => handleNavClick(DashboardTab.EARN, AppScreen.EARN_COINS)} 
                        icon={<Coins />} 
                        label="Tích xu" 
                    />

                    <NavButton 
                        active={currentActiveTab === DashboardTab.STORE} 
                        onClick={() => handleNavClick(DashboardTab.STORE, AppScreen.STORE_SCREEN)}
                        icon={<ShoppingBag />} 
                        label="Cửa hàng" 
                    />

                    <NavButton 
                        active={currentActiveTab === DashboardTab.COMMUNITY} 
                        onClick={() => handleNavClick(DashboardTab.COMMUNITY, AppScreen.COMMUNITY_SCREEN)} 
                        icon={<Users />} 
                        label="Cộng đồng" 
                    />
                    
                    <NavButton 
                        active={currentActiveTab === DashboardTab.PROFILE} 
                        onClick={() => handleNavClick(DashboardTab.PROFILE, AppScreen.DASHBOARD)}
                        icon={<User />} 
                        label="Tôi" 
                    />
                </div>
            </nav>
        )}
      </div>
    </div>
  );
};

// Helper Component for Nav Button
const NavButton: React.FC<{ active: boolean; onClick: () => void; icon: React.ReactNode; label: string }> = ({ active, onClick, icon, label }) => (
  <button 
    onClick={onClick}
    className={`flex flex-col items-center justify-center gap-1 transition-all min-w-[50px] py-1 flex-1 ${active ? 'text-greenmind-primary' : 'text-gray-400'}`}
  >
    {React.cloneElement(icon as React.ReactElement<any>, { 
      className: `transition-all ${active ? 'fill-current w-6 h-6' : 'w-6 h-6 stroke-[2px]'}` 
    })}
    <span className={`text-[10px] font-bold truncate max-w-[60px] ${active ? 'text-greenmind-primary' : 'text-gray-400'}`}>{label}</span>
  </button>
);

// Wrapper for Contexts
const App: React.FC = () => (
  <ToastProvider>
    <MainApp />
  </ToastProvider>
);

export default App;
