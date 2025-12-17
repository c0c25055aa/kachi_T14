import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import { HomePage } from './components/HomePage';
import { SignupPage } from './components/SignupPage';
import { LoginPage } from './components/LoginPage';
import { ProductListPage } from './components/ProductListPage';
import { OrderCustomizePage } from './components/OrderCustomizePage';
import { DesignPreviewPage } from './components/DesignPreviewPage';
import { ShippingPage } from './components/ShippingPage';
import { PackagingPage } from './components/PackagingPage';
import { PaymentPage } from './components/PaymentPage';
import { MyPage } from './components/MyPage';
import { Header } from './components/Header';

export interface User {
  id: string;
  email: string;
  name: string;
}

export interface Order {
  id: string;
  productType: string;
  message: string;
  episode: string;
  designImage?: string;
  shippingAddress?: ShippingAddress;
  packaging?: string;
  price: number;
  status: 'customizing' | 'design-preview' | 'shipping-info' | 'packaging' | 'payment' | 'completed';
  createdAt: string;
}

export interface ShippingAddress {
  name: string;
  zipCode: string;
  prefecture: string;
  city: string;
  address: string;
  phone: string;
}

function AppContent() {
  const navigate = useNavigate();
  const [user, setUser] = useState<User | null>(null);
  const [currentOrder, setCurrentOrder] = useState<Order | null>(null);
  const [completedOrders, setCompletedOrders] = useState<Order[]>([]);

  useEffect(() => {
    // ローカルストレージからユーザー情報を読み込み
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    
    const savedOrders = localStorage.getItem('orders');
    if (savedOrders) {
      setCompletedOrders(JSON.parse(savedOrders));
    }
  }, []);

  const handleLogin = (email: string, password: string) => {
    // 実際の実装ではバックエンドで認証
    const newUser: User = {
      id: Math.random().toString(36).substr(2, 9),
      email,
      name: email.split('@')[0]
    };
    setUser(newUser);
    localStorage.setItem('user', JSON.stringify(newUser));
    return true;
  };

  const handleSignup = (email: string, password: string, name: string) => {
    const newUser: User = {
      id: Math.random().toString(36).substr(2, 9),
      email,
      name
    };
    setUser(newUser);
    localStorage.setItem('user', JSON.stringify(newUser));
    return true;
  };

  const handleLogout = () => {
    setUser(null);
    setCurrentOrder(null);
    localStorage.removeItem('user');
  };

  const handleCreateOrder = (productType: string, message: string, episode: string) => {
    const order: Order = {
      id: Math.random().toString(36).substr(2, 9),
      productType,
      message,
      episode,
      price: getPriceByProduct(productType),
      status: 'customizing',
      createdAt: new Date().toISOString()
    };
    setCurrentOrder(order);
  };

  const handleUpdateOrder = (updates: Partial<Order>) => {
    if (currentOrder) {
      setCurrentOrder({ ...currentOrder, ...updates });
    }
  };

  const handleCompleteOrder = () => {
    if (currentOrder) {
      const completedOrder = { ...currentOrder, status: 'completed' as const };
      const updatedOrders = [...completedOrders, completedOrder];
      setCompletedOrders(updatedOrders);
      localStorage.setItem('orders', JSON.stringify(updatedOrders));
      // 先にナビゲーションを実行
      navigate('/mypage');
      // その後に状態を更新（少し遅延させる）
      setTimeout(() => {
        setCurrentOrder(null);
      }, 100);
    }
  };

  const getPriceByProduct = (productType: string): number => {
    const prices: { [key: string]: number } = {
      'ネクタイ': 15000,
      'ストール': 18000,
      'スカーフ': 12000,
      '手袋': 10000,
      'ハンカチ': 5000,
      'ナイトキャップ': 8000,
      '枕カバー': 9000,
      '扇子': 11000,
      '下着': 8000,
      'ヘアアクセサリー': 6000,
      'ポーチ': 7000,
      'ブックカバー': 6000
    };
    return prices[productType] || 10000;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50">
      <Header user={user} onLogout={handleLogout} />
      <Routes>
        <Route path="/" element={<HomePage user={user} />} />
        <Route 
          path="/signup" 
          element={user ? <Navigate to="/" /> : <SignupPage onSignup={handleSignup} />} 
        />
        <Route 
          path="/login" 
          element={user ? <Navigate to="/" /> : <LoginPage onLogin={handleLogin} />} 
        />
        <Route 
          path="/products" 
          element={user ? <ProductListPage /> : <Navigate to="/login" />} 
        />
        <Route 
          path="/order/customize" 
          element={user ? <OrderCustomizePage onCreateOrder={handleCreateOrder} /> : <Navigate to="/login" />} 
        />
        <Route 
          path="/order/preview" 
          element={user && currentOrder ? (
            <DesignPreviewPage order={currentOrder} onUpdateOrder={handleUpdateOrder} />
          ) : <Navigate to="/products" />} 
        />
        <Route 
          path="/order/shipping" 
          element={user && currentOrder ? (
            <ShippingPage order={currentOrder} onUpdateOrder={handleUpdateOrder} />
          ) : <Navigate to="/products" />} 
        />
        <Route 
          path="/order/packaging" 
          element={user && currentOrder ? (
            <PackagingPage order={currentOrder} onUpdateOrder={handleUpdateOrder} />
          ) : <Navigate to="/products" />} 
        />
        <Route 
          path="/order/payment" 
          element={user && currentOrder ? (
            <PaymentPage order={currentOrder} onCompleteOrder={handleCompleteOrder} />
          ) : <Navigate to="/products" />} 
        />
        <Route 
          path="/mypage" 
          element={user ? <MyPage user={user} orders={completedOrders} /> : <Navigate to="/login" />} 
        />
      </Routes>
    </div>
  );
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;
