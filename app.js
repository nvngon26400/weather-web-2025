const els = {
  themeToggle: document.getElementById('themeToggle'),
  langSelect: document.getElementById('langSelect'),
  labelCountry: document.getElementById('labelCountry'),
  labelRefresh: document.getElementById('labelRefresh'),
  countrySelect: document.getElementById('countrySelect'),
  refreshSelect: document.getElementById('refreshSelect'),
  countryFlag: document.getElementById('countryFlag'),
  countryName: document.getElementById('countryName'),
  capitalLabel: document.getElementById('capitalLabel'),
  capitalName: document.getElementById('capitalName'),
  timezoneLabel: document.getElementById('timezoneLabel'),
  timezone: document.getElementById('timezone'),
  updatedLabel: document.getElementById('updatedLabel'),
  lastUpdated: document.getElementById('lastUpdated'),
  labelTemp: document.getElementById('labelTemp'),
  temp: document.getElementById('temp'),
  labelWind: document.getElementById('labelWind'),
  wind: document.getElementById('wind'),
  labelWindDir: document.getElementById('labelWindDir'),
  windDir: document.getElementById('windDir'),
  labelWeather: document.getElementById('labelWeather'),
  weatherDesc: document.getElementById('weatherDesc'),
  appTitle: document.getElementById('appTitle'),
  tempChartCanvas: document.getElementById('tempChart'),
  chartTitle: document.getElementById('chartTitle'),
  chartCity: document.getElementById('chartCity'),
  // thêm phần tử cho biểu đồ mưa
  rainChartTitle: document.getElementById('rainChartTitle'),
  rainChartCity: document.getElementById('rainChartCity'),
  rainChartCanvas: document.getElementById('rainChart'),
  rainChartTotal: document.getElementById('rainChartTotal'),
  // thêm phần tử cho biểu đồ độ ẩm
  humidityChartTitle: document.getElementById('humidityChartTitle'),
  humidityChartCity: document.getElementById('humidityChartCity'),
  humidityChartCanvas: document.getElementById('humidityChart'),
  tipsTitle: document.getElementById('tipsTitle'),
  tipChooseCountry: document.getElementById('tipChooseCountry'),
  tipOpenMeteo: document.getElementById('tipOpenMeteo'),
  tipAutoRefresh: document.getElementById('tipAutoRefresh'),
  sourcesLabel: document.getElementById('sourcesLabel'),
  tagline: document.getElementById('tagline'),
  labelCity: document.getElementById('labelCity'),
  citySelect: document.getElementById('citySelect'),
  locateBtn: document.getElementById('locateBtn'),
  sosBtn: document.getElementById('sosBtn'),
  sosModal: document.getElementById('sosModal'),
  sosBackdrop: document.getElementById('sosBackdrop'),
  sosClose: document.getElementById('sosClose'),
  sosModalTitle: document.getElementById('sosModalTitle'),
  sosSelectLabel: document.getElementById('sosSelectLabel'),
  sosCountrySelect: document.getElementById('sosCountrySelect'),
  sosList: document.getElementById('sosList'),
  wxEffectContainer: document.getElementById('wx3d'),
  // OpenWeather UI elements
  owm3hTitle: document.getElementById('owm3hTitle'),
  owm3hCity: document.getElementById('owm3hCity'),
  owm3hChartCanvas: document.getElementById('owm3hChart'),
  owm5dTitle: document.getElementById('owm5dTitle'),
  owm5dChartCanvas: document.getElementById('owm5dChart'),
  owmAlertsTitle: document.getElementById('owmAlertsTitle'),
  owmAlertsList: document.getElementById('owmAlertsList'),
};

let countries = [];
let refreshTimer = null;
let chart = null;
let rainChart = null;
let humidityChart = null;
let useLocation = false;

// Danh sách dự phòng khi REST Countries lỗi
const FALLBACK_COUNTRIES = [
  { name: { common: 'Vietnam' }, cca2: 'VN', capital: ['Hà Nội'], capitalInfo: { latlng: [21.0285, 105.8542] }, flags: { png: 'https://flagcdn.com/w320/vn.png', svg: 'https://flagcdn.com/vn.svg' }, latlng: [21.0285, 105.8542] },
  { name: { common: 'United States' }, cca2: 'US', capital: ['Washington D.C.'], capitalInfo: { latlng: [38.89511, -77.03637] }, flags: { png: 'https://flagcdn.com/w320/us.png', svg: 'https://flagcdn.com/us.svg' }, latlng: [37.0902, -95.7129] },
  { name: { common: 'Japan' }, cca2: 'JP', capital: ['Tokyo'], capitalInfo: { latlng: [35.682839, 139.759455] }, flags: { png: 'https://flagcdn.com/w320/jp.png', svg: 'https://flagcdn.com/jp.svg' }, latlng: [36.2048, 138.2529] },
  { name: { common: 'United Kingdom' }, cca2: 'GB', capital: ['London'], capitalInfo: { latlng: [51.507351, -0.127758] }, flags: { png: 'https://flagcdn.com/w320/gb.png', svg: 'https://flagcdn.com/gb.svg' }, latlng: [55.3781, -3.4360] },
  { name: { common: 'France' }, cca2: 'FR', capital: ['Paris'], capitalInfo: { latlng: [48.8566, 2.3522] }, flags: { png: 'https://flagcdn.com/w320/fr.png', svg: 'https://flagcdn.com/fr.svg' }, latlng: [46.2276, 2.2137] },
  { name: { common: 'Germany' }, cca2: 'DE', capital: ['Berlin'], capitalInfo: { latlng: [52.52, 13.4050] }, flags: { png: 'https://flagcdn.com/w320/de.png', svg: 'https://flagcdn.com/de.svg' }, latlng: [51.1657, 10.4515] },
  { name: { common: 'Australia' }, cca2: 'AU', capital: ['Canberra'], capitalInfo: { latlng: [-35.282, 149.128] }, flags: { png: 'https://flagcdn.com/w320/au.png', svg: 'https://flagcdn.com/au.svg' }, latlng: [-25.2744, 133.7751] },
  { name: { common: 'Canada' }, cca2: 'CA', capital: ['Ottawa'], capitalInfo: { latlng: [45.4215, -75.6972] }, flags: { png: 'https://flagcdn.com/w320/ca.png', svg: 'https://flagcdn.com/ca.svg' }, latlng: [56.1304, -106.3468] },
  { name: { common: 'South Korea' }, cca2: 'KR', capital: ['Seoul'], capitalInfo: { latlng: [37.5665, 126.9780] }, flags: { png: 'https://flagcdn.com/w320/kr.png', svg: 'https://flagcdn.com/kr.svg' }, latlng: [35.9078, 127.7669] },
  { name: { common: 'Singapore' }, cca2: 'SG', capital: ['Singapore'], capitalInfo: { latlng: [1.3521, 103.8198] }, flags: { png: 'https://flagcdn.com/w320/sg.png', svg: 'https://flagcdn.com/sg.svg' }, latlng: [1.3521, 103.8198] },
  { name: { common: 'Thailand' }, cca2: 'TH', capital: ['Bangkok'], capitalInfo: { latlng: [13.7563, 100.5018] }, flags: { png: 'https://flagcdn.com/w320/th.png', svg: 'https://flagcdn.com/th.svg' }, latlng: [15.8700, 100.9925] },
  { name: { common: 'China' }, cca2: 'CN', capital: ['Beijing'], capitalInfo: { latlng: [39.9042, 116.4074] }, flags: { png: 'https://flagcdn.com/w320/cn.png', svg: 'https://flagcdn.com/cn.svg' }, latlng: [35.8617, 104.1954] },
  { name: { common: 'India' }, cca2: 'IN', capital: ['New Delhi'], capitalInfo: { latlng: [28.6139, 77.2090] }, flags: { png: 'https://flagcdn.com/w320/in.png', svg: 'https://flagcdn.com/in.svg' }, latlng: [20.5937, 78.9629] },
];

const WEATHER_CODE_MAP = {
  0: 'Trời quang',
  1: 'Ít mây',
  2: 'Nhiều mây',
  3: 'U ám',
  45: 'Sương mù',
  48: 'Sương mù đóng băng',
  51: 'Mưa phùn nhẹ',
  53: 'Mưa phùn vừa',
  55: 'Mưa phùn nặng',
  56: 'Mưa phùn lạnh nhẹ',
  57: 'Mưa phùn lạnh nặng',
  61: 'Mưa nhẹ',
  63: 'Mưa vừa',
  65: 'Mưa to',
  66: 'Mưa lạnh nhẹ',
  67: 'Mưa lạnh nặng',
  71: 'Tuyết nhẹ',
  73: 'Tuyết vừa',
  75: 'Tuyết nặng',
  77: 'Tuyết hạt',
  80: 'Mưa rào nhẹ',
  81: 'Mưa rào vừa',
  82: 'Mưa rào nặng',
  85: 'Mưa tuyết nhẹ',
  86: 'Mưa tuyết nặng',
  95: 'Dông',
  96: 'Dông có mưa đá nhẹ',
  99: 'Dông có mưa đá nặng',
};

const I18N = {
  vi: {
    tagline: 'Thời tiết theo quốc gia • realtime',
    select_country: 'Chọn quốc gia',
    city_label: 'Thành phố',
    refresh_rate: 'Tần suất cập nhật',
    capital_label: 'Thủ đô',
    timezone_label: 'Múi giờ',
    updated_label: 'Cập nhật',
    label_temp: 'Nhiệt độ',
    label_wind: 'Gió',
    label_wind_dir: 'Hướng gió',
    label_weather: 'Thời tiết',
    tips_title: 'Mẹo',
    tip_choose_country: 'Chọn quốc gia để xem thời tiết thủ đô.',
    tip_open_meteo: 'Dữ liệu từ Open‑Meteo (miễn phí, không cần API key).',
    tip_auto_refresh: 'Tự động cập nhật theo tần suất bạn chọn.',
    chart_title: 'Nhiệt độ 24h (thủ đô)',
    theme: 'Giao diện',
    light: 'Sáng',
    dark: 'Tối',
    sources_label: 'Nguồn dữ liệu',
    locate_btn: 'Định vị',
    my_location: 'Vị trí của bạn',
  },
  en: {
    tagline: 'Country weather • realtime',
    select_country: 'Select country',
    city_label: 'City',
    refresh_rate: 'Refresh frequency',
    capital_label: 'Capital',
    timezone_label: 'Timezone',
    updated_label: 'Updated',
    label_temp: 'Temperature',
    label_wind: 'Wind',
    label_wind_dir: 'Wind direction',
    label_weather: 'Weather',
    tips_title: 'Tips',
    tip_choose_country: "Choose a country to view capital's weather.",
    tip_open_meteo: 'Data from Open‑Meteo (free, no API key).',
    tip_auto_refresh: 'Auto updates at your chosen frequency.',
    chart_title: '24h temperature (capital)',
    theme: 'Theme',
    light: 'Light',
    dark: 'Dark',
    sources_label: 'Data sources',
    locate_btn: 'Locate',
    my_location: 'Your location',
  },
  fr: {
    tagline: 'Météo par pays • temps réel',
    select_country: 'Choisir un pays',
    city_label: 'Ville',
    refresh_rate: 'Fréquence de mise à jour',
    capital_label: 'Capitale',
    timezone_label: 'Fuseau horaire',
    updated_label: 'Mis à jour',
    label_temp: 'Température',
    label_wind: 'Vent',
    label_wind_dir: 'Direction du vent',
    label_weather: 'Temps',
    tips_title: 'Astuces',
    tip_choose_country: 'Choisissez un pays pour voir la météo de la capitale.',
    tip_open_meteo: 'Données Open‑Meteo (gratuit, sans clé API).',
    tip_auto_refresh: 'Mises à jour automatiques selon votre fréquence.',
    chart_title: 'Température 24h (capitale)',
    theme: 'Thème',
    light: 'Clair',
    dark: 'Sombre',
    locate_btn: 'Locate',
    sources_label: 'Sources',
  },
  de: {
    tagline: 'Länderwetter • Echtzeit',
    select_country: 'Land auswählen',
    city_label: 'Stadt',
    refresh_rate: 'Aktualisierungsrate',
    capital_label: 'Hauptstadt',
    timezone_label: 'Zeitzone',
    updated_label: 'Aktualisiert',
    label_temp: 'Temperatur',
    label_wind: 'Wind',
    label_wind_dir: 'Windrichtung',
    label_weather: 'Wetter',
    tips_title: 'Tipps',
    tip_choose_country: 'Land wählen, um Hauptstadtwetter zu sehen.',
    tip_open_meteo: 'Daten von Open‑Meteo (kostenlos, ohne API‑Schlüssel).',
    tip_auto_refresh: 'Automatische Aktualisierung nach Ihrer Frequenz.',
    chart_title: '24h Temperatur (Hauptstadt)',
    theme: 'Thema',
    light: 'Hell',
    dark: 'Dunkel',
    locate_btn: 'Locate',
    sources_label: 'Datenquellen',
  },
  es: {
    tagline: 'Clima por país • en tiempo real',
    select_country: 'Seleccionar país',
    city_label: 'Ciudad',
    refresh_rate: 'Frecuencia de actualización',
    capital_label: 'Capital',
    timezone_label: 'Zona horaria',
    updated_label: 'Actualizado',
    label_temp: 'Temperatura',
    label_wind: 'Viento',
    label_wind_dir: 'Dirección del viento',
    label_weather: 'Clima',
    tips_title: 'Consejos',
    tip_choose_country: 'Elija un país para ver el clima de su capital.',
    tip_open_meteo: 'Datos de Open‑Meteo (gratis, sin clave API).',
    tip_auto_refresh: 'Actualizaciones automáticas según su frecuencia.',
    chart_title: 'Temperatura 24h (capital)',
    theme: 'Tema',
    light: 'Claro',
    dark: 'Oscuro',
    locate_btn: 'Locate',
    sources_label: 'Fuentes de datos',
  },
  ja: {
    tagline: '国別天気 • リアルタイム',
    select_country: '国を選択',
    city_label: '都市',
    refresh_rate: '更新頻度',
    capital_label: '首都',
    timezone_label: 'タイムゾーン',
    updated_label: '更新',
    label_temp: '気温',
    label_wind: '風',
    label_wind_dir: '風向',
    label_weather: '天気',
    tips_title: 'ヒント',
    tip_choose_country: '国を選んで首都の天気を表示。',
    tip_open_meteo: 'Open‑Meteoのデータ（無料、APIキー不要）。',
    tip_auto_refresh: '選択した頻度で自動更新。',
    chart_title: '24時間気温（首都）',
    theme: 'テーマ',
    light: 'ライト',
    dark: 'ダーク',
    locate_btn: '位置を特定する',
    sources_label: 'データソース',
  },
  ko: {
    tagline: '국가별 날씨 • 실시간',
    select_country: '국가 선택',
    city_label: '도시',
    refresh_rate: '업데이트 주기',
    capital_label: '수도',
    timezone_label: '시간대',
    updated_label: '업데이트',
    label_temp: '기온',
    label_wind: '바람',
    label_wind_dir: '풍향',
    label_weather: '날씨',
    tips_title: '팁',
    tip_choose_country: '국가를 선택해 수도 날씨 보기.',
    tip_open_meteo: 'Open‑Meteo 데이터(무료, API 키 불필요).',
    tip_auto_refresh: '선택한 주기로 자동 업데이트.',
    chart_title: '24시간 기온(수도)',
    theme: '테마',
    light: '라이트',
    dark: '다크',
    locate_btn: '위치를 확인하다',
    sources_label: '데이터 소스',
  },
  zh: {
    tagline: '按国家查看天气 • 实时',
    select_country: '选择国家',
    city_label: '城市',
    refresh_rate: '更新频率',
    capital_label: '首都',
    timezone_label: '时区',
    updated_label: '更新',
    label_temp: '气温',
    label_wind: '风',
    label_wind_dir: '风向',
    label_weather: '天气',
    tips_title: '提示',
    tip_choose_country: '选择国家查看首都天气。',
    tip_open_meteo: '数据来自 Open‑Meteo（免费，无需 API 密钥）。',
    tip_auto_refresh: '按选择的频率自动更新。',
    chart_title: '24小时气温（首都）',
    theme: '主题',
    light: '浅色',
    dark: '深色',
    locate_btn: '定位',
    sources_label: '数据来源',
  },
  th: {
    tagline: 'สภาพอากาศตามประเทศ • เรียลไทม์',
    select_country: 'เลือกประเทศ',
    refresh_rate: 'ความถี่การอัปเดต',
    capital_label: 'เมืองหลวง',
    timezone_label: 'เขตเวลา',
    updated_label: 'อัปเดต',
    label_temp: 'อุณหภูมิ',
    label_wind: 'ลม',
    label_wind_dir: 'ทิศทางลม',
    label_weather: 'สภาพอากาศ',
    tips_title: 'เคล็ดลับ',
    tip_choose_country: 'เลือกประเทศเพื่อดูอากาศของเมืองหลวง.',
    tip_open_meteo: 'ข้อมูลจาก Open‑Meteo (ฟรี ไม่ต้องใช้ API key).',
    tip_auto_refresh: 'อัปเดตอัตโนมัติตามความถี่ที่เลือก.',
    chart_title: 'อุณหภูมิ 24 ชม. (เมืองหลวง)',
    theme: 'ธีม',
    light: 'สว่าง',
    dark: 'มืด',
    locate_btn: 'ระบุตำแหน่ง',
    sources_label: 'แหล่งข้อมูล',
  },
  ru: {
    tagline: 'Погода по странам • в реальном времени',
    select_country: 'Выберите страну',
    city_label: 'Город',
    refresh_rate: 'Частота обновления',
    capital_label: 'Столица',
    timezone_label: 'Часовой пояс',
    updated_label: 'Обновлено',
    label_temp: 'Температура',
    label_wind: 'Ветер',
    label_wind_dir: 'Направление ветра',
    label_weather: 'Погода',
    tips_title: 'Советы',
    tip_choose_country: 'Выберите страну, чтобы посмотреть погоду столицы.',
    tip_open_meteo: 'Данные Open‑Meteo (бесплатно, без API ключа).',
    tip_auto_refresh: 'Автообновление по выбранной частоте.',
    chart_title: 'Температура за 24 часа (столица)',
    theme: 'Тема',
    light: 'Светлая',
    dark: 'Тёмная',
    locate_btn: 'найти',
    sources_label: 'Источники данных',
  },
};

function getLang() {
  return localStorage.getItem('lang') || 'vi';
}
function getLocale() {
  const map = { vi: 'vi-VN', en: 'en-US', fr: 'fr-FR', de: 'de-DE', es: 'es-ES', ja: 'ja-JP', ko: 'ko-KR', zh: 'zh-CN', th: 'th-TH', ru: 'ru-RU' };
  const l = getLang();
  return map[l] || 'en-US';
}

// Bổ sung helper lấy i18n kèm giá trị mặc định cho mưa/độ ẩm
function getT() {
  const lang = getLang();
  const base = I18N[lang] || I18N.vi;
  const extras = {
    vi: { app_title: 'Weather Country By NVN', rain_chart_title: 'Lượng mưa 24h', rain_unit: 'mm', rain_total_label: 'Tổng', humidity_chart_title: 'Độ ẩm 24h', humidity_unit: '%', sos_btn: 'SOS', sos_title: 'Hotline SOS', sos_select_country: 'Chọn quốc gia', sos_police: 'Cảnh sát', sos_fire: 'Cứu hỏa', sos_medical: 'Cấp cứu', sos_all: 'Khẩn cấp', owm_3h_title: 'Dự báo 3 giờ', owm_5d_title: 'Dự báo 5 ngày', owm_alerts_title: 'Cảnh báo thời tiết cực đoan', owm_no_alerts: 'Không có cảnh báo.' },
    en: { app_title: 'Weather Country By NVN', rain_chart_title: '24h rainfall', rain_unit: 'mm', rain_total_label: 'Total', humidity_chart_title: '24h humidity', humidity_unit: '%', sos_btn: 'SOS', sos_title: 'SOS Hotlines', sos_select_country: 'Select country', sos_police: 'Police', sos_fire: 'Fire', sos_medical: 'Ambulance', sos_all: 'Emergency', owm_3h_title: '3-hour forecast', owm_5d_title: '5-day forecast', owm_alerts_title: 'Extreme weather alerts', owm_no_alerts: 'No alerts.' },
    fr: { app_title: 'Weather Country By NVN', rain_chart_title: 'Pluie sur 24h', rain_unit: 'mm', rain_total_label: 'Total', humidity_chart_title: 'Humidité 24h', humidity_unit: '%', sos_btn: 'SOS', sos_title: 'Numéros SOS', sos_select_country: 'Choisir un pays', sos_police: 'Police', sos_fire: 'Pompiers', sos_medical: 'SAMU', sos_all: 'Urgences', owm_3h_title: 'Prévision 3 heures', owm_5d_title: 'Prévision 5 jours', owm_alerts_title: 'Alertes météo extrêmes', owm_no_alerts: 'Aucune alerte.' },
    de: { app_title: 'Weather Country By NVN', rain_chart_title: '24h Niederschlag', rain_unit: 'mm', rain_total_label: 'Gesamt', humidity_chart_title: '24h Luftfeuchtigkeit', humidity_unit: '%', sos_btn: 'SOS', sos_title: 'SOS-Hotlines', sos_select_country: 'Land auswählen', sos_police: 'Polizei', sos_fire: 'Feuerwehr', sos_medical: 'Rettungsdienst', sos_all: 'Notruf', owm_3h_title: '3-Stunden Vorhersage', owm_5d_title: '5-Tage Vorhersage', owm_alerts_title: 'Warnungen vor Extremwetter', owm_no_alerts: 'Keine Warnungen.' },
    es: { app_title: 'Weather Country By NVN', rain_chart_title: 'Lluvia 24h', rain_unit: 'mm', rain_total_label: 'Total', humidity_chart_title: 'Humedad 24h', humidity_unit: '%', sos_btn: 'SOS', sos_title: 'Hotlines SOS', sos_select_country: 'Seleccionar país', sos_police: 'Policía', sos_fire: 'Bomberos', sos_medical: 'Ambulancia', sos_all: 'Emergencias', owm_3h_title: 'Pronóstico de 3 horas', owm_5d_title: 'Pronóstico de 5 días', owm_alerts_title: 'Alertas de clima extremo', owm_no_alerts: 'Sin alertas.' },
    ja: { app_title: 'Weather Country By NVN', rain_chart_title: '24時間降水量', rain_unit: 'mm', rain_total_label: '合計', humidity_chart_title: '24時間湿度', humidity_unit: '%', sos_btn: 'SOS', sos_title: '緊急ホットライン', sos_select_country: '国を選択', sos_police: '警察', sos_fire: '消防', sos_medical: '救急', sos_all: '緊急', owm_3h_title: '3時間予報', owm_5d_title: '5日間予報', owm_alerts_title: '異常気象警報', owm_no_alerts: '警報なし。' },
    ko: { app_title: 'Weather Country By NVN', rain_chart_title: '24시간 강수량', rain_unit: 'mm', rain_total_label: '합계', humidity_chart_title: '24시간 습도', humidity_unit: '%', sos_btn: 'SOS', sos_title: '긴급 전화', sos_select_country: '국가 선택', sos_police: '경찰', sos_fire: '소방', sos_medical: '구급', sos_all: '긴급', owm_3h_title: '3시간 예보', owm_5d_title: '5일 예보', owm_alerts_title: '극한 날씨 경보', owm_no_alerts: '경보 없음.' },
    zh: { app_title: 'Weather Country By NVN', rain_chart_title: '24小时降雨量', rain_unit: 'mm', rain_total_label: '总计', humidity_chart_title: '24小时湿度', humidity_unit: '%', sos_btn: 'SOS', sos_title: '紧急热线', sos_select_country: '选择国家', sos_police: '警察', sos_fire: '消防', sos_medical: '救护', sos_all: '紧急', owm_3h_title: '3小时预报', owm_5d_title: '5天预报', owm_alerts_title: '极端天气警报', owm_no_alerts: '暂无警报。' },
    th: { app_title: 'Weather Country By NVN', rain_chart_title: 'ปริมาณฝน 24 ชม.', rain_unit: 'mm', rain_total_label: 'รวม', humidity_chart_title: 'ความชื้น 24 ชม.', humidity_unit: '%', sos_btn: 'SOS', sos_title: 'สายด่วนฉุกเฉิน', sos_select_country: 'เลือกประเทศ', sos_police: 'ตำรวจ', sos_fire: 'ดับเพลิง', sos_medical: 'รถพยาบาล', sos_all: 'ฉุกเฉิน', owm_3h_title: 'พยากรณ์ 3 ชั่วโมง', owm_5d_title: 'พยากรณ์ 5 วัน', owm_alerts_title: 'ประกาศเตือนสภาพอากาศรุนแรง', owm_no_alerts: 'ไม่มีการแจ้งเตือน.' },
    ru: { app_title: 'Weather Country By NVN', rain_chart_title: 'Осадки за 24 часа', rain_unit: 'мм', rain_total_label: 'Итого', humidity_chart_title: 'Влажность за 24 часа', humidity_unit: '%', sos_btn: 'SOS', sos_title: 'Экстренные номера', sos_select_country: 'Выберите страну', sos_police: 'Полиция', sos_fire: 'Пожарная', sos_medical: 'Скорая', sos_all: 'Экстренный', owm_3h_title: 'Прогноз на 3 часа', owm_5d_title: 'Прогноз на 5 дней', owm_alerts_title: 'Предупреждения о экстремальной погоде', owm_no_alerts: 'Нет предупреждений.' },
  };
  const extra = extras[lang] || extras.en;
  return { ...base, ...extra };
}
function applyI18n() {
  const t = getT();
  if (els.appTitle) els.appTitle.textContent = t.app_title;
  if (els.tagline) els.tagline.textContent = t.tagline;
  if (els.labelCountry) els.labelCountry.textContent = t.select_country;
  if (els.labelRefresh) els.labelRefresh.textContent = t.refresh_rate;
  if (els.labelCity) els.labelCity.textContent = t.city_label;
  if (els.capitalLabel) els.capitalLabel.textContent = t.capital_label + ':';
  if (els.timezoneLabel) els.timezoneLabel.textContent = t.timezone_label + ':';
  if (els.updatedLabel) els.updatedLabel.textContent = t.updated_label + ':';
  if (els.labelTemp) els.labelTemp.textContent = t.label_temp;
  if (els.labelWind) els.labelWind.textContent = t.label_wind;
  if (els.labelWindDir) els.labelWindDir.textContent = t.label_wind_dir;
  if (els.labelWeather) els.labelWeather.textContent = t.label_weather;
  if (els.tipsTitle) els.tipsTitle.textContent = t.tips_title;
  if (els.tipChooseCountry) els.tipChooseCountry.textContent = t.tip_choose_country;
  if (els.tipOpenMeteo) els.tipOpenMeteo.textContent = t.tip_open_meteo;
  if (els.tipAutoRefresh) els.tipAutoRefresh.textContent = t.tip_auto_refresh;
  if (els.chartTitle) els.chartTitle.textContent = t.chart_title;
  if (els.rainChartTitle) els.rainChartTitle.textContent = t.rain_chart_title;
  if (els.humidityChartTitle) els.humidityChartTitle.textContent = t.humidity_chart_title;
  if (els.sourcesLabel) els.sourcesLabel.textContent = t.sources_label;
  if (els.locateBtn) els.locateBtn.textContent = t.locate_btn;
  if (els.owm3hTitle) els.owm3hTitle.textContent = t.owm_3h_title;
  if (els.owm5dTitle) els.owm5dTitle.textContent = t.owm_5d_title;
  if (els.owmAlertsTitle) els.owmAlertsTitle.textContent = t.owm_alerts_title;
  const isDark = document.documentElement.classList.contains('dark');
  els.themeToggle.textContent = `${t.theme}: ${isDark ? t.dark : t.light}`;
}

function initI18n() {
  const saved = getLang();
  if (els.langSelect) els.langSelect.value = saved;
  if (els.langSelect) {
    els.langSelect.addEventListener('change', () => {
      localStorage.setItem('lang', els.langSelect.value);
      applyI18n();
      loadForSelectedCountry();
    });
  }
  applyI18n();
}

function formatDateTime(dtStr) {
  const d = new Date(dtStr);
  return d.toLocaleString(getLocale());
}

function setLastUpdated() {
  els.lastUpdated.textContent = new Date().toLocaleTimeString(getLocale());
}

// OpenWeather helpers and charts
function getOwmLang() {
  const map = { vi: 'vi', en: 'en', fr: 'fr', de: 'de', es: 'es', ja: 'ja', ko: 'kr', zh: 'zh_cn', th: 'th', ru: 'ru' };
  const l = getLang();
  return map[l] || 'en';
}

async function fetchOwmForecast(lat, lon) {
  try {
    const apiKey = window.OWM_API_KEY;
    if (!apiKey) { console.warn('OWM_API_KEY missing'); return null; }
    const url = `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&units=metric&lang=${getOwmLang()}&appid=${apiKey}`;
    const resp = await fetch(url);
    if (!resp.ok) { console.warn('OWM forecast failed', resp.status); return null; }
    return await resp.json();
  } catch (e) {
    console.warn('fetchOwmForecast error', e);
    return null;
  }
}

async function fetchOwmOneCall(lat, lon) {
  try {
    const apiKey = window.OWM_API_KEY;
    if (!apiKey) { console.warn('OWM_API_KEY missing'); return null; }
    const url = `https://api.openweathermap.org/data/3.0/onecall?lat=${lat}&lon=${lon}&units=metric&lang=${getOwmLang()}&appid=${apiKey}`;
    const resp = await fetch(url);
    if (!resp.ok) { console.warn('OWM onecall failed', resp.status); return null; }
    return await resp.json();
  } catch (e) {
    console.warn('fetchOwmOneCall error', e);
    return null;
  }
}

let owm3hChart = null;
let owm5dChart = null;

function buildOwm3hChart(cityLabel, forecast) {
  try {
    const t = getT();
    const list = (forecast?.list || []).slice(0, 8); // next 24 hours (3h steps)
    const labels = list.map(it => new Date(it.dt * 1000).toLocaleTimeString(getLocale(), { hour: '2-digit' }));
    const temps = list.map(it => it.main?.temp ?? null);
    const precs = list.map(it => (it.rain?.['3h'] || 0) + (it.snow?.['3h'] || 0));
    if (els.owm3hCity) els.owm3hCity.textContent = cityLabel || '—';
    if (owm3hChart) owm3hChart.destroy();
    owm3hChart = new Chart(els.owm3hChartCanvas, {
      data: {
        labels,
        datasets: [
          { type: 'line', label: '°C', data: temps, borderColor: '#ef4444', backgroundColor: 'rgba(239,68,68,0.15)', tension: 0.35, fill: true, pointRadius: 2, yAxisID: 'y' },
          { type: 'bar', label: 'mm', data: precs, borderColor: '#22c55e', backgroundColor: 'rgba(34,197,94,0.35)', yAxisID: 'y1' },
        ],
      },
      options: {
        responsive: true,
        scales: {
          y: { beginAtZero: false, grid: { color: 'rgba(0,0,0,0.05)' } },
          y1: { beginAtZero: true, position: 'right', grid: { display: false } },
          x: { grid: { display: false } },
        },
        plugins: { legend: { display: true } },
      },
    });
  } catch (e) {
    console.warn('buildOwm3hChart error', e);
  }
}

function buildOwm5dChart(forecast) {
  try {
    const list = forecast?.list || [];
    // group by day
    const byDay = {};
    for (const it of list) {
      const d = new Date(it.dt * 1000);
      const key = d.toLocaleDateString(getLocale());
      const temp = it.main?.temp ?? null;
      const prec = (it.rain?.['3h'] || 0) + (it.snow?.['3h'] || 0);
      if (!byDay[key]) byDay[key] = { temps: [], precs: [] };
      if (temp !== null) byDay[key].temps.push(temp);
      byDay[key].precs.push(prec);
    }
    const labels = Object.keys(byDay).slice(0, 5);
    const avgTemps = labels.map(k => {
      const arr = byDay[k].temps;
      const s = arr.reduce((a, b) => a + b, 0);
      return arr.length ? s / arr.length : null;
    });
    const sumPrecs = labels.map(k => byDay[k].precs.reduce((a, b) => a + b, 0));
    if (owm5dChart) owm5dChart.destroy();
    owm5dChart = new Chart(els.owm5dChartCanvas, {
      data: {
        labels,
        datasets: [
          { type: 'line', label: '°C', data: avgTemps, borderColor: '#3b82f6', backgroundColor: 'rgba(59,130,246,0.15)', tension: 0.35, fill: true, pointRadius: 2, yAxisID: 'y' },
          { type: 'bar', label: 'mm', data: sumPrecs, borderColor: '#22c55e', backgroundColor: 'rgba(34,197,94,0.35)', yAxisID: 'y1' },
        ],
      },
      options: {
        responsive: true,
        scales: {
          y: { beginAtZero: false, grid: { color: 'rgba(0,0,0,0.05)' } },
          y1: { beginAtZero: true, position: 'right', grid: { display: false } },
          x: { grid: { display: false } },
        },
        plugins: { legend: { display: true } },
      },
    });
  } catch (e) {
    console.warn('buildOwm5dChart error', e);
  }
}

function renderOwmAlerts(oneCall) {
  try {
    const t = getT();
    const alerts = oneCall?.alerts || [];
    if (!els.owmAlertsList) return;
    if (!alerts.length) {
      els.owmAlertsList.innerHTML = `<li class="text-sm text-gray-600 dark:text-gray-300">${t.owm_no_alerts}</li>`;
      return;
    }
    const html = alerts.map(al => {
      const start = al.start ? new Date(al.start * 1000).toLocaleString(getLocale()) : '';
      const end = al.end ? new Date(al.end * 1000).toLocaleString(getLocale()) : '';
      const sender = al.sender_name ? ` — ${al.sender_name}` : '';
      const time = start && end ? `${start} → ${end}` : (start || end);
      const desc = al.description ? al.description : '';
      return `
      <li class="rounded-lg border border-yellow-200 dark:border-yellow-700 bg-yellow-50/80 dark:bg-yellow-900/20 p-3">
        <div class="font-semibold text-yellow-700 dark:text-yellow-300">${al.event || 'Alert'}${sender}</div>
        ${time ? `<div class="text-xs text-gray-600 dark:text-gray-400">${time}</div>` : ''}
        ${desc ? `<div class="text-sm text-gray-700 dark:text-gray-200 mt-1">${desc}</div>` : ''}
      </li>`;
    }).join('');
    els.owmAlertsList.innerHTML = html;
  } catch (e) {
    console.warn('renderOwmAlerts error', e);
  }
}

// Fallback: suy luận cảnh báo từ dữ liệu dự báo 3h (miễn phí)
function renderOwmAlertsFromForecast(forecast) {
  try {
    const lang = getLang();
    const labels = lang === 'vi' ? {
      titleStorm: 'Giông bão',
      titleHeavyRain: 'Mưa lớn',
      titleSnow: 'Tuyết rơi nhiều',
      titleWind: 'Gió mạnh',
      titleHeat: 'Nắng nóng',
      titleFreeze: 'Băng giá',
      note: 'Phân tích từ dữ liệu dự báo 3 giờ (OWM miễn phí)'
    } : {
      titleStorm: 'Thunderstorm',
      titleHeavyRain: 'Heavy rain',
      titleSnow: 'Snowfall',
      titleWind: 'Strong wind',
      titleHeat: 'Heat wave',
      titleFreeze: 'Freeze',
      note: 'Derived from 3‑hour forecast data (free OWM)'
    };
    const list = forecast?.list || [];
    if (!els.owmAlertsList) return;
    const alerts = [];
    // xem 48 giờ tới (16 bước x 3h)
    for (const it of list.slice(0, 16)) {
      const time = new Date(it.dt * 1000).toLocaleString(getLocale());
      const temp = it.main?.temp;
      const wind = it.wind?.speed; // m/s
      const rain = (it.rain?.['3h'] || 0);
      const snow = (it.snow?.['3h'] || 0);
      const wid = it.weather?.[0]?.id || 0;
      if (wid >= 200 && wid < 300) alerts.push({ event: labels.titleStorm, desc: 'Có thể có sấm sét', time });
      if (rain >= 20) alerts.push({ event: labels.titleHeavyRain, desc: `${rain.toFixed(1)} mm trong 3 giờ`, time });
      if (snow >= 5) alerts.push({ event: labels.titleSnow, desc: `${snow.toFixed(1)} mm trong 3 giờ`, time });
      if (typeof wind === 'number' && wind >= 15) alerts.push({ event: labels.titleWind, desc: `${wind.toFixed(1)} m/s`, time });
      if (typeof temp === 'number' && temp >= 38) alerts.push({ event: labels.titleHeat, desc: `${Math.round(temp)}°C`, time });
      if (typeof temp === 'number' && temp <= 0) alerts.push({ event: labels.titleFreeze, desc: `${Math.round(temp)}°C`, time });
    }
    if (!alerts.length) {
      const t = getT();
      els.owmAlertsList.innerHTML = `<li class="text-sm text-gray-600 dark:text-gray-300">${t.owm_no_alerts}</li>`;
      return;
    }
    const html = alerts.map(al => `
      <li class="rounded-lg border border-yellow-200 dark:border-yellow-700 bg-yellow-50/80 dark:bg-yellow-900/20 p-3">
        <div class="font-semibold text-yellow-700 dark:text-yellow-300">${al.event}</div>
        <div class="text-xs text-gray-600 dark:text-gray-400">${al.time}</div>
        <div class="text-sm text-gray-700 dark:text-gray-200 mt-1">${al.desc}</div>
      </li>`).join('');
    els.owmAlertsList.innerHTML = html + `\n<li class="mt-2 text-[11px] text-gray-500 dark:text-gray-400">${labels.note}</li>`;
  } catch (e) {
    console.warn('renderOwmAlertsFromForecast error', e);
  }
}

function renderAlertsFromOpenMeteo(weather) {
  try {
    const lang = getLang();
    const labels = lang === 'vi' ? {
      titleStorm: 'Giông bão',
      titleHeavyRain: 'Mưa lớn',
      titleWind: 'Gió mạnh',
      titleHeat: 'Nắng nóng',
      titleFreeze: 'Băng giá',
      note: 'Phân tích từ dữ liệu Open‑Meteo'
    } : {
      titleStorm: 'Thunderstorm',
      titleHeavyRain: 'Heavy rain',
      titleWind: 'Strong wind',
      titleHeat: 'Heat wave',
      titleFreeze: 'Freeze',
      note: 'Derived from Open‑Meteo data'
    };
    const hourly = weather?.hourly || {};
    const times = hourly.time || [];
    const temps = hourly.temperature_2m || [];
    const winds = hourly.wind_speed_10m || [];
    const precs = hourly.precipitation || [];
    const codes = hourly.weathercode || [];
    if (!els.owmAlertsList) return;
    const alerts = [];
    const len = Math.min(times.length, 24);
    for (let i = 0; i < len; i++) {
      const time = new Date(times[i]).toLocaleString(getLocale());
      const temp = temps[i];
      const wind = winds[i];
      const rain = precs[i];
      const code = typeof codes[i] === 'number' ? codes[i] : null;
      if (code !== null && code >= 95 && code <= 99) alerts.push({ event: labels.titleStorm, desc: 'Có thể có sấm sét', time });
      if (typeof rain === 'number' && rain >= 10) alerts.push({ event: labels.titleHeavyRain, desc: `${rain.toFixed(1)} mm trong 1 giờ`, time });
      if (typeof wind === 'number' && wind >= 15) alerts.push({ event: labels.titleWind, desc: `${wind.toFixed(1)} m/s`, time });
      if (typeof temp === 'number' && temp >= 38) alerts.push({ event: labels.titleHeat, desc: `${Math.round(temp)}°C`, time });
      if (typeof temp === 'number' && temp <= 0) alerts.push({ event: labels.titleFreeze, desc: `${Math.round(temp)}°C`, time });
    }
    const t = getT();
    const html = alerts.length
      ? alerts.map(al => `
        <li class="rounded-lg border border-yellow-200 dark:border-yellow-700 bg-yellow-50/80 dark:bg-yellow-900/20 p-3">
          <div class="font-semibold text-yellow-700 dark:text-yellow-300">${al.event}</div>
          <div class="text-xs text-gray-600 dark:text-gray-400">${al.time}</div>
          <div class="text-sm text-gray-700 dark:text-gray-200 mt-1">${al.desc}</div>
        </li>`).join('')
      : `<li class="text-sm text-gray-600 dark:text-gray-300">${t.owm_no_alerts}</li>`;
    els.owmAlertsList.innerHTML = html + `\n<li class="mt-2 text-[11px] text-gray-500 dark:text-gray-400">${labels.note}</li>`;
  } catch (e) {
    console.warn('renderAlertsFromOpenMeteo error', e);
  }
}

async function fetchCountries() {
  try {
    const res = await fetch('https://restcountries.com/v3.1/all?fields=name,cca2,capital,capitalInfo,latlng,flags', { cache: 'no-store' });
    if (!res.ok) throw new Error(`REST Countries ${res.status}`);
    const data = await res.json();
    if (!Array.isArray(data)) throw new Error('REST Countries response not array');
    countries = data
      .filter(c => c?.name?.common && (c?.capital?.length || c?.latlng?.length))
      .sort((a, b) => a.name.common.localeCompare(b.name.common));
    els.countrySelect.innerHTML = countries
      .map((c, i) => `<option value="${i}">${c.name.common}</option>`) 
      .join('');
  } catch (e) {
    console.warn('REST Countries lỗi, dùng danh sách dự phòng.', e);
    countries = FALLBACK_COUNTRIES;
    els.countrySelect.innerHTML =
      '<option disabled>Đang dùng danh sách dự phòng</option>' +
      countries.map((c, i) => `<option value="${i}">${c.name.common}</option>`).join('');
  }
  const vnIndex = countries.findIndex(c => c.cca2 === 'VN' || c.name.common === 'Vietnam');
  els.countrySelect.value = vnIndex >= 0 ? String(vnIndex) : '0';
  // Populate SOS country select
  if (els.sosCountrySelect) {
    els.sosCountrySelect.innerHTML = countries.map((c, i) => `<option value="${i}">${c.name.common}</option>`).join('');
    els.sosCountrySelect.value = els.countrySelect.value;
  }
}

function getCapitalCoords(country) {
  const cap = country.capital?.[0] || '';
  const capLatLng = country.capitalInfo?.latlng || null;
  const latlng = capLatLng || country.latlng || null;
  if (!latlng) return null;
  return { city: cap || country.name.common, lat: latlng[0], lon: latlng[1] };
}

async function fetchWeather(lat, lon, timezone = 'auto') {
  const url = new URL('https://api.open-meteo.com/v1/forecast');
  url.searchParams.set('latitude', String(lat));
  url.searchParams.set('longitude', String(lon));
  url.searchParams.set('current_weather', 'true');
  url.searchParams.set('hourly', 'temperature_2m,relativehumidity_2m,wind_speed_10m,precipitation,weathercode');
  url.searchParams.set('timezone', timezone);
  const res = await fetch(url.toString());
  return await res.json();
}

function updateSummary(country, capInfo, weather) {
  els.countryName.textContent = country.name.common;
  els.capitalName.textContent = capInfo.city;
  els.countryFlag.src = country.flags?.png || country.flags?.svg || (country.cca2 ? `https://flagcdn.com/w320/${country.cca2.toLowerCase()}.png` : '');
  els.timezone.textContent = weather.timezone || '—';
  setLastUpdated();

  const cw = weather.current_weather;
  els.temp.textContent = `${cw?.temperature ?? '—'} °C`;
  els.wind.textContent = `${cw?.windspeed ?? '—'} m/s`;
  els.windDir.textContent = `${cw?.winddirection ?? '—'}°`;
  els.weatherDesc.textContent = WEATHER_CODE_MAP[cw?.weathercode ?? -1] || '—';
  updateWx3DEffectFromCode(cw?.weathercode, (weather.hourly?.precipitation || [])[0]);
}

function buildChart(city, weather) {
  const labels = weather.hourly.time.slice(0, 24).map(t => new Date(t).toLocaleTimeString(getLocale(), { hour: '2-digit' }));
  const temps = weather.hourly.temperature_2m.slice(0, 24);

  els.chartCity.textContent = city;

  if (chart) {
    chart.destroy();
  }

  chart = new Chart(els.tempChartCanvas, {
    type: 'line',
    data: {
      labels,
      datasets: [{
        label: '°C',
        data: temps,
        borderColor: '#0ea5e9',
        backgroundColor: 'rgba(14,165,233,0.15)',
        tension: 0.35,
        fill: true,
        pointRadius: 2,
      }],
    },
    options: {
      responsive: true,
      scales: {
        y: { beginAtZero: false, grid: { color: 'rgba(0,0,0,0.05)' } },
        x: { grid: { display: false } },
      },
      plugins: { legend: { display: false } },
    },
  });
}

async function loadForSelectedCountry() {
  try {
    const idx = parseInt(els.countrySelect.value, 10);
    const country = countries[idx];
    const capInfo = getCapitalCoords(country);
    if (!capInfo) return;
    // Populate city list for the selected country, defaulting to capital
    populateCities(country, capInfo);
    // Load weather for the currently selected city
    await loadForSelectedCity();
  } catch (err) {
    console.error(err);
  }
}

function startAutoRefresh() {
  const intervalSec = parseInt(els.refreshSelect.value, 10);
  if (refreshTimer) clearInterval(refreshTimer);
  refreshTimer = setInterval(() => {
    if (useLocation) {
      loadForMyLocation();
    } else {
      loadForSelectedCity();
    }
  }, intervalSec * 1000);
}

function initThemeToggle() {
  const root = document.documentElement;
  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  let dark = prefersDark;

  function apply() {
    const t = I18N[getLang()] || I18N.vi;
    if (dark) {
      root.classList.add('dark');
      els.themeToggle.textContent = `${t.theme}: ${t.dark}`;
    } else {
      root.classList.remove('dark');
      els.themeToggle.textContent = `${t.theme}: ${t.light}`;
    }
  }
  apply();
  els.themeToggle.addEventListener('click', () => { dark = !dark; apply(); });
}

async function bootstrap() {
  initI18n();
  initThemeToggle();
  initWx3D();
  await fetchCountries();
  ensureLocateBtn();
  initSos();
  await loadForSelectedCountry();
  startAutoRefresh();

  els.countrySelect.addEventListener('change', async () => {
    useLocation = false;
    await loadForSelectedCountry();
  });
  els.citySelect.addEventListener('change', async () => {
    useLocation = false;
    await loadForSelectedCity();
  });
  els.refreshSelect.addEventListener('change', () => {
    startAutoRefresh();
  });
}

bootstrap();



function populateCities(country, capInfo) {
  const list = CITIES_BY_COUNTRY[country.cca2] || [{ name: capInfo.city, lat: capInfo.lat, lon: capInfo.lon }];
  els.citySelect.innerHTML = list
    .map((c) => `<option data-lat="${c.lat}" data-lon="${c.lon}">${c.name}</option>`)
    .join('');
  els.citySelect.disabled = false;
}

async function loadForSelectedCity() {
  const idx = parseInt(els.countrySelect.value, 10);
  const country = countries[idx];
  const opt = els.citySelect.options[els.citySelect.selectedIndex];
  if (!opt) return;
  const city = opt.textContent;
  const lat = parseFloat(opt.getAttribute('data-lat'));
  const lon = parseFloat(opt.getAttribute('data-lon'));
  const weather = await fetchWeather(lat, lon);
  const capInfo = getCapitalCoords(country);
  updateSummary(country, capInfo, weather);
  buildChart(city, weather);
  buildRainChart(city, weather);
  buildHumidityChart(city, weather);
  // OpenWeather integrations
  const owmForecast = await fetchOwmForecast(lat, lon);
  if (owmForecast && owmForecast.list) {
    buildOwm3hChart(city, owmForecast);
    buildOwm5dChart(owmForecast);
  }
  const oneCall = await fetchOwmOneCall(lat, lon);
  if (oneCall) {
    renderOwmAlerts(oneCall);
  } else if (owmForecast && owmForecast.list) {
    renderOwmAlertsFromForecast(owmForecast);
  }
  // đảm bảo có hiển thị: nếu vẫn trống, dùng Open‑Meteo
  if (els.owmAlertsList && (!els.owmAlertsList.innerHTML || !els.owmAlertsList.innerHTML.trim())) {
    renderAlertsFromOpenMeteo(weather);
  }
}

function ensureLocateBtn() {
  if (!document.getElementById('locateBtn')) {
    const btn = document.createElement('button');
    btn.id = 'locateBtn';
    btn.type = 'button';
    btn.className = 'btn';
    btn.textContent = (I18N[getLang()] || I18N.vi).locate_btn;
    // insert after citySelect
    if (els.citySelect && els.citySelect.parentNode) {
      els.citySelect.parentNode.insertBefore(btn, els.citySelect.nextSibling);
    } else {
      document.body.appendChild(btn);
    }
  }
  els.locateBtn = document.getElementById('locateBtn');
  if (els.locateBtn && !els.locateBtn._bound) {
    els.locateBtn.addEventListener('click', async () => {
      useLocation = true;
      await loadForMyLocation();
      startAutoRefresh();
    });
    els.locateBtn._bound = true;
  }
}

async function loadForMyLocation() {
  const t = I18N[getLang()] || I18N.vi;
  if (!('geolocation' in navigator)) {
    console.warn('Geolocation not supported');
    useLocation = false;
    await loadForSelectedCity();
    return;
  }
  try {
    const pos = await new Promise((resolve, reject) => {
      navigator.geolocation.getCurrentPosition(resolve, reject, {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0,
      });
    });
    const lat = pos.coords.latitude;
    const lon = pos.coords.longitude;
    const weather = await fetchWeather(lat, lon);
    updateWx3DEffectFromCode(weather.current_weather?.weathercode, (weather.hourly?.precipitation || [])[0]);
    updateSummaryForLocation(weather);
    buildChart(t.my_location, weather);
    buildRainChart(t.my_location, weather);
    buildHumidityChart(t.my_location, weather);
    // OpenWeather integrations
    const owmForecast = await fetchOwmForecast(lat, lon);
  if (owmForecast && owmForecast.list) {
    buildOwm3hChart(t.my_location, owmForecast);
    buildOwm5dChart(owmForecast);
  }
  const oneCall = await fetchOwmOneCall(lat, lon);
  if (oneCall) {
    renderOwmAlerts(oneCall);
  } else if (owmForecast && owmForecast.list) {
    renderOwmAlertsFromForecast(owmForecast);
  }
  // đảm bảo có hiển thị: nếu vẫn trống, dùng Open‑Meteo
  if (els.owmAlertsList && (!els.owmAlertsList.innerHTML || !els.owmAlertsList.innerHTML.trim())) {
    renderAlertsFromOpenMeteo(weather);
  }
} catch (e) {
    console.warn('Geolocation failed', e);
    useLocation = false;
    await loadForSelectedCity();
  }
}

function buildRainChart(city, weather) {
  const t = getT();
  const labels = (weather.hourly?.time || []).slice(0, 24).map(ts => new Date(ts).toLocaleTimeString(getLocale(), { hour: '2-digit' }));
  const rains = (weather.hourly?.precipitation || []).slice(0, 24);
  const total = rains.reduce((a, b) => a + (typeof b === 'number' ? b : 0), 0);
  if (els.rainChartTitle) els.rainChartTitle.textContent = t.rain_chart_title;
  if (els.rainChartCity) els.rainChartCity.textContent = city || '—';
  if (els.rainChartTotal) els.rainChartTotal.textContent = `${t.rain_total_label}: ${total.toFixed(1)} ${t.rain_unit}`;
  if (rainChart) rainChart.destroy();
  rainChart = new Chart(els.rainChartCanvas, {
    type: 'bar',
    data: { labels, datasets: [{ label: t.rain_unit, data: rains, borderColor: '#22c55e', backgroundColor: 'rgba(34,197,94,0.35)' }] },
    options: { responsive: true, scales: { y: { beginAtZero: true, grid: { color: 'rgba(0,0,0,0.05)' } }, x: { grid: { display: false } } }, plugins: { legend: { display: false } } },
  });
}

function buildHumidityChart(city, weather) {
  const t = getT();
  const labels = (weather.hourly?.time || []).slice(0, 24).map(ts => new Date(ts).toLocaleTimeString(getLocale(), { hour: '2-digit' }));
  const hums = (weather.hourly?.relativehumidity_2m || []).slice(0, 24);
  if (els.humidityChartTitle) els.humidityChartTitle.textContent = t.humidity_chart_title;
  if (els.humidityChartCity) els.humidityChartCity.textContent = city || '—';
  if (humidityChart) humidityChart.destroy();
  humidityChart = new Chart(els.humidityChartCanvas, {
    type: 'line',
    data: { labels, datasets: [{ label: t.humidity_unit, data: hums, borderColor: '#a855f7', backgroundColor: 'rgba(168,85,247,0.15)', tension: 0.35, fill: true, pointRadius: 2 }] },
    options: { responsive: true, scales: { y: { beginAtZero: true, grid: { color: 'rgba(0,0,0,0.05)' } }, x: { grid: { display: false } } }, plugins: { legend: { display: false } } },
  });
}


async function loadForSelectedCountry() {
  try {
    const idx = parseInt(els.countrySelect.value, 10);
    const country = countries[idx];
    const capInfo = getCapitalCoords(country);
    if (!capInfo) return;
    // Populate city list for the selected country, defaulting to capital
    populateCities(country, capInfo);
    // Load weather for the currently selected city
    await loadForSelectedCity();
  } catch (err) {
    console.error(err);
  }
}

function startAutoRefresh() {
  const intervalSec = parseInt(els.refreshSelect.value, 10);
  if (refreshTimer) clearInterval(refreshTimer);
  refreshTimer = setInterval(() => {
    if (useLocation) {
      loadForMyLocation();
    } else {
      loadForSelectedCity();
    }
  }, intervalSec * 1000);
}

function initThemeToggle() {
  const root = document.documentElement;
  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  let dark = prefersDark;

  function apply() {
    const t = I18N[getLang()] || I18N.vi;
    if (dark) {
      root.classList.add('dark');
      els.themeToggle.textContent = `${t.theme}: ${t.dark}`;
    } else {
      root.classList.remove('dark');
      els.themeToggle.textContent = `${t.theme}: ${t.light}`;
    }
  }
  apply();
  els.themeToggle.addEventListener('click', () => { dark = !dark; apply(); });
}

async function bootstrap() {
  initI18n();
  initThemeToggle();
  await fetchCountries();
  ensureLocateBtn();
  await loadForSelectedCountry();
  startAutoRefresh();

  els.countrySelect.addEventListener('change', async () => {
    useLocation = false;
    await loadForSelectedCountry();
  });
  els.citySelect.addEventListener('change', async () => {
    useLocation = false;
    await loadForSelectedCity();
  });
  els.refreshSelect.addEventListener('change', () => {
    startAutoRefresh();
  });
}

bootstrap();



// Danh sách thành phố theo quốc gia (tạm thời: Việt Nam)
const CITIES_BY_COUNTRY = {
  VN: [
    { name: 'Hà Nội', lat: 21.0285, lon: 105.8542 },
    { name: 'TP. Hồ Chí Minh', lat: 10.8231, lon: 106.6297 },
    { name: 'Đà Nẵng', lat: 16.0544, lon: 108.2022 },
    { name: 'Hải Phòng', lat: 20.8449, lon: 106.6881 },
    { name: 'Cần Thơ', lat: 10.0452, lon: 105.7469 },
    { name: 'Nha Trang', lat: 12.2388, lon: 109.1967 },
    { name: 'Huế', lat: 16.4637, lon: 107.5909 },
  ],
};

function populateCities(country, capInfo) {
  const list = CITIES_BY_COUNTRY[country.cca2] || [{ name: capInfo.city, lat: capInfo.lat, lon: capInfo.lon }];
  els.citySelect.innerHTML = list
    .map((c) => `<option data-lat="${c.lat}" data-lon="${c.lon}">${c.name}</option>`)
    .join('');
  els.citySelect.disabled = false;
}

async function loadForSelectedCity() {
  const idx = parseInt(els.countrySelect.value, 10);
  const country = countries[idx];
  const opt = els.citySelect.options[els.citySelect.selectedIndex];
  if (!opt) return;
  const city = opt.textContent;
  const lat = parseFloat(opt.getAttribute('data-lat'));
  const lon = parseFloat(opt.getAttribute('data-lon'));
  const weather = await fetchWeather(lat, lon);
  const capInfo = getCapitalCoords(country);
  updateSummary(country, capInfo, weather);
  buildChart(city, weather);
  buildRainChart(city, weather);
  buildHumidityChart(city, weather);
  // OpenWeather integrations
  const owmForecast = await fetchOwmForecast(lat, lon);
  if (owmForecast && owmForecast.list) {
    buildOwm3hChart(city, owmForecast);
    buildOwm5dChart(owmForecast);
  }
  const oneCall = await fetchOwmOneCall(lat, lon);
  if (oneCall) {
    renderOwmAlerts(oneCall);
  } else if (owmForecast && owmForecast.list) {
    renderOwmAlertsFromForecast(owmForecast);
  }
  // đảm bảo có hiển thị: nếu vẫn trống, dùng Open‑Meteo
  if (els.owmAlertsList && (!els.owmAlertsList.innerHTML || !els.owmAlertsList.innerHTML.trim())) {
    renderAlertsFromOpenMeteo(weather);
  }
}

function ensureLocateBtn() {
  if (!document.getElementById('locateBtn')) {
    const btn = document.createElement('button');
    btn.id = 'locateBtn';
    btn.type = 'button';
    btn.className = 'btn';
    btn.textContent = (I18N[getLang()] || I18N.vi).locate_btn;
    // insert after citySelect
    if (els.citySelect && els.citySelect.parentNode) {
      els.citySelect.parentNode.insertBefore(btn, els.citySelect.nextSibling);
    } else {
      document.body.appendChild(btn);
    }
  }
  els.locateBtn = document.getElementById('locateBtn');
  if (els.locateBtn && !els.locateBtn._bound) {
    els.locateBtn.addEventListener('click', async () => {
      useLocation = true;
      await loadForMyLocation();
      startAutoRefresh();
    });
    els.locateBtn._bound = true;
  }
}

async function loadForMyLocation() {
  const t = I18N[getLang()] || I18N.vi;
  if (!('geolocation' in navigator)) {
    console.warn('Geolocation not supported');
    useLocation = false;
    await loadForSelectedCity();
    return;
  }
  try {
    const pos = await new Promise((resolve, reject) => {
      navigator.geolocation.getCurrentPosition(resolve, reject, {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0,
      });
    });
    const lat = pos.coords.latitude;
    const lon = pos.coords.longitude;
    const weather = await fetchWeather(lat, lon);
    updateSummaryForLocation(weather);
    buildChart(t.my_location, weather);
    buildRainChart(t.my_location, weather);
    buildHumidityChart(t.my_location, weather);
  } catch (e) {
    console.warn('Geolocation failed', e);
    useLocation = false;
    await loadForSelectedCity();
  }
}

function initSos() {
  function open() {
    els.sosModal.classList.remove('hidden');
    if (els.sosModalTitle) els.sosModalTitle.textContent = 'Hotline SOS toàn quốc (Việt Nam)';
    if (els.sosSelectLabel) els.sosSelectLabel.classList.add('hidden');
    if (els.sosCountrySelect) els.sosCountrySelect.classList.add('hidden');
  }
  function close() {
    els.sosModal.classList.add('hidden');
  }
  // bind events robustly
  els.sosBtn = document.getElementById('sosBtn');
  if (els.sosBtn && !els.sosBtn._bound) {
    els.sosBtn.addEventListener('click', open);
    els.sosBtn._bound = true;
  }
  if (els.sosBackdrop && !els.sosBackdrop._bound) {
    els.sosBackdrop.addEventListener('click', close);
    els.sosBackdrop._bound = true;
  }
  if (els.sosClose && !els.sosClose._bound) {
    els.sosClose.addEventListener('click', close);
    els.sosClose._bound = true;
  }
  // support Esc to close
  if (!document.body._sosEscBound) {
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') close();
    });
    document.body._sosEscBound = true;
  }
  renderSosList();
}

function renderSosList() {
  if (!els.sosList) return;
  const provinces = [
    'Hà Nội','Thành phố Hồ Chí Minh','Đà Nẵng','Hải Phòng','Cần Thơ','An Giang','Bà Rịa - Vũng Tàu','Bạc Liêu','Bắc Giang','Bắc Kạn','Bắc Ninh','Bến Tre','Bình Dương','Bình Định','Bình Phước','Bình Thuận','Cà Mau','Cao Bằng','Đắk Lắk','Đắk Nông','Điện Biên','Đồng Nai','Đồng Tháp','Gia Lai','Hà Giang','Hà Nam','Hà Tĩnh','Hải Dương','Hậu Giang','Hòa Bình','Hưng Yên','Khánh Hòa','Kiên Giang','Kon Tum','Lai Châu','Lạng Sơn','Lào Cai','Lâm Đồng','Long An','Nam Định','Nghệ An','Ninh Bình','Ninh Thuận','Phú Thọ','Phú Yên','Quảng Bình','Quảng Nam','Quảng Ngãi','Quảng Ninh','Quảng Trị','Sóc Trăng','Sơn La','Tây Ninh','Thái Bình','Thái Nguyên','Thanh Hóa','Thừa Thiên Huế','Tiền Giang','Trà Vinh','Tuyên Quang','Vĩnh Long','Vĩnh Phúc','Yên Bái'
  ];
  const numberLinks = (n) => `<a href="tel:${n}" class="px-2 py-1 rounded-md border border-red-300 text-red-700 dark:text-red-300 hover:bg-red-100 dark:border-red-600">${n}</a>`;
  const html = provinces.map(name => `
    <li class="rounded-lg border border-red-200 dark:border-red-700 bg-red-50/80 dark:bg-red-900/20 p-3">
      <div class="flex items-center justify-between gap-3">
        <span class="text-sm font-medium text-gray-800 dark:text-gray-200">${name}</span>
        <div class="flex items-center gap-2">
          ${numberLinks('112')}
          ${numberLinks('113')}
          ${numberLinks('114')}
          ${numberLinks('115')}
        </div>
      </div>
    </li>
  `).join('');
  els.sosList.innerHTML = html;
}

// ==== Three.js Weather Effects ====
let WX3D = { scene: null, camera: null, renderer: null, ambient: null, current: 'none', container: null, drops: null, sun: null, flashTimer: 0 };

function initWx3D() {
  try {
    if (!els.wxEffectContainer || !window.THREE) return;
    WX3D.container = els.wxEffectContainer;
    WX3D.scene = new THREE.Scene();
    WX3D.camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
    WX3D.camera.position.set(0, 0, 8);
    WX3D.renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    WX3D.renderer.setSize(window.innerWidth, window.innerHeight);
    WX3D.renderer.setPixelRatio(window.devicePixelRatio || 1);
    WX3D.container.innerHTML = '';
    WX3D.container.appendChild(WX3D.renderer.domElement);
    // đảm bảo canvas phủ toàn màn hình và không chặn thao tác
    const cv = WX3D.renderer.domElement;
    cv.style.position = 'absolute';
    cv.style.inset = '0';
    cv.style.pointerEvents = 'none';
    cv.style.opacity = '0.7';
    WX3D.ambient = new THREE.AmbientLight(0xffffff, 0.6);
    WX3D.scene.add(WX3D.ambient);
    window.addEventListener('resize', () => {
      if (!WX3D.renderer) return;
      WX3D.camera.aspect = window.innerWidth / window.innerHeight;
      WX3D.camera.updateProjectionMatrix();
      WX3D.renderer.setSize(window.innerWidth, window.innerHeight);
    });
    WX3D.renderer.setAnimationLoop(() => {
      updateWx3D();
      WX3D.renderer.render(WX3D.scene, WX3D.camera);
    });
  } catch (e) {
    console.warn('initWx3D error', e);
  }
}

function clearWx3D() {
  if (!WX3D.scene) return;
  ['drops', 'sun'].forEach(k => {
    const obj = WX3D[k];
    if (obj) {
      WX3D.scene.remove(obj);
      if (obj.geometry) obj.geometry.dispose();
      if (obj.material) obj.material.dispose();
      WX3D[k] = null;
    }
  });
}

function createRain(count, speedY) {
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    positions[i*3+0] = (Math.random() - 0.5) * 20;
    positions[i*3+1] = Math.random() * 15;
    positions[i*3+2] = (Math.random() - 0.5) * 5;
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const material = new THREE.PointsMaterial({ color: 0x99ccff, size: 1.0, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending });
  const points = new THREE.Points(geometry, material);
  points.userData.speedY = speedY;
  return points;
}

function createSun() {
  const geo = new THREE.SphereGeometry(2.5, 32, 32);
  const mat = new THREE.MeshBasicMaterial({ color: 0xffd166 });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.set(0, 2, -5);
  return mesh;
}

function setWxEffect(type) {
  if (!WX3D.renderer) return;
  if (WX3D.current === type) return;
  WX3D.current = type || 'none';
  WX3D.flashTimer = 0;
  clearWx3D();
  if (type === 'sunny') {
    WX3D.sun = createSun();
    WX3D.scene.add(WX3D.sun);
    WX3D.ambient.intensity = 0.8;
  } else if (type === 'rain') {
    WX3D.drops = createRain(1500, 0.15);
    WX3D.scene.add(WX3D.drops);
    WX3D.ambient.intensity = 0.55;
  } else if (type === 'heavy_rain') {
    WX3D.drops = createRain(3500, 0.35);
    WX3D.scene.add(WX3D.drops);
    WX3D.ambient.intensity = 0.5;
  } else if (type === 'storm') {
    WX3D.drops = createRain(3000, 0.3);
    WX3D.scene.add(WX3D.drops);
    WX3D.ambient.intensity = 0.45;
  } else {
    WX3D.ambient.intensity = 0.6;
  }
}

function updateWx3D() {
  if (!WX3D.scene) return;
  // Animate rain
  if (WX3D.drops) {
    const attr = WX3D.drops.geometry.getAttribute('position');
    const arr = attr.array;
    const speedY = WX3D.drops.userData.speedY;
    for (let i = 1; i < arr.length; i += 3) {
      arr[i] -= speedY;
      if (arr[i] < -5) arr[i] = 10;
    }
    attr.needsUpdate = true;
  }
  // Animate sun
  if (WX3D.sun) {
    WX3D.sun.rotation.y += 0.0025;
  }
  // Lightning flashes for storm
  if (WX3D.current === 'storm' && WX3D.renderer) {
    WX3D.flashTimer += 0.016;
    if (WX3D.flashTimer > 3 + Math.random()*2) {
      WX3D.ambient.intensity = 1.2;
      setTimeout(() => { WX3D.ambient.intensity = 0.45; }, 120);
      WX3D.flashTimer = 0;
    }
  }
}

function updateWx3DEffectFromCode(code, precipNow) {
  let type = 'none';
  if (code === 0 || code === 1 || code === 2) type = 'sunny';
  else if (code === 3) type = 'rain'; // overcast -> nhẹ (có thể mưa)
  else if ([51,53,55,56,57,61,63,80,81].includes(code)) type = 'rain';
  else if (code === 65 || code === 82 || (typeof precipNow === 'number' && precipNow >= 8)) type = 'heavy_rain';
  else if (code >= 95 && code <= 99) type = 'storm';
  setWxEffect(type);
}