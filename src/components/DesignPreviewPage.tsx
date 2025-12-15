import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Sparkles, RefreshCw, ArrowRight, Loader2 } from 'lucide-react';
import { Order } from '../App';

interface DesignPreviewPageProps {
  order: Order;
  onUpdateOrder: (updates: Partial<Order>) => void;
}

export function DesignPreviewPage({ order, onUpdateOrder }: DesignPreviewPageProps) {
  const navigate = useNavigate();
  const [isGenerating, setIsGenerating] = useState(true);
  const [designReady, setDesignReady] = useState(false);

  useEffect(() => {
    // AI生成の演出（3秒）
    const timer = setTimeout(() => {
      setIsGenerating(false);
      setDesignReady(true);
      onUpdateOrder({ status: 'design-preview' });
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  const handleRegenerate = () => {
    setIsGenerating(true);
    setDesignReady(false);
    
    setTimeout(() => {
      setIsGenerating(false);
      setDesignReady(true);
    }, 3000);
  };

  const handleContinue = () => {
    navigate('/order/shipping');
  };

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-white/60 backdrop-blur-sm px-4 py-2 rounded-full mb-4">
            <Sparkles className="w-4 h-4 text-purple-500" />
            <span className="text-sm">ステップ 2 / 4</span>
          </div>
          <h1 className="text-4xl md:text-5xl mb-4">デザインプレビュー</h1>
          <p className="text-xl text-gray-600">
            AIが生成したあなただけの織り柄デザイン
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* デザインプレビュー */}
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <h2 className="text-2xl mb-6 flex items-center gap-2">
              <Sparkles className="w-6 h-6 text-purple-500" />
              生成されたデザイン
            </h2>

            <div className="aspect-square bg-gradient-to-br from-pink-100 via-purple-100 to-blue-100 rounded-xl flex items-center justify-center relative overflow-hidden">
              {isGenerating ? (
                <div className="text-center">
                  <Loader2 className="w-16 h-16 text-purple-500 animate-spin mx-auto mb-4" />
                  <p className="text-lg text-gray-700">AIがデザインを生成中...</p>
                  <p className="text-sm text-gray-500 mt-2">あなたの想いを織り柄に変換しています</p>
                </div>
              ) : (
                <div className="w-full h-full relative">
                  {/* プレースホルダー：ユーザーが後で画像を添付 */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center p-8">
                      <div className="w-24 h-24 bg-gradient-to-br from-pink-500 to-purple-500 rounded-full mx-auto mb-4 opacity-20"></div>
                      <p className="text-gray-500">
                        ※ここにAI生成された織り柄デザインが表示されます
                      </p>
                      <p className="text-sm text-gray-400 mt-2">
                        実際の画像は後ほど添付可能です
                      </p>
                    </div>
                  </div>
                  
                  {/* 装飾的なグラデーション */}
                  <div className="absolute inset-0 opacity-30">
                    <div className="absolute top-0 left-0 w-40 h-40 bg-pink-300 rounded-full blur-3xl"></div>
                    <div className="absolute bottom-0 right-0 w-40 h-40 bg-purple-300 rounded-full blur-3xl"></div>
                    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-blue-300 rounded-full blur-3xl"></div>
                  </div>
                </div>
              )}
            </div>

            {designReady && (
              <button
                onClick={handleRegenerate}
                className="w-full mt-6 bg-gray-100 text-gray-700 py-3 rounded-lg hover:bg-gray-200 transition-colors flex items-center justify-center gap-2"
              >
                <RefreshCw className="w-5 h-5" />
                再生成する
              </button>
            )}
          </div>

          {/* 注文情報と感情分析 */}
          <div className="space-y-6">
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <h2 className="text-2xl mb-6">注文情報</h2>
              
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-gray-500 mb-1">製品</p>
                  <p className="text-lg">{order.productType}</p>
                </div>

                <div>
                  <p className="text-sm text-gray-500 mb-1">料金</p>
                  <p className="text-2xl text-pink-600">¥{order.price.toLocaleString()}</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-xl p-8">
              <h2 className="text-2xl mb-6 flex items-center gap-2">
                <Sparkles className="w-6 h-6 text-purple-500" />
                感情分析結果
              </h2>

              <div className="space-y-4">
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm">感謝の深さ</span>
                    <span className="text-sm text-pink-600">95%</span>
                  </div>
                  <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-pink-500 to-pink-600 w-[95%]"></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm">愛情の強さ</span>
                    <span className="text-sm text-purple-600">92%</span>
                  </div>
                  <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-purple-500 to-purple-600 w-[92%]"></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm">思い出の深さ</span>
                    <span className="text-sm text-blue-600">88%</span>
                  </div>
                  <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-blue-500 to-blue-600 w-[88%]"></div>
                  </div>
                </div>
              </div>

              <div className="mt-6 p-4 bg-gradient-to-r from-pink-50 to-purple-50 rounded-lg">
                <p className="text-sm text-gray-700">
                  <strong>AIの分析:</strong> あなたの言葉から、深い感謝と温かな愛情が感じられました。
                  織り柄には、ピンクとパープルの優しいグラデーションで、
                  二人の絆の深さを表現しています。
                </p>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-xl p-8">
              <h3 className="mb-4">入力された内容</h3>
              
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-gray-500 mb-2">感謝の言葉</p>
                  <p className="text-sm text-gray-700 bg-gray-50 p-3 rounded-lg">
                    {order.message}
                  </p>
                </div>

                <div>
                  <p className="text-sm text-gray-500 mb-2">エピソード</p>
                  <p className="text-sm text-gray-700 bg-gray-50 p-3 rounded-lg">
                    {order.episode}
                  </p>
                </div>
              </div>
            </div>

            {designReady && (
              <button
                onClick={handleContinue}
                className="w-full bg-gradient-to-r from-pink-500 to-purple-500 text-white py-4 rounded-lg hover:shadow-lg transition-all transform hover:scale-[1.02] flex items-center justify-center gap-2"
              >
                <span>このデザインで進む</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
