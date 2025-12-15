import React from 'react';
import { Link } from 'react-router-dom';
import { User as UserIcon, Package, ShoppingBag, Heart } from 'lucide-react';
import { User, Order } from '../App';

interface MyPageProps {
  user: User;
  orders: Order[];
}

export function MyPage({ user, orders }: MyPageProps) {
  const getStatusText = (status: string) => {
    switch (status) {
      case 'completed':
        return '製作中';
      case 'shipped':
        return '配送中';
      case 'delivered':
        return '配送完了';
      default:
        return '処理中';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-blue-100 text-blue-700';
      case 'shipped':
        return 'bg-purple-100 text-purple-700';
      case 'delivered':
        return 'bg-green-100 text-green-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-6xl mx-auto">
        {/* ユーザー情報ヘッダー */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
          <div className="flex items-center gap-6">
            <div className="w-20 h-20 bg-gradient-to-br from-pink-500 to-purple-500 rounded-full flex items-center justify-center">
              <UserIcon className="w-10 h-10 text-white" />
            </div>
            <div>
              <h1 className="text-3xl mb-2">マイページ</h1>
              <p className="text-xl text-gray-600">{user.name} 様</p>
              <p className="text-sm text-gray-500">{user.email}</p>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-md p-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-pink-100 rounded-full flex items-center justify-center">
                <ShoppingBag className="w-6 h-6 text-pink-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">総注文数</p>
                <p className="text-2xl">{orders.length}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                <Package className="w-6 h-6 text-purple-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">製作中</p>
                <p className="text-2xl">
                  {orders.filter(o => o.status === 'completed').length}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                <Heart className="w-6 h-6 text-blue-600" fill="currentColor" />
              </div>
              <div>
                <p className="text-sm text-gray-600">お気に入り</p>
                <p className="text-2xl">0</p>
              </div>
            </div>
          </div>
        </div>

        {/* 注文履歴 */}
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl">注文履歴</h2>
            <Link
              to="/products"
              className="text-pink-600 hover:text-pink-700 transition-colors flex items-center gap-2"
            >
              <ShoppingBag className="w-5 h-5" />
              <span>新しい注文</span>
            </Link>
          </div>

          {orders.length === 0 ? (
            <div className="text-center py-12">
              <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <p className="text-xl text-gray-500 mb-2">まだ注文がありません</p>
              <p className="text-gray-400 mb-6">
                想いを織りなすギフトを作成してみませんか？
              </p>
              <Link
                to="/products"
                className="inline-block bg-gradient-to-r from-pink-500 to-purple-500 text-white px-8 py-3 rounded-full hover:shadow-lg transition-all"
              >
                製品を選ぶ
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {orders.map((order) => (
                <div
                  key={order.id}
                  className="border border-gray-200 rounded-xl p-6 hover:shadow-md transition-shadow"
                >
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-xl mb-2">{order.productType}</h3>
                      <p className="text-sm text-gray-500">
                        注文日: {new Date(order.createdAt).toLocaleDateString('ja-JP')}
                      </p>
                    </div>
                    <div className="text-right">
                      <span className={`inline-block px-4 py-1 rounded-full text-sm ${getStatusColor(order.status)}`}>
                        {getStatusText(order.status)}
                      </span>
                      <p className="text-xl text-pink-600 mt-2">
                        ¥{order.price.toLocaleString()}
                      </p>
                    </div>
                  </div>

                  <div className="bg-gray-50 rounded-lg p-4 mb-4">
                    <p className="text-sm text-gray-700 mb-2">
                      <strong>感謝の言葉:</strong>
                    </p>
                    <p className="text-sm text-gray-600 line-clamp-2">
                      {order.message}
                    </p>
                  </div>

                  {order.shippingAddress && (
                    <div className="text-sm text-gray-600">
                      <p>
                        <strong>配送先:</strong> {order.shippingAddress.name}
                      </p>
                      <p className="text-xs text-gray-500">
                        〒{order.shippingAddress.zipCode} {order.shippingAddress.prefecture}
                        {order.shippingAddress.city}
                      </p>
                    </div>
                  )}

                  <div className="mt-4 pt-4 border-t border-gray-200 flex gap-3">
                    <button className="flex-1 bg-gray-100 text-gray-700 py-2 rounded-lg hover:bg-gray-200 transition-colors text-sm">
                      詳細を見る
                    </button>
                    <button className="flex-1 bg-pink-100 text-pink-700 py-2 rounded-lg hover:bg-pink-200 transition-colors text-sm">
                      進捗を確認
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* アカウント設定 */}
        <div className="mt-8 bg-white rounded-2xl shadow-xl p-8">
          <h2 className="text-2xl mb-6">アカウント設定</h2>
          
          <div className="space-y-4">
            <button className="w-full text-left px-4 py-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
              プロフィール編集
            </button>
            <button className="w-full text-left px-4 py-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
              配送先管理
            </button>
            <button className="w-full text-left px-4 py-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
              お支払い方法
            </button>
            <button className="w-full text-left px-4 py-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
              通知設定
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
