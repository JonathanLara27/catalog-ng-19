# 🛒 catalog-ng-19 – Angular SPA for Product Management

**catalog-ng-19** es una aplicación web construida con **Angular 19+** que permite visualizar, crear y gestionar un catálogo de productos.  
Está diseñada como una **prueba técnica modular**, con enfoque en **buenas prácticas de arquitectura**, **UI/UX** y **reactividad**.

---

## 🚀 Características

- 📦 Listado de productos con búsqueda y filtro por estado (`active` / `inactive`)
- 📝 Formulario de creación con validaciones básicas
- 🔍 Vista detallada por ruta dinámica (`/product/:id`)
- ⏳ Estados de carga y vacíos
- ✅ Test unitario simple para el servicio de productos
- 🧠 Arquitectura modular con componentes *standalone* y *Signals*

---

## 🧱 Stack tecnológico

- **Angular 19+** con *Standalone Components* y *Signals*
- **Angular Material** para la interfaz de usuario
- **JSON Server** como backend simulado
- **RxJS / Signals** para manejo reactivo de datos
- **LESS** para estilos modulares y escalables

---

## 📁 Estructura del proyecto

```
src/
├── app/
│   ├── core/               # Servicios globales, interceptores
│   ├── shared/             # Componentes reutilizables, interfaces
│   └── features/
│       ├── catalog/        # Listado y creación de productos
│       └── product-detail/ # Vista individual
└── mock/
    └── server.js           # Configuración de JSON Server
```

---

## 🧪 Datos de ejemplo

```json
{
  "products": [
    {
      "id": "1",
      "name": "Taza Cerámica",
      "sku": "TAZ-001",
      "price": 9.99,
      "stock": 50,
      "status": "active"
    },
    {
      "id": "2",
      "name": "Camisa Negra",
      "sku": "CAM-NEG-002",
      "price": 19.99,
      "stock": 15,
      "status": "active"
    }
  ]
}
```

---

## ⚙️ Scripts disponibles

```json
"scripts": {
  "start": "ng serve",
  "mock-api": "node mock/server.js",
  "test": "ng test"
}
```

### Ejecución rápida

```bash
npm install
npm run mock-api
npm run start
```

---

## 📡 API simulada

- **Base URL:** `http://localhost:3000/products`
- **Métodos soportados:** `GET`, `POST`, `PUT`, `DELETE`

---

## 🧩 Testing

Ejecutar pruebas unitarias con:

```bash
npm run test
```

---

## 🧔 Autor

**Jonathan Lara**  
📧 [jonathanlara.dev@gmail.com](mailto:jonathanlara.dev@gmail.com)  
🌐 [github.com/JonathanLara27](https://github.com/JonathanLara27)
