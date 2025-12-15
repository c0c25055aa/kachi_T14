import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const products = [
  { id: '1', name: 'ネクタイ', price: 15000, description: 'ビジネスシーンで想いを身につける', emoji: '👔' },
  { id: '2', name: 'ストール', price: 18000, description: '温かな想いを肩に纏う', emoji: '🧣' },
  { id: '3', name: 'スカーフ', price: 12000, description: 'エレガントに想いを表現', emoji: '🧣' },
  { id: '4', name: '手袋', price: 10000, description: '手元に伝わる温もり', emoji: '🧤' },
  { id: '5', name: 'ハンカチ', price: 5000, description: 'いつもポケットに想いを', emoji: '🤍' },
  { id: '6', name: 'ナイトキャップ', price: 8000, description: '夢の中まで一緒に', emoji: '🎀' },
  { id: '7', name: '枕カバー', price: 9000, description: '毎晩想いと共に眠る', emoji: '💤' },
  { id: '8', name: '扇子', price: 11000, description: '涼やかに想いを届ける', emoji: '🪭' },
  { id: '9', name: '下着', price: 8000, description: '肌身離さず寄り添う想い', emoji: '👗' },
  { id: '10', name: 'ヘアアクセサリー', price: 6000, description: '髪に彩る特別な想い', emoji: '🎀' },
  { id: '11', name: 'ポーチ', price: 7000, description: '想いを持ち歩く', emoji: '👝' },
  { id: '12', name: 'ブックカバー', price: 6000, description: '読書の時間に寄り添う', emoji: '📖' }
];

export function ProductListPage() {
  const navigate = useNavigate();

  const handleSelectProduct = (productName: string) => {
    navigate('/order/customize', { state: { productName } });
  };

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl mb-4">製品を選ぶ</h1>
          <p className="text-xl text-gray-600">
            想いを織りなす製品をお選びください
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all transform hover:scale-[1.02] overflow-hidden cursor-pointer"
              onClick={() => handleSelectProduct(product.name)}
            >
              <div className="bg-gradient-to-br from-pink-100 to-purple-100 h-48 flex items-center justify-center">
                <span className="text-7xl">{product.emoji}</span>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl mb-2">{product.name}</h3>
                <p className="text-sm text-gray-600 mb-4">{product.description}</p>
                
                <div className="flex items-center justify-between">
                  <span className="text-2xl text-pink-600">
                    ¥{product.price.toLocaleString()}
                  </span>
                  <button className="flex items-center gap-2 text-purple-600 hover:text-purple-700 transition-colors">
                    <span className="text-sm">選ぶ</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 bg-white rounded-xl shadow-md p-8 text-center">
          <h3 className="text-xl mb-3">カスタム製品をご希望ですか？</h3>
          <p className="text-gray-600 mb-4">
            上記以外の製品でも対応可能です。お気軽にお問い合わせください。
          </p>
          <button className="text-pink-600 hover:text-pink-700 underline">
            お問い合わせ
          </button>
        </div>
      </div>
    </div>
  );
}
