// ===========================================
// タグ検索用画面
//
//【画面概要】
// 各映画に付与された複数のタグを用いて、作品を絞り込み・検索できる画面
// ==================================================
import { useState } from "react";
import "./SCR-0100_SearchList.css";
import DLG0001TagEdit from "./DLG-0001_TagEdit";

function SCR0100SearchList() {
    // タグ編集ダイアログの表示状態を管理するState
    const [isTagEditOpen, setIsTagEditOpen] = useState(false);

    // ユーザーが選択したタグ
    const [selectedTags, setSelectedTags] = useState<
        { category: string; name: string }[]
    >([]);

    // タグの選択肢をあらかじめ用意する
    const tagOptions: { [key: string]: string[] } = {
        "ジャンル": ["アクション", "恋愛", "コメディ", "ホラー", "SF", "ミステリー", "歴史・時代劇", "ミュージカル", "スポーツ", "ヒューマンドラマ", "ドキュメンタリー"],
        "映画カテゴリ": ["洋画", "邦画", "アニメ映画", "実写映画", "短編映画"],
        "出演者：女優": ["女優A", "女優B", "女優C"]
    };

    // タグ追加処理
    const handleAddTag = (category: string, tag: string) => {
        setSelectedTags((prev) => {
            const exists = prev.some(
                (item) =>
                    item.category === category &&
                    item.name === tag
            );

            if (exists) return prev;

            return [
                ...prev,
                { category, name: tag }
            ];
        });
    };

    // タグ削除処理
    const handleRemoveTag = (category: string, tag: string) => {
        setSelectedTags((prev) =>
            prev.filter(
                (item) =>
                    !(item.category === category && item.name === tag)
            )
        );
    };

    return (
        <div className="search-list">
            <div className="search-list-container">
                <h1>映画をタグで探す</h1>
                <h2>観た映画と、その時感じたことを残そう</h2>

                {/* 選択済みタグ */}
                <div className="selected-tags-header">
                    <h2>選択済みタグ</h2>
                    <button
                        type="button"
                        className="btn btn-secondary"
                        onClick={() => setIsTagEditOpen(true)}
                    >
                        タグ管理
                    </button>
                </div>

                <input
                    className="form-control"
                    type="text"
                    placeholder="🔍例：アクション、俳優名など"
                />
            </div>
            <div className="Search-tag-trends">
                <span>選択中のタグ</span>

                {/* 選択済みタグ一覧 */}
                <div className="selected-tags">
                    {selectedTags.map((tag) => (
                        <span
                            className="record-tag-item"
                            key={`${tag.category}-${tag.name}`}
                        >
                            <span className="record-tag-name">
                                #{tag.name}
                            </span>

                            <button
                                type="button"
                                className="record-tag-close"
                                onClick={() => handleRemoveTag(tag.category, tag.name)}
                            >
                                ×
                            </button>
                        </span>
                    ))}
                </div>

            </div>

            {/* カテゴリ別タグ選択アコーディオン */}
            <div className="record-tag-trends">
                <div
                    className="accordion accordion-flush"
                    id="record-tag-Accordion"
                >

                    {/* カテゴリの数だけアコーディオンを作成 */}
                    {Object.entries(tagOptions).map(
                        ([category, tags], index) => {

                            // アコーディオンごとに異なるIDを生成
                            const collapseId = `record-tag-Collapse-${index}`; // 開閉する中身を識別するID
                            const headingId = `record-tag-Heading-${index}`; //タイトル部分を識別するID

                            return (
                                <div
                                    className="accordion-item"
                                    key={category}
                                >
                                    {/* アコーディオンタイトル */}
                                    <h2
                                        className="accordion-header"
                                        id={headingId}
                                    >
                                        <button
                                            className="accordion-button collapsed"
                                            type="button"

                                            // クリックしたときに開閉する対象を指定
                                            data-bs-toggle="collapse"
                                            data-bs-target={`#${collapseId}`}


                                            aria-expanded="false" // 現在開いているか閉じているかを伝える
                                            aria-controls={collapseId} // どの要素を操作するのかを指定する
                                        >
                                            {category}
                                        </button>
                                    </h2>

                                    {/* アコーディオンの中身 */}
                                    <div
                                        id={collapseId}
                                        className="accordion-collapse collapse"

                                        // このアコーディオンのタイトル部分と紐付け
                                        aria-labelledby={headingId}

                                        // 他のアコーディオンを開くと、開いていたものは閉じる
                                        data-bs-parent="#record-tag-Accordion"
                                    >
                                        <div className="accordion-body">

                                            {/* タグ選択リスト */}
                                            <div className="record-tags-list">
                                                <div className="record-tags-list-inner">

                                                    {tags.map((tag) => {

                                                        // 選択済みか判定
                                                        const isSelected =
                                                            selectedTags.some(
                                                                (item) =>
                                                                    item.category === category &&
                                                                    item.name === tag
                                                            );

                                                        return (
                                                            <button
                                                                type="button"
                                                                key={tag}
                                                                className={`record-tag-option ${isSelected ? "selected" : ""}`}
                                                                disabled={isSelected}
                                                                onClick={() => handleAddTag(category, tag)}
                                                            >
                                                                {tag}
                                                            </button>
                                                        );
                                                    })}

                                                </div>
                                            </div>

                                        </div>
                                    </div>
                                </div>
                            );
                        }
                    )}

                </div>
            </div>

            {/* タグ編集ダイアログ */}
            <DLG0001TagEdit
                show={isTagEditOpen}
                onClose={() => setIsTagEditOpen(false)}
            />
            <div className="d-grid gap-2 search-list-button-area">
                <button className="btn btn-primary search-list-search-button" type="button">選択したタグで検索</button>
            </div>
        </div>
    );
}

export default SCR0100SearchList;
