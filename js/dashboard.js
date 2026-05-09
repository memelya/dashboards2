/* ============================================
   CX Analytics Dashboard — JavaScript
   ============================================ */

// --- Utility ---
function randomBetween(min, max) {
    return Math.round((Math.random() * (max - min) + min) * 10) / 10;
}

// --- Theme Colors ---
const colors = {
    blue:   '#4f8cff',
    green:  '#34d399',
    yellow: '#fbbf24',
    red:    '#ef4446',
    purple: '#a78bfa',
    cyan:   '#22d3ee',
    orange: '#fb923c',
    pink:   '#f472b6',
};

const colorAlpha = (hex, a) => {
    const r = parseInt(hex.slice(1,3), 16);
    const g = parseInt(hex.slice(3,5), 16);
    const b = parseInt(hex.slice(5,7), 16);
    return `rgba(${r},${g},${b},${a})`;
};

// --- Chart Defaults ---
Chart.defaults.color = '#9aa0a6';
Chart.defaults.borderColor = '#2d3140';
Chart.defaults.font.family = "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, system-ui, sans-serif";

// --- Data Generator ---
function generateCSATData(days = 30) {
    const labels = [];
    const data = [];
    let val = 4.2;
    for (let i = days; i >= 0; i--) {
        const d = new Date();
        d.setDate(d.getDate() - i);
        labels.push(d.toLocaleDateString('ru-RU', { day: 'numeric', month: 'short' }));
        val += (Math.random() - 0.48) * 0.15;
        val = Math.min(5, Math.max(3, val));
        data.push(Math.round(val * 10) / 10);
    }
    return { labels, data };
}

function generateNPSData() {
    return {
        labels: ['Янв','Фев','Мар','Апр','Май'],
        data:  [32, 35, 38, 42, 47],
    };
}

function generateIssuesData() {
    return {
        labels: ['Долгое ожидание', 'Качество поддержки', 'Технические сбои', 'Оплата/возвраты', 'Интерфейс'],
        data:  [28, 22, 18, 14, 10],
    };
}

function generateChannelsData() {
    return {
        labels: ['Чат', 'Email', 'Телефон', 'Telegram', 'Форма на сайте'],
        data:  [35, 22, 18, 15, 10],
    };
}

// --- KPI update ---
function updateKPIs() {
    document.getElementById('csatValue').textContent = (Math.random() * 0.3 + 4.2).toFixed(1);
    document.getElementById('npsValue').textContent = Math.round(Math.random() * 10 + 40);
    document.getElementById('cesValue').textContent = (Math.random() * 0.4 + 3.8).toFixed(1);
    document.getElementById('fcrValue').textContent = Math.round(Math.random() * 4 + 72) + '%';
}

// --- Charts Init ---
function initCharts() {
    const isDark = true;

    // CSAT Trend
    const csatData = generateCSATData(30);
    new Chart(document.getElementById('csatTrendChart'), {
        type: 'line',
        data: {
            labels: csatData.labels,
            datasets: [{
                label: 'CSAT',
                data: csatData.data,
                borderColor: colors.blue,
                backgroundColor: colorAlpha(colors.blue, 0.08),
                fill: true,
                tension: 0.35,
                pointRadius: 3,
                pointBackgroundColor: colors.blue,
                pointBorderColor: colors.blue,
                borderWidth: 2,
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            scales: {
                y: {
                    min: 3.5,
                    max: 5,
                    ticks: { stepSize: 0.5 },
                    grid: { color: 'rgba(45,49,64,.5)' },
                },
                x: {
                    grid: { display: false },
                    ticks: { maxTicksLimit: 10 },
                }
            },
            interaction: {
                intersect: false,
                mode: 'index',
            }
        }
    });

    // Channels (Doughnut)
    const channels = generateChannelsData();
    new Chart(document.getElementById('channelsChart'), {
        type: 'doughnut',
        data: {
            labels: channels.labels,
            datasets: [{
                data: channels.data,
                backgroundColor: [colors.blue, colors.green, colors.yellow, colors.purple, colors.cyan],
                borderColor: 'transparent',
                hoverOffset: 8,
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            cutout: '65%',
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: { usePointStyle: true, padding: 16, font: { size: 11 } }
                }
            }
        }
    });

    // Issues (Horizontal Bar)
    const issues = generateIssuesData();
    new Chart(document.getElementById('issuesChart'), {
        type: 'bar',
        data: {
            labels: issues.labels,
            datasets: [{
                label: '% обращений',
                data: issues.data,
                backgroundColor: [
                    colorAlpha(colors.red, 0.75),
                    colorAlpha(colors.orange, 0.75),
                    colorAlpha(colors.yellow, 0.75),
                    colorAlpha(colors.blue, 0.75),
                    colorAlpha(colors.green, 0.75),
                ],
                borderRadius: 6,
                borderSkipped: false,
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            indexAxis: 'y',
            plugins: { legend: { display: false } },
            scales: {
                x: {
                    grid: { color: 'rgba(45,49,64,.4)' },
                    max: 35,
                },
                y: {
                    grid: { display: false },
                }
            }
        }
    });

    // NPS Trend
    const nps = generateNPSData();
    new Chart(document.getElementById('npsChart'), {
        type: 'line',
        data: {
            labels: nps.labels,
            datasets: [{
                label: 'NPS',
                data: nps.data,
                borderColor: colors.green,
                backgroundColor: colorAlpha(colors.green, 0.08),
                fill: true,
                tension: 0.3,
                pointRadius: 5,
                pointBackgroundColor: colors.green,
                pointBorderColor: '#fff',
                pointBorderWidth: 2,
                borderWidth: 3,
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false },
                tooltip: {
                    callbacks: {
                        label: (ctx) => `NPS: ${ctx.parsed.y}`
                    }
                }
            },
            scales: {
                y: {
                    min: 20,
                    max: 60,
                    grid: { color: 'rgba(45,49,64,.5)' },
                },
                x: {
                    grid: { display: false },
                }
            }
        }
    });
}

// --- Feedback Table ---
function populateFeedback() {
    const names = [
        'Анна С.', 'Иван П.', 'Елена К.', 'Дмитрий М.', 'Ольга В.',
        'Сергей Н.', 'Мария Л.', 'Алексей Р.', 'Татьяна И.', 'Николай Д.',
    ];
    const channels = ['Чат', 'Email', 'Телефон', 'Telegram', 'Форма'];
    const feedbacks = [
        'Быстро решили проблему, спасибо!',
        'Долго ждал ответа в чате, но оператор помог.',
        'Отличный сервис, всё понравилось.',
        'Пришлось три раза объяснять одну и ту же проблему.',
        'Удобный интерфейс, но хотелось бы больше функций.',
        'Техподдержка работает отлично, вопрос решили за 5 минут.',
        'Не смогли решить проблему, перевели в другой отдел.',
        'Всё устроило, буду рекомендовать.',
        'Цены высоковаты, но качество оправдывает.',
        'Проблема решилась, но осадок остался.',
        'Лучший сервис поддержки из всех, что пробовал.',
        'Хорошо, но есть куда расти. Жду обновлений.',
    ];
    const statuses = [
        { text: 'Решено', cls: 'resolved' },
        { text: 'В работе', cls: 'pending' },
        { text: 'Эскалация', cls: 'escalated' },
    ];

    const tbody = document.getElementById('feedbackBody');
    tbody.innerHTML = '';

    for (let i = 0; i < 8; i++) {
        const d = new Date();
        d.setDate(d.getDate() - Math.floor(Math.random() * 14));
        d.setHours(Math.floor(Math.random() * 24), Math.floor(Math.random() * 60));

        const score = Math.random() * 5;
        const ratingCls = score >= 4 ? 'rating-high' : score >= 3 ? 'rating-mid' : 'rating-low';
        const stars = score >= 4.5 ? '5' : score >= 3.5 ? '4' : score >= 2.5 ? '3' : score >= 1.5 ? '2' : '1';
        const status = statuses[Math.floor(Math.random() * statuses.length)];

        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${d.toLocaleDateString('ru-RU', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}</td>
            <td>${names[i % names.length]}</td>
            <td>${channels[i % channels.length]}</td>
            <td class="${ratingCls}">${stars}/5</td>
            <td>${feedbacks[Math.floor(Math.random() * feedbacks.length)]}</td>
            <td><span class="status-tag ${status.cls}">${status.text}</span></td>
        `;
        tbody.appendChild(tr);
    }
}

// --- Mobile Menu Toggle ---
document.addEventListener('DOMContentLoaded', () => {
    const toggle = document.getElementById('menuToggle');
    const sidebar = document.getElementById('sidebar');
    if (toggle && sidebar) {
        toggle.addEventListener('click', () => {
            sidebar.classList.toggle('open');
        });
        document.addEventListener('click', (e) => {
            if (!sidebar.contains(e.target) && !toggle.contains(e.target)) {
                sidebar.classList.remove('open');
            }
        });
    }

    // Period selector reload
    const periodSelect = document.getElementById('periodSelect');
    if (periodSelect) {
        periodSelect.addEventListener('change', () => {
            // In a real app, this would re-fetch data
            // For demo, we refresh the charts and KPI
            updateKPIs();
            populateFeedback();
        });
    }

    // Nav items
    document.querySelectorAll('.nav-item').forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
            item.classList.add('active');
        });
    });

    // Init
    updateKPIs();
    initCharts();
    populateFeedback();
});
