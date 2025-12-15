import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Heart, User, LogOut, ShoppingBag } from 'lucide-react';
import { User as UserType } from '../App';

interface HeaderProps {
  user: UserType | null;
  onLogout: () => void;
}

export function Header({ user, onLogout }: HeaderProps) {
  const navigate = useNavigate();

  const handleLogout = () => {
    onLogout();
    navigate('/');
  };

  return (
    <header className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center gap-2">
            <Heart className="w-6 h-6 text-pink-500" fill="currentColor" />
            <span className="text-xl">織りなす想い</span>
          </Link>

          <nav className="flex items-center gap-6">
            {user ? (
              <>
                <Link to="/products" className="flex items-center gap-2 hover:text-pink-600 transition-colors">
                  <ShoppingBag className="w-5 h-5" />
                  <span>製品一覧</span>
                </Link>
                <Link to="/mypage" className="flex items-center gap-2 hover:text-pink-600 transition-colors">
                  <User className="w-5 h-5" />
                  <span>{user.name}</span>
                </Link>
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-2 hover:text-pink-600 transition-colors"
                >
                  <LogOut className="w-5 h-5" />
                  <span>ログアウト</span>
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="hover:text-pink-600 transition-colors">
                  ログイン
                </Link>
                <Link
                  to="/signup"
                  className="bg-gradient-to-r from-pink-500 to-purple-500 text-white px-6 py-2 rounded-full hover:shadow-lg transition-all"
                >
                  新規登録
                </Link>
              </>
            )}
          </nav>
        </div>
      </div>
    </header>
  );
}
