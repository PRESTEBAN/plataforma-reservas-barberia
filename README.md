# BARBERÍA TAURUS — Plataforma Web para Gestión de Servicios y Reservas

Proyecto Integrador · Programación y Plataformas Web · Universidad Politécnica Salesiana

## Identificación de la entrega

| Campo | Dato |
|---|---|
| Proyecto | Plataforma Web para Gestión de Servicios y Reservas |
| Contexto elegido | Barbería (nombre comercial: Barbería Taurus). El recurso reservable es el barbero |
| Fase | **Fase I: aplicación web con Angular y Firebase** |
| Repositorio | https://github.com/PRESTEBAN/plataforma-reservas-barberia |
| Etiqueta evaluable | `fase-1` |
| URL publicada | https://barberia-reservas-web.web.app |

La versión desplegada corresponde a la etiqueta `fase-1`.

## Integrantes

| Integrante | Usuario de GitHub | Aportes principales |
|---|---|---|
| Esteban Pesantez | PRESTEBAN | Firebase (Authentication, Firestore, reglas de seguridad), servicios Angular, guards y panel de administración |
| Edison Muy | michael200505 | Prototipo HTML/CSS/JS, interfaz Angular, formularios y validaciones, páginas de cliente |

Los aportes individuales pueden verificarse con `git log`.

## Versiones

Angular 21.2 · TypeScript 5.9 · Firebase JS SDK 13 · Node.js 22 · npm 11 · Vitest 4 · Bootstrap 5.3.3 y Bootstrap Icons 1.11.3 (por CDN, requiere internet).

## Instalación y ejecución

```bash
npm install
cp src/environments/firebase.config.example.ts src/environments/firebase.config.ts   # completar con los datos del proyecto Firebase
npm start          # http://localhost:4200
npm run build      # compilación de producción en dist/
npm test           # pruebas unitarias
```

En Windows (CMD) el segundo paso es:
`copy src\environments\firebase.config.example.ts src\environments\firebase.config.ts`

`firebase.config.ts` **no se sube a Git** (está en `.gitignore`). Se entrega `firebase.config.example.ts` como configuración de ejemplo. Las credenciales de prueba y la configuración para el docente se entregan por el canal privado de AVAC.

## Configuración de Firebase

1. Crear el proyecto en Firebase, registrar una app web y copiar su configuración en `src/environments/firebase.config.ts`.
2. **Authentication** → activar el proveedor *Correo y contraseña*.
3. **Cloud Firestore** → crear la base de datos y publicar las reglas del archivo `firestore.rules`:
   `npx firebase-tools deploy --only firestore:rules`
4. **Datos de prueba.** El proyecto de Firebase entregado al docente ya tiene los servicios y barberos reales de la barbería; las cuentas de cliente y administrador son de prueba. Con un proyecto nuevo se crean desde el panel de administración o desde la consola de Firestore con esta estructura:
   - `servicios/<id>`: `nombre`, `descripcion`, `duracionMinutos` (número), `precio` (número), `activo` (booleano).
   - `barberos/<id>`: `nombre`, `activo` (booleano), `horario` = `{ dias: [1,2,3,4,5,6], inicio: "09:00", fin: "19:00" }` (días de 0 = domingo a 6 = sábado) y, opcionalmente, `serviciosIds` (lista de servicios que realiza; si falta, realiza todos).

## Procedimiento de acceso y asignación controlada de roles

- El registro público (`/registro`) **siempre crea clientes**.
- La cuenta de **administrador** se crea con este procedimiento controlado:
  1. En Authentication → *Add user*, crear el correo y la contraseña del administrador y copiar su **UID**.
  2. En Firestore, crear el documento `usuarios/<UID>` con los campos `nombre` (texto), `email` (texto) y `rol` = `admin`.
  3. Las reglas impiden que un usuario se asigne `admin` por sí mismo.
- Las cuentas de demostración (cliente y administrador) se entregan por el canal privado de AVAC, nunca en el repositorio.

## Publicación (Firebase Hosting)

```bash
npm run build
npx firebase-tools login
npx firebase-tools use barberia-reservas-web
npx firebase-tools deploy --only hosting,firestore:rules
```

`firebase.json` reescribe todas las rutas a `index.html`, por lo que recargar `/mis-reservas` o abrir una ruta directa funciona.

## Estructura

```
src/app/
  services/
    firebase.ts            Inicializa Firebase (app, auth, db)
    models.ts              Tipos: Usuario, Servicio, Barbero, Reserva, HorarioAtencion
    auth.service.ts        Registro, inicio y cierre de sesión, rol
    servicio.service.ts    Servicios y barberos en Firestore
    reserva.service.ts     Reservas, cancelación, atención, horarios libres y tiempo real
    horarios.ts            Funciones puras: regla de disponibilidad y zona horaria
  guards/auth.guard.ts     sesionGuard y adminGuard (solo orientan la navegación)
  components/              navbar y confirm-dialog
  pages/                   servicios-catalogo, crear-reserva, mis-reservas,
                           admin-dashboard, login, registro, nosotros
src/environments/          firebase.config.example.ts (la real no se versiona)
prototipo-inicial/         Primera interfaz en HTML, CSS y JavaScript (index.html, styles.css, main.js)
firestore.rules            Reglas de seguridad de Cloud Firestore
firebase.json              Configuración de Hosting y reglas
```

Los componentes acceden a Firebase únicamente mediante los servicios Angular, para poder sustituirlos en la Fase II.

## Zona horaria

El negocio opera en **America/Guayaquil (UTC−5, sin horario de verano)**. Interfaz, validaciones y persistencia usan esa zona sin importar la del navegador. En Firestore, `inicio` y `fin` se guardan como milisegundos UTC y `fecha` como texto `AAAA-MM-DD` de Guayaquil.

## Documentación, evidencias y declaración de IA

El diseño (contexto, requisitos, roles, flujo de reserva, mapa de navegación, bocetos y modelo de datos), la evolución del prototipo a Angular, las evidencias (capturas y revisión de usabilidad con mejoras), las pruebas de la demostración, los aportes del equipo y la **declaración de uso de IA** están en el **Informe de la Fase I** entregado en AVAC.

## Recursos y fuentes reutilizados

Angular, Firebase JS SDK, Bootstrap 5.3.3 y Bootstrap Icons 1.11.3 (CDN), mapa incrustado de Google Maps en la página *Nosotros* e imágenes de los servicios en `src/assets` (obtenidas de Unsplash, https://unsplash.com/, con licencia de uso libre).

## Limitaciones conocidas

- El solapamiento de horarios se valida en el cliente (Angular) con los datos de Firestore; las reglas de seguridad no lo verifican. La protección ante solicitudes simultáneas se exige en la Fase II.
- Las reglas de Firestore no validan el contenido de `horariosOcupados`; es una simplificación de la Fase I.
- La cancelación hasta antes de la hora de inicio de la cita se valida en la aplicación; las reglas de Firestore solo comprueban que la reserva sea del cliente y esté CONFIRMADA.
- Zona horaria con desfase fijo de −05:00 (Ecuador continental); no cubre Galápagos (UTC−6).
- Bootstrap se carga por CDN: sin internet la interfaz se ve sin estilos.
- El filtro por texto del prototipo no se migró al catálogo de Angular.