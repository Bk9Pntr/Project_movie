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
import CMN0200Menu from './pages/CMN-0200_Menu';
import SCR1000ChangePassword from './pages/SCR-1000_ChangePassword';

// 映画一覧の表示条件
type MovieFilter = 'all' | 'interested' | 'favorite';
function App() {
    // 現在のページをhomeに設定
    const [currentPage, setCurrentPage] = useState('home');

    // #region　映画一覧画面の表示条件と画面遷移処理を準備＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿
    // 映画一覧の表示条件
    const [movieFilter, setMovieFilter] = useState<MovieFilter>('all');

    // ライブラリへの画面遷移処理
    const handleLibrary = () => {
        setMovieFilter('all');
        setCurrentPage('movieListPage');
    };

    // 観たい映画への画面遷移処理
    const handleInterested = () => {
        setMovieFilter('interested');
        setCurrentPage('movieListPage');
    };

    // マイリストへの画面遷移処理
    const handleFavorite = () => {
        setMovieFilter('favorite');
        setCurrentPage('movieListPage');
    };
    // #endregion

    return (
        <div className="container-fluid">
            <div className="d-flex flex-column flex-md-row min-vh-100">

                {/* サイドメニューから画面を切り替えるための処理 */}
                <aside className="p-1 app-sidebar">
                    <CMN0200Menu
                        onNavigateHome={() => setCurrentPage('home')}
                        onNavigateSearch={handleLibrary}
                        onNavigateLibrary={() => setCurrentPage('viewingRecordPage')}
                        onNavigateViewingRecord={() => setCurrentPage('searchListPage')}
                        onNavigateInterested={handleInterested}
                        onNavigateFavorite={handleFavorite}
                        onNavigateChangePass={() => setCurrentPage('SCR1000ChangePassword')}
                    />
                </aside>

                {/* ホーム画面の中にあるボタンなどから画面を切り替えるための処理 */}
                <main className="col-12 col-md-9 col-lg-10 p-3">

                    {/* ホーム画面 */}
                    {currentPage === 'home' && (
                        <CMN0100Home
                            onNavigate={handleLibrary}
                        />
                    )}

                    {/* 映画一覧画面 */}
                    {currentPage === 'movieListPage' && (
                        <SCR0300MovieList
                            // 親側で管理している movieFilter を initialFilter というPropsとして映画一覧画面に渡す
                            onNavigate={() => setCurrentPage('viewingRecordPage')}
                            initialFilter={movieFilter}
                        />
                    )}

                    {/* 鑑賞記録 */}
                    {currentPage === 'viewingRecordPage' && (
                        <SCR0200ViewingRecord />
                    )}

                    {/* 検索一覧画面 */}
                    {currentPage === 'searchListPage' && (
                        <SCR0100SearchList />
                    )}

                    {/* パスワード変更 */}
                    {currentPage === 'searchListPage' && (
                        <SCR1000ChangePassword />
                    )}

                </main>
            </div>
        </div>
    );
}

export default App;