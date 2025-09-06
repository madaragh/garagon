// Инициализируем Telegram Web App
const tg = window.Telegram.WebApp;
tg.ready();

// Настраиваем главную кнопку, которая будет отправлять данные
tg.MainButton.text = "💾 Сохранить и закрыть";
tg.MainButton.show();

// --- Находим все элементы на странице ---
// Ползунки и их текстовые поля
const leverageSlider = document.getElementById('leverage');
const leverageValue = document.getElementById('leverage-value');
const riskSlider = document.getElementById('base_risk_percent');
const riskValue = document.getElementById('base_risk_percent-value');
const rrSlider = document.getElementById('min_rr_ratio');
const rrValue = document.getElementById('min_rr_ratio-value');

// Поле для числа
const maxPositionsInput = document.getElementById('max_open_positions');

// Переключатели
const btcFilterToggle = document.getElementById('btc_trend_filter_enabled');
const consolidationFilterToggle = document.getElementById('ai_consolidation_filter_enabled');
const multiTfFilterToggle = document.getElementById('multi_tf_trend_filter_enabled');
const correlationFilterToggle = document.getElementById('correlation_filter_enabled');
const portfolioReversalToggle = document.getElementById('enable_portfolio_reversal');
const momentumToggle = document.getElementById('enable_confidence_momentum');

// --- Добавляем логику для обновления текста у ползунков ---
function updateSliderValue(slider, valueSpan) {
    valueSpan.textContent = slider.value;
}

leverageSlider.addEventListener('input', () => updateSliderValue(leverageSlider, leverageValue));
riskSlider.addEventListener('input', () => updateSliderValue(riskSlider, riskValue));
rrSlider.addEventListener('input', () => updateSliderValue(rrSlider, rrValue));

// --- Главная функция: сбор и отправка данных при клике на кнопку ---
tg.onEvent('mainButtonClicked', function() {
    // Собираем все данные в один объект
    const settingsData = {
        // Числовые значения из ползунков и полей
        LEVERAGE: parseInt(leverageSlider.value, 10),
        BASE_RISK_PERCENT: parseFloat(riskSlider.value),
        MIN_RR_RATIO: parseFloat(rrSlider.value),
        MAX_OPEN_POSITIONS: parseInt(maxPositionsInput.value, 10),

        // Логические значения (true/false) из переключателей
        BTC_TREND_FILTER_ENABLED: btcFilterToggle.checked,
        AI_CONSOLIDATION_FILTER_ENABLED: consolidationFilterToggle.checked,
        MULTI_TF_TREND_FILTER_ENABLED: multiTfFilterToggle.checked,
        CORRELATION_FILTER_ENABLED: correlationFilterToggle.checked,
        ENABLE_PORTFOLIO_REVERSAL: portfolioReversalToggle.checked,
        ENABLE_CONFIDENCE_MOMENTUM: momentumToggle.checked
    };

    // Отправляем объект в виде JSON-строки нашему боту
    tg.sendData(JSON.stringify(settingsData));
    
    // Приложение закроется само после отправки данных, 
    // так как Telegram получает callback от sendData().
});