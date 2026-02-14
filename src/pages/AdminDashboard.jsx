import React, { useState, useEffect } from 'react';
import { PerformanceStore, PERFORMANCE_STATUS, STATUS_LABELS } from '../utils/performanceStore';

// --- アイコンコンポーネント ---
const CalendarIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
);

const EditIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
);

const PlusIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
);

const CheckIcon = ({ color = "currentColor" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
);

const SearchIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"></circle><path d="m21 21-4.35-4.35"></path></svg>
);

const LogOutIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path><polyline points="16 17 21 12 16 7"></polyline><line x1="21" x2="9" y1="12" y2="12"></line></svg>
);

const UploadIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="17 8 12 3 7 8"></polyline><line x1="12" y1="3" x2="12" y2="15"></line></svg>
);

const FileIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline></svg>
);

// --- サンプルデータ ---
const INITIAL_CASTS = [
  { id: 1, name: 'みさき', realName: '田中美咲', realNameFurigana: 'タナカ ミサキ', birthday: '1998-05-12', joinDate: '2023-01-15', leaveDate: '', email: 'misaki@example.com', password: 'pass123', isToday: true, isLeft: false },
  { id: 2, name: 'りな', realName: '佐藤里奈', realNameFurigana: 'サトウ リナ', birthday: '1999-08-23', joinDate: '2023-03-20', leaveDate: '', email: 'rina@example.com', password: 'pass456', isToday: true, isLeft: false },
  { id: 3, name: 'あやか', realName: '鈴木彩香', realNameFurigana: 'スズキ アヤカ', birthday: '2000-02-10', joinDate: '2023-05-10', leaveDate: '', email: 'ayaka@example.com', password: 'pass789', isToday: false, isLeft: false },
  { id: 4, name: 'ひまり', realName: '高橋陽葵', realNameFurigana: 'タカハシ ヒマリ', birthday: '1997-11-05', joinDate: '2022-09-01', leaveDate: '', email: 'himari@example.com', password: 'pass321', isToday: false, isLeft: false },
  { id: 5, name: 'ななみ', realName: '渡辺七海', realNameFurigana: 'ワタナベ ナナミ', birthday: '1999-04-18', joinDate: '2023-02-14', leaveDate: '', email: 'nanami@example.com', password: 'pass654', isToday: false, isLeft: false },
  { id: 6, name: 'ゆあ', realName: '伊藤結愛', realNameFurigana: 'イトウ ユア', birthday: '2001-07-30', joinDate: '2024-01-20', leaveDate: '2024-12-15', email: 'yua@example.com', password: 'pass987', isToday: false, isLeft: true },
  { id: 7, name: 'さら', realName: '山本沙羅', realNameFurigana: 'ヤマモト サラ', birthday: '1998-12-25', joinDate: '2023-06-05', leaveDate: '', email: 'sara@example.com', password: 'pass147', isToday: false, isLeft: false },
];

const INITIAL_REQUESTS = [
  { id: 1, castName: 'みさき', type: '売上金額修正', detail: '12/25の売上を50,000円に修正希望', status: 'pending' },
  { id: 2, castName: 'りな', type: 'ポイント修正', detail: '12/30のポイントを800ptに修正希望', status: 'pending' },
  { id: 3, castName: 'あやか', type: '売上金額修正', detail: '12/20の売上を35,000円に修正希望', status: 'completed' },
];

const GRAPH_CAST_NAMES = ['みさき', 'りな', 'あやか', 'ひまり', 'ななみ', 'ゆあ', 'さら'];

const GRAPH_DATA = {
  sales: {
    today: [12000, 8000, 0, 0, 15000, 0, 0],
    total: [65000, 45000, 85000, 30000, 95000, 70000, 60000]
  },
  points: {
    today: [80, 120, 0, 0, 150, 0, 0],
    total: [400, 800, 550, 900, 650, 850, 500]
  }
};

export default function AdminDashboard() {
  const [casts, setCasts] = useState(INITIAL_CASTS);
  const [requests, setRequests] = useState(INITIAL_REQUESTS);
  const [tab, setTab] = useState('today');
  const [graphTab, setGraphTab] = useState('sales');
  const [selectedIds, setSelectedIds] = useState([]);
  const [isAttendanceModalOpen, setIsAttendanceModalOpen] = useState(false);
  const [isShowCastCreateModal, setIsShowCastCreateModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showRequestModal, setShowRequestModal] = useState(false);
  const [showCastDetail, setShowCastDetail] = useState(false);
  const [selectedCast, setSelectedCast] = useState(null);
  const [calendarYear, setCalendarYear] = useState(2025);
  const [calendarMonth, setCalendarMonth] = useState(2);
  const [regularHolidays, setRegularHolidays] = useState([]);
  const [showPerformanceUpload, setShowPerformanceUpload] = useState(false);
  const [uploadFiles, setUploadFiles] = useState([]);
  const [uploadPreviews, setUploadPreviews] = useState([]);
  const [previewImage, setPreviewImage] = useState(null);
  const [uploadStatus, setUploadStatus] = useState(null); // null, 'success', 'error'

  const [newCast, setNewCast] = useState({
    name: '',
    realName: '',
    realNameFurigana: '',
    birthday: '',
    joinDate: '',
    email: '',
    password: ''
  });

  // 成績関連のstate
  const [performances, setPerformances] = useState([]);
  const [revisionRequests, setRevisionRequests] = useState([]);
  const [showRevisionDetail, setShowRevisionDetail] = useState(false);
  const [selectedRevision, setSelectedRevision] = useState(null);
  const [revisionEditData, setRevisionEditData] = useState({});

  // Auto-select casts that are already working today when modal opens
  React.useEffect(() => {
    if (isAttendanceModalOpen) {
      const todayIds = casts.filter(c => c.isToday && !c.isLeft).map(c => c.id);
      setSelectedIds(todayIds);
    }
  }, [isAttendanceModalOpen]);

  // 成績データの初期化とリアルタイム更新
  useEffect(() => {
    loadPerformances();
    loadRevisionRequests();
    
    const handleStorageChange = (e) => {
      if (e.key === 'app_performances' || e.key === 'app_revision_requests') {
        loadPerformances();
        loadRevisionRequests();
      }
    };
    
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  // 成績データ読み込み
  const loadPerformances = async () => {
    const allPerformances = await PerformanceStore.getAllPerformances();
    setPerformances(allPerformances);
  };

  // 修正依頼読み込み
  const loadRevisionRequests = async () => {
    const pending = await PerformanceStore.getPendingRevisionRequests();
    setRevisionRequests(pending);
  };

  // ファイルパース処理
  const parseUploadedFiles = (files) => {
    const today = new Date().toISOString().split('T')[0];
    return casts
      .filter(c => !c.isLeft && c.isToday)
      .map(cast => ({
        id: `perf_${cast.id}_${today}`,
        castId: cast.id,
        castName: cast.name,
        date: today,
        sales: Math.floor(Math.random() * 50000) + 20000,
        points: Math.floor(Math.random() * 500) + 100,
        nominations: Math.floor(Math.random() * 20),
        inHouse: Math.floor(Math.random() * 15),
        shots: Math.floor(Math.random() * 40)
      }));
  };

  // 修正依頼詳細を表示
  const handleShowRevisionDetail = (request) => {
    setSelectedRevision(request);
    const performance = performances.find(p => p.id === request.performanceId);
    if (performance) {
      setRevisionEditData({
        sales: performance.sales,
        points: performance.points,
        nominations: performance.nominations,
        inHouse: performance.inHouse,
        shots: performance.shots
      });
    }
    setShowRevisionDetail(true);
  };

  // 修正依頼を承認
  const handleApproveRevision = async (requestId) => {
    if (!confirm('この成績を承認しますか？（問題なしとして確定されます）')) return;
    await PerformanceStore.resolveRevisionRequest(requestId, 'approve');
    await loadPerformances();
    await loadRevisionRequests();
    setShowRevisionDetail(false);
    alert('承認しました');
  };

  // 修正を実施
  const handleRevisePerformance = async (requestId) => {
    if (!confirm('この内容で修正しますか？')) return;
    await PerformanceStore.resolveRevisionRequest(requestId, 'revise', revisionEditData);
    await loadPerformances();
    await loadRevisionRequests();
    setShowRevisionDetail(false);
    alert('修正しました');
  };

  // サンプルデータ生成
  const handleGenerateSampleData = () => {
    if (!confirm('サンプルデータを生成しますか？')) return;
    PerformanceStore.generateSampleData(casts);
    loadPerformances();
    alert('サンプルデータを生成しました');
  };

  const calculateAge = (birthday) => {
    if (!birthday) return '';
    const today = new Date();
    const birthDate = new Date(birthday);
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    return age;
  };

  const toggleAttendance = (id) => {
    setCasts(casts.map(c => c.id === id ? { ...c, isToday: !c.isToday } : c));
  };

  const toggleSelect = (id) => {
    const cast = casts.find(c => c.id === id);
    if (!cast) return;
    
    // If cast is already working today and we're unchecking them
    if (cast.isToday && selectedIds.includes(id)) {
      setCasts(casts.map(c => c.id === id ? { ...c, isToday: false } : c));
    }
    
    setSelectedIds(prev => 
      prev.includes(id) ? prev.filter(sid => sid !== id) : [...prev, id]
    );
  };

  const handleBulkAttendance = () => {
    if (selectedIds.length === 0) return;
    setCasts(casts.map(c => {
      // Only update casts that are selected and not already working today
      if (selectedIds.includes(c.id) && !c.isToday) {
        return { ...c, isToday: true };
      }
      return c;
    }));
    setSelectedIds([]);
    setIsAttendanceModalOpen(false);
  };

  const handleRequestAction = (id, action) => {
    if (action === 'approve') {
      setRequests(requests.map(r => r.id === id ? { ...r, status: 'completed' } : r));
    } else {
      setRequests(requests.filter(r => r.id !== id));
    }
  };

  const restoreCast = (id) => {
    setCasts(casts.map(c => c.id === id ? { ...c, isLeft: false, leaveDate: '' } : c));
    setShowCastDetail(false);
  };

  const handleCreateCast = () => {
    if (!newCast.name || !newCast.realName || !newCast.email) {
      alert('必須項目を入力してください');
      return;
    }

    const castToAdd = {
      ...newCast,
      id: casts.length + 1,
      leaveDate: '',
      isToday: false,
      isLeft: false
    };
    setCasts([...casts, castToAdd]);
    setIsShowCastCreateModal(false);
    setNewCast({ name: '', realName: '', realNameFurigana: '', birthday: '', joinDate: '', email: '', password: '' });
  };

  const prevMonth = () => {
    if (calendarMonth === 1) {
      setCalendarYear(calendarYear - 1);
      setCalendarMonth(12);
    } else {
      setCalendarMonth(calendarMonth - 1);
    }
  };

  const nextMonth = () => {
    if (calendarMonth === 12) {
      setCalendarYear(calendarYear + 1);
      setCalendarMonth(1);
    } else {
      setCalendarMonth(calendarMonth + 1);
    }
  };

  const toggleRegularHoliday = (day) => {
    setRegularHolidays(prev => 
      prev.includes(day) ? prev.filter(d => d !== day) : [...prev, day]
    );
  };

  const handleFileUpload = (e) => {
    const files = Array.from(e.target.files);
    if (files.length === 0) return;

    setUploadFiles(prevFiles => [...prevFiles, ...files]);

    // 画像の場合はプレビューを生成
    files.forEach(file => {
      if (file.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onloadend = () => {
          setUploadPreviews(prev => [...prev, { name: file.name, url: reader.result }]);
        };
        reader.readAsDataURL(file);
      }
    });
  };

  const removeFile = (index) => {
    setUploadFiles(prev => prev.filter((_, i) => i !== index));
    const fileName = uploadFiles[index].name;
    setUploadPreviews(prev => prev.filter(p => p.name !== fileName));
  };

  const handleUploadSubmit = async () => {
    if (uploadFiles.length === 0 || !selectedCast) return;
    
    // アップロードされたファイルから成績データを生成
    const parsedPerformances = parseUploadedFiles(uploadFiles);
    for (const record of parsedPerformances) {
      await PerformanceStore.savePerformance({
        ...record,
        status: PERFORMANCE_STATUS.UNCONFIRMED,
        isLocked: false,
        uploadedAt: new Date().toISOString(),
        uploadedBy: 'admin'
      });
    }
    await loadPerformances();
    
    // Simulate upload with random success/failure
    const isSuccess = Math.random() > 0.2; // 80% success rate
    
    if (isSuccess) {
      setUploadStatus('success');
    } else {
      setUploadStatus('error');
    }
    
    // Auto-close after 2 seconds
    setTimeout(() => {
      setUploadFiles([]);
      setUploadPreviews([]);
      setShowPerformanceUpload(false);
      setSelectedCast(null);
      setUploadStatus(null);
    }, 2000);
  };

  const handleCancelUpload = () => {
    setUploadFiles([]);
    setUploadPreviews([]);
    setPreviewImage(null);
    setShowPerformanceUpload(false);
    setSelectedCast(null);
    setUploadStatus(null);
  };

  const todayCasts = casts.filter(c => c.isToday && !c.isLeft);
  const activeCasts = casts.filter(c => !c.isLeft);
  const leftCasts = casts.filter(c => c.isLeft);
  const pendingRequests = requests.filter(r => r.status === 'pending');
  const completedRequests = requests.filter(r => r.status === 'completed');

  const filteredCasts = () => {
    let list = [];
    if (tab === 'today') list = todayCasts;
    else if (tab === 'all') list = activeCasts;
    else if (tab === 'left') list = leftCasts;
    
    if (searchQuery) {
      return list.filter(c => c.name.includes(searchQuery) || c.realName.includes(searchQuery));
    }
    return list;
  };

  const getDaysInMonth = (year, month) => {
    return new Date(year, month, 0).getDate();
  };

  const getFirstDayOfWeek = (year, month) => {
    const date = new Date(year, month - 1, 1);
    return date.getDay();
  };

  const renderCalendar = () => {
    const daysInMonth = getDaysInMonth(calendarYear, calendarMonth);
    const firstDay = getFirstDayOfWeek(calendarYear, calendarMonth);
    const days = [];
    
    for (let i = 0; i < firstDay; i++) {
      days.push(<div key={`empty-${i}`} className="aspect-square"></div>);
    }
    
    for (let day = 1; day <= daysInMonth; day++) {
      const dayOfWeek = (firstDay + day - 1) % 7;
      const isSunday = dayOfWeek === 0;
      const isSaturday = dayOfWeek === 6;
      
      const isRegularHoliday = regularHolidays.includes(day);
      const isToday = calendarYear === 2025 && calendarMonth === 2 && day === 11;
      
      const dayColor = isSunday ? 'text-red-600' : isSaturday ? 'text-blue-600' : 'text-slate-600';
      const dayBg = isSunday ? 'bg-red-50' : isSaturday ? 'bg-blue-50' : 'bg-slate-50';

      days.push(
        <div 
          key={day}
          onClick={() => toggleRegularHoliday(day)}
          className={`aspect-square rounded-md text-[9px] font-bold flex items-center justify-center relative cursor-pointer transition-all hover:scale-105 active:scale-95 ${
            isToday ? 'bg-blue-600 text-white shadow-sm' :
            `${dayBg} ${dayColor}`
          }`}
        >
          {day}
          {(isRegularHoliday || isSunday) && (
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className={`w-0.5 h-full transform rotate-45 ${isToday ? 'bg-white/50' : isSunday ? 'bg-red-300' : isSaturday ? 'bg-blue-300' : 'bg-slate-300'}`}></div>
            </div>
          )}
        </div>
      );
    }
    
    return days;
  };

  return (
    <div className="min-h-screen bg-white text-slate-700 font-sans pb-10">
      <header className="bg-white px-4 md:px-6 py-4 flex justify-between items-center border-b border-slate-100 shadow-sm sticky top-0 z-10">
        <h1 className="text-lg md:text-xl font-bold text-blue-600 tracking-tight">綺薇 <span className="text-slate-300 text-xs font-normal">ADMIN</span></h1>
        <div className="flex gap-2 md:gap-4">
          <button className="p-2 text-slate-400 hover:text-blue-600 transition-colors"><LogOutIcon /></button>
          <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white text-xs font-bold">管</div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto p-3 md:p-6 lg:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4 md:gap-6">
        
        {/* 修正依頼 */}
        <section className="bg-red-50 rounded-2xl p-4 border border-red-100 lg:col-span-1">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center text-red-600 shadow-sm border border-red-50">
                <EditIcon />
              </div>
              <div>
                <p className="text-xs font-bold text-slate-700">売上修正依頼</p>
                <p className="text-[10px] text-red-400">未処理が{pendingRequests.length}件あります</p>
              </div>
            </div>
            <button onClick={() => setShowRequestModal(!showRequestModal)} className="text-[10px] font-black text-red-600 border-b border-red-600 pb-0.5">
              {showRequestModal ? '閉じる' : '確認する'}
            </button>
          </div>
          
          {showRequestModal && (
            <div className="mt-3 space-y-2">
              <div className="text-[10px] font-bold text-slate-500 mb-2">未処理の依頼</div>
              {pendingRequests.map(req => (
                <div key={req.id} className="bg-white rounded-xl p-3 flex items-start justify-between gap-2">
                  <div className="flex-1 min-w-0">
                    <p className="text-[11px] font-bold text-slate-700">{req.castName} - {req.type}</p>
                    <p className="text-[10px] text-slate-400 break-words">{req.detail}</p>
                  </div>
                  <div className="flex gap-1 shrink-0">
                    <button onClick={() => handleRequestAction(req.id, 'approve')} className="px-2 py-1 bg-blue-600 text-white text-[9px] font-bold rounded whitespace-nowrap">承認</button>
                    <button onClick={() => handleRequestAction(req.id, 'reject')} className="px-2 py-1 bg-slate-200 text-slate-600 text-[9px] font-bold rounded whitespace-nowrap">非承認</button>
                  </div>
                </div>
              ))}
              
              {completedRequests.length > 0 && (
                <>
                  <div className="text-[10px] font-bold text-slate-500 mt-4 mb-2">過去の依頼</div>
                  {completedRequests.map(req => (
                    <div key={req.id} className="bg-slate-50 rounded-xl p-3">
                      <p className="text-[11px] font-bold text-slate-500">{req.castName} - {req.type}</p>
                      <p className="text-[10px] text-slate-400 break-words">{req.detail}</p>
                      <span className="inline-block mt-1 px-2 py-0.5 bg-green-100 text-green-600 text-[9px] font-bold rounded">完了</span>
                    </div>
                  ))}
                </>
              )}
            </div>
          )}
        </section>

        {/* カレンダー */}
        <section className="bg-white rounded-2xl p-3 shadow-sm border border-slate-100 lg:col-span-1">
          <div className="flex justify-between items-center mb-2">
            <button onClick={prevMonth} className="p-1 text-slate-400 hover:text-blue-600 transition-colors text-xs">◀︎</button>
            <div className="text-center">
              <p className="text-[8px] text-slate-400 font-bold leading-none mb-0.5">{calendarYear}年{calendarMonth}月</p>
              <h2 className="text-xs font-black text-slate-800 leading-none">店舗カレンダー</h2>
            </div>
            <button onClick={nextMonth} className="p-1 text-slate-400 hover:text-blue-600 transition-colors text-xs">▶︎</button>
          </div>
          
          <div className="grid grid-cols-7 gap-0.5 mb-0.5">
            {['日', '月', '火', '水', '木', '金', '土'].map((day, i) => (
              <div key={day} className={`text-center text-[8px] font-black ${i === 0 ? 'text-red-600' : i === 6 ? 'text-blue-600' : 'text-slate-400'}`}>
                {day}
              </div>
            ))}
          </div>
          
          <div className="grid grid-cols-7 gap-0.5">
            {renderCalendar()}
          </div>
          <p className="text-[7px] text-slate-300 text-center mt-2 font-bold">日付タップで休日を切替</p>
        </section>

        {/* キャスト一覧 */}
        <section className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden flex flex-col h-[450px] lg:h-[600px] lg:col-span-2 xl:col-span-1">
          <div className="flex border-b border-slate-50 shrink-0">
            <button 
              onClick={() => { setTab('today'); setSearchQuery(''); }}
              className={`flex-1 py-3 text-xs font-bold transition-all ${tab === 'today' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-slate-400'}`}
            >
              本日出勤 ({todayCasts.length})
            </button>
            <button 
              onClick={() => { setTab('all'); setSearchQuery(''); }}
              className={`flex-1 py-3 text-xs font-bold transition-all ${tab === 'all' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-slate-400'}`}
            >
              在籍一覧 ({activeCasts.length})
            </button>
            <button 
              onClick={() => { setTab('left'); setSearchQuery(''); }}
              className={`flex-1 py-3 text-xs font-bold transition-all ${tab === 'left' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-slate-400'}`}
            >
              離籍 ({leftCasts.length})
            </button>
          </div>

          <div className="px-4 py-3 border-b border-slate-50 bg-slate-50/30 shrink-0">
            <div className="relative">
              <input 
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="名前で検索..."
                className="w-full pl-8 pr-3 py-2 bg-white border border-slate-200 rounded-xl text-xs focus:outline-none focus:border-blue-400"
              />
              <div className="absolute left-2 top-1/2 -translate-y-1/2 text-slate-400">
                <SearchIcon />
              </div>
            </div>
          </div>

          <div className="px-4 py-3 border-b border-slate-50 bg-slate-50/30 shrink-0">
            {tab === 'today' ? (
              <button 
                onClick={() => setIsAttendanceModalOpen(true)}
                className="w-full py-2 bg-white border border-blue-100 rounded-xl flex items-center justify-center gap-2 text-blue-600 text-[11px] font-black shadow-sm"
              >
                  <PlusIcon /> 出勤登録をする
              </button>
            ) : tab === 'all' ? (
              <button 
                onClick={() => setIsShowCastCreateModal(true)}
                className="w-full py-2 bg-white border border-blue-100 rounded-xl flex items-center justify-center gap-2 text-blue-600 text-[11px] font-black shadow-sm"
              >
                  <PlusIcon /> キャスト登録
              </button>
            ) : null}
          </div>

          <div className="p-2 space-y-1 overflow-y-auto flex-1 custom-scrollbar">
            {filteredCasts().length === 0 ? (
              <div className="py-10 text-center text-slate-300 text-xs font-bold italic">
                {searchQuery ? '検索結果がありません' : tab === 'today' ? '登録無し' : '表示できるデータがありません'}
              </div>
            ) : (
              filteredCasts().map(cast => (
                <div 
                  key={cast.id} 
                  className="flex items-center justify-between p-3 hover:bg-slate-50 rounded-2xl transition-colors cursor-pointer"
                  onClick={() => {
                    setSelectedCast(cast);
                    if (tab === 'today') {
                      setShowPerformanceUpload(true);
                    } else {
                      setShowCastDetail(true);
                    }
                  }}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
                      {cast.name[0]}
                    </div>
                    <div>
                      <span className="font-bold text-sm text-slate-700 block">{cast.name}</span>
                      {cast.isToday && tab !== 'today' && <span className="text-[9px] text-blue-500 font-bold">本日出勤中</span>}
                    </div>
                  </div>
                  
                  {tab === 'today' && (
                    <button 
                      onClick={(e) => { e.stopPropagation(); toggleAttendance(cast.id); }}
                      className="px-4 py-1.5 rounded-full text-[10px] font-black bg-slate-100 text-slate-400"
                    >
                      取消
                    </button>
                  )}
                </div>
              ))
            )}
          </div>
        </section>

        {/* グラフセクション */}
        <section className="bg-white rounded-3xl p-5 shadow-sm border border-slate-100 space-y-4 lg:col-span-2 xl:col-span-2">
          <div className="flex justify-between items-center">
            <h3 className="text-sm font-bold text-slate-800 tracking-tight">店舗統計 <span className="text-[10px] text-slate-400 font-normal ml-2">累計 / 今日</span></h3>
            <div className="flex bg-slate-100 p-1 rounded-lg">
              <button 
                onClick={() => setGraphTab('sales')}
                className={`px-3 py-1 text-[10px] font-bold rounded-md transition-all ${graphTab === 'sales' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-400'}`}
              >
                売上
              </button>
              <button 
                onClick={() => setGraphTab('points')}
                className={`px-3 py-1 text-[10px] font-bold rounded-md transition-all ${graphTab === 'points' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-400'}`}
              >
                ポイント
              </button>
            </div>
          </div>
          
          <div className="space-y-2">
            <div className="flex justify-between text-[9px] text-slate-300 px-2">
              {graphTab === 'sales' ? (
                <>
                  <span>100k</span>
                  <span>75k</span>
                  <span>50k</span>
                  <span>25k</span>
                  <span>0</span>
                </>
              ) : (
                <>
                  <span>1000</span>
                  <span>750</span>
                  <span>500</span>
                  <span>250</span>
                  <span>0</span>
                </>
              )}
            </div>
            
            <div className="h-48 flex items-end justify-between gap-1.5">
              {GRAPH_DATA[graphTab].total.map((totalValue, i) => {
                const todayValue = GRAPH_DATA[graphTab].today[i];
                const maxValue = graphTab === 'sales' ? 100000 : 1000;
                const totalHeightPercent = (totalValue / maxValue) * 100;
                const todayHeightPercent = (todayValue / maxValue) * 100;
                
                return (
                  <div key={i} className="flex-1 flex flex-col items-center gap-2 group">
                    <div className="w-full relative" style={{ height: `${totalHeightPercent}%` }}>
                      {/* Total bar (background) */}
                      <div className="absolute inset-0 bg-blue-200 rounded-t-md"></div>
                      
                      {/* Today bar (overlay) */}
                      {todayValue > 0 && (
                        <div 
                          className="absolute bottom-0 left-0 right-0 bg-blue-600 rounded-t-md transition-all duration-500"
                          style={{ height: `${(todayValue / totalValue) * 100}%` }}
                        ></div>
                      )}
                      
                      {/* Hover tooltip */}
                      <div className="absolute -top-12 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-slate-800 text-white px-2 py-1 rounded text-[8px] font-bold whitespace-nowrap pointer-events-none z-10">
                        <div className="text-blue-300">
                          {graphTab === 'sales' ? `今日: ¥${todayValue.toLocaleString()}` : `今日: ${todayValue}pt`}
                        </div>
                        <div className="text-slate-300">
                          {graphTab === 'sales' ? `累計: ¥${totalValue.toLocaleString()}` : `累計: ${totalValue}pt`}
                        </div>
                      </div>
                    </div>
                    <span className="text-[8px] text-slate-600 font-bold truncate w-full text-center">{GRAPH_CAST_NAMES[i]}</span>
                  </div>
                );
              })}
            </div>
            
            <div className="flex justify-center gap-4 pt-2">
              <div className="flex items-center gap-1.5">
                <div className="w-3 h-3 bg-blue-600 rounded"></div>
                <span className="text-[9px] text-slate-500 font-bold">今日</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-3 h-3 bg-blue-200 rounded"></div>
                <span className="text-[9px] text-slate-500 font-bold">累計</span>
              </div>
            </div>
          </div>
        </section>

        </div>
      </main>

      {isAttendanceModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50" onClick={() => setIsAttendanceModalOpen(false)}>
          <div className="bg-white rounded-3xl p-4 md:p-6 max-w-sm md:max-w-md w-full space-y-4 max-h-[80vh] flex flex-col" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-center shrink-0">
              <h3 className="text-lg font-bold text-slate-800">出勤登録 (在籍一覧)</h3>
              <button onClick={() => setIsAttendanceModalOpen(false)} className="text-sm font-bold text-slate-500 hover:text-slate-700">
                閉じる
              </button>
            </div>
            
            <div className="overflow-y-auto flex-1 space-y-1 custom-scrollbar">
              {activeCasts.map(cast => {
                const isChecked = selectedIds.includes(cast.id);
                const wasAlreadyWorking = cast.isToday;
                const isDimmed = wasAlreadyWorking && isChecked;
                
                return (
                  <div 
                    key={cast.id} 
                    className={`flex items-center gap-3 p-3 hover:bg-slate-50 rounded-2xl cursor-pointer transition-all ${isDimmed ? 'opacity-40' : 'opacity-100'}`}
                    onClick={() => toggleSelect(cast.id)}
                  >
                    <div className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-all ${isChecked ? 'bg-blue-600 border-blue-600' : 'border-slate-200 bg-white'}`}>
                      {isChecked && <CheckIcon color="white" />}
                    </div>
                    <div className="w-8 h-8 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center text-xs font-bold">
                      {cast.name[0]}
                    </div>
                    <div className="flex-1">
                      <span className="font-bold text-sm text-slate-700">{cast.name}</span>
                    </div>
                  </div>
                );
              })}
            </div>

            <button 
              onClick={handleBulkAttendance}
              disabled={selectedIds.length === 0}
              className={`w-full py-3 rounded-xl text-sm font-black shadow-sm transition-all shrink-0 ${selectedIds.length > 0 ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-400'}`}
            >
              選択した {selectedIds.length} 名を登録
            </button>
          </div>
        </div>
      )}

      {isShowCastCreateModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50" onClick={() => setIsShowCastCreateModal(false)}>
          <div className="bg-white rounded-3xl p-4 md:p-6 max-w-sm md:max-w-md w-full space-y-4 max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-bold text-slate-800">キャスト新規登録</h3>
              <button onClick={() => setIsShowCastCreateModal(false)} className="text-sm font-bold text-slate-500 hover:text-slate-700">
                閉じる
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="text-[10px] text-slate-400 font-bold block mb-1">源氏名</label>
                <input 
                  type="text" 
                  value={newCast.name}
                  onChange={e => setNewCast({...newCast, name: e.target.value})}
                  className="w-full px-4 py-2 bg-slate-50 border border-slate-100 rounded-xl text-sm"
                  placeholder="例：みさき"
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-[10px] text-slate-400 font-bold block mb-1">本名</label>
                  <input 
                    type="text" 
                    value={newCast.realName}
                    onChange={e => setNewCast({...newCast, realName: e.target.value})}
                    className="w-full px-4 py-2 bg-slate-50 border border-slate-100 rounded-xl text-sm"
                  />
                </div>
                <div>
                  <label className="text-[10px] text-slate-400 font-bold block mb-1">フリガナ</label>
                  <input 
                    type="text" 
                    value={newCast.realNameFurigana}
                    onChange={e => setNewCast({...newCast, realNameFurigana: e.target.value})}
                    className="w-full px-4 py-2 bg-slate-50 border border-slate-100 rounded-xl text-sm"
                  />
                </div>
              </div>
              <div>
                <label className="text-[10px] text-slate-400 font-bold block mb-1">生年月日</label>
                <input 
                  type="date" 
                  value={newCast.birthday}
                  onChange={e => setNewCast({...newCast, birthday: e.target.value})}
                  className="w-full px-4 py-2 bg-slate-50 border border-slate-100 rounded-xl text-sm"
                />
              </div>
              <div>
                <label className="text-[10px] text-slate-400 font-bold block mb-1">入店日</label>
                <input 
                  type="date" 
                  value={newCast.joinDate}
                  onChange={e => setNewCast({...newCast, joinDate: e.target.value})}
                  className="w-full px-4 py-2 bg-slate-50 border border-slate-100 rounded-xl text-sm"
                />
              </div>
              <div>
                <label className="text-[10px] text-slate-400 font-bold block mb-1">メールアドレス</label>
                <input 
                  type="email" 
                  value={newCast.email}
                  onChange={e => setNewCast({...newCast, email: e.target.value})}
                  className="w-full px-4 py-2 bg-slate-50 border border-slate-100 rounded-xl text-sm"
                />
              </div>
              <div>
                <label className="text-[10px] text-slate-400 font-bold block mb-1">パスワード</label>
                <input 
                  type="password" 
                  value={newCast.password}
                  onChange={e => setNewCast({...newCast, password: e.target.value})}
                  className="w-full px-4 py-2 bg-slate-50 border border-slate-100 rounded-xl text-sm"
                />
              </div>
            </div>

            <button 
              onClick={handleCreateCast}
              className="w-full py-3 bg-blue-600 text-white rounded-xl text-sm font-black shadow-md mt-4"
            >
              キャストを登録する
            </button>
          </div>
        </div>
      )}

      {/* 成績アップロードモーダル */}
      {showPerformanceUpload && selectedCast && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50" onClick={handleCancelUpload}>
          <div className="bg-white rounded-3xl p-4 md:p-6 max-w-md w-full max-h-[85vh] flex flex-col" onClick={(e) => e.stopPropagation()}>
            {uploadStatus === null ? (
              <>
                <div className="flex justify-between items-center mb-4 shrink-0">
                  <div>
                    <h3 className="text-lg font-bold text-slate-800">{selectedCast.name}</h3>
                    <p className="text-xs text-slate-400 mt-0.5">成績アップロード</p>
                  </div>
                  <button onClick={handleCancelUpload} className="text-slate-400 hover:text-slate-700 text-2xl leading-none">
                    ×
                  </button>
                </div>

                <div className="space-y-3 overflow-y-auto flex-1 custom-scrollbar pr-1">
                  {/* アップロードエリア */}
                  <div className="border-2 border-dashed border-slate-200 rounded-2xl p-6 text-center hover:border-blue-400 transition-colors">
                    <input
                      type="file"
                      id="file-upload"
                      accept=".csv,.xlsx,.xls,image/*"
                      onChange={handleFileUpload}
                      multiple
                      className="hidden"
                    />
                    <label htmlFor="file-upload" className="cursor-pointer block">
                      <div className="flex flex-col items-center gap-2">
                        <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center text-blue-600">
                          <UploadIcon />
                        </div>
                        <div>
                          <p className="text-sm font-bold text-slate-700">ファイルを選択</p>
                          <p className="text-[10px] text-slate-400 mt-1">CSV、Excel、または画像（複数可）</p>
                        </div>
                      </div>
                    </label>
                  </div>

                  {/* ファイル数表示 */}
                  {uploadFiles.length > 0 && (
                    <div className="flex items-center justify-between px-1">
                      <p className="text-xs font-bold text-slate-600">
                        選択中: {uploadFiles.length}件
                      </p>
                      <button
                        onClick={() => {
                          setUploadFiles([]);
                          setUploadPreviews([]);
                        }}
                        className="text-[10px] text-red-500 font-bold hover:text-red-600"
                      >
                        全て削除
                      </button>
                    </div>
                  )}

                  {/* ファイルリスト */}
                  {uploadFiles.length > 0 && (
                    <div className="space-y-1.5">
                      {uploadFiles.map((file, index) => {
                        const preview = uploadPreviews.find(p => p.name === file.name);
                        
                        return (
                          <div key={index} className="bg-slate-50 rounded-lg p-2.5 hover:bg-slate-100 transition-colors">
                            <div className="flex items-center gap-2.5">
                              <div 
                                className="w-10 h-10 bg-white rounded-md flex items-center justify-center text-blue-600 flex-shrink-0 overflow-hidden cursor-pointer hover:ring-2 hover:ring-blue-400 transition-all"
                                onClick={() => preview && setPreviewImage(preview.url)}
                              >
                                {preview ? (
                                  <img src={preview.url} alt="Preview" className="w-full h-full object-cover" />
                                ) : (
                                  <div className="scale-75">
                                    <FileIcon />
                                  </div>
                                )}
                              </div>
                              <div className="flex-1 min-w-0">
                                <p className="text-xs font-bold text-slate-700 truncate">{file.name}</p>
                                <p className="text-[10px] text-slate-400">
                                  {(file.size / 1024).toFixed(1)} KB
                                  {preview && <span className="ml-2 text-blue-500">• クリックで拡大</span>}
                                </p>
                              </div>
                              <button
                                onClick={() => removeFile(index)}
                                className="text-[10px] text-red-500 font-bold hover:text-red-600 px-2 py-1 hover:bg-red-50 rounded transition-colors"
                              >
                                削除
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>

                {/* アップロードボタン */}
                <div className="flex gap-2 mt-4 shrink-0">
                  <button
                    onClick={handleCancelUpload}
                    className="flex-1 py-2.5 bg-slate-100 text-slate-600 rounded-xl text-sm font-black hover:bg-slate-200 transition-colors"
                  >
                    キャンセル
                  </button>
                  <button
                    onClick={handleUploadSubmit}
                    disabled={uploadFiles.length === 0}
                    className={`flex-1 py-2.5 rounded-xl text-sm font-black transition-colors ${
                      uploadFiles.length > 0
                        ? 'bg-blue-600 text-white hover:bg-blue-700'
                        : 'bg-slate-100 text-slate-400 cursor-not-allowed'
                    }`}
                  >
                    アップロード ({uploadFiles.length})
                  </button>
                </div>
              </>
            ) : (
              <div className="flex flex-col items-center justify-center py-12">
                {uploadStatus === 'success' ? (
                  <>
                    <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-4">
                      <svg className="w-10 h-10 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path>
                      </svg>
                    </div>
                    <h3 className="text-xl font-bold text-slate-800 mb-2">アップロード完了</h3>
                    <p className="text-sm text-slate-500">{uploadFiles.length}件のファイルを登録しました</p>
                  </>
                ) : (
                  <>
                    <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mb-4">
                      <svg className="w-10 h-10 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M6 18L18 6M6 6l12 12"></path>
                      </svg>
                    </div>
                    <h3 className="text-xl font-bold text-slate-800 mb-2">アップロード失敗</h3>
                    <p className="text-sm text-slate-500">もう一度お試しください</p>
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* 画像プレビューモーダル */}
      {previewImage && (
        <div 
          className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-[60]" 
          onClick={() => setPreviewImage(null)}
        >
          <div className="relative max-w-4xl max-h-[90vh] w-full">
            <button
              onClick={() => setPreviewImage(null)}
              className="absolute -top-10 right-0 text-white text-sm font-bold hover:text-slate-300"
            >
              閉じる ✕
            </button>
            <img 
              src={previewImage} 
              alt="Preview" 
              className="w-full h-full object-contain rounded-lg"
              onClick={(e) => e.stopPropagation()}
            />
          </div>
        </div>
      )}

      {showCastDetail && selectedCast && !selectedCast.isTrial && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50" onClick={() => setShowCastDetail(false)}>
          <div className="bg-white rounded-3xl p-4 md:p-6 max-w-sm md:max-w-md w-full space-y-4" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-bold text-slate-800">{selectedCast.name}</h3>
              <button onClick={() => setShowCastDetail(false)} className="text-slate-400 hover:text-slate-700 text-2xl leading-none">
                ×
              </button>
            </div>
            
            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div className="col-span-2">
                  <p className="text-[10px] text-slate-400 mb-1">本名 (フリガナ)</p>
                  <p className="text-sm font-bold text-slate-700">{selectedCast.realName} ({selectedCast.realNameFurigana})</p>
                </div>
                <div>
                  <p className="text-[10px] text-slate-400 mb-1">生年月日</p>
                  <p className="text-sm font-bold text-slate-700">{selectedCast.birthday}</p>
                </div>
                <div>
                  <p className="text-[10px] text-slate-400 mb-1">入店日</p>
                  <p className="text-sm font-bold text-slate-700">{selectedCast.joinDate}</p>
                </div>
                <div className="col-span-2">
                  <p className="text-[10px] text-slate-400 mb-1">メールアドレス</p>
                  <p className="text-sm font-bold text-slate-700">{selectedCast.email}</p>
                </div>
                <div className="col-span-2">
                  <p className="text-[10px] text-slate-400 mb-1">パスワード</p>
                  <p className="text-sm font-bold text-slate-700">{selectedCast.password}</p>
                </div>
              </div>
              
              {!selectedCast.isLeft && (
                <div className="flex gap-2 pt-2">
                  <button className="flex-1 py-2 bg-blue-600 text-white text-xs font-bold rounded-xl">編集</button>
                  <button className="flex-1 py-2 bg-slate-100 text-slate-600 text-xs font-bold rounded-xl">削除</button>
                </div>
              )}
              
              {selectedCast.isLeft && (
                <button 
                  onClick={() => restoreCast(selectedCast.id)}
                  className="w-full py-2 bg-green-600 text-white text-xs font-bold rounded-xl"
                >
                  在籍に戻す
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      <style>{`
        body { background-color: #FFFFFF; }
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #E2E8F0;
          border-radius: 10px;
        }
      `}</style>
    </div>
  );
}
