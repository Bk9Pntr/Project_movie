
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

function DLG0001TagEdit({ show, onClose }: Props) {


    // #region　初期設定・State定義＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿

    // 表示切替の選択状態
    const [selectedFilter, setSelectedFilter] = useState("tag-edit");

    // タグの選択肢をあらかじめ用意する
    const [tagOptions, setTagOptions] = useState<{ [key: string]: string[] }>({
        "ジャンル": ["アクション", "恋愛", "コメディ", "ホラー", "SF", "ミステリー", "歴史・時代劇", "ミュージカル", "スポーツ", "ヒューマンドラマ", "ドキュメンタリー"],
        "映画カテゴリ": ["洋画", "邦画", "アニメ映画", "実写映画", "短編映画"],
        "出演者：女優": ["女優A", "女優B", "女優C"]
    });

    // 現在選択されているカテゴリを管理するためのState
    const [selectedCategory, setSelectedCategory] = useState("ジャンル");

    // タグ・カテゴリ共通の編集対象を管理するためのState
    const [editingItem, setEditingItem] = useState<{
        type: "tag" | "category";
        category?: string;
        name: string;
    } | null>(null);

    // 編集中の名前を管理するためのState
    const [editingValue, setEditingValue] = useState("");

    // 現在のカテゴリに対応するタグを取得する
    const availableTags = tagOptions[selectedCategory] ?? [];

    // #endregion


    // #region　編集の開始・状態クリア＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿

    // 編集状態の解除処理
    const resetEditState = () => {
        setEditingItem(null);
        setEditingValue("");
    };

    // タグ・カテゴリ共通の編集開始処理
    const handleEditStart = (
        type: "tag" | "category",
        name: string,
        category?: string
    ) => {

        // 編集対象を設定する
        setEditingItem({
            type,
            category,
            name
        });

        // 入力欄に現在の名前を設定する
        setEditingValue(name);
    };

    // #endregion


    // #region　編集のキャンセル・モーダル終了＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿

    // 編集キャンセル処理
    const handleEditCancel = () => {

        // 編集中の場合
        if (editingItem !== null) {

            // 編集開始時の名前と現在の入力値を比較
            const hasChanges = editingValue !== editingItem.name;

            // 変更がある場合のみ確認メッセージを表示
            if (hasChanges) {

                const result = window.confirm(
                    "編集中の内容は保存されていません。\n編集内容を破棄しますか？"
                );

                // キャンセルが選択された場合
                if (!result) {
                    return false;
                }
            }
        }
        // 編集状態を解除する
        resetEditState();

        return true;
    };

    // 別のタグ・カテゴリを選択した際の処理
    const handleEditSwitch = (
        type: "tag" | "category",
        name: string,
        category?: string
    ) => {

        // 現在の編集をキャンセルできなければ切り替えない
        if (!handleEditCancel()) {
            return;
        }

        // 選択したタグ・カテゴリの編集を開始する
        handleEditStart(type, name, category);
    };

    // モーダルを閉じる処理
    const handleModalClose = () => {

        // 編集キャンセルが完了しなければ閉じない
        if (!handleEditCancel()) {
            return;
        }

        onClose();
    };

    // #endregion


    // #region　編集内容の保存＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿

    // タグ・カテゴリ共通の編集保存処理
    const handleEditSave = () => {

        // 入力された名前の前後の空白を削除する
        const newName = editingValue.trim();

        // 空文字の場合はメッセージを表示して保存しない
        if (!newName) {
            alert("タグ・カテゴリ名を入力してください。");
            return;
        }

        // 編集対象が存在しない場合は保存処理を終了する
        if (!editingItem) {
            return;
        }

        // タグ編集の場合
        if (editingItem.type === "tag") {

            const category = editingItem.category!;

            // 同じカテゴリ内に同名タグが存在するか確認する
            const isDuplicate = (tagOptions[category] ?? []).some(
                (tag) => tag === newName && tag !== editingItem.name
            );

            // 重複している場合はメッセージを表示して保存しない
            if (isDuplicate) {
                alert("同じ名前のタグが既に登録されています。");
                return;
            }

            // タグ一覧のタグ名を更新する
            setTagOptions((prev) => ({
                ...prev,
                [category]: prev[category].map(
                    (tag) => tag === editingItem.name ? newName : tag
                )
            }));
        }

        // カテゴリ編集の場合
        else if (editingItem.type === "category") {

            // 同じ名前のカテゴリが既に存在するか確認する
            const isDuplicate =
                newName !== editingItem.name &&
                Object.keys(tagOptions).includes(newName);

            // 重複している場合はメッセージを表示して保存しない
            if (isDuplicate) {
                alert("同じ名前のカテゴリが既に登録されています。");
                return;
            }

            // カテゴリ名を更新する
            setTagOptions((prev) => {
                const updated: { [key: string]: string[] } = {};

                Object.entries(prev).forEach(([category, tags]) => {
                    updated[category === editingItem.name ? newName : category] = tags;
                });

                return updated;
            });

            // 選択中のカテゴリ名も更新する
            if (selectedCategory === editingItem.name) {
                setSelectedCategory(newName);
            }
        }

        // 編集状態を解除する
        resetEditState();
    };

    // #endregion


    // #region　編集UIの描画・非表示判定＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿

    // 共通のインライン編集表示描画処理
    const renderEditItem = (
        type: "tag" | "category", // 第1引数：編集対象の種類（タグ or カテゴリー）
        item: string, // 第2引数：タグ名またはカテゴリー名
        category?: string // 第3引数：所属カテゴリー名（省略可能）
    ) => {

        // 現在表示している項目が編集中か判定する
        const isEditing =
            editingItem?.type === type &&
            editingItem?.name === item &&
            (type === "category" || editingItem?.category === category);

        return (
            // 編集状態に応じた入力欄または通常のボタンを表示
            <div
                key={`${type}-${category ?? ""}-${item}`}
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
                            onChange={(e) => setEditingValue(e.target.value)}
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

                    // 通常表示のタグをクリックすると編集を開始する⇒②へ
                    <button
                        type="button"
                        className="record-tag-option"
                        onClick={() => handleEditSwitch(type, item, category)}
                    >
                        {item}
                    </button>
                )}
            </div>
        );
    };

   
    // 非表示の場合は何も表示しない
    if (!show) {
        return null;
    }
    // #endregion

    return (
        <>
            {/* Bootstrap：半透明の黒い背景 */}
            <div className="modal-backdrop fade show"></div>

            {/* モーダル */}
            <div className="modal fade show d-block" tabIndex={-1} role="dialog" aria-modal="true">
                <div className="modal-dialog modal-dialog-centered">
                    <div className="modal-content">

                        {/* ヘッダー */}
                        <div className="modal-header">
                            <h5 className="modal-title">タグ・カテゴリの編集</h5>
                            <button type="button" className="btn-close" onClick={handleModalClose} aria-label="閉じる"></button>
                        </div>

                        {/* ボディ */}
                        <div className="modal-body">

                            {/* 表示切替 */}
                            <div className="btn-group" role="group" aria-label="映画表示切替">

                                {/* 選択されているボタンだけにactiveクラスを付与 */}
                                <button
                                    type="button"
                                    className={`btn ${selectedFilter === "tag-edit" ? "active" : ""}`}
                                    onClick={() => { 
                                        // 編集キャンセルが完了しなければ画面を切り替えない
                                        if (!handleEditCancel()) {
                                            return;
                                        }
                                        setSelectedFilter("tag-edit");
                                    }}
                                >
                                    タグ編集
                                </button>

                                <button
                                    type="button"
                                    className={`btn ${selectedFilter === "category-edit" ? "active" : ""}`}
                                    onClick={() => {              
                                        // 編集キャンセルが完了しなければ画面を切り替えない
                                        if (!handleEditCancel()) {
                                            return;
                                        }
                                        setSelectedFilter("category-edit");
                                    }}
                                >
                                    カテゴリ編集
                                </button>

                            </div>

                            {/* 選択されたボタンによって表示内容を切り替える */}
                            {selectedFilter === "tag-edit" ? (

                                // タグ編集画面
                                <>
                                    {/* カテゴリコンボボックス */}
                                    <div className="saved-category">
                                        <span>登録済みカテゴリ</span>
                                        <div className="d-flex gap-3 w-100 sort-container">
                                            <div className="col">
                                                <select
                                                    className="form-select"

                                                    // 現在選択されているカテゴリ名を表示
                                                    value={selectedCategory}

                                                    // プルダウンでカテゴリが変更されたらselectedCategoryを更新
                                                    onChange={(e) => {
                                                        // 編集キャンセルが完了しなければカテゴリを変更しない
                                                        if (!handleEditCancel()) {
                                                            return;
                                                        }
                                                        setSelectedCategory(e.target.value);
                                                    }}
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

                                                {/* 共通のインライン編集表示を使用 */}
                                                {availableTags.map((tag) =>
                                                    renderEditItem("tag", tag, selectedCategory)
                                                )}

                                            </div>
                                        </div>
                                    </div>

                                    {/* 新しいタグを追加 */}
                                    <div className="saved-tag">
                                        <span>新しいタグを追加</span>

                                        <div className="record-add-item">
                                            <input className="form-control record-add-input" type="text" placeholder="例：SF、アクション、ホラー" />
                                            <button type="button" className="record-add-button">追加</button>
                                        </div>
                                    </div>

                                </>

                            ) : (

                                // カテゴリ編集画面
                                <>
                                    {/* 登録済みカテゴリ */}
                                    <div className="saved-category">
                                        <span>登録済みカテゴリ</span>

                                        <div className="record-tags-list">
                                            <div className="record-tags-list-inner">

                                                {/* カテゴリ一覧にも共通のインライン編集表示を使用 */}
                                                {Object.keys(tagOptions).map((category) =>
                                                    renderEditItem("category", category)
                                                )}

                                            </div>
                                        </div>
                                    </div>

                                    {/* 新しいカテゴリを追加 */}
                                    <div className="saved-tag">
                                        <span>新しいカテゴリ名を追加</span>

                                        <div className="record-add-item">
                                            <input className="form-control record-add-input" type="text" placeholder="例：監督、脚本家、出演者" />
                                            <button type="button" className="record-add-button">追加</button>
                                        </div>
                                    </div>

                                </>

                            )}

                        </div>


                    </div>
                </div>
            </div>
        </>
    );
}

export default DLG0001TagEdit;
