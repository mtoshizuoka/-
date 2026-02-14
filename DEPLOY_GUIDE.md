# Vercelデプロイ完全ガイド（Supabase対応版）

## 📦 このプロジェクトについて

Vite + React + Tailwind CSS + Supabase で構築された成績管理システムです。

**主な機能:**
- キャスト向け成績確認画面
- 管理者向け管理画面
- 成績データの登録・修正依頼機能
- Supabaseによるデータ永続化（localStorage フォールバック対応）

---

## 🚀 Vercelへのデプロイ手順

### ステップ1: Supabaseプロジェクトのセットアップ

1. **Supabaseアカウント作成**
   - https://supabase.com にアクセス
   - 「Start your project」をクリック
   - GitHubアカウントでサインイン

2. **新規プロジェクト作成**
   - 「New Project」をクリック
   - Project name: 任意の名前（例: `cast-performance`）
   - Database Password: 強力なパスワードを設定
   - Region: Japan Northeast (Tokyo) 推奨
   - 「Create new project」をクリック

3. **テーブル作成**

   プロジェクトが起動したら、SQL Editorで以下のSQLを実行:

   ```sql
   -- 成績データテーブル
   CREATE TABLE performances (
     id TEXT PRIMARY KEY,
     "castId" INTEGER NOT NULL,
     "castName" TEXT NOT NULL,
     date TEXT NOT NULL,
     sales INTEGER DEFAULT 0,
     points INTEGER DEFAULT 0,
     nominations INTEGER DEFAULT 0,
     "inHouse" INTEGER DEFAULT 0,
     shots INTEGER DEFAULT 0,
     status TEXT DEFAULT 'unconfirmed',
     "isLocked" BOOLEAN DEFAULT FALSE,
     "uploadedAt" TIMESTAMPTZ DEFAULT NOW(),
     "uploadedBy" TEXT,
     "lastModifiedAt" TIMESTAMPTZ DEFAULT NOW(),
     "confirmedAt" TIMESTAMPTZ,
     "confirmedBy" TEXT,
     "revisionRequest" JSONB
   );

   -- 修正依頼テーブル
   CREATE TABLE revision_requests (
     id TEXT PRIMARY KEY,
     "performanceId" TEXT NOT NULL,
     "castId" INTEGER NOT NULL,
     "castName" TEXT NOT NULL,
     reason TEXT NOT NULL,
     "requestedChanges" JSONB,
     "originalData" JSONB,
     "requestedAt" TIMESTAMPTZ DEFAULT NOW(),
     status TEXT DEFAULT 'pending',
     "resolvedAt" TIMESTAMPTZ,
     action TEXT
   );

   -- インデックス作成
   CREATE INDEX idx_performances_cast_id ON performances("castId");
   CREATE INDEX idx_performances_date ON performances(date);
   CREATE INDEX idx_revision_requests_status ON revision_requests(status);
   CREATE INDEX idx_revision_requests_performance_id ON revision_requests("performanceId");

   -- RLSを無効化（開発用）
   ALTER TABLE performances DISABLE ROW LEVEL SECURITY;
   ALTER TABLE revision_requests DISABLE ROW LEVEL SECURITY;
   ```

4. **API認証情報を取得**
   - 左メニューの「Project Settings」→「API」をクリック
   - 以下の2つをコピー:
     - `Project URL` (例: https://xxxxx.supabase.co)
     - `anon public` キー

---

### ステップ2: GitHubリポジトリの作成

1. GitHub (https://github.com) にログイン
2. 「New repository」をクリック
3. リポジトリ名を入力（例: `cast-performance-system`）
4. 「Create repository」をクリック

---

### ステップ3: コードをGitHubにプッシュ

```bash
# プロジェクトディレクトリで実行
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git push -u origin main
```

---

### ステップ4: Vercelにデプロイ

1. **Vercelにログイン**
   - https://vercel.com にアクセス
   - GitHubアカウントでサインイン

2. **プロジェクトをインポート**
   - 「Add New」→「Project」をクリック
   - GitHubリポジトリを選択
   - 「Import」をクリック

3. **ビルド設定**
   - **Framework Preset**: Vite
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
   - **Install Command**: `npm install`

4. **環境変数を設定**
   - 「Environment Variables」セクションで以下を追加:
     
     ```
     VITE_SUPABASE_URL = https://xxxxx.supabase.co
     VITE_SUPABASE_ANON_KEY = eyJhbGci...
     ```

5. **デプロイ**
   - 「Deploy」をクリック

---

### ステップ5: デプロイ確認

デプロイが完了すると、以下のようなURLが発行されます:
```
https://your-project-name.vercel.app
```

---

## 🔧 ローカル開発

### 環境変数の設定

プロジェクトルートに `.env` ファイルを作成:

```env
VITE_SUPABASE_URL=https://xxxxx.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGci...
```

### 開発サーバーの起動

```bash
npm install
npm run dev
```

---

## ✅ デプロイ完了チェックリスト

- [ ] Supabaseプロジェクトを作成
- [ ] テーブルを作成
- [ ] API認証情報を取得
- [ ] GitHubリポジトリを作成
- [ ] コードをプッシュ
- [ ] Vercelにデプロイ
- [ ] 環境変数を設定
- [ ] デプロイURLで動作確認

---

## 🎉 完了！

デプロイURL: `https://your-project-name.vercel.app`
