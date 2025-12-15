import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Sparkles, Heart, ArrowRight } from 'lucide-react';

interface OrderCustomizePageProps {
  onCreateOrder: (productType: string, message: string, episode: string) => void;
}

export function OrderCustomizePage({ onCreateOrder }: OrderCustomizePageProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const preselectedProduct = location.state?.productName || '';

  const [productType, setProductType] = useState(preselectedProduct);
  const [message, setMessage] = useState('');
  const [episode, setEpisode] = useState('');
  const [error, setError] = useState('');

  const products = [
    'ネクタイ', 'ストール', 'スカーフ', '手袋', 'ハンカチ', 'ナイトキャップ',
    '枕カバー', '扇子', '下着', 'ヘアアクセサリー', 'ポーチ', 'ブックカバー'
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!productType) {
      setError('製品を選択してください');
      return;
    }

    if (!message.trim()) {
      setError('感謝の言葉を入力してください');
      return;
    }

    if (!episode.trim()) {
      setError('エピソードを入力してください');
      return;
    }

    if (message.length < 10) {
      setError('感謝の言葉は10文字以上入力してください');
      return;
    }

    if (episode.length < 20) {
      setError('エピソードは20文字以上入力してください');
      return;
    }

    // 注文を作成してデザインプレビューページへ
    onCreateOrder(productType, message, episode);
    
    // 少し遅延を入れてAI生成の演出
    setTimeout(() => {
      navigate('/order/preview');
    }, 500);
  };

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-white/60 backdrop-blur-sm px-4 py-2 rounded-full mb-4">
            <Sparkles className="w-4 h-4 text-purple-500" />
            <span className="text-sm">ステップ 1 / 4</span>
          </div>
          <h1 className="text-4xl md:text-5xl mb-4">想いをカスタマイズ</h1>
          <p className="text-xl text-gray-600">
            あなたの感謝の気持ちをAIが織り柄に変換します
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8">
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* 製品選択 */}
            <div>
              <label className="block text-lg mb-4 flex items-center gap-2">
                <Heart className="w-5 h-5 text-pink-500" />
                製品を選択
              </label>
              <select
                value={productType}
                onChange={(e) => setProductType(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
              >
                <option value="">製品を選択してください</option>
                {products.map((product) => (
                  <option key={product} value={product}>
                    {product}
                  </option>
                ))}
              </select>
            </div>

            {/* 感謝の言葉 */}
            <div>
              <label className="block text-lg mb-4 flex items-center gap-2">
                <Heart className="w-5 h-5 text-pink-500" fill="currentColor" />
                感謝の言葉
              </label>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="例：いつもそばにいてくれてありがとう。あなたの笑顔が私の一番の幸せです。これからもずっと一緒にいてね。"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 min-h-[120px] resize-y"
                maxLength={500}
              />
              <div className="flex justify-between mt-2 text-sm text-gray-500">
                <span>10文字以上入力してください</span>
                <span>{message.length} / 500</span>
              </div>
            </div>

            {/* エピソード */}
            <div>
              <label className="block text-lg mb-4 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-purple-500" />
                思い出のエピソード
              </label>
              <textarea
                value={episode}
                onChange={(e) => setEpisode(e.target.value)}
                placeholder="例：初めて出会った日のこと、今でも覚えています。雨の日の駅で、傘を貸してくれたあなた。その優しさに心を奪われました。あれから5年、毎日があなたとの大切な思い出です。"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 min-h-[180px] resize-y"
                maxLength={1000}
              />
              <div className="flex justify-between mt-2 text-sm text-gray-500">
                <span>20文字以上入力してください</span>
                <span>{episode.length} / 1000</span>
              </div>
            </div>

            {/* AIによる解析の説明 */}
            <div className="bg-gradient-to-r from-pink-50 to-purple-50 rounded-xl p-6 border border-pink-100">
              <h3 className="flex items-center gap-2 mb-3">
                <Sparkles className="w-5 h-5 text-purple-500" />
                <span>AIによる感情分析</span>
              </h3>
              <p className="text-sm text-gray-700">
                入力いただいた言葉やエピソードから、AIが以下の要素を分析します：
              </p>
              <ul className="mt-2 space-y-1 text-sm text-gray-600">
                <li>• 感情の種類（喜び、感謝、愛情など）</li>
                <li>• 感情の強さ（色の濃淡に反映）</li>
                <li>• 記憶の深さ（模様の複雑さに反映）</li>
                <li>• 関係性の温かさ（配色に反映）</li>
              </ul>
            </div>

            {error && (
              <div className="bg-red-50 text-red-600 px-4 py-3 rounded-lg text-sm">
                {error}
              </div>
            )}

            <div className="flex gap-4">
              <button
                type="button"
                onClick={() => navigate('/products')}
                className="flex-1 bg-gray-100 text-gray-700 py-4 rounded-lg hover:bg-gray-200 transition-colors"
              >
                戻る
              </button>
              <button
                type="submit"
                className="flex-1 bg-gradient-to-r from-pink-500 to-purple-500 text-white py-4 rounded-lg hover:shadow-lg transition-all transform hover:scale-[1.02] flex items-center justify-center gap-2"
              >
                <span>AIデザイン生成</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </form>
        </div>

        {/* 注意事項 */}
        <div className="mt-8 bg-white rounded-xl shadow-md p-6">
          <h3 className="mb-3">ご注意</h3>
          <ul className="space-y-2 text-sm text-gray-600">
            <li>• より詳細なエピソードほど、個性的なデザインが生成されます</li>
            <li>• 生成されたデザインは後から確認・変更が可能です</li>
            <li>• 同じ内容でも、生成のたびに少し異なるデザインになります</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
