// ===========================================
// メニューバー
//
//【画面概要】
// すべての画面から表示でき、各画面への遷移を行うために使用するメニューバー
// ==================================================
import { useState } from "react";
import "./CMN-0200_Menu.css";

// 親側（App）から子側（Menu）に渡す画面遷移関数Propsの型を定義
type MenuProps = {
    onNavigateHome: () => void;
    onNavigateSearch: () => void;
    onNavigateLibrary: () => void;
    onNavigateViewingRecord: () => void;
    onNavigateInterested: () => void;
    onNavigateFavorite: () => void;
};

// 親コンポーネント（App）から画面遷移関数を受け取る
function CMN0200Menu({
    onNavigateHome,
    onNavigateSearch,
    onNavigateLibrary,
    onNavigateViewingRecord,
    onNavigateInterested,
    onNavigateFavorite
}: MenuProps) {

    // 選択中のメニューを管理
    const [activeMenu, setActiveMenu] = useState("home");

    return (
        <>
            {/* 画面が大きい場合、現在のサイドメニューを表示 */}
            <div className="sidebar-center d-none d-md-block">
                <h4 className="mb-4 text-center">MOVIE</h4>

                <nav className="nav flex-row flex-md-column gap-2">
                    <button
                        className={`btn sidebar-btn ${activeMenu === "home" ? "active" : ""}`}
                        onClick={() => {
                            setActiveMenu("home");
                            onNavigateHome();
                        }}
                    >
                        <i className="bi bi-house-fill"></i>
                        ホーム
                    </button>

                    <button
                        className={`btn sidebar-btn ${activeMenu === "search" ? "active" : ""}`}
                        onClick={() => {
                            setActiveMenu("search");
                            onNavigateViewingRecord();
                        }}
                    >
                        <i className="bi bi-search"></i>
                        映画を探す
                    </button>

                    <button
                        className={`btn sidebar-btn ${activeMenu === "library" ? "active" : ""}`}
                        onClick={() => {
                            setActiveMenu("library");
                            onNavigateSearch();
                        }}
                    >
                        <i className="bi bi-clipboard2-data-fill"></i>
                        ライブラリ
                    </button>

                    <button
                        className={`btn sidebar-btn ${activeMenu === "record" ? "active" : ""}`}
                        onClick={() => {
                            setActiveMenu("record");
                            onNavigateLibrary();
                        }}
                    >
                        <i className="bi bi-book-half"></i>
                        鑑賞記録
                    </button>

                    <button
                        className={`btn sidebar-btn ${activeMenu === "interested" ? "active" : ""}`}
                        onClick={() => {
                            setActiveMenu("interested");
                            onNavigateInterested();
                        }}
                    >
                        <i className="bi bi-camera-reels-fill"></i>
                        観たい映画
                    </button>

                    <button
                        className={`btn sidebar-btn ${activeMenu === "favorite" ? "active" : ""}`}
                        onClick={() => {
                            setActiveMenu("favorite");
                            onNavigateFavorite();
                        }}
                    >
                        <i className="bi bi-bookmark-fill"></i>
                        マイリスト
                    </button>
                </nav>
            </div>

            {/* 画面が小さい場合、ナビゲーションバー */}
            <nav className="navbar navbar-expand-md bg-body-tertiary d-md-none">
                <div className="container-fluid">
                    <a className="navbar-brand" href="#">
                        MOVIE
                    </a>

                    <button
                        className="navbar-toggler"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#navbarSupportedContent"
                        aria-controls="navbarSupportedContent"
                        aria-expanded="false"
                        aria-label="Toggle navigation"
                    >
                        <span className="navbar-toggler-icon"></span>
                    </button>

                    <div className="collapse navbar-collapse" id="navbarSupportedContent">
                        <ul className="navbar-nav me-auto mb-2 mb-lg-0">

                            <li className="nav-item">
                                <button
                                    className={`btn sidebar-btn ${activeMenu === "home" ? "active" : ""}`}
                                    onClick={() => {
                                        setActiveMenu("home");
                                        onNavigateHome();
                                    }}
                                >
                                    <i className="bi bi-house-fill"></i> ホーム
                                </button>
                            </li>

                            <li className="nav-item">
                                <button
                                    className={`btn sidebar-btn ${activeMenu === "search" ? "active" : ""}`}
                                    onClick={() => {
                                        setActiveMenu("search");
                                        onNavigateViewingRecord();
                                    }}
                                >
                                    <i className="bi bi-search"></i> 映画を探す
                                </button>
                            </li>

                            <li className="nav-item">
                                <button
                                    className={`btn sidebar-btn ${activeMenu === "library" ? "active" : ""}`}
                                    onClick={() => {
                                        setActiveMenu("library");
                                        onNavigateSearch();
                                    }}
                                >
                                    <i className="bi bi-clipboard2-data-fill"></i> ライブラリ
                                </button>
                            </li>

                            <li className="nav-item">
                                <button
                                    className={`btn sidebar-btn ${activeMenu === "record" ? "active" : ""}`}
                                    onClick={() => {
                                        setActiveMenu("record");
                                        onNavigateLibrary();
                                    }}
                                >
                                    <i className="bi bi-book-half"></i> 鑑賞記録
                                </button>
                            </li>

                            <li className="nav-item">
                                <button
                                    className={`btn sidebar-btn ${activeMenu === "interested" ? "active" : ""}`}
                                    onClick={() => {
                                        setActiveMenu("interested");
                                        onNavigateInterested();
                                    }}
                                >
                                    <i className="bi bi-camera-reels-fill"></i> 観たい映画
                                </button>
                            </li>

                            <li className="nav-item">
                                <button
                                    className={`btn sidebar-btn ${activeMenu === "favorite" ? "active" : ""}`}
                                    onClick={() => {
                                        setActiveMenu("favorite");
                                        onNavigateFavorite();
                                    }}
                                >
                                    <i className="bi bi-bookmark-fill"></i> マイリスト
                                </button>
                            </li>

                        </ul>
                    </div>
                </div>
            </nav>
        </>
    );
}

export default CMN0200Menu;
