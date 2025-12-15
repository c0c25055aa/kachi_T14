import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Sparkles, Package, Gift } from 'lucide-react';
import { User } from '../App';

interface HomePageProps {
  user: User | null;
}

export function HomePage({ user }: HomePageProps) {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-white/60 backdrop-blur-sm px-4 py-2 rounded-full mb-6">
            <Sparkles className="w-4 h-4 text-purple-500" />
            <span className="text-sm">AIが感情を織り柄に変換</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl mb-6 bg-gradient-to-r from-pink-600 via-purple-600 to-blue-600 bg-clip-text text-transparent">
            想いを織りなすギフト
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-700 mb-12 max-w-3xl mx-auto">
            感謝の言葉やエピソードをAIが解析し、<br />
            あなただけの特別な織り柄に変換します
          </p>

          <div className="flex gap-4 justify-center flex-wrap">
            {user ? (
              <Link
                to="/products"
                className="bg-gradient-to-r from-pink-500 to-purple-500 text-white px-8 py-4 rounded-full text-lg hover:shadow-xl transition-all transform hover:scale-105"
              >
                製品を選ぶ
              </Link>
            ) : (
              <>
                <Link
                  to="/signup"
                  className="bg-gradient-to-r from-pink-500 to-purple-500 text-white px-8 py-4 rounded-full text-lg hover:shadow-xl transition-all transform hover:scale-105"
                >
                  始める
                </Link>
                <Link
                  to="/login"
                  className="bg-white text-gray-800 px-8 py-4 rounded-full text-lg hover:shadow-lg transition-all border-2 border-gray-200"
                >
                  ログイン
                </Link>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 bg-white/40 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl text-center mb-16">
            3つの特徴
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-8 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-gradient-to-br from-pink-500 to-purple-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl mb-3">感情を可視化</h3>
              <p className="text-gray-600">
                あなたの想いをAIが分析し、色や模様として表現します
              </p>
            </div>

            <div className="text-center p-8 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Sparkles className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl mb-3">世界に一つだけ</h3>
              <p className="text-gray-600">
                同じデザインは二つとない、完全オーダーメイド
              </p>
            </div>

            <div className="text-center p-8 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Gift className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl mb-3">特別な贈り物</h3>
              <p className="text-gray-600">
                記念日や大切な人へのギフトに最適です
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl text-center mb-16">
            ご注文の流れ
          </h2>

          <div className="grid md:grid-cols-4 gap-6">
            {[
              { step: '1', title: '製品を選ぶ', desc: 'ネクタイ、ストールなど12種類から選択' },
              { step: '2', title: '想いを入力', desc: '感謝の言葉やエピソードを記入' },
              { step: '3', title: 'AIが生成', desc: '感情を織り柄にデザイン変換' },
              { step: '4', title: 'お届け', desc: '特別な梱包でお手元へ' }
            ].map((item, index) => (
              <div key={index} className="relative">
                <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow">
                  <div className="w-12 h-12 bg-gradient-to-br from-pink-500 to-purple-500 rounded-full flex items-center justify-center mb-4 text-white text-xl">
                    {item.step}
                  </div>
                  <h3 className="text-lg mb-2">{item.title}</h3>
                  <p className="text-sm text-gray-600">{item.desc}</p>
                </div>
                {index < 3 && (
                  <div className="hidden md:block absolute top-1/2 -right-3 w-6 h-0.5 bg-gradient-to-r from-pink-300 to-purple-300 transform -translate-y-1/2"></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500">
        <div className="max-w-4xl mx-auto text-center text-white">
          <Package className="w-16 h-16 mx-auto mb-6" />
          <h2 className="text-3xl md:text-4xl mb-6">
            大切な人へ、想いを届けませんか？
          </h2>
          <p className="text-xl mb-8 opacity-90">
            カップルの記念日、両親への感謝など、特別な日のギフトに
          </p>
          {!user && (
            <Link
              to="/signup"
              className="inline-block bg-white text-purple-600 px-10 py-4 rounded-full text-lg hover:shadow-2xl transition-all transform hover:scale-105"
            >
              今すぐ始める
            </Link>
          )}
        </div>
      </section>
    </div>
  );
}
