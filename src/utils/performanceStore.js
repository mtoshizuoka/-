// performanceStore.js
// 成績データ管理用の共通ストア
// Supabase + localStorage フォールバック実装

import supabase from './supabase'

const STORAGE_KEYS = {
  PERFORMANCES: 'app_performances',
  REVISION_REQUESTS: 'app_revision_requests'
};

// Supabaseが利用可能かチェック
const useSupabase = () => supabase !== null;

// Supabase テーブル名
const TABLES = {
  PERFORMANCES: 'performances',
  REVISION_REQUESTS: 'revision_requests'
};

// ステータス定義
export const PERFORMANCE_STATUS = {
  UNCONFIRMED: 'unconfirmed',           // 未確認
  REVISION_REQUESTED: 'revision_requested',  // 修正依頼中
  REVISED: 'revised',                   // 修正済み
  APPROVED: 'approved'                  // 承認済み
};

// ステータス表示用ラベル
export const STATUS_LABELS = {
  unconfirmed: { 
    text: '未確認', 
    bgColor: 'bg-yellow-100', 
    textColor: 'text-yellow-700',
    dotColor: 'bg-yellow-500'
  },
  revision_requested: { 
    text: '修正依頼中', 
    bgColor: 'bg-orange-100', 
    textColor: 'text-orange-700',
    dotColor: 'bg-orange-500'
  },
  revised: { 
    text: '修正済み', 
    bgColor: 'bg-blue-100', 
    textColor: 'text-blue-700',
    dotColor: 'bg-blue-500'
  },
  approved: { 
    text: '承認済み', 
    bgColor: 'bg-green-100', 
    textColor: 'text-green-700',
    dotColor: 'bg-green-500'
  }
};

export const PerformanceStore = {
  /**
   * 成績データを保存
   */
  async savePerformance(record) {
    try {
      const timestamp = new Date().toISOString();
      const dataToSave = {
        ...record,
        lastModifiedAt: timestamp,
        uploadedAt: record.uploadedAt || timestamp
      };

      if (useSupabase()) {
        // Supabaseに保存
        const { data, error } = await supabase
          .from(TABLES.PERFORMANCES)
          .upsert(dataToSave, { onConflict: 'id' })
          .select()
          .single();
        
        if (error) throw error;
        return data;
      } else {
        // localStorageに保存（フォールバック）
        const performances = this.getAllPerformances();
        const index = performances.findIndex(p => p.id === record.id);
        
        if (index >= 0) {
          performances[index] = { ...performances[index], ...dataToSave };
        } else {
          performances.push(dataToSave);
        }
        
        localStorage.setItem(STORAGE_KEYS.PERFORMANCES, JSON.stringify(performances));
        return performances[index >= 0 ? index : performances.length - 1];
      }
    } catch (error) {
      console.error('成績データ保存エラー:', error);
      return null;
    }
  },
  
  /**
   * 全成績データを取得
   */
  async getAllPerformances() {
    try {
      if (useSupabase()) {
        const { data, error } = await supabase
          .from(TABLES.PERFORMANCES)
          .select('*')
          .order('date', { ascending: false });
        
        if (error) throw error;
        return data || [];
      } else {
        const data = localStorage.getItem(STORAGE_KEYS.PERFORMANCES);
        return data ? JSON.parse(data) : [];
      }
    } catch (error) {
      console.error('成績データ取得エラー:', error);
      return [];
    }
  },
  
  /**
   * キャストIDで成績を取得
   */
  async getPerformancesByCastId(castId) {
    try {
      if (useSupabase()) {
        const { data, error } = await supabase
          .from(TABLES.PERFORMANCES)
          .select('*')
          .eq('castId', castId)
          .order('date', { ascending: false });
        
        if (error) throw error;
        return data || [];
      } else {
        const performances = await this.getAllPerformances();
        return performances
          .filter(p => p.castId === castId)
          .sort((a, b) => new Date(b.date) - new Date(a.date));
      }
    } catch (error) {
      console.error('成績データ取得エラー:', error);
      return [];
    }
  },
  
  /**
   * 日付範囲で成績を取得
   */
  getPerformancesByDateRange(startDate, endDate) {
    try {
      const performances = this.getAllPerformances();
      return performances.filter(p => {
        const date = new Date(p.date);
        return date >= new Date(startDate) && date <= new Date(endDate);
      });
    } catch (error) {
      console.error('成績データ取得エラー:', error);
      return [];
    }
  },
  
  /**
   * 成績データを更新
   */
  async updatePerformance(id, updates) {
    try {
      const timestamp = new Date().toISOString();
      const dataToUpdate = { ...updates, lastModifiedAt: timestamp };

      if (useSupabase()) {
        const { data, error } = await supabase
          .from(TABLES.PERFORMANCES)
          .update(dataToUpdate)
          .eq('id', id)
          .select()
          .single();
        
        if (error) throw error;
        return data;
      } else {
        const performances = await this.getAllPerformances();
        const index = performances.findIndex(p => p.id === id);
        
        if (index >= 0) {
          performances[index] = { ...performances[index], ...dataToUpdate };
          localStorage.setItem(STORAGE_KEYS.PERFORMANCES, JSON.stringify(performances));
          return performances[index];
        }
        return null;
      }
    } catch (error) {
      console.error('成績データ更新エラー:', error);
      return null;
    }
  },
  
  /**
   * ステータスを変更
   */
  updateStatus(id, status, additionalData = {}) {
    const isLocked = ['revised', 'approved'].includes(status);
    return this.updatePerformance(id, {
      status,
      isLocked,
      ...additionalData
    });
  },
  
  /**
   * 成績データを削除
   */
  deletePerformance(id) {
    try {
      const performances = this.getAllPerformances();
      const filtered = performances.filter(p => p.id !== id);
      localStorage.setItem(STORAGE_KEYS.PERFORMANCES, JSON.stringify(filtered));
      return true;
    } catch (error) {
      console.error('成績データ削除エラー:', error);
      return false;
    }
  },
  
  /**
   * 修正依頼を追加
   */
  async addRevisionRequest(performanceId, castId, castName, reason, requestedChanges = {}) {
    try {
      const performance = useSupabase() 
        ? (await supabase.from(TABLES.PERFORMANCES).select('*').eq('id', performanceId).single()).data
        : (await this.getAllPerformances()).find(p => p.id === performanceId);
      
      if (!performance) {
        throw new Error('成績データが見つかりません');
      }
      
      const newRequest = {
        id: `rev_${Date.now()}`,
        performanceId,
        castId,
        castName,
        reason,
        requestedChanges,
        originalData: {
          sales: performance.sales,
          points: performance.points,
          nominations: performance.nominations,
          inHouse: performance.inHouse,
          shots: performance.shots
        },
        requestedAt: new Date().toISOString(),
        status: 'pending'
      };
      
      if (useSupabase()) {
        const { data, error } = await supabase
          .from(TABLES.REVISION_REQUESTS)
          .insert(newRequest)
          .select()
          .single();
        
        if (error) throw error;
      } else {
        const requests = await this.getAllRevisionRequests();
        requests.push(newRequest);
        localStorage.setItem(STORAGE_KEYS.REVISION_REQUESTS, JSON.stringify(requests));
      }
      
      // 成績のステータスも更新
      await this.updateStatus(performanceId, PERFORMANCE_STATUS.REVISION_REQUESTED, {
        revisionRequest: {
          reason,
          requestedAt: newRequest.requestedAt,
          requestedChanges
        }
      });
      
      return newRequest;
    } catch (error) {
      console.error('修正依頼追加エラー:', error);
      return null;
    }
  },
  
  /**
   * 修正依頼一覧を取得
   */
  async getAllRevisionRequests() {
    try {
      if (useSupabase()) {
        const { data, error } = await supabase
          .from(TABLES.REVISION_REQUESTS)
          .select('*')
          .order('requestedAt', { ascending: false });
        
        if (error) throw error;
        return data || [];
      } else {
        const data = localStorage.getItem(STORAGE_KEYS.REVISION_REQUESTS);
        return data ? JSON.parse(data) : [];
      }
    } catch (error) {
      console.error('修正依頼取得エラー:', error);
      return [];
    }
  },
  
  /**
   * 保留中の修正依頼を取得
   */
  async getPendingRevisionRequests() {
    const all = await this.getAllRevisionRequests();
    return all.filter(r => r.status === 'pending');
  },
  
  /**
   * 修正依頼を解決（承認または修正）
   */
  async resolveRevisionRequest(requestId, action, updatedData = {}) {
    try {
      const timestamp = new Date().toISOString();
      const resolvedData = { status: 'resolved', resolvedAt: timestamp, action };

      if (useSupabase()) {
        // Supabaseで修正依頼を更新
        const { data: request, error: fetchError } = await supabase
          .from(TABLES.REVISION_REQUESTS)
          .select('*')
          .eq('id', requestId)
          .single();
        
        if (fetchError) throw fetchError;
        
        const { error: updateError } = await supabase
          .from(TABLES.REVISION_REQUESTS)
          .update(resolvedData)
          .eq('id', requestId);
        
        if (updateError) throw updateError;
        
        // 成績データも更新
        if (action === 'approve') {
          await this.updateStatus(request.performanceId, PERFORMANCE_STATUS.APPROVED, {
            confirmedAt: timestamp,
            confirmedBy: 'admin'
          });
        } else if (action === 'revise') {
          await this.updatePerformance(request.performanceId, {
            ...updatedData,
            status: PERFORMANCE_STATUS.REVISED,
            isLocked: true,
            confirmedAt: timestamp,
            confirmedBy: 'admin'
          });
        }
      } else {
        // localStorageで更新
        const requests = await this.getAllRevisionRequests();
        const index = requests.findIndex(r => r.id === requestId);
        
        if (index >= 0) {
          const request = requests[index];
          requests[index] = { ...request, ...resolvedData };
          localStorage.setItem(STORAGE_KEYS.REVISION_REQUESTS, JSON.stringify(requests));
          
          // 成績データも更新
          if (action === 'approve') {
            await this.updateStatus(request.performanceId, PERFORMANCE_STATUS.APPROVED, {
              confirmedAt: timestamp,
              confirmedBy: 'admin'
            });
          } else if (action === 'revise') {
            await this.updatePerformance(request.performanceId, {
              ...updatedData,
              status: PERFORMANCE_STATUS.REVISED,
              isLocked: true,
              confirmedAt: timestamp,
              confirmedBy: 'admin'
            });
          }
        } else {
          return false;
        }
      }
      
      return true;
    } catch (error) {
      console.error('修正依頼解決エラー:', error);
      return false;
    }
  },
  
  /**
   * 統計データを取得
   */
  getStatistics(castId = null, startDate = null, endDate = null) {
    try {
      let performances = this.getAllPerformances();
      
      // キャストIDでフィルタ
      if (castId) {
        performances = performances.filter(p => p.castId === castId);
      }
      
      // 日付範囲でフィルタ
      if (startDate && endDate) {
        performances = performances.filter(p => {
          const date = new Date(p.date);
          return date >= new Date(startDate) && date <= new Date(endDate);
        });
      }
      
      // 統計計算
      const totalSales = performances.reduce((sum, p) => sum + (p.sales || 0), 0);
      const totalPoints = performances.reduce((sum, p) => sum + (p.points || 0), 0);
      const totalNominations = performances.reduce((sum, p) => sum + (p.nominations || 0), 0);
      const totalInHouse = performances.reduce((sum, p) => sum + (p.inHouse || 0), 0);
      const totalShots = performances.reduce((sum, p) => sum + (p.shots || 0), 0);
      const count = performances.length;
      
      return {
        totalSales,
        totalPoints,
        totalNominations,
        totalInHouse,
        totalShots,
        averageSales: count > 0 ? Math.round(totalSales / count) : 0,
        averagePoints: count > 0 ? Math.round(totalPoints / count) : 0,
        count
      };
    } catch (error) {
      console.error('統計データ取得エラー:', error);
      return {
        totalSales: 0,
        totalPoints: 0,
        totalNominations: 0,
        totalInHouse: 0,
        totalShots: 0,
        averageSales: 0,
        averagePoints: 0,
        count: 0
      };
    }
  },
  
  /**
   * ストレージをクリア（開発用）
   */
  clearAll() {
    localStorage.removeItem(STORAGE_KEYS.PERFORMANCES);
    localStorage.removeItem(STORAGE_KEYS.REVISION_REQUESTS);
  },
  
  /**
   * サンプルデータを生成（開発・テスト用）
   */
  generateSampleData(casts) {
    const samplePerformances = [];
    const today = new Date();
    
    casts.forEach((cast, castIndex) => {
      // 過去14日分のデータを生成
      for (let i = 0; i < 14; i++) {
        const date = new Date(today);
        date.setDate(date.getDate() - i);
        
        const randomSales = Math.floor(Math.random() * 50000) + 20000;
        const randomPoints = Math.floor(Math.random() * 500) + 100;
        
        // ステータスをランダムに設定
        const statuses = ['unconfirmed', 'revision_requested', 'revised', 'approved'];
        const randomStatus = i < 3 ? 'unconfirmed' : statuses[Math.floor(Math.random() * statuses.length)];
        
        samplePerformances.push({
          id: `perf_${cast.id}_${date.toISOString().split('T')[0]}`,
          castId: cast.id,
          castName: cast.name,
          date: date.toISOString().split('T')[0],
          sales: randomSales,
          points: randomPoints,
          nominations: Math.floor(Math.random() * 20),
          inHouse: Math.floor(Math.random() * 15),
          shots: Math.floor(Math.random() * 40),
          status: randomStatus,
          isLocked: ['revised', 'approved'].includes(randomStatus),
          uploadedAt: new Date(date.getTime() + 3600000).toISOString(), // 1時間後
          uploadedBy: 'admin'
        });
      }
    });
    
    // 一括保存
    localStorage.setItem(STORAGE_KEYS.PERFORMANCES, JSON.stringify(samplePerformances));
    console.log(`${samplePerformances.length}件のサンプルデータを生成しました`);
    
    return samplePerformances;
  }
};

// 認証関連のヘルパー関数
export const AuthHelper = {
  LOGIN_KEY: 'current_cast_id',
  
  /**
   * ログイン
   */
  login(castId) {
    localStorage.setItem(this.LOGIN_KEY, String(castId));
  },
  
  /**
   * ログアウト
   */
  logout() {
    localStorage.removeItem(this.LOGIN_KEY);
  },
  
  /**
   * 現在のキャストID取得
   */
  getCurrentCastId() {
    const id = localStorage.getItem(this.LOGIN_KEY);
    return id ? parseInt(id, 10) : null;
  },
  
  /**
   * ログイン状態確認
   */
  isLoggedIn() {
    return this.getCurrentCastId() !== null;
  }
};

export default PerformanceStore;
