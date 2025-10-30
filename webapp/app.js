// 食べ物データベース（外食メニュー含む）
const foodDatabase = {
    // 日高屋
    '日高屋 中華そば': { calories: 580, protein: 24, fat: 18, carbs: 80, category: '外食' },
    '日高屋 野菜たっぷりタンメン': { calories: 680, protein: 26, fat: 22, carbs: 95, category: '外食' },
    '日高屋 餃子（6個）': { calories: 280, protein: 12, fat: 14, carbs: 25, category: '外食' },
    '日高屋 チャーハン': { calories: 720, protein: 18, fat: 24, carbs: 105, category: '外食' },

    // 吉野家
    '吉野家 牛丼（並盛）': { calories: 652, protein: 19.9, fat: 21.9, carbs: 92.2, category: '外食' },
    '吉野家 牛丼（大盛）': { calories: 916, protein: 27.5, fat: 29.9, carbs: 135.2, category: '外食' },
    '吉野家 豚丼（並盛）': { calories: 638, protein: 21.8, fat: 21.3, carbs: 87.4, category: '外食' },
    '吉野家 牛カルビ丼': { calories: 803, protein: 24.8, fat: 38.2, carbs: 82.3, category: '外食' },

    // 松屋
    '松屋 牛めし（並盛）': { calories: 709, protein: 21.8, fat: 25.3, carbs: 92.9, category: '外食' },
    '松屋 豚めし（並盛）': { calories: 661, protein: 22.9, fat: 21.6, carbs: 90.4, category: '外食' },
    '松屋 カルビ焼肉定食': { calories: 1134, protein: 35.4, fat: 54.5, carbs: 113.8, category: '外食' },
    '松屋 鶏の唐揚げ定食': { calories: 871, protein: 35.8, fat: 29.8, carbs: 102.3, category: '外食' },

    // すき家
    'すき家 牛丼（並盛）': { calories: 680, protein: 21.5, fat: 22.1, carbs: 94.3, category: '外食' },
    'すき家 まぜのっけごはん': { calories: 587, protein: 24.3, fat: 18.4, carbs: 78.2, category: '外食' },
    'すき家 鮭定食': { calories: 622, protein: 28.4, fat: 15.2, carbs: 85.6, category: '外食' },

    // マクドナルド
    'マクドナルド ビッグマック': { calories: 525, protein: 26, fat: 28, carbs: 41, category: '外食' },
    'マクドナルド チーズバーガー': { calories: 307, protein: 15.8, fat: 13.4, carbs: 30.8, category: '外食' },
    'マクドナルド てりやきマックバーガー': { calories: 478, protein: 16.1, fat: 19.4, carbs: 58.1, category: '外食' },
    'マクドナルド マックフライポテトM': { calories: 410, protein: 5.3, fat: 20.6, carbs: 51.0, category: '外食' },

    // ラーメン一般
    'とんこつラーメン': { calories: 500, protein: 18, fat: 18, carbs: 65, category: '外食' },
    '醤油ラーメン': { calories: 470, protein: 20, fat: 15, carbs: 68, category: '外食' },
    '味噌ラーメン': { calories: 550, protein: 22, fat: 20, carbs: 72, category: '外食' },
    '塩ラーメン': { calories: 420, protein: 18, fat: 12, carbs: 64, category: '外食' },

    // 家庭料理
    '家のラーメン（インスタント）': { calories: 380, protein: 10, fat: 14, carbs: 55, category: '家庭' },
    '家のチャーハン': { calories: 520, protein: 14, fat: 18, carbs: 75, category: '家庭' },
    '家の餃子（6個）': { calories: 220, protein: 10, fat: 10, carbs: 22, category: '家庭' },
    'おにぎり（2個）': { calories: 340, protein: 6, fat: 2, carbs: 75, category: '家庭' },
    'サラダチキン': { calories: 110, protein: 24, fat: 1.5, carbs: 0, category: '家庭' },
    'ゆで卵': { calories: 75, protein: 6.2, fat: 5, carbs: 0.6, category: '家庭' },

    // 定食・弁当
    'とんかつ定食': { calories: 920, protein: 32, fat: 38, carbs: 105, category: '外食' },
    '焼き魚定食': { calories: 550, protein: 35, fat: 12, carbs: 72, category: '外食' },
    '幕の内弁当': { calories: 780, protein: 28, fat: 24, carbs: 105, category: '外食' },
    'のり弁当': { calories: 680, protein: 22, fat: 20, carbs: 95, category: '外食' },

    // 軽食
    'サンドイッチ（ツナ）': { calories: 320, protein: 14, fat: 12, carbs: 38, category: '軽食' },
    'おにぎり（鮭）': { calories: 170, protein: 3.5, fat: 1, carbs: 37, category: '軽食' },
    'バナナ': { calories: 86, protein: 1.1, fat: 0.2, carbs: 22.5, category: '軽食' },
    'ヨーグルト': { calories: 62, protein: 3.6, fat: 3, carbs: 4.9, category: '軽食' },

    // デザート・スナック
    'ポテトチップス（1袋）': { calories: 554, protein: 4.7, fat: 35.2, carbs: 54.7, category: 'スナック' },
    'チョコレート（板チョコ1枚）': { calories: 279, protein: 3.9, fat: 17.2, carbs: 27.7, category: 'スナック' },
    'アイスクリーム': { calories: 180, protein: 3.1, fat: 8, carbs: 23.2, category: 'スナック' },
    'ケーキ（ショートケーキ）': { calories: 308, protein: 4.8, fat: 14.8, carbs: 39.2, category: 'スナック' }
};

// アプリの状態管理
let appState = {
    totalPoints: 0,
    todayChoices: 0,
    todayPoints: 0,
    history: [],
    currentComparison: {
        foodA: null,
        foodB: null,
        selectedFood: null
    }
};

// 初期化
document.addEventListener('DOMContentLoaded', function() {
    loadState();
    initializeFoodSelects();
    updateHomeScreen();
});

// ローカルストレージから状態を読み込む
function loadState() {
    const saved = localStorage.getItem('eraiAppState');
    if (saved) {
        appState = JSON.parse(saved);
        // 日付が変わっていたら今日の記録をリセット
        const lastDate = localStorage.getItem('eraiAppLastDate');
        const today = new Date().toDateString();
        if (lastDate !== today) {
            appState.todayChoices = 0;
            appState.todayPoints = 0;
            localStorage.setItem('eraiAppLastDate', today);
        }
    } else {
        localStorage.setItem('eraiAppLastDate', new Date().toDateString());
    }
}

// 状態を保存
function saveState() {
    localStorage.setItem('eraiAppState', JSON.stringify(appState));
}

// 食べ物選択のドロップダウンを初期化
function initializeFoodSelects() {
    const selectA = document.getElementById('food-a');
    const selectB = document.getElementById('food-b');

    // カテゴリ別にグループ化
    const categories = {};
    for (const [name, data] of Object.entries(foodDatabase)) {
        if (!categories[data.category]) {
            categories[data.category] = [];
        }
        categories[data.category].push(name);
    }

    // カテゴリごとにoptgroupを作成
    for (const [category, foods] of Object.entries(categories)) {
        const optgroupA = document.createElement('optgroup');
        optgroupA.label = category;
        const optgroupB = document.createElement('optgroup');
        optgroupB.label = category;

        foods.sort().forEach(food => {
            const optionA = document.createElement('option');
            optionA.value = food;
            optionA.textContent = food;
            optgroupA.appendChild(optionA);

            const optionB = document.createElement('option');
            optionB.value = food;
            optionB.textContent = food;
            optgroupB.appendChild(optionB);
        });

        selectA.appendChild(optgroupA);
        selectB.appendChild(optgroupB);
    }
}

// プレビューを更新
function updatePreview(side) {
    const select = document.getElementById(`food-${side}`);
    const preview = document.getElementById(`preview-${side}`);
    const foodName = select.value;

    if (foodName && foodDatabase[foodName]) {
        const food = foodDatabase[foodName];
        preview.innerHTML = `
            <div class="preview-name">${foodName}</div>
            <div class="preview-calories">${food.calories} kcal</div>
        `;
    } else {
        preview.innerHTML = '';
    }

    // 両方選択されたら比較ボタンを有効化
    const foodA = document.getElementById('food-a').value;
    const foodB = document.getElementById('food-b').value;
    document.getElementById('compare-button').disabled = !(foodA && foodB);
}

// 画面遷移
function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });
    document.getElementById(screenId).classList.add('active');
}

function goToHome() {
    showScreen('home-screen');
    updateHomeScreen();
}

function startComparison() {
    showScreen('compare-screen');
    // 選択をリセット
    document.getElementById('food-a').value = '';
    document.getElementById('food-b').value = '';
    document.getElementById('preview-a').innerHTML = '';
    document.getElementById('preview-b').innerHTML = '';
    document.getElementById('compare-button').disabled = true;
}

// ホーム画面を更新
function updateHomeScreen() {
    document.getElementById('total-points').textContent = appState.totalPoints.toLocaleString();
    document.getElementById('today-choices').textContent = appState.todayChoices;
    document.getElementById('today-points').textContent = appState.todayPoints.toLocaleString();

    // 履歴を表示
    const historyContainer = document.getElementById('recent-history');
    if (appState.history.length === 0) {
        historyContainer.innerHTML = '<p class="empty-message">まだ選択履歴がありません</p>';
    } else {
        const recentHistory = appState.history.slice(-5).reverse();
        historyContainer.innerHTML = recentHistory.map(item => `
            <div class="history-item">
                <div class="time">${new Date(item.timestamp).toLocaleString('ja-JP', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}</div>
                <div class="foods">${item.chosen} > ${item.unchosen}</div>
                <div class="points">-${item.points} kcal</div>
            </div>
        `).join('');
    }
}

// 食べ物を比較
function compareFoods() {
    const foodAName = document.getElementById('food-a').value;
    const foodBName = document.getElementById('food-b').value;

    if (!foodAName || !foodBName) {
        alert('両方の食べ物を選択してください');
        return;
    }

    const foodA = foodDatabase[foodAName];
    const foodB = foodDatabase[foodBName];

    // 現在の比較を保存
    appState.currentComparison = {
        foodA: { name: foodAName, ...foodA },
        foodB: { name: foodBName, ...foodB }
    };

    // 結果画面を表示
    displayComparisonResult();
    showScreen('result-screen');
}

// 比較結果を表示
function displayComparisonResult() {
    const { foodA, foodB } = appState.currentComparison;

    // カロリーが低い方を判定
    const isFoodABetter = foodA.calories < foodB.calories;

    // 食べ物Aの表示
    const cardA = document.getElementById('result-food-a');
    cardA.querySelector('.food-name').textContent = foodA.name;
    cardA.querySelector('.calories').textContent = `${foodA.calories} kcal`;
    cardA.querySelector('.protein').textContent = `${foodA.protein} g`;
    cardA.querySelector('.fat').textContent = `${foodA.fat} g`;
    cardA.querySelector('.carbs').textContent = `${foodA.carbs} g`;

    // 食べ物Bの表示
    const cardB = document.getElementById('result-food-b');
    cardB.querySelector('.food-name').textContent = foodB.name;
    cardB.querySelector('.calories').textContent = `${foodB.calories} kcal`;
    cardB.querySelector('.protein').textContent = `${foodB.protein} g`;
    cardB.querySelector('.fat').textContent = `${foodB.fat} g`;
    cardB.querySelector('.carbs').textContent = `${foodB.carbs} g`;

    // どちらが低カロリーかを強調
    cardA.classList.toggle('better', isFoodABetter);
    cardA.classList.toggle('worse', !isFoodABetter);
    cardB.classList.toggle('better', !isFoodABetter);
    cardB.classList.toggle('worse', isFoodABetter);
}

// 食べ物を選択
function selectFood(side) {
    const { foodA, foodB } = appState.currentComparison;
    const chosen = side === 'a' ? foodA : foodB;
    const unchosen = side === 'a' ? foodB : foodA;

    // カロリー差を計算
    const calorieDiff = unchosen.calories - chosen.calories;

    // ポイントを計算（低い方を選んだ場合はプラス、高い方を選んだ場合は0）
    const points = calorieDiff > 0 ? Math.round(calorieDiff) : 0;

    // メッセージを設定
    let message = '';
    let icon = '';
    if (calorieDiff > 0) {
        icon = '🎉';
        if (calorieDiff > 200) {
            message = 'すごい！大きな差があるね！';
        } else if (calorieDiff > 100) {
            message = '素晴らしい選択だよ！';
        } else {
            message = '良い選択だね！';
        }
    } else if (calorieDiff < 0) {
        icon = '😅';
        message = '今回は高カロリーな方を選んだね。次は頑張ろう！';
    } else {
        icon = '😊';
        message = '同じカロリーだったね！';
    }

    // 状態を更新
    if (points > 0) {
        appState.totalPoints += points;
        appState.todayPoints += points;
    }
    appState.todayChoices += 1;

    // 履歴に追加
    appState.history.push({
        timestamp: new Date().toISOString(),
        chosen: chosen.name,
        unchosen: unchosen.name,
        points: points
    });

    // 保存
    saveState();

    // 結果発表画面を表示
    displayFinalResult(icon, message, chosen.name, unchosen.name, points);
    showScreen('final-screen');
}

// 結果発表画面を表示
function displayFinalResult(icon, message, chosenName, unchosenName, points) {
    document.querySelector('.celebration-icon').textContent = icon;
    document.querySelector('.celebration-text').textContent = message;
    document.getElementById('points-earned').textContent = points.toLocaleString();
    document.getElementById('chosen-food-name').textContent = chosenName;
    document.getElementById('unchosen-food-name').textContent = unchosenName;
}
