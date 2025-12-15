import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, Phone, User, ArrowRight, Sparkles } from 'lucide-react';
import { Order, ShippingAddress } from '../App';

interface ShippingPageProps {
  order: Order;
  onUpdateOrder: (updates: Partial<Order>) => void;
}

export function ShippingPage({ order, onUpdateOrder }: ShippingPageProps) {
  const navigate = useNavigate();
  const [formData, setFormData] = useState<ShippingAddress>({
    name: '',
    zipCode: '',
    prefecture: '',
    city: '',
    address: '',
    phone: ''
  });
  const [error, setError] = useState('');

  const prefectures = [
    '北海道', '青森県', '岩手県', '宮城県', '秋田県', '山形県', '福島県',
    '茨城県', '栃木県', '群馬県', '埼玉県', '千葉県', '東京都', '神奈川県',
    '新潟県', '富山県', '石川県', '福井県', '山梨県', '長野県',
    '岐阜県', '静岡県', '愛知県', '三重県',
    '滋賀県', '京都府', '大阪府', '兵庫県', '奈良県', '和歌山県',
    '鳥取県', '島根県', '岡山県', '広島県', '山口県',
    '徳島県', '香川県', '愛媛県', '高知県',
    '福岡県', '佐賀県', '長崎県', '熊本県', '大分県', '宮崎県', '鹿児島県',
    '沖縄県'
  ];

  const handleChange = (field: keyof ShippingAddress, value: string) => {
    setFormData({ ...formData, [field]: value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // バリデーション
    if (!formData.name.trim()) {
      setError('お名前を入力してください');
      return;
    }

    if (!formData.zipCode.match(/^\d{3}-?\d{4}$/)) {
      setError('郵便番号の形式が正しくありません（例：123-4567）');
      return;
    }

    if (!formData.prefecture) {
      setError('都道府県を選択してください');
      return;
    }

    if (!formData.city.trim()) {
      setError('市区町村を入力してください');
      return;
    }

    if (!formData.address.trim()) {
      setError('住所を入力してください');
      return;
    }

    if (!formData.phone.match(/^0\d{9,10}$/)) {
      setError('電話番号の形式が正しくありません');
      return;
    }

    // 注文を更新
    onUpdateOrder({ shippingAddress: formData, status: 'shipping-info' });
    navigate('/order/packaging');
  };

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-white/60 backdrop-blur-sm px-4 py-2 rounded-full mb-4">
            <Sparkles className="w-4 h-4 text-purple-500" />
            <span className="text-sm">ステップ 3 / 4</span>
          </div>
          <h1 className="text-4xl md:text-5xl mb-4">配送先情報</h1>
          <p className="text-xl text-gray-600">
            大切なギフトをお届けする住所を入力してください
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* お名前 */}
            <div>
              <label className="block text-sm mb-2 text-gray-700 flex items-center gap-2">
                <User className="w-4 h-4 text-pink-500" />
                お名前（受取人）
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => handleChange('name', e.target.value)}
                placeholder="山田 太郎"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
              />
            </div>

            {/* 郵便番号 */}
            <div>
              <label className="block text-sm mb-2 text-gray-700 flex items-center gap-2">
                <MapPin className="w-4 h-4 text-pink-500" />
                郵便番号
              </label>
              <input
                type="text"
                value={formData.zipCode}
                onChange={(e) => handleChange('zipCode', e.target.value)}
                placeholder="123-4567"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
              />
            </div>

            {/* 都道府県 */}
            <div>
              <label className="block text-sm mb-2 text-gray-700">
                都道府県
              </label>
              <select
                value={formData.prefecture}
                onChange={(e) => handleChange('prefecture', e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
              >
                <option value="">選択してください</option>
                {prefectures.map((pref) => (
                  <option key={pref} value={pref}>
                    {pref}
                  </option>
                ))}
              </select>
            </div>

            {/* 市区町村 */}
            <div>
              <label className="block text-sm mb-2 text-gray-700">
                市区町村
              </label>
              <input
                type="text"
                value={formData.city}
                onChange={(e) => handleChange('city', e.target.value)}
                placeholder="渋谷区"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
              />
            </div>

            {/* 住所 */}
            <div>
              <label className="block text-sm mb-2 text-gray-700">
                住所（番地・建物名など）
              </label>
              <input
                type="text"
                value={formData.address}
                onChange={(e) => handleChange('address', e.target.value)}
                placeholder="神南1-2-3 ○○マンション101"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
              />
            </div>

            {/* 電話番号 */}
            <div>
              <label className="block text-sm mb-2 text-gray-700 flex items-center gap-2">
                <Phone className="w-4 h-4 text-pink-500" />
                電話番号
              </label>
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => handleChange('phone', e.target.value)}
                placeholder="09012345678"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
              />
              <p className="text-xs text-gray-500 mt-1">
                ハイフンなしで入力してください
              </p>
            </div>

            {error && (
              <div className="bg-red-50 text-red-600 px-4 py-3 rounded-lg text-sm">
                {error}
              </div>
            )}

            {/* お届け予定 */}
            <div className="bg-gradient-to-r from-pink-50 to-purple-50 rounded-xl p-6 border border-pink-100">
              <h3 className="mb-3">お届け予定</h3>
              <p className="text-sm text-gray-700">
                製作期間：ご注文確定後 約2〜3週間
              </p>
              <p className="text-sm text-gray-700 mt-1">
                配送日時の指定はお支払い後にメールにてご連絡いたします
              </p>
            </div>

            <div className="flex gap-4">
              <button
                type="button"
                onClick={() => navigate('/order/preview')}
                className="flex-1 bg-gray-100 text-gray-700 py-4 rounded-lg hover:bg-gray-200 transition-colors"
              >
                戻る
              </button>
              <button
                type="submit"
                className="flex-1 bg-gradient-to-r from-pink-500 to-purple-500 text-white py-4 rounded-lg hover:shadow-lg transition-all transform hover:scale-[1.02] flex items-center justify-center gap-2"
              >
                <span>次へ</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
