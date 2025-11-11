// View Transitions APIのサポートチェック
const supportsViewTransitions = 'startViewTransition' in document;

// サポートされていない場合は警告を表示
if (!supportsViewTransitions) {
    document.getElementById('browser-warning').classList.remove('hidden');
}

// View Transitionを実行するヘルパー関数
function withViewTransition(updateCallback) {
    if (!supportsViewTransitions) {
        // サポートされていない場合は通常の更新を実行
        updateCallback();
        return;
    }

    // View Transitionを実行
    document.startViewTransition(() => {
        updateCallback();
    });
}

// ===== タブ切り替え機能 =====
const tabButtons = document.querySelectorAll('.tab-btn');
const demoSections = document.querySelectorAll('.demo-section');

tabButtons.forEach(button => {
    button.addEventListener('click', () => {
        const targetTab = button.dataset.tab;

        withViewTransition(() => {
            // すべてのタブとセクションから active クラスを削除
            tabButtons.forEach(btn => btn.classList.remove('active'));
            demoSections.forEach(section => section.classList.remove('active'));

            // クリックされたタブとセクションに active クラスを追加
            button.classList.add('active');
            document.getElementById(targetTab).classList.add('active');
        });
    });
});

// ===== デモ1: 基本的なトランジション =====
const basicBox = document.getElementById('basic-box');
const basicBtn = document.getElementById('basic-btn');
const basicState = document.getElementById('basic-state');
let isStateA = true;

basicBtn.addEventListener('click', () => {
    withViewTransition(() => {
        if (isStateA) {
            basicBox.classList.add('state-b');
            basicBox.querySelector('h3').textContent = '素晴らしい！';
            basicState.textContent = 'B';
            basicBtn.textContent = '元に戻す';
        } else {
            basicBox.classList.remove('state-b');
            basicBox.querySelector('h3').textContent = 'クリックしてください！';
            basicState.textContent = 'A';
            basicBtn.textContent = 'トランジションを実行';
        }
        isStateA = !isStateA;
    });
});

// ボックスをクリックしても切り替え
basicBox.addEventListener('click', () => {
    basicBtn.click();
});

// ===== デモ2: 名前付きトランジション =====
const profileBtn = document.getElementById('profile-btn');
const profileAvatar = document.getElementById('profile-avatar');
const profileName = document.getElementById('profile-name');
const profileRole = document.getElementById('profile-role');
const profileBio = document.getElementById('profile-bio');

const profiles = [
    {
        avatar: '👤',
        name: '田中 太郎',
        role: 'フロントエンド開発者',
        bio: 'View Transitionsを学習中です'
    },
    {
        avatar: '👩‍💻',
        name: '佐藤 花子',
        role: 'UIデザイナー',
        bio: 'ユーザー体験の向上に情熱を注いでいます'
    },
    {
        avatar: '🧑‍🎨',
        name: '鈴木 一郎',
        role: 'クリエイティブディレクター',
        bio: 'アニメーションで魔法を創造します'
    }
];

let currentProfileIndex = 0;

profileBtn.addEventListener('click', () => {
    withViewTransition(() => {
        currentProfileIndex = (currentProfileIndex + 1) % profiles.length;
        const profile = profiles[currentProfileIndex];

        profileAvatar.textContent = profile.avatar;
        profileName.textContent = profile.name;
        profileRole.textContent = profile.role;
        profileBio.textContent = profile.bio;
    });
});

// ===== デモ3: カード展開 =====
const cardsContainer = document.getElementById('cards-container');
const cardDetail = document.getElementById('card-detail');
const closeDetailBtn = document.getElementById('close-detail');
const detailImage = document.getElementById('detail-image');
const detailTitle = document.getElementById('detail-title');
const detailDescription = document.getElementById('detail-description');

const cardData = {
    '1': {
        image: '🎨',
        title: 'デザイン',
        description: 'ユーザーインターフェースのデザインは、アプリケーションの成功に不可欠です。View Transitionsを使うことで、より魅力的で直感的なユーザー体験を提供できます。色彩理論、タイポグラフィ、レイアウトの原則を組み合わせて、美しく機能的なインターフェースを作成します。'
    },
    '2': {
        image: '💻',
        title: 'コーディング',
        description: 'モダンなウェブ開発では、HTML、CSS、JavaScriptの深い理解が必要です。View Transitions APIは、JavaScriptとCSSを組み合わせて、ネイティブアプリのような滑らかなアニメーションを実現します。パフォーマンスとユーザビリティのバランスを取りながら、堅牢なコードを書くことが重要です。'
    },
    '3': {
        image: '🚀',
        title: 'デプロイ',
        description: 'アプリケーションを本番環境にデプロイする際は、パフォーマンス、セキュリティ、スケーラビリティを考慮する必要があります。CI/CDパイプラインを設定し、自動テストを実行し、段階的なロールアウトを行うことで、安全で効率的なデプロイメントプロセスを確立できます。'
    }
};

// カードをクリックしたときの処理
cardsContainer.addEventListener('click', (e) => {
    const card = e.target.closest('.card');
    if (!card) return;

    const cardId = card.dataset.id;
    const data = cardData[cardId];

    // view-transition-nameを動的に設定
    card.style.viewTransitionName = 'expanding-card';

    withViewTransition(() => {
        cardsContainer.classList.add('hidden');
        cardDetail.classList.remove('hidden');
        detailImage.textContent = data.image;
        detailTitle.textContent = data.title;
        detailDescription.textContent = data.description;

        // 詳細ビューにもview-transition-nameを設定
        cardDetail.style.viewTransitionName = 'expanding-card';
    });

    // トランジション後にview-transition-nameをクリア
    setTimeout(() => {
        card.style.viewTransitionName = '';
        cardDetail.style.viewTransitionName = '';
    }, 500);
});

// 閉じるボタンをクリックしたときの処理
closeDetailBtn.addEventListener('click', () => {
    withViewTransition(() => {
        cardDetail.classList.add('hidden');
        cardsContainer.classList.remove('hidden');
    });
});

// ===== デモ4: リスト並び替え =====
const listContainer = document.getElementById('list-container');
const shuffleBtn = document.getElementById('shuffle-btn');
const sortBtn = document.getElementById('sort-btn');

// 初期順序を保存
const originalOrder = Array.from(listContainer.children);

// リストアイテムに一意のview-transition-nameを設定
function updateViewTransitionNames() {
    const items = listContainer.children;
    for (let i = 0; i < items.length; i++) {
        items[i].style.viewTransitionName = `list-item-${items[i].dataset.id}`;
    }
}

// 初期設定
updateViewTransitionNames();

// シャッフル機能
shuffleBtn.addEventListener('click', () => {
    const items = Array.from(listContainer.children);

    // Fisher-Yatesシャッフルアルゴリズム
    for (let i = items.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [items[i], items[j]] = [items[j], items[i]];
    }

    withViewTransition(() => {
        // リストをクリアして再配置
        listContainer.innerHTML = '';
        items.forEach(item => listContainer.appendChild(item));
        updateViewTransitionNames();
    });
});

// 元に戻す機能
sortBtn.addEventListener('click', () => {
    withViewTransition(() => {
        listContainer.innerHTML = '';
        originalOrder.forEach(item => listContainer.appendChild(item));
        updateViewTransitionNames();
    });
});

// ===== 初期化メッセージ =====
console.log('🎨 View Transitions デモアプリが読み込まれました！');
console.log('View Transitions API サポート:', supportsViewTransitions ? '✅ 有効' : '❌ 無効');

if (supportsViewTransitions) {
    console.log('各デモを試して、View Transitionsの動作を確認してください！');
} else {
    console.log('⚠️ View Transitions APIをサポートするブラウザでご覧ください。');
    console.log('推奨ブラウザ: Chrome 111+, Edge 111+, Opera 97+');
}
