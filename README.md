# 🍔 Food Truck Manager – Sistema Integral

Plataforma web de **Gestión Operativa y Administrativa para Food Truck**, desarrollada en HTML, CSS y JavaScript vanilla sin dependencias externas.

## 📋 Descripción del Proyecto

El sistema permite administrar el flujo completo de atención, cocina, inventario y administración mediante una interfaz dividida por roles:

- **Cajero (`Atención`):** Toma de pedidos desde el menú estándar (Hamburguesas y Bebidas, Aguas y Jugos), personalización de productos, aplicación de descuentos y seguimiento de órdenes activas y listas para entrega.
- **Operario (`Cocina / Stock`):** Visualización de comandas priorizadas, consulta de recetario y control de inventario.
- **Administrador (`Gestión`):** Administración del menú, recetas asociadas a insumos reales (con unidad de compra, rendimiento por porción y precio extra), alertas de bajo stock y reportes.
- **Administrador de Sistema (`Seguridad`):** Gestión de usuarios, roles y respaldo de órdenes.

## 🗂️ Estructura del Proyecto

- `index.html` — Estructura principal, pantalla de selección de rol y vistas de la aplicación.
- `styles.css` — Estilos de la interfaz, tarjetas, layout POS y vistas por rol.
- `app.js` — Estado inicial de prueba (insumos, productos, recetas) y lógica de la aplicación.

## 🚀 Cómo Ejecutar

1. Clona el repositorio:
   ```bash
   git clone https://github.com/Chito0o/FoodTruck.git
   ```
2. Abre el archivo `index.html` directamente en tu navegador web.

---

## 📦 Registro de Subidas

### Cuarta Subida (Historial de Conteos Físicos, Filtros en Reportes y Contraseñas de Usuarios)
- **Fecha:** 2026-12-10
- **Repositorio:** `https://github.com/Chito0o/FoodTruck.git`
- **Rama:** `develop`
- **Archivos modificados:**
  - `index.html`
  - `styles.css`
  - `app.js`
  - `README.md`
- **Resumen:**
  - **Inventario / Operario (RF07):** Se añadió la bitácora **Historial de Conteos Físicos Realizados** con registro automático al cuadrar stock y filtro por insumo.
  - **Reportes / Administrador (RF10 / HU10 / RF11):** Se incorporó filtro de rango de fechas (`Desde` / `Hasta` y botón `Limpiar`) con resumen de período en el **Reporte de Productos Vendidos**, y la columna `Producto` en el **Reporte de Modificaciones Solicitadas**.
  - **Usuarios y Seguridad (SysAdmin / Login):** Se agregó gestión de **Contraseña / PIN** al crear o editar usuarios (con columna enmascarada en la tabla) y validación estricta de usuario registrado y contraseña en el inicio de sesión.

### Tercera Subida (Edición/Anulación de Órdenes y Edición de Usuarios)
- **Fecha:** 2026-12-08
- **Repositorio:** `https://github.com/Chito0o/FoodTruck.git`
- **Ramas:** `develop`, `main`
- **Commit:** `9996695` — `feat: add order edit/cancel in cashier and user editing in sysadmin`
- **Archivos modificados:**
  - `index.html`
  - `styles.css`
  - `app.js`
- **Resumen:** Incorporación de edición y anulación de órdenes activas antes de su entrega en la vista de Cajero, y edición de usuarios existentes en la vista de Administrador de Sistema (3 archivos, 342 inserciones y 42 eliminaciones).

### Segunda Subida (Login Híbrido)
- **Fecha:** 2026-12-07
- **Repositorio:** `https://github.com/Chito0o/FoodTruck.git`
- **Ramas:** `develop`, `main`
- **Commit:** `903657b` — `feat: add hybrid login with credential form and quick role access`
- **Archivos modificados:**
  - `index.html`
  - `styles.css`
  - `app.js`
- **Resumen:** Implementación de inicio de sesión híbrido con formulario de credenciales y acceso rápido por rol (3 archivos, 125 inserciones y 8 eliminaciones).

### Primera Subida (v1.0 - Commit Inicial)
- **Fecha:** 2026-12-07
- **Repositorio:** `https://github.com/Chito0o/FoodTruck.git`
- **Rama:** `main`
- **Commit:** `490faa4` — `Initial commit`
- **Archivos subidos:**
  - `index.html`
  - `styles.css`
  - `app.js`
- **Resumen:** Inicialización del repositorio local, configuración del remoto `origin` y primera publicación del código base de la plataforma (3 archivos, 2.654 líneas).
