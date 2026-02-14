# 成績管理システム

キャストと管理者向けの成績管理システムです。

## 機能

### キャスト向け
- 日次成績の確認
- 成績一覧の表示
- 成績に対する修正依頼
- 通知の確認

### 管理者向け
- キャスト管理
- 出勤管理
- 成績アップロード
- 修正依頼への対応
- 統計グラフ表示

## Vercelへのデプロイ

1. このリポジトリをGitHubにプッシュ
2. Vercelアカウントにログイン
3. 「New Project」をクリック
4. GitHubリポジトリを選択
5. ビルド設定:
   - Framework Preset: Vite
   - Build Command: `npm run build`
   - Output Directory: `dist`
6. 「Deploy」をクリック

## ローカル開発

```bash
# 依存関係のインストール
npm install

# 開発サーバーの起動
npm run dev

# 本番ビルド
npm run build

# プレビュー
npm run preview
```

## 技術スタック

- React 18
- Vite
- Tailwind CSS
- React Router
- LocalStorage (データ永続化)

## ログイン

システムは2つのモードがあります:

1. **キャストモード**: キャスト向けの成績確認画面
2. **管理者モード**: 管理者向けの管理画面

ログイン画面で選択してください。

## データについて

現在はlocalStorageを使用してデータを保存しています。
本番環境ではバックエンドAPIとデータベースの実装を推奨します。
