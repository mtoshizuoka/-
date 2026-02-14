import React, { useState, useEffect } from 'react';
import { PerformanceStore, AuthHelper, STATUS_LABELS } from '../utils/performanceStore';

const Calendar = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <rect width="18" height="18" x="3" y="4" rx="2" ry="2" />
    <line x1="16" x2="16" y1="2" y2="6" />
    <line x1="8" x2="8" y1="2" y2="6" />
    <line x1="3" x2="21" y1="10" y2="10" />
  </svg>
);

const Clock = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <circle cx="12" cy="12" r="10" />
    <polyline points="12 6 12 12 16 14" />
  </svg>
);

const Users = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
  </svg>
);

const MapPin = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

const DollarSign = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <line x1="12" x2="12" y1="2" y2="22" />
    <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
  </svg>
);

const Star = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
  </svg>
);

const ChevronRight = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="m9 18 6-6-6-6" />
  </svg>
);

const Home = ({ className, filled }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
    <polyline points="9 22 9 12 15 12 15 22" />
  </svg>
);

const TrendingUp = ({ className, filled }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
    <polyline points="16 7 22 7 22 13" />
  </svg>
);

const BellIcon = ({ className, filled }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
    <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
  </svg>
);

const SettingsIcon = ({ className, filled }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);

const X = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M18 6 6 18" />
    <path d="m6 6 12 12" />
  </svg>
);

const Filter = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
  </svg>
);

export default function CastApp() {
  const [screen, setScreen] = useState('dashboard');
  const [filter, setFilter] = useState('all');
  const [notifications, setNotifications] = useState([
    { id: 1, title: '今日の出勤お疲れ様でした', date: '2/11', unread: true },
    { id: 2, title: '本日の成績が更新されました', date: '2/10', unread: true },
    { id: 3, title: 'システムメンテナンスのお知らせ', date: '2/9', unread: false },
  ]);
  const [showSettings, setShowSettings] = useState(false);

  // 成績関連のstate
  const [myPerformances, setMyPerformances] = useState([]);
  const [selectedPerformance, setSelectedPerformance] = useState(null);
  const [showRevisionModal, setShowRevisionModal] = useState(false);
  const [revisionReason, setRevisionReason] = useState('');
  const [currentCastId, setCurrentCastId] = useState(null);
  const [todayStats, setTodayStats] = useState({
    sales: 0,
    points: 0,
    nominations: 0,
    inHouse: 0
  });

  // 初期化とログイン処理
  useEffect(() => {
    const castId = AuthHelper.getCurrentCastId() || 1;
    AuthHelper.login(castId);
    setCurrentCastId(castId);
    
    loadMyPerformances(castId);
    
    const handleStorageChange = (e) => {
      if (e.key === 'app_performances') {
        loadMyPerformances(castId);
      }
    };
    
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  // 自分の成績データを読み込み
  const loadMyPerformances = async (castId) => {
    const performances = await PerformanceStore.getPerformancesByCastId(castId);
    setMyPerformances(performances);
    
    const today = new Date().toISOString().split('T')[0];
    const todayPerf = performances.find(p => p.date === today);
    
    if (todayPerf) {
      setTodayStats({
        sales: todayPerf.sales || 0,
        points: todayPerf.points || 0,
        nominations: todayPerf.nominations || 0,
        inHouse: todayPerf.inHouse || 0
      });
    }
  };

  // 修正依頼モーダルを開く
  const openRevisionModal = (performance) => {
    if (performance.isLocked) {
      alert('この成績は確定済みのため修正依頼できません');
      return;
    }
    
    setSelectedPerformance(performance);
    setRevisionReason('');
    setShowRevisionModal(true);
  };

  // 修正依頼を送信
  const submitRevisionRequest = async () => {
    if (!revisionReason.trim()) {
      alert('修正理由を入力してください');
      return;
    }
    
    if (!selectedPerformance) return;
    
    const request = await PerformanceStore.addRevisionRequest(
      selectedPerformance.id,
      currentCastId,
      selectedPerformance.castName,
      revisionReason,
      {}
    );
    
    if (request) {
      setNotifications(prev => [
        {
          id: Date.now(),
          title: '修正依頼を送信しました',
          date: new Date().toLocaleDateString('ja-JP', { month: 'numeric', day: 'numeric' }),
          unread: true
        },
        ...prev
      ]);
      
      await loadMyPerformances(currentCastId);
      setShowRevisionModal(false);
      alert('修正依頼を送信しました');
    } else {
      alert('修正依頼の送信に失敗しました');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-50 pb-24">
      <header className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-md border-b border-slate-100 px-4 py-4 z-20">
        <h1 className="text-xl font-bold text-slate-800">成績管理システム</h1>
      </header>

      <div className="pt-20 relative z-10">
        {screen === 'dashboard' && (
          <main className="px-4 py-4">
            <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-[32px] shadow-2xl shadow-slate-400/20 p-6 mb-4 border border-slate-700/30 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl" />
              <div className="absolute bottom-0 left-0 w-48 h-48 bg-purple-500/10 rounded-full blur-3xl" />
              
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-5">
                  <h2 className="text-2xl font-bold text-white">今日の成績</h2>
                  <span className="text-xs text-slate-400 bg-slate-700/50 px-3 py-1 rounded-full">
                    {new Date().toLocaleDateString('ja-JP')}
                  </span>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20">
                    <div className="flex items-center gap-2 mb-2">
                      <DollarSign className="text-green-400" />
                      <span className="text-xs text-slate-300 font-medium">売上</span>
                    </div>
                    <p className="text-2xl font-black text-white tracking-tight">
                      ¥{todayStats.sales.toLocaleString()}
                    </p>
                  </div>
                  
                  <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20">
                    <div className="flex items-center gap-2 mb-2">
                      <Star className="text-yellow-400" />
                      <span className="text-xs text-slate-300 font-medium">ポイント</span>
                    </div>
                    <p className="text-2xl font-black text-white tracking-tight">
                      {todayStats.points}pt
                    </p>
                  </div>
                  
                  <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20">
                    <div className="flex items-center gap-2 mb-2">
                      <Users className="text-blue-400" />
                      <span className="text-xs text-slate-300 font-medium">本指名</span>
                    </div>
                    <p className="text-2xl font-black text-white tracking-tight">
                      {todayStats.nominations}
                    </p>
                  </div>
                  
                  <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20">
                    <div className="flex items-center gap-2 mb-2">
                      <MapPin className="text-purple-400" />
                      <span className="text-xs text-slate-300 font-medium">場内</span>
                    </div>
                    <p className="text-2xl font-black text-white tracking-tight">
                      {todayStats.inHouse}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </main>
        )}

        {screen === 'results' && (
          <main className="px-4 py-2">
            <div className="bg-white/95 backdrop-blur-md rounded-[32px] shadow-lg shadow-slate-200/40 p-5 border border-slate-200/60">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl font-bold text-slate-800">成績一覧</h2>
                <button className="p-2 bg-slate-50 rounded-2xl border border-slate-200 hover:bg-slate-100 transition-all active:scale-95 shadow-sm">
                  <Filter className="text-slate-600" />
                </button>
              </div>

              <div className="overflow-auto" style={{ maxHeight: '500px' }}>
                <table className="w-full text-[10px] border-collapse">
                  <thead className="bg-slate-50 sticky top-0 z-10">
                    <tr>
                      <th className="px-2 py-2 text-left text-[9px] font-bold text-slate-600 border border-slate-200 whitespace-nowrap">日付</th>
                      <th className="px-2 py-2 text-right text-[9px] font-bold text-slate-600 border border-slate-200 whitespace-nowrap">売上</th>
                      <th className="px-2 py-2 text-right text-[9px] font-bold text-slate-600 border border-slate-200 whitespace-nowrap">ポイント</th>
                      <th className="px-2 py-2 text-right text-[9px] font-bold text-slate-600 border border-slate-200 whitespace-nowrap">指名</th>
                      <th className="px-2 py-2 text-right text-[9px] font-bold text-slate-600 border border-slate-200 whitespace-nowrap">場内</th>
                      <th className="px-2 py-2 text-center text-[9px] font-bold text-slate-600 border border-slate-200 whitespace-nowrap">状態</th>
                      <th className="px-2 py-2 text-center text-[9px] font-bold text-slate-600 border border-slate-200 whitespace-nowrap">操作</th>
                    </tr>
                  </thead>
                  <tbody>
                    {myPerformances.length > 0 ? (
                      myPerformances.map((perf) => (
                        <tr key={perf.id} className="hover:bg-slate-50 transition-colors">
                          <td className="px-2 py-2 border border-slate-200 text-[10px]">
                            {perf.date}
                          </td>
                          <td className="px-2 py-2 border border-slate-200 text-right text-[10px]">
                            ¥{perf.sales?.toLocaleString() || '-'}
                          </td>
                          <td className="px-2 py-2 border border-slate-200 text-right text-[10px]">
                            {perf.points || '-'}pt
                          </td>
                          <td className="px-2 py-2 border border-slate-200 text-right text-[10px]">
                            {perf.nominations || '-'}
                          </td>
                          <td className="px-2 py-2 border border-slate-200 text-right text-[10px]">
                            {perf.inHouse || '-'}
                          </td>
                          <td className="px-2 py-2 border border-slate-200 text-center">
                            <span className={`inline-flex items-center gap-1 text-[8px] px-2 py-0.5 rounded-full ${STATUS_LABELS[perf.status]?.bgColor} ${STATUS_LABELS[perf.status]?.textColor} font-bold`}>
                              <span className={`w-1.5 h-1.5 rounded-full ${STATUS_LABELS[perf.status]?.dotColor}`} />
                              {STATUS_LABELS[perf.status]?.text}
                            </span>
                          </td>
                          <td className="px-2 py-2 border border-slate-200 text-center">
                            {!perf.isLocked ? (
                              <button
                                onClick={() => openRevisionModal(perf)}
                                className="text-[9px] text-blue-600 hover:text-blue-800 font-bold hover:underline transition-colors"
                              >
                                修正依頼
                              </button>
                            ) : (
                              <span className="text-[9px] text-slate-300">
                                確定済み
                              </span>
                            )}
                          </td>
                        </tr>
                      ))
                    ) : (
                      [...Array(12)].map((_, i) => (
                        <tr key={i} className="hover:bg-slate-50 transition-colors">
                          <td className="px-2 py-2 border border-slate-200 text-slate-300 text-[10px]">-</td>
                          <td className="px-2 py-2 border border-slate-200 text-right text-slate-300 text-[10px]">-</td>
                          <td className="px-2 py-2 border border-slate-200 text-right text-slate-300 text-[10px]">-</td>
                          <td className="px-2 py-2 border border-slate-200 text-right text-slate-300 text-[10px]">-</td>
                          <td className="px-2 py-2 border border-slate-200 text-right text-slate-300 text-[10px]">-</td>
                          <td className="px-2 py-2 border border-slate-200 text-center text-slate-300 text-[10px]">-</td>
                          <td className="px-2 py-2 border border-slate-200 text-center text-slate-300 text-[10px]">-</td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </main>
        )}

        {screen === 'notifications' && (
          <main className="px-4 py-2">
            <div className="space-y-3">
              {notifications.map((notif) => (
                <div key={notif.id} className="bg-white/95 backdrop-blur-md rounded-3xl p-5 shadow-lg shadow-slate-200/40 border border-slate-200/60">
                  <div className="flex items-start gap-3">
                    {notif.unread && (
                      <span className="w-2 h-2 bg-red-500 rounded-full mt-1.5 flex-shrink-0" />
                    )}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-baseline justify-between gap-2 mb-0.5">
                        <p className="text-sm font-medium text-slate-800 truncate">{notif.title}</p>
                        <span className="text-xs text-slate-400 whitespace-nowrap flex-shrink-0">{notif.date}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </main>
        )}
      </div>

      <nav className="fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur-md border-t border-slate-100 px-5 py-4 flex items-center justify-around z-30 shadow-lg shadow-slate-200/20">
        <button 
          onClick={() => setScreen('dashboard')}
          className={`flex flex-col items-center gap-1.5 transition-all ${screen === 'dashboard' ? 'text-slate-800 scale-105' : 'text-slate-400'}`}
        >
          <Home filled={screen === 'dashboard'} />
          <span className="text-[10px] font-medium">ホーム</span>
        </button>
        
        <button 
          onClick={() => setScreen('results')}
          className={`flex flex-col items-center gap-1.5 transition-all ${screen === 'results' ? 'text-slate-800 scale-105' : 'text-slate-400'}`}
        >
          <TrendingUp filled={screen === 'results'} />
          <span className="text-[10px] font-medium">成績</span>
        </button>
        
        <button 
          onClick={() => setScreen('notifications')}
          className={`flex flex-col items-center gap-1.5 transition-all relative ${screen === 'notifications' ? 'text-slate-800 scale-105' : 'text-slate-400'}`}
        >
          <BellIcon filled={screen === 'notifications'} />
          {notifications.some(n => n.unread) && (
            <span className="absolute top-0 right-3 w-2 h-2 bg-red-500 rounded-full" />
          )}
          <span className="text-[10px] font-medium">お知らせ</span>
        </button>
        
        <button 
          onClick={() => setShowSettings(true)}
          className="flex flex-col items-center gap-1.5 text-slate-400 transition-all"
        >
          <SettingsIcon filled={false} />
          <span className="text-[10px] font-medium">設定</span>
        </button>
      </nav>

      {showSettings && (
        <>
          <div 
            onClick={() => setShowSettings(false)}
            className="fixed inset-0 bg-black/30 backdrop-blur-sm z-40 transition-all"
          />
          <div className="fixed bottom-0 left-0 right-0 bg-white rounded-t-[40px] z-50 px-6 pt-4 pb-8 shadow-2xl shadow-black/10 max-h-[90vh] overflow-auto">
            <div className="w-12 h-1.5 bg-slate-300 rounded-full mx-auto mb-6" />
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-bold text-slate-800">設定</h2>
              <button 
                onClick={() => setShowSettings(false)}
                className="p-2 hover:bg-slate-100 rounded-2xl transition-all active:scale-95"
              >
                <X className="w-6 h-6 text-slate-400" />
              </button>
            </div>
            
            <div className="space-y-3 mb-6">
              <button className="w-full flex items-center justify-between p-5 bg-gradient-to-r from-slate-50 to-slate-100/50 rounded-3xl hover:shadow-md transition-all active:scale-[0.98] border border-slate-200/40">
                <span className="text-sm font-semibold text-slate-700">アカウント情報</span>
                <ChevronRight className="text-slate-400" />
              </button>
              
              <button className="w-full flex items-center justify-between p-5 bg-gradient-to-r from-slate-50 to-slate-100/50 rounded-3xl hover:shadow-md transition-all active:scale-[0.98] border border-slate-200/40">
                <span className="text-sm font-semibold text-slate-700">通知設定</span>
                <ChevronRight className="text-slate-400" />
              </button>
              
              <button className="w-full flex items-center justify-between p-5 bg-gradient-to-r from-slate-50 to-slate-100/50 rounded-3xl hover:shadow-md transition-all active:scale-[0.98] border border-slate-200/40">
                <span className="text-sm font-semibold text-slate-700">プライバシー</span>
                <ChevronRight className="text-slate-400" />
              </button>
              
              <button className="w-full flex items-center justify-between p-5 bg-gradient-to-r from-slate-50 to-slate-100/50 rounded-3xl hover:shadow-md transition-all active:scale-[0.98] border border-slate-200/40">
                <span className="text-sm font-semibold text-slate-700">ヘルプ・サポート</span>
                <ChevronRight className="text-slate-400" />
              </button>
            </div>
          </div>
        </>
      )}

      {showRevisionModal && selectedPerformance && (
        <>
          <div 
            onClick={() => setShowRevisionModal(false)}
            className="fixed inset-0 bg-black/30 backdrop-blur-sm z-40 transition-all"
          />
          <div className="fixed bottom-0 left-0 right-0 bg-white rounded-t-[40px] z-50 px-6 pt-4 pb-8 shadow-2xl shadow-black/10 max-h-[90vh] overflow-auto">
            <div className="w-12 h-1.5 bg-slate-300 rounded-full mx-auto mb-6" />
            
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-slate-800">成績修正依頼</h2>
              <button 
                onClick={() => setShowRevisionModal(false)}
                className="p-2 hover:bg-slate-100 rounded-2xl transition-all active:scale-95"
              >
                <X className="w-6 h-6 text-slate-400" />
              </button>
            </div>
            
            <div className="space-y-4">
              <div className="bg-slate-50 rounded-2xl p-4 space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-slate-600">対象日</span>
                  <span className="text-sm font-bold text-slate-800">{selectedPerformance.date}</span>
                </div>
                
                <div className="grid grid-cols-2 gap-3 pt-2">
                  <div className="bg-white p-3 rounded-xl">
                    <p className="text-xs text-slate-500 mb-1">売上</p>
                    <p className="text-lg font-bold text-slate-800">
                      ¥{selectedPerformance.sales?.toLocaleString()}
                    </p>
                  </div>
                  
                  <div className="bg-white p-3 rounded-xl">
                    <p className="text-xs text-slate-500 mb-1">ポイント</p>
                    <p className="text-lg font-bold text-slate-800">
                      {selectedPerformance.points}pt
                    </p>
                  </div>
                  
                  <div className="bg-white p-3 rounded-xl">
                    <p className="text-xs text-slate-500 mb-1">本指名</p>
                    <p className="text-lg font-bold text-slate-800">
                      {selectedPerformance.nominations}
                    </p>
                  </div>
                  
                  <div className="bg-white p-3 rounded-xl">
                    <p className="text-xs text-slate-500 mb-1">場内</p>
                    <p className="text-lg font-bold text-slate-800">
                      {selectedPerformance.inHouse}
                    </p>
                  </div>
                </div>
              </div>
              
              <div>
                <label className="text-sm font-bold text-slate-700 mb-2 block">
                  修正理由 <span className="text-red-500">*</span>
                </label>
                <textarea
                  value={revisionReason}
                  onChange={(e) => setRevisionReason(e.target.value)}
                  placeholder="修正が必要な理由を詳しく入力してください。&#10;例：実際の売上は50,000円でした。&#10;例：ショット数が30本と記録されていますが、実際は35本でした。"
                  className="w-full px-4 py-3 border border-slate-300 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  rows="5"
                />
                <p className="text-xs text-slate-500 mt-2">
                  ※できるだけ具体的に記入してください（正しい数値、間違っている項目など）
                </p>
              </div>
              
              <div className="flex gap-2 pt-2">
                <button
                  onClick={() => setShowRevisionModal(false)}
                  className="flex-1 py-3 bg-slate-100 text-slate-600 rounded-2xl font-bold hover:bg-slate-200 transition-all active:scale-[0.98]"
                >
                  キャンセル
                </button>
                <button
                  onClick={submitRevisionRequest}
                  className="flex-1 py-3 bg-blue-600 text-white rounded-2xl font-bold hover:bg-blue-700 transition-all active:scale-[0.98]"
                >
                  送信
                </button>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
