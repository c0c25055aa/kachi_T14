import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CreditCard, Smartphone, Building2, CheckCircle, Sparkles } from 'lucide-react';
import { Order } from '../App';

interface PaymentPageProps {
  order: Order;
  onCompleteOrder: () => void;
}

const paymentMethods = [
  {
    id: 'credit',
    name: 'クレジットカード',
    icon: CreditCard,
    description: 'Visa, MasterCard, JCB, AMEX'
  },
  {
    id: 'mobile',
    name: 'モバイル決済',
    icon: Smartphone,
    description: 'PayPay, LINE Pay, 楽天Pay'
  },
  {
    id: 'bank',
    name: '銀行振込',
    icon: Building2,
    description: 'お振込確認後に製作開始'
  }
];

export function PaymentPage({ order, onCompleteOrder }: PaymentPageProps) {
  const navigate = useNavigate();
  const [selectedMethod, setSelectedMethod] = useState('credit');
  const [isProcessing, setIsProcessing] = useState(false);
  const [isComplete, setIsComplete] = useState(false);

  // クレジットカード情報
  const [cardNumber, setCardNumber] = useState('');
  const [cardName, setCardName] = useState('');
  const [expiryDate, setExpiryDate] = useState('');
  const [cvv, setCvv] = useState('');

  const handlePayment = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);

    // 実際の実装では決済API呼び出し
    setTimeout(() => {
      setIsProcessing(false);
      setIsComplete(true);
      
      // さらに2秒後に注文完了
      setTimeout(() => {
        onCompleteOrder();
        navigate('/mypage');
      }, 2000);
    }, 2000);
  };

  if (isComplete) {
    return (
      <div className="min-h-screen py-12 px-4 flex items-center justify-center">
        <div className="max-w-2xl w-full">
          <div className="bg-white rounded-2xl shadow-xl p-12 text-center">
            <div className="w-20 h-20 bg-gradient-to-br from-pink-500 to-purple-500 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-12 h-12 text-white" />
            </div>
            <h1 className="text-4xl mb-4">ご注文ありがとうございます！</h1>
            <p className="text-xl text-gray-600 mb-8">
              お支払いが完了しました。<br />
              心を込めて製作いたします。
            </p>
            <div className="bg-gradient-to-r from-pink-50 to-purple-50 rounded-xl p-6 mb-6">
              <p className="text-sm text-gray-700">
                製作状況はマイページからご確認いただけます。<br />
                完成次第、メールにてお知らせいたします。
              </p>
            </div>
            <p className="text-gray-500">マイページに移動しています...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-white/60 backdrop-blur-sm px-4 py-2 rounded-full mb-4">
            <Sparkles className="w-4 h-4 text-purple-500" />
            <span className="text-sm">最終確認</span>
          </div>
          <h1 className="text-4xl md:text-5xl mb-4">お支払い</h1>
          <p className="text-xl text-gray-600">
            お支払い方法を選択してください
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* 支払い方法選択とフォーム */}
          <div className="lg:col-span-2 space-y-6">
            {/* 支払い方法 */}
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <h2 className="text-2xl mb-6">お支払い方法</h2>

              <div className="space-y-4">
                {paymentMethods.map((method) => {
                  const Icon = method.icon;
                  return (
                    <div
                      key={method.id}
                      onClick={() => setSelectedMethod(method.id)}
                      className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                        selectedMethod === method.id
                          ? 'border-pink-500 bg-pink-50'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <div className="flex items-center gap-4">
                        <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                          selectedMethod === method.id
                            ? 'bg-gradient-to-br from-pink-500 to-purple-500 text-white'
                            : 'bg-gray-100 text-gray-600'
                        }`}>
                          <Icon className="w-6 h-6" />
                        </div>
                        <div className="flex-1">
                          <p className="text-lg">{method.name}</p>
                          <p className="text-sm text-gray-600">{method.description}</p>
                        </div>
                        {selectedMethod === method.id && (
                          <CheckCircle className="w-6 h-6 text-pink-500" />
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* クレジットカードフォーム */}
            {selectedMethod === 'credit' && (
              <div className="bg-white rounded-2xl shadow-xl p-8">
                <h2 className="text-2xl mb-6">カード情報</h2>

                <form onSubmit={handlePayment} className="space-y-6">
                  <div>
                    <label className="block text-sm mb-2 text-gray-700">
                      カード番号
                    </label>
                    <input
                      type="text"
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value)}
                      placeholder="1234 5678 9012 3456"
                      maxLength={19}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm mb-2 text-gray-700">
                      カード名義
                    </label>
                    <input
                      type="text"
                      value={cardName}
                      onChange={(e) => setCardName(e.target.value)}
                      placeholder="TARO YAMADA"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
                      required
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm mb-2 text-gray-700">
                        有効期限
                      </label>
                      <input
                        type="text"
                        value={expiryDate}
                        onChange={(e) => setExpiryDate(e.target.value)}
                        placeholder="MM/YY"
                        maxLength={5}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm mb-2 text-gray-700">
                        セキュリティコード
                      </label>
                      <input
                        type="text"
                        value={cvv}
                        onChange={(e) => setCvv(e.target.value)}
                        placeholder="123"
                        maxLength={4}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
                        required
                      />
                    </div>
                  </div>

                  <div className="bg-gray-50 p-4 rounded-lg text-sm text-gray-600">
                    🔒 お支払い情報は暗号化され安全に処理されます
                  </div>

                  <button
                    type="submit"
                    disabled={isProcessing}
                    className="w-full bg-gradient-to-r from-pink-500 to-purple-500 text-white py-4 rounded-lg hover:shadow-lg transition-all transform hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center gap-2"
                  >
                    {isProcessing ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        <span>処理中...</span>
                      </>
                    ) : (
                      <>
                        <span>¥{order.price.toLocaleString()} を支払う</span>
                        <CheckCircle className="w-5 h-5" />
                      </>
                    )}
                  </button>
                </form>
              </div>
            )}

            {selectedMethod === 'mobile' && (
              <div className="bg-white rounded-2xl shadow-xl p-8 text-center">
                <Smartphone className="w-16 h-16 text-pink-500 mx-auto mb-4" />
                <h3 className="text-xl mb-3">モバイル決済</h3>
                <p className="text-gray-600 mb-6">
                  ご利用のモバイル決済サービスを選択してください
                </p>
                <div className="space-y-3">
                  <button className="w-full bg-red-500 text-white py-3 rounded-lg hover:bg-red-600 transition-colors">
                    PayPay
                  </button>
                  <button className="w-full bg-green-500 text-white py-3 rounded-lg hover:bg-green-600 transition-colors">
                    LINE Pay
                  </button>
                  <button className="w-full bg-red-600 text-white py-3 rounded-lg hover:bg-red-700 transition-colors">
                    楽天Pay
                  </button>
                </div>
              </div>
            )}

            {selectedMethod === 'bank' && (
              <div className="bg-white rounded-2xl shadow-xl p-8">
                <h3 className="text-xl mb-4">お振込先</h3>
                <div className="bg-gray-50 p-6 rounded-lg space-y-2">
                  <p><strong>銀行名：</strong>〇〇銀行</p>
                  <p><strong>支店名：</strong>本店</p>
                  <p><strong>口座種別：</strong>普通</p>
                  <p><strong>口座番号：</strong>1234567</p>
                  <p><strong>口座名義：</strong>カ)オリナスオモイ</p>
                </div>
                <div className="mt-4 p-4 bg-yellow-50 border border-yellow-200 rounded-lg text-sm text-gray-700">
                  ⚠️ お振込確認後に製作を開始いたします。<br />
                  お振込名義は注文者様のお名前でお願いいたします。
                </div>
                <button
                  onClick={handlePayment}
                  className="w-full mt-6 bg-gradient-to-r from-pink-500 to-purple-500 text-white py-4 rounded-lg hover:shadow-lg transition-all"
                >
                  振込予定として注文を確定
                </button>
              </div>
            )}
          </div>

          {/* 注文サマリー */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-xl p-8 sticky top-24">
              <h2 className="text-2xl mb-6">注文内容</h2>

              <div className="space-y-4 mb-6">
                <div>
                  <p className="text-sm text-gray-500 mb-1">製品</p>
                  <p className="text-lg">{order.productType}</p>
                </div>

                {order.shippingAddress && (
                  <div>
                    <p className="text-sm text-gray-500 mb-1">配送先</p>
                    <p className="text-sm">
                      {order.shippingAddress.name}<br />
                      〒{order.shippingAddress.zipCode}<br />
                      {order.shippingAddress.prefecture}
                      {order.shippingAddress.city}
                      {order.shippingAddress.address}
                    </p>
                  </div>
                )}

                <div>
                  <p className="text-sm text-gray-500 mb-1">梱包</p>
                  <p className="text-sm">
                    {order.packaging === 'standard' && 'スタンダード'}
                    {order.packaging === 'premium' && 'プレミアム'}
                    {order.packaging === 'luxury' && 'ラグジュアリー'}
                  </p>
                </div>
              </div>

              <div className="border-t border-gray-200 pt-4">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-gray-600">小計</span>
                  <span>¥{order.price.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-gray-600">送料</span>
                  <span className="text-pink-600">無料</span>
                </div>
                <div className="border-t border-gray-200 pt-4 mt-4">
                  <div className="flex justify-between items-center">
                    <span className="text-xl">合計</span>
                    <span className="text-3xl text-pink-600">
                      ¥{order.price.toLocaleString()}
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-6 p-4 bg-gradient-to-r from-pink-50 to-purple-50 rounded-lg text-sm text-gray-700">
                💝 世界に一つだけのギフトをお届けします
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
