# Playwright Network Mocking & UI Resilience Suite

[![Playwright Network Mocking CI](https://github.com/PinoJoel/playwright-network-mocking/actions/workflows/mocking-ci.yml/badge.svg)](https://github.com/PinoJoel/playwright-network-mocking/actions/workflows/mocking-ci.yml)
![Playwright](https://img.shields.io/badge/Playwright-2EAD33?style=flat-square&logo=playwright&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![CI/CD](https://img.shields.io/badge/GitHub%20Actions-2088FF?style=flat-square&logo=github-actions&logoColor=white)

Suite de pruebas de **resiliencia de UI e intercepción de red** con **Playwright (`page.route`)**, validando cómo responde un dashboard financiero ante respuestas exitosas, errores `HTTP 500`, alta latencia y estados vacíos sin depender de un backend real.

---

## 🎯 Cobertura de Pruebas

| ID | Escenario | Tipo | Validación Principal |
| :--- | :--- | :--- | :--- |
| **MOCK-01** | Respuesta `200 OK` con cuentas mockeadas | Happy Path | Renderizado exacto de cuentas y saldos en UI |
| **MOCK-02** | Error de servidor `HTTP 500` | Resiliencia / Negativo | Visualización de alerta de error amigable (`role="alert"`) |
| **MOCK-03** | Alta latencia de red (`900ms`) | UX / Performance | Aparición del indicador de carga y resolución limpia |
| **MOCK-04** | Respuesta vacía (`[]`) | Edge Case | Visualización de estado vacío sin romper la interfaz |

---

## 🗂️ Arquitectura del Proyecto

```text
playwright-network-mocking/
├── .github/workflows/
│   └── mocking-ci.yml        # Pipeline CI/CD en GitHub Actions + reporte HTML
├── app/
│   └── dashboard.html        # Dashboard financiero autocontenido bajo prueba
├── tests/
│   └── resilience.spec.js    # Suite de intercepción de red (MOCK-01 a MOCK-04)
├── playwright.config.js
└── package.json
```

---

## 🚀 Cómo ejecutar localmente

```bash
git clone https://github.com/PinoJoel/playwright-network-mocking.git
cd playwright-network-mocking
npm install
npx playwright install chromium
npm test
npm run report
```

---

👨‍💻 **Autor:** [Joel Pino](https://www.linkedin.com/in/pinojoe/) — QA Automation Engineer & SDET
