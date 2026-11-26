
// ===========================================
// タグ編集用モーダルダイアログ画面
//
//【画面概要】
// 編集ボタンが押された際に表示するモーダルダイアログ
// ==================================================
import { useState } from "react"; // ボタンの選択状態管理
import "./DLG-0001_TagEdit.css";

// モーダルダイアログを表示
type Props = {
    show: boolean; // true：モーダルを表示、false：モーダルを非表示
    onClose: () => void; // モーダルを閉じる際に実行する関数
};

type EditingTag = {
    category: string;
    name: string;
};

function DLG0001TagEdit({ show, onClose }: Props) {

    // 非表示の場合は何も表示しない
    if (!show) {
        return null;
    }

    // 表示切替の選択状態
    const [selectedFilter, setSelectedFilter] = useState("tag-edit"); // tag-edit：タグ編集


    // #region　タグ編集用の初期設定＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿

    // タグの選択肢をあらかじめ用意する
    const [tagOptions, setTagOptions] = useState<{ [key: string]: string[] }>({
        "ジャンル": ["アクション", "恋愛", "コメディ", "ホラー", "SF", "ミステリー", "歴史・時代劇", "ミュージカル", "スポーツ", "ヒューマンドラマ", "ドキュメンタリー"],
        "映画カテゴリ": ["洋画", "邦画", "アニメ映画", "実写映画", "短編映画"],
        "出演者：女優": ["女優A", "女優B", "女優C"]
    });

    // 現在選択されているカテゴリを管理するためのState
    const [selectedCategory, setSelectedCategory] = useState("ジャンル");

    // 編集中のタグ名を管理するためのState
    const [editingValue, setEditingValue] = useState("");

    // 現在のカテゴリに対応するタグを取得する
    const availableTags = tagOptions[selectedCategory] ?? [];

    // #endregion

    // #region　タグ編集＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿

    // 現在編集中のタグを管理するためのState
    const [editingTag, setEditingTag] = useState<{
        category: string;
        name: string;
    } | null>(null);
    

    // タグの編集開始処理
    const handleEditStart = (tag: string) => {

        // 編集対象のカテゴリとタグ名を設定する
        setEditingTag({
            category: selectedCategory,
            name: tag
        });

        // 入力欄に現在のタグ名を設定する
        setEditingValue(tag);
    };

    // タグの編集キャンセル処理
    const handleEditCancel = () => {

        // 編集状態を解除する
        setEditingTag(null);

        // 入力値を初期化する
        setEditingValue("");
    };
    // #endregion

    // #region　タグを保存＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿

    // タグの編集保存処理
    const handleEditSave = () => {

        // 入力されたタグ名の前後の空白を削除する
        const newTagName = editingValue.trim();

        // 空文字の場合は保存しない
        if (!newTagName || !editingTag) {
            return;
        }

        // 同じカテゴリ内に同名タグが存在するか確認する
        const isDuplicate = (tagOptions[editingTag.category] ?? []).some(
            (tag) => tag === newTagName && tag !== editingTag.name
        );

        // 重複している場合はメッセージを表示して保存しない
        if (isDuplicate) {
            alert("同じ名前のタグが既に登録されています。");
            return;
        }

        // タグ一覧のタグ名を更新する
        setTagOptions((prev) => ({
            ...prev,
            [editingTag.category]: prev[editingTag.category].map(
                (tag) => tag === editingTag.name ? newTagName : tag
            )
        }));

        // 編集状態を解除する
        setEditingTag(null);

        // 入力値を初期化する
        setEditingValue("");
    };

    // #endregion

    return (
        <>
            {/* Bootstrap：半透明の黒い背景 */}
            <div className="modal-backdrop fade show"></div>

            {/* モーダル */}
            <div className="modal fade show d-block" tabIndex={-1} role="dialog" aria-modal="true" >
                <div className="modal-dialog modal-dialog-centered">
                    <div className="modal-content">

                        {/* ヘッダー */}
                        <div className="modal-header">
                            <h5 className="modal-title">タグ・カテゴリの編集</h5>
                            <button type="button" className="btn-close" onClick={onClose} aria-label="閉じる" ></button>
                        </div>

                        {/* ボディ */}
                        <div className="modal-body">
                            {/* 表示切替 */}
                            <div className="btn-group" role="group" aria-label="映画表示切替">
                                {/* 選択されているボタンだけにactiveクラスを付与 */}
                                <button type="button"
                                    className={`btn ${selectedFilter === "tag-edit" ? "active" : ""}`}
                                    onClick={() => setSelectedFilter("tag-edit")}>タグ編集
                                </button>
                                <button type="button"
                                    className={`btn ${selectedFilter === "category-edit" ? "active" : ""}`}
                                    onClick={() => setSelectedFilter("category-edit")}>カテゴリ編集
                                </button>
                            </div>

                            {/* カテゴリコンボボックス */}
                            <div className="saved-category">
                                <span>登録済みカテゴリ</span>
                                <div className="d-flex gap-3 w-100 sort-container">
                                    <div className="col">
                                        <select
                                            className="form-select"

                                            // 現在選択されているカテゴリ名を表示
                                            value={selectedCategory}

                                            // カテゴリが変更されたらselectedCategoryを更新
                                            onChange={(e) =>
                                                setSelectedCategory(e.target.value)
                                            }
                                        >
                                            {/* プルダウンの中に表示する選択肢を作成 */}
                                            {Object.keys(tagOptions).map((category) => (
                                                <option key={category} value={category}>
                                                    {category}
                                                </option>
                                            ))}
                                        </select>

                                    </div>
                                </div>
                            </div>

                            {/* 登録済みタグ */}

                            <div className="saved-tag">
                                <span>登録済みタグ</span>

                                <div className="record-tags-list">
                                    <div className="record-tags-list-inner">
                                        {availableTags.map((tag) => {

                                            // 現在表示しているタグが編集中か判定する
                                            const isEditing =
                                                editingTag?.category === selectedCategory &&
                                                editingTag?.name === tag;

                                            return (
                                                // タグごとの表示領域
                                                <div
                                                    key={`${selectedCategory}-${tag}`}
                                                    className="tagedit-item-container"
                                                >
                                                    {isEditing ? (

                                                        // 編集中の場合は入力欄とボタンを表示する
                                                        <div className="tag-edit-inline">

                                                            {/* タグ名の入力欄 */}
                                                            <input
                                                                type="text"
                                                                className="tag-edit-input"
                                                                value={editingValue}
                                                                autoFocus
                                                                onChange={(e) =>
                                                                    setEditingValue(e.target.value)
                                                                }
                                                                onKeyDown={(e) => {
                                                                    // Enterキーで保存
                                                                    if (e.key === "Enter") {
                                                                        handleEditSave();
                                                                    }

                                                                    // Escapeキーでキャンセル
                                                                    if (e.key === "Escape") {
                                                                        handleEditCancel();
                                                                    }
                                                                }}
                                                            />

                                                            {/* 編集操作ボタン */}
                                                            <div className="tag-edit-buttons">

                                                                {/* キャンセルボタン */}
                                                                <button
                                                                    type="button"
                                                                    className="tag-edit-cancel"
                                                                    onClick={handleEditCancel}
                                                                >
                                                                    キャンセル
                                                                </button>

                                                                {/* 保存ボタン */}
                                                                <button
                                                                    type="button"
                                                                    className="tag-edit-save"
                                                                    onClick={handleEditSave}
                                                                >
                                                                    保存
                                                                </button>

                                                            </div>
                                                        </div>

                                                    ) : (

                                                        // 通常表示のタグをクリックすると編集を開始する
                                                        <button
                                                            type="button"
                                                            className="record-tag-option"
                                                            onClick={() => handleEditStart(tag)}
                                                        >
                                                            {tag}
                                                        </button>
                                                    )}
                                                </div>
                                            );
                                        })}
                                    </div>
                                </div>
                            </div>

                        </div>

                        {/* フッター */}
                        {/* <div className="modal-footer">
                        </div> */}

                    </div>
                </div>
            </div>
        </>
    );
}

export default DLG0001TagEdit;
