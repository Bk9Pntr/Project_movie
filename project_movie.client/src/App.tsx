// ==================================================
// メイン画面
//
//【画面概要】
// アプリケーション全体の画面構成を管理する
// ==================================================
import './App.css'; // 共通CSSの読み込み
import { useState } from 'react'; // ReactからuseStateを読み込む

// 画面コンポーネントの読み込み
import CMN0100Home from './pages/CMN-0100_Home';
import SCR0300MovieList from './pages/SCR-0300_MovieList';
import SCR0200ViewingRecord from './pages/SCR-0200_.ViewingRecord';
import SCR0100SearchList from './pages/SCR-0100_SearchList';

function App() {
    // 現在のページをhomeに設定
    const [currentPage, setCurrentPage] = useState('home');

    return (
        <div>
       　　 {/* ホーム画面 */}
            {currentPage === 'home' && (
                <CMN0100Home
                    onNavigate={() => setCurrentPage('movieListPage')}
                    onNavigate2={() => setCurrentPage('SCR-0100_SearchList')}
                />
            )}

            {/* 映画一覧画面 */}
            {currentPage === 'movieListPage' && (
                <SCR0300MovieList
                    onBack={() => setCurrentPage('home')} /*Homeへ戻る*/
                    onNavigate={() => setCurrentPage('viewingRecordPage')} /*映画追加画面へ遷移*/
                />
            )}

            {/* 鑑賞記録 */}
            {currentPage === 'viewingRecordPage' && (
                <SCR0200ViewingRecord />
            )}

            {/* 検索一覧画面 */}
            {currentPage === 'SCR-0100_SearchList' && (
                <SCR0100SearchList
                    onBack={() => setCurrentPage('home')}
                />
            )}
        </div>
    );
}

export default App;