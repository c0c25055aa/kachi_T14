import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Gift, ArrowRight, Sparkles, Check } from 'lucide-react';
import { Order } from '../App';

interface PackagingPageProps {
  order: Order;
  onUpdateOrder: (updates: Partial<Order>) => void;
}

const packagingOptions = [
  {
    id: 'standard',
    name: 'スタンダード',
    price: 0,
    description: 'シンプルで上品なギフトボックス',
    features: ['ブランドロゴ入りボックス', 'リボンラッピング', 'メッセージカード付き'],
    image: '🎁'
  },
  {
    id: 'premium',
    name: 'プレミアム',
    price: 2000,
    description: '高級感あふれる特別な梱包',
    features: ['木製ギフトボックス', 'シルクリボン', '手書き風メッセージカード', '造花装飾'],
    image: '💝'
  },
  {
    id: 'luxury',
    name: 'ラグジュアリー',
    price: 5000,
    description: '最上級のプレゼンテーション',
    features: ['桐箱入り', 'ゴールドリボン', '手書きメッセージカード', 'プリザーブドフラワー付き', '専用ショッパー'],
    image: '🎀'
  }
];

export function PackagingPage({ order, onUpdateOrder }: PackagingPageProps) {
  const navigate = useNavigate();
  const [selectedPackaging, setSelectedPackaging] = useState('standard');
  const [messageCard, setMessageCard] = useState('');

  const handleContinue = () => {
    const selectedOption = packagingOptions.find(opt => opt.id === selectedPackaging);
    const updatedPrice = order.price + (selectedOption?.price || 0);
    
    onUpdateOrder({
      packaging: selectedPackaging,
      price: updatedPrice,
      status: 'packaging'
    });
    
    navigate('/order/payment');
  };

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-white/60 backdrop-blur-sm px-4 py-2 rounded-full mb-4">
            <Sparkles className="w-4 h-4 text-purple-500" />
            <span className="text-sm">ステップ 4 / 4</span>
          </div>
          <h1 className="text-4xl md:text-5xl mb-4">梱包を選択</h1>
          <p className="text-xl text-gray-600">
            特別なギフトにふさわしい梱包をお選びください
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-8">
          {packagingOptions.map((option) => (
            <div
              key={option.id}
              onClick={() => setSelectedPackaging(option.id)}
              className={`bg-white rounded-2xl shadow-lg p-6 cursor-pointer transition-all transform hover:scale-[1.02] ${
                selectedPackaging === option.id
                  ? 'ring-4 ring-pink-500 shadow-xl'
                  : 'hover:shadow-xl'
              }`}
            >
              <div className="text-center mb-4">
                <div className="text-6xl mb-3">{option.image}</div>
                <h3 className="text-xl mb-1">{option.name}</h3>
                {option.price > 0 ? (
                  <p className="text-2xl text-pink-600">
                    +¥{option.price.toLocaleString()}
                  </p>
                ) : (
                  <p className="text-lg text-gray-600">無料</p>
                )}
              </div>

              <p className="text-sm text-gray-600 mb-4 text-center">
                {option.description}
              </p>

              <div className="space-y-2">
                {option.features.map((feature, index) => (
                  <div key={index} className="flex items-start gap-2 text-sm">
                    <Check className="w-4 h-4 text-pink-500 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">{feature}</span>
                  </div>
                ))}
              </div>

              {selectedPackaging === option.id && (
                <div className="mt-4 pt-4 border-t border-gray-200">
                  <div className="flex items-center justify-center gap-2 text-pink-600">
                    <Check className="w-5 h-5" />
                    <span>選択中</span>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
          <h2 className="text-2xl mb-6 flex items-center gap-2">
            <Gift className="w-6 h-6 text-pink-500" />
            メッセージカード
          </h2>

          <div>
            <label className="block text-sm mb-2 text-gray-700">
              カードに添えるメッセージ（オプション）
            </label>
            <textarea
              value={messageCard}
              onChange={(e) => setMessageCard(e.target.value)}
              placeholder="例：いつもありがとう。これからもよろしくね。"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 min-h-[120px] resize-y"
              maxLength={200}
            />
            <div className="flex justify-between mt-2 text-sm text-gray-500">
              <span>カードに印刷されます</span>
              <span>{messageCard.length} / 200</span>
            </div>
          </div>

          <div className="mt-6 p-4 bg-gradient-to-r from-pink-50 to-purple-50 rounded-lg">
            <p className="text-sm text-gray-700">
              💡 <strong>ヒント:</strong> メッセージカードには、注文時に入力した「感謝の言葉」とは別の、
              短いメッセージを添えることができます。受け取った方が最初に目にする言葉になります。
            </p>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8">
          <h2 className="text-2xl mb-6">注文内容の確認</h2>

          <div className="space-y-4">
            <div className="flex justify-between items-center pb-4 border-b border-gray-200">
              <span className="text-gray-700">製品: {order.productType}</span>
              <span>¥{(order.price - (packagingOptions.find(opt => opt.id === selectedPackaging)?.price || 0)).toLocaleString()}</span>
            </div>

            <div className="flex justify-between items-center pb-4 border-b border-gray-200">
              <span className="text-gray-700">
                梱包: {packagingOptions.find(opt => opt.id === selectedPackaging)?.name}
              </span>
              <span>
                {packagingOptions.find(opt => opt.id === selectedPackaging)?.price === 0
                  ? '無料'
                  : `¥${packagingOptions.find(opt => opt.id === selectedPackaging)?.price.toLocaleString()}`}
              </span>
            </div>

            <div className="flex justify-between items-center pt-4">
              <span className="text-xl">合計金額</span>
              <span className="text-3xl text-pink-600">
                ¥{order.price.toLocaleString()}
              </span>
            </div>
          </div>

          <div className="mt-8 flex gap-4">
            <button
              type="button"
              onClick={() => navigate('/order/shipping')}
              className="flex-1 bg-gray-100 text-gray-700 py-4 rounded-lg hover:bg-gray-200 transition-colors"
            >
              戻る
            </button>
            <button
              onClick={handleContinue}
              className="flex-1 bg-gradient-to-r from-pink-500 to-purple-500 text-white py-4 rounded-lg hover:shadow-lg transition-all transform hover:scale-[1.02] flex items-center justify-center gap-2"
            >
              <span>お支払いへ</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
