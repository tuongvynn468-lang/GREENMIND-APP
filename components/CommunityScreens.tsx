import React, { useState } from 'react';
import { AppScreen, Post, ParentUser } from '../types';
import { Button } from './Shared';
import { ArrowLeft, MoreHorizontal, Heart, MessageCircle, Share2, Bookmark, Image as ImageIcon, Smile, Video, X, Send } from 'lucide-react';

// 1. COMMUNITY SCREEN (Feed)
interface CommunityProps {
    onNavigate: (screen: AppScreen) => void;
    posts: Post[];
    user: ParentUser;
    onLikePost: (postId: string) => void;
}

export const CommunityScreen: React.FC<CommunityProps> = ({ onNavigate, posts, user, onLikePost }) => {
    const [activeTab, setActiveTab] = useState<'all' | 'notif'>('all');

    return (
        <div className="flex flex-col bg-[#F5F5F5] animate-fade-in relative font-sans min-h-full">
            {/* Header */}
            <div className="bg-white shadow-sm z-30 sticky top-0">
                <div className="flex items-center justify-between p-4 pt-6">
                    <button onClick={() => onNavigate(AppScreen.DASHBOARD)} className="p-2">
                        <ArrowLeft className="w-6 h-6 text-gray-700" />
                    </button>
                    <h1 className="text-xl font-display font-bold text-gray-800">Cộng đồng GREENMIND</h1>
                    <button className="p-2">
                        <MoreHorizontal className="w-6 h-6 text-gray-700" />
                    </button>
                </div>

                {/* Post Entry Point */}
                <div className="px-4 pb-4">
                    <div 
                        className="flex items-center gap-3 bg-gray-100 rounded-full p-2 pr-4 cursor-pointer hover:bg-gray-200 transition-colors"
                        onClick={() => onNavigate(AppScreen.CREATE_POST)}
                    >
                        <div className="w-10 h-10 rounded-full overflow-hidden bg-gray-300 border border-white">
                             <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user.name}`} alt="avatar" className="w-full h-full" />
                        </div>
                        <span className="text-gray-500 text-sm flex-1">Thêm bài viết...</span>
                        <ImageIcon className="w-5 h-5 text-greenmind-primary" />
                    </div>
                </div>

                {/* Tabs */}
                <div className="flex px-4">
                    <button 
                        onClick={() => setActiveTab('all')}
                        className={`flex-1 py-3 text-sm font-bold border-b-2 transition-colors ${activeTab === 'all' ? 'border-greenmind-primary text-greenmind-primary' : 'border-transparent text-gray-400'}`}
                    >
                        Tất cả
                    </button>
                    <button 
                        onClick={() => setActiveTab('notif')}
                        className={`flex-1 py-3 text-sm font-bold border-b-2 transition-colors ${activeTab === 'notif' ? 'border-greenmind-primary text-greenmind-primary' : 'border-transparent text-gray-400'}`}
                    >
                        Thông báo
                    </button>
                </div>
            </div>

            {/* Feed Content */}
            <div className="pb-20">
                {activeTab === 'all' ? (
                    <div className="space-y-2">
                        {posts.map(post => (
                            <PostItem key={post.id} post={post} onLike={() => onLikePost(post.id)} />
                        ))}
                    </div>
                ) : (
                    <div className="flex flex-col items-center justify-center h-64 text-gray-400">
                        <p>Không có thông báo mới</p>
                    </div>
                )}
            </div>
        </div>
    );
};

const PostItem: React.FC<{ post: Post; onLike: () => void }> = ({ post, onLike }) => {
    return (
        <div className="bg-white p-4 mb-2 shadow-sm">
            {/* Post Header */}
            <div className="flex items-start gap-3 mb-3">
                <div className="w-10 h-10 rounded-full overflow-hidden bg-gray-100 border border-gray-200">
                    <img src={post.authorAvatar} alt={post.authorName} className="w-full h-full object-cover" />
                </div>
                <div>
                    <div className="flex items-center gap-2">
                        <h4 className="font-bold text-gray-800 text-sm">{post.authorName}</h4>
                        {post.roleBadge && (
                            <span className="text-[10px] bg-yellow-100 text-yellow-700 px-1.5 py-0.5 rounded font-bold">
                                {post.roleBadge}
                            </span>
                        )}
                    </div>
                    <span className="text-xs text-gray-400 block">{post.timestamp}</span>
                </div>
            </div>

            {/* Content */}
            <p className="text-gray-800 text-sm mb-3 whitespace-pre-wrap">
                {post.content}
            </p>

            {/* Image Attachment */}
            {post.imageUrl && (
                <div className="mb-3 rounded-xl overflow-hidden border border-gray-100 bg-gray-50">
                    <img src={post.imageUrl} alt="Post attachment" className="w-full h-auto max-h-96 object-cover" />
                </div>
            )}

            {/* Stats */}
            <div className="flex items-center justify-between text-xs text-gray-500 mb-3 border-b border-gray-50 pb-2">
                <div className="flex items-center gap-1">
                    <div className="bg-blue-500 rounded-full p-0.5">
                        <Heart className="w-2 h-2 text-white fill-current" />
                    </div>
                    <span>{post.likes}</span>
                </div>
                <div className="flex gap-3">
                    <span>{post.comments} bình luận</span>
                    <span>{post.shares} lượt chia sẻ</span>
                </div>
            </div>

            {/* Actions */}
            <div className="flex justify-between">
                <ActionButton 
                    icon={<Heart className={post.isLiked ? "fill-red-500 text-red-500" : ""} />} 
                    label="Thích" 
                    active={post.isLiked}
                    onClick={onLike}
                />
                <ActionButton icon={<MessageCircle />} label="Bình luận" />
                <ActionButton icon={<Share2 />} label="Chia sẻ" />
                <ActionButton icon={<Bookmark />} label="Lưu" />
            </div>
        </div>
    );
};

const ActionButton: React.FC<{ icon: React.ReactNode; label: string; onClick?: () => void; active?: boolean }> = ({ icon, label, onClick, active }) => (
    <button 
        onClick={onClick}
        className={`flex items-center gap-1.5 py-2 px-2 rounded hover:bg-gray-50 transition-colors text-sm font-medium ${active ? 'text-red-500' : 'text-gray-500'}`}
    >
        {React.cloneElement(icon as React.ReactElement<any>, { className: `w-5 h-5 ${active ? 'text-red-500' : 'text-gray-500'}` })}
        <span className="hidden sm:inline">{label}</span>
    </button>
);


// 2. CREATE POST SCREEN
interface CreatePostProps {
    onNavigate: (screen: AppScreen) => void;
    user: ParentUser;
    onPost: (content: string, image?: string) => void;
}

export const CreatePostScreen: React.FC<CreatePostProps> = ({ onNavigate, user, onPost }) => {
    const [content, setContent] = useState('');
    const [hasImage, setHasImage] = useState(false);

    const handlePost = () => {
        if (content.trim()) {
            const image = hasImage ? "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" : undefined;
            onPost(content, image);
        }
    };

    return (
        <div className="flex flex-col h-full bg-white animate-slide-up relative font-sans">
            {/* Header */}
            <div className="flex items-center justify-between p-4 pt-6 border-b border-gray-100">
                <div className="flex items-center gap-3">
                    <button onClick={() => onNavigate(AppScreen.COMMUNITY_SCREEN)} className="p-2 -ml-2">
                        <X className="w-6 h-6 text-gray-700" />
                    </button>
                    <h1 className="text-lg font-bold text-gray-800">Tạo bài viết</h1>
                </div>
                <button 
                    onClick={handlePost}
                    disabled={!content.trim()}
                    className={`px-4 py-1.5 rounded-full font-bold text-sm transition-colors ${content.trim() ? 'bg-greenmind-primary text-white' : 'bg-gray-200 text-gray-400'}`}
                >
                    ĐĂNG
                </button>
            </div>

            {/* User Info */}
            <div className="px-4 py-4 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full overflow-hidden bg-gray-100">
                     <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user.name}`} alt="avatar" className="w-full h-full" />
                </div>
                <div>
                    <h4 className="font-bold text-gray-800 text-sm">{user.name}</h4>
                    <span className="text-xs bg-gray-100 text-gray-500 px-2 py-0.5 rounded-full border border-gray-200">Công khai</span>
                </div>
            </div>

            {/* Input Area */}
            <div className="flex-1 px-4">
                <textarea 
                    placeholder="Bạn đang nghĩ gì?"
                    className="w-full h-full resize-none outline-none text-base placeholder-gray-400 pt-2"
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                />
            </div>

            {/* Mock Attachment Preview */}
            {hasImage && (
                <div className="px-4 pb-4 relative">
                    <div className="rounded-xl overflow-hidden relative">
                        <img src="https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="preview" className="w-full h-48 object-cover opacity-80" />
                        <button 
                            onClick={() => setHasImage(false)}
                            className="absolute top-2 right-2 bg-black/50 text-white p-1 rounded-full"
                        >
                            <X className="w-4 h-4" />
                        </button>
                    </div>
                </div>
            )}

            {/* Keyboard/Attachment Bar */}
            <div className="border-t border-gray-100 p-4 pb-8">
                <div className="flex items-center justify-between bg-white">
                    <span className="text-xs text-gray-400">Thêm vào bài viết</span>
                    <div className="flex gap-4">
                        <button onClick={() => setHasImage(!hasImage)} className="text-green-500">
                            <ImageIcon className="w-6 h-6" />
                        </button>
                        <button className="text-blue-500">
                            <Video className="w-6 h-6" />
                        </button>
                        <button className="text-orange-500">
                            <Smile className="w-6 h-6" />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};