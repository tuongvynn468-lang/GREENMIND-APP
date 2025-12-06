
import React, { useState, useEffect, useRef } from 'react';
import { AppScreen, ParentUser, ChildProfile } from '../types';
import { Button, Input, useToast } from './Shared';
import { Recycle, ArrowLeft, X, Mail, Lock, Eye, EyeOff, User, Phone, CheckCircle, Facebook, Chrome, Briefcase, MapPin, Plus, Trash2, Smile } from 'lucide-react';

// --- 1. SPLASH SCREEN ---
interface SplashProps {
  onNavigate: (screen: AppScreen) => void;
}
export const SplashScreen: React.FC<SplashProps> = ({ onNavigate }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
        onNavigate(AppScreen.SIGNUP);
    }, 2500);
    return () => clearTimeout(timer);
  }, [onNavigate]);

  return (
    <div className="flex flex-col h-full justify-center items-center bg-white cursor-pointer" onClick={() => onNavigate(AppScreen.SIGNUP)}>
       <div className="animate-bounce-slow mb-6">
          <div className="w-32 h-32 rounded-full border-4 border-greenmind-primary flex items-center justify-center p-4">
             <Recycle className="w-full h-full text-greenmind-primary" />
          </div>
       </div>
       <h1 className="text-3xl font-display font-extrabold text-greenmind-primary tracking-widest">
         GREEN MIND
       </h1>
    </div>
  );
};

// --- 2. SIGN UP SCREEN ---
interface SignUpProps {
  onNavigate: (screen: AppScreen) => void;
  onSignupSuccess: (name: string, phone: string) => void;
}
export const SignUpScreen: React.FC<SignUpProps> = ({ onNavigate, onSignupSuccess }) => {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', pass: '' });
  const [showPass, setShowPass] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { showToast } = useToast();

  const isValid = formData.name && formData.email.includes('@') && formData.phone.length >= 9 && formData.pass.length >= 6;

  const handleSubmit = () => {
    if (isValid) {
        setIsLoading(true);
        // Simulate API call
        setTimeout(() => {
            setIsLoading(false);
            onSignupSuccess(formData.name, formData.phone);
            onNavigate(AppScreen.OTP);
        }, 1000);
    } else {
        showToast("Vui lòng điền đầy đủ thông tin hợp lệ", "error");
    }
  };

  return (
    <div className="flex flex-col h-full bg-white p-6 pt-10 animate-fade-in relative">
        <button className="absolute top-6 left-6 p-2" onClick={() => onNavigate(AppScreen.SPLASH)}>
            <X className="w-6 h-6 text-gray-500" />
        </button>

        <div className="mt-8 mb-6">
            <h2 className="text-2xl font-bold text-purple-700 mb-1">TẠO TÀI KHOẢN</h2>
            <p className="text-gray-500 text-sm">Tạo tài khoản để tham gia cùng GREENMIND</p>
        </div>

        <div className="space-y-4">
            <Input 
                placeholder="Họ và Tên" 
                leftIcon={<User className="w-5 h-5" />} 
                value={formData.name}
                onChange={e => setFormData({...formData, name: e.target.value})}
            />
            <Input 
                placeholder="Email" 
                type="email"
                leftIcon={<Mail className="w-5 h-5" />}
                value={formData.email}
                onChange={e => setFormData({...formData, email: e.target.value})}
            />
             <div className="relative">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 flex items-center gap-1 border-r pr-2 mr-2">
                    <span className="text-sm font-bold text-gray-700">+84</span>
                </div>
                <input 
                    className="w-full h-14 rounded-full border border-gray-200 bg-white text-base outline-none pl-20 pr-6 focus:border-greenmind-primary focus:ring-1 focus:ring-greenmind-primary"
                    placeholder="Số điện thoại"
                    type="tel"
                    value={formData.phone}
                    onChange={e => setFormData({...formData, phone: e.target.value})}
                />
            </div>
            <div className="relative">
                <Input 
                    placeholder="Mật khẩu (min 6 ký tự)" 
                    type={showPass ? "text" : "password"}
                    leftIcon={<Lock className="w-5 h-5" />}
                    value={formData.pass}
                    onChange={e => setFormData({...formData, pass: e.target.value})}
                    rightIcon={
                        <button type="button" onClick={() => setShowPass(!showPass)}>
                            {showPass ? <EyeOff className="w-5 h-5"/> : <Eye className="w-5 h-5"/>}
                        </button>
                    }
                />
            </div>
        </div>

        <div className="mt-8">
            <Button 
                fullWidth 
                onClick={handleSubmit} 
                disabled={!isValid}
                isLoading={isLoading}
                className={`${!isValid ? 'bg-gray-300 shadow-none' : 'bg-greenmind-primary shadow-lg shadow-green-200'}`}
            >
                TẠO TÀI KHOẢN
            </Button>
        </div>

        <div className="mt-4 text-center">
            <p className="text-gray-500 text-sm">
                Tôi đã có tài khoản <button onClick={() => onNavigate(AppScreen.LOGIN)} className="text-purple-600 font-bold ml-1">Đăng nhập</button>
            </p>
        </div>
    </div>
  );
};

// --- 3. OTP SCREEN ---
interface OtpProps {
  phoneNumber: string;
  onNavigate: (screen: AppScreen) => void;
}
export const OtpScreen: React.FC<OtpProps> = ({ phoneNumber, onNavigate }) => {
  const [otp, setOtp] = useState(['', '', '', '']);
  const [isLoading, setIsLoading] = useState(false);
  const inputs = useRef<(HTMLInputElement | null)[]>([]);
  const { showToast } = useToast();

  const handleChange = (index: number, value: string) => {
    if (value.length > 1) value = value[value.length - 1];
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    if (value && index < 3) inputs.current[index + 1]?.focus();
  };

  const isFull = otp.every(d => d !== '');

  const handleConfirm = () => {
    if (isFull) {
        setIsLoading(true);
        setTimeout(() => {
            setIsLoading(false);
            onNavigate(AppScreen.SUCCESS);
        }, 800);
    } else {
        showToast("Vui lòng nhập đủ 4 số", "error");
    }
  };

  return (
    <div className="flex flex-col h-full bg-white p-6 pt-10 animate-fade-in relative">
        <button className="absolute top-6 left-6 p-2" onClick={() => onNavigate(AppScreen.SIGNUP)}>
            <ArrowLeft className="w-6 h-6 text-gray-500" />
        </button>

        <div className="mt-12 mb-8">
            <h2 className="text-2xl font-bold text-purple-700 mb-2">MÃ XÁC THỰC</h2>
            <p className="text-gray-500 text-sm">
                Nhập mã 4 số đã được gửi tới số điện thoại <br/>
                <span className="font-bold text-gray-800">{phoneNumber || '09xx xxx xxx'}</span>
            </p>
        </div>

        <div className="flex justify-between gap-4 mb-8">
            {otp.map((digit, i) => (
                <input 
                    key={i}
                    ref={el => {inputs.current[i] = el}}
                    className="w-16 h-16 rounded-2xl border-2 border-gray-200 text-center text-2xl font-bold focus:border-greenmind-primary focus:bg-green-50 outline-none transition-all"
                    type="text"
                    inputMode="numeric"
                    maxLength={1}
                    value={digit}
                    onChange={e => handleChange(i, e.target.value)}
                />
            ))}
        </div>

        <Button 
            fullWidth 
            onClick={handleConfirm} 
            disabled={!isFull}
            isLoading={isLoading}
            className={`${!isFull ? 'bg-gray-300 shadow-none' : 'bg-greenmind-primary shadow-lg shadow-green-200'}`}
        >
            Xác nhận
        </Button>

        <div className="mt-6 text-center">
            <p className="text-gray-500 text-sm">
                Không nhận được mã? <button onClick={() => showToast("Đã gửi lại mã", "info")} className="text-purple-600 font-bold ml-1">Gửi lại</button>
            </p>
        </div>
    </div>
  );
};

// --- 4. SUCCESS SCREEN ---
interface SuccessProps {
  onNavigate: (screen: AppScreen) => void;
}
export const SuccessScreen: React.FC<SuccessProps> = ({ onNavigate }) => {
  return (
    <div className="flex flex-col h-full justify-center items-center bg-white p-8 animate-fade-in text-center">
        <div className="w-40 h-40 bg-purple-50 rounded-full flex items-center justify-center mb-6 animate-bounce">
             <div className="w-32 h-32 bg-purple-100 rounded-full flex items-center justify-center">
                 <CheckCircle className="w-16 h-16 text-purple-600" />
             </div>
        </div>
        
        <h2 className="text-2xl font-bold text-purple-700 mb-2 uppercase tracking-wide">TẠO TÀI KHOẢN<br/>THÀNH CÔNG</h2>
        <p className="text-gray-400 text-sm mb-12">Chào mừng bạn đến với cộng đồng GreenMind. Hãy cập nhật thông tin để bắt đầu nhé!</p>

        <Button fullWidth onClick={() => onNavigate(AppScreen.PARENT_PROFILE)} className="bg-greenmind-primary shadow-lg h-14">
            TIẾP TỤC
        </Button>
    </div>
  );
};

// --- 5. PARENT PROFILE SCREEN (New) ---
interface ParentProfileProps {
    user: ParentUser;
    onSave: (data: Partial<ParentUser>) => void;
}

export const ParentProfileScreen: React.FC<ParentProfileProps> = ({ user, onSave }) => {
    const [name, setName] = useState(user.name);
    const [job, setJob] = useState('');
    const [address, setAddress] = useState('');
    const { showToast } = useToast();

    const isValid = name.trim().length > 0 && address.trim().length > 0;

    const handleSave = () => {
        if (!isValid) {
            showToast("Vui lòng điền tên và địa chỉ", "error");
            return;
        }
        onSave({ name, job, address });
    };

    return (
        <div className="flex flex-col h-full bg-white p-6 pt-10 animate-slide-up relative">
            <div className="mt-4 mb-8">
                <h2 className="text-2xl font-display font-bold text-gray-800 mb-1">Thông tin tài khoản</h2>
                <p className="text-gray-500 text-sm">Cập nhật thông tin để GreenMind phục vụ bạn tốt hơn.</p>
            </div>

            <div className="space-y-5">
                <Input 
                    label="Họ và tên (Phụ huynh)"
                    placeholder="Nhập họ tên đầy đủ"
                    leftIcon={<User className="w-5 h-5" />}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />
                <Input 
                    label="Nghề nghiệp (Không bắt buộc)"
                    placeholder="VD: Giáo viên, Nhân viên văn phòng..."
                    leftIcon={<Briefcase className="w-5 h-5" />}
                    value={job}
                    onChange={(e) => setJob(e.target.value)}
                />
                <Input 
                    label="Địa chỉ giao hàng (Bắt buộc)"
                    placeholder="Số nhà, đường, phường, quận..."
                    leftIcon={<MapPin className="w-5 h-5" />}
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                />
            </div>

            <div className="mt-auto pb-6">
                <Button 
                    fullWidth 
                    onClick={handleSave} 
                    disabled={!isValid}
                    className={`${!isValid ? 'bg-gray-300 shadow-none' : 'bg-greenmind-primary shadow-lg shadow-green-200'}`}
                >
                    LƯU & TIẾP TỤC
                </Button>
            </div>
        </div>
    );
};

// --- 6. CHILDREN PROFILE SCREEN (New) ---
interface ChildrenProfileProps {
    onComplete: (children: ChildProfile[]) => void;
}

export const ChildrenProfileScreen: React.FC<ChildrenProfileProps> = ({ onComplete }) => {
    const [children, setChildren] = useState<Partial<ChildProfile>[]>([
        { id: Date.now().toString(), name: '', nickName: '', age: 5 }
    ]);
    const { showToast } = useToast();

    const handleAddChild = () => {
        setChildren([...children, { id: Date.now().toString(), name: '', nickName: '', age: 5 }]);
    };

    const handleRemoveChild = (index: number) => {
        if (children.length === 1) {
            showToast("Cần ít nhất thông tin của 1 bé", "error");
            return;
        }
        const newChildren = [...children];
        newChildren.splice(index, 1);
        setChildren(newChildren);
    };

    const updateChild = (index: number, field: keyof ChildProfile, value: any) => {
        const newChildren = [...children];
        newChildren[index] = { ...newChildren[index], [field]: value };
        setChildren(newChildren);
    };

    const isValid = children.every(c => c.name && c.name.trim().length > 0 && c.age);

    const handleSubmit = () => {
        if (!isValid) {
            showToast("Vui lòng nhập tên và tuổi cho các bé", "error");
            return;
        }
        // Map to full ChildProfile with default avatar
        const fullProfiles = children.map(c => ({
            id: c.id!,
            name: c.name!,
            nickName: c.nickName || '',
            age: Number(c.age),
            avatarUrl: `https://api.dicebear.com/7.x/avataaars/svg?seed=${c.name}` // Auto gen avatar based on name
        }));
        onComplete(fullProfiles);
    };

    return (
        <div className="flex flex-col h-full bg-[#F5F5F5] animate-slide-up relative font-sans">
             <div className="bg-white p-6 shadow-sm sticky top-0 z-10">
                <h2 className="text-2xl font-display font-bold text-gray-800 mb-1">Hồ sơ các bé</h2>
                <p className="text-gray-500 text-sm">Thêm thông tin để nhận nội dung phù hợp cho bé.</p>
            </div>

            <div className="flex-1 overflow-y-auto p-4 pb-24 space-y-6">
                {children.map((child, index) => (
                    <div key={child.id} className="bg-white p-4 rounded-2xl shadow-sm border border-gray-200 relative">
                        {children.length > 1 && (
                            <button 
                                onClick={() => handleRemoveChild(index)}
                                className="absolute top-4 right-4 text-gray-300 hover:text-red-500"
                            >
                                <Trash2 className="w-5 h-5" />
                            </button>
                        )}
                        <h3 className="font-bold text-greenmind-primary mb-4 flex items-center gap-2">
                            <Smile className="w-5 h-5" /> Bé {index + 1}
                        </h3>
                        
                        <div className="space-y-3">
                            <div>
                                <label className="text-xs font-bold text-gray-600 ml-1 mb-1 block">Họ và tên</label>
                                <input 
                                    className="w-full h-12 rounded-xl border border-gray-200 px-4 focus:border-greenmind-primary outline-none"
                                    placeholder="Nhập tên bé"
                                    value={child.name}
                                    onChange={(e) => updateChild(index, 'name', e.target.value)}
                                />
                            </div>
                            
                            <div className="flex gap-3">
                                <div className="flex-1">
                                    <label className="text-xs font-bold text-gray-600 ml-1 mb-1 block">Tên ở nhà</label>
                                    <input 
                                        className="w-full h-12 rounded-xl border border-gray-200 px-4 focus:border-greenmind-primary outline-none"
                                        placeholder="Không bắt buộc"
                                        value={child.nickName}
                                        onChange={(e) => updateChild(index, 'nickName', e.target.value)}
                                    />
                                </div>
                                <div className="w-24">
                                    <label className="text-xs font-bold text-gray-600 ml-1 mb-1 block">Tuổi</label>
                                    <input 
                                        className="w-full h-12 rounded-xl border border-gray-200 px-4 focus:border-greenmind-primary outline-none text-center"
                                        type="number"
                                        value={child.age}
                                        onChange={(e) => updateChild(index, 'age', e.target.value)}
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                ))}

                <button 
                    onClick={handleAddChild}
                    className="w-full py-4 border-2 border-dashed border-greenmind-primary rounded-2xl text-greenmind-primary font-bold flex items-center justify-center gap-2 hover:bg-green-50 transition-colors"
                >
                    <Plus className="w-5 h-5" /> Thêm bé
                </button>
            </div>

            <div className="bg-white p-4 border-t border-gray-100 sticky bottom-0 z-20">
                <Button 
                    fullWidth 
                    onClick={handleSubmit} 
                    disabled={!isValid}
                    className={`${!isValid ? 'bg-gray-300 shadow-none' : 'bg-greenmind-primary shadow-lg shadow-green-200'}`}
                >
                    HOÀN TẤT
                </Button>
            </div>
        </div>
    );
};

// --- 7. LOGIN SCREEN (Keep existing) ---
interface LoginProps {
  onNavigate: (screen: AppScreen) => void;
}
export const LoginScreen: React.FC<LoginProps> = ({ onNavigate }) => {
    const [showPass, setShowPass] = useState(false);
    const [email, setEmail] = useState('');
    const [pass, setPass] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const { showToast } = useToast();

    const isValid = email && pass;

    const handleLogin = () => {
        if(isValid) {
            setIsLoading(true);
            setTimeout(() => {
                setIsLoading(false);
                onNavigate(AppScreen.DASHBOARD);
            }, 1000);
        } else {
            showToast("Vui lòng nhập Email và Mật khẩu", "error");
        }
    };

    return (
    <div className="flex flex-col h-full bg-white p-6 pt-10 animate-fade-in relative">
        <button className="absolute top-6 left-6 p-2" onClick={() => onNavigate(AppScreen.SPLASH)}>
            <X className="w-6 h-6 text-gray-500" />
        </button>

        <div className="mt-8 mb-6">
            <h2 className="text-2xl font-bold text-purple-700 mb-1">ĐĂNG NHẬP</h2>
            <p className="text-gray-500 text-sm">Đăng nhập an toàn vào tài khoản của bạn</p>
        </div>

        <div className="space-y-4 mb-4">
            <Input 
                placeholder="Email" 
                type="email"
                leftIcon={<Mail className="w-5 h-5" />}
                value={email}
                onChange={e => setEmail(e.target.value)}
            />
            <Input 
                placeholder="Mật khẩu" 
                type={showPass ? "text" : "password"}
                leftIcon={<Lock className="w-5 h-5" />}
                value={pass}
                onChange={e => setPass(e.target.value)}
                rightIcon={
                    <button type="button" onClick={() => setShowPass(!showPass)}>
                        {showPass ? <EyeOff className="w-5 h-5"/> : <Eye className="w-5 h-5"/>}
                    </button>
                }
            />
        </div>

        <div className="flex items-center justify-between mb-8 text-sm">
            <label className="flex items-center gap-2 text-gray-600 cursor-pointer">
                <input type="checkbox" className="accent-greenmind-primary w-4 h-4" />
                Nhớ mật khẩu
            </label>
            <button onClick={() => showToast("Chức năng đang phát triển", "info")} className="text-greenmind-primary font-bold">
                Quên mật khẩu?
            </button>
        </div>

        <Button 
            fullWidth 
            onClick={handleLogin} 
            disabled={!isValid}
            isLoading={isLoading}
            className={`${!isValid ? 'bg-gray-300 shadow-none' : 'bg-greenmind-primary shadow-lg shadow-green-200'} mb-6`}
        >
            ĐĂNG NHẬP
        </Button>

        <div className="relative flex py-2 items-center mb-6">
            <div className="flex-grow border-t border-gray-200"></div>
            <span className="flex-shrink-0 mx-4 text-gray-400 text-xs">--Tiếp tục với--</span>
            <div className="flex-grow border-t border-gray-200"></div>
        </div>

        <div className="flex gap-4 justify-center mb-8">
            <button onClick={() => showToast("Google Login", "info")} className="w-14 h-14 rounded-full border border-gray-200 flex items-center justify-center hover:bg-gray-50 transition-colors">
                <Chrome className="w-6 h-6 text-red-500" />
            </button>
            <button onClick={() => showToast("Facebook Login", "info")} className="w-14 h-14 rounded-full border border-gray-200 flex items-center justify-center hover:bg-gray-50 transition-colors">
                <Facebook className="w-6 h-6 text-blue-600 fill-current" />
            </button>
        </div>

        <div className="mt-auto text-center pb-4">
            <p className="text-gray-500 text-sm">
                Bạn chưa có tài khoản? <button onClick={() => onNavigate(AppScreen.SIGNUP)} className="text-greenmind-primary font-bold ml-1">Đăng ký</button>
            </p>
        </div>
    </div>
    );
};
