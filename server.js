require('dotenv').config();
const express = require('express');

const app = express();
app.use(express.json());
app.use(express.static('public'));

const {
  VOXIMPLANT_ACCOUNT_NAME,
  VOXIMPLANT_APPLICATION_NAME,
  VOXIMPLANT_USER,
  VOXIMPLANT_USER_PASSWORD,
  PORT = 3002,
} = process.env;

if (!VOXIMPLANT_ACCOUNT_NAME || !VOXIMPLANT_APPLICATION_NAME || !VOXIMPLANT_USER || !VOXIMPLANT_USER_PASSWORD) {
  console.error('Заполните .env (см. .env.example) перед запуском.');
  process.exit(1);
}

// Браузер логинится в Voximplant Web SDK напрямую (one-time-key flow),
// поэтому серверу достаточно сообщить, под каким логином это делать.
// Пароль выдаётся клиенту только для демонстрации — см. предупреждение в README:
// в проде замените на собственную систему входа сотрудников (SSO/JWT),
// которая на бэкенде обменивает сессию сотрудника на доступ к Voximplant.
app.get('/api/login-info', (req, res) => {
  res.json({
    fullUsername: `${VOXIMPLANT_USER}@${VOXIMPLANT_APPLICATION_NAME}.${VOXIMPLANT_ACCOUNT_NAME}.voximplant.com`,
    password: VOXIMPLANT_USER_PASSWORD,
  });
});

app.listen(PORT, () => {
  console.log(`Сервер запущен на порту ${PORT}`);
  console.log('Не забудьте загрузить voxengine/call_scenario.js в ваше приложение Voximplant (Scenarios) и привязать к правилу (Rules) с паттерном вызова.');
});
