PaymentPage.tsxファイルで、注文確定ボタンを押すと、/mypageに飛べるようにしたいのですが、ボタンを押すと/productsページに飛んでしまいます。
修正をおねがいします。また修正した内容を、このsyuseinaiyou.mdファイルに書き込みをお願いします。

## 修正内容 (2025/12/17) - 最終版 v3

### 問題の原因
React Router の `navigate()` と React の状態更新（`setCurrentOrder(null)`）が同時に発生すると、ルートの条件評価（`user && currentOrder`）が先に行われ、`<Navigate to="/products" />` が実行されてしまいます。

また、`window.location.href` を使用するとフルページリロードが発生し、SPAのルーティングが正しく動作しませんでした。

### 解決策
`App.tsx` の `handleCompleteOrder` で、以下の順序で処理を行うように修正：

1. **先に `navigate('/mypage')` を実行**
2. **`setCurrentOrder(null)` を `setTimeout` で遅延実行**

これにより、ナビゲーションが完了してから状態が更新されるため、ルートの条件評価で `/products` にリダイレクトされることがなくなります。

```tsx
// App.tsx の handleCompleteOrder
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
```

### 変更したファイル
1. **App.tsx**: 
   - `useNavigate` をインポート
   - `handleCompleteOrder` で `navigate('/mypage')` を先に実行し、`setCurrentOrder(null)` を `setTimeout` で100ms遅延

2. **PaymentPage.tsx**: 
   - `useNavigate` のインポートと使用を削除
   - `onCompleteOrder()` のみを呼び出す

これにより、確実に `/mypage` に遷移するようになりました。