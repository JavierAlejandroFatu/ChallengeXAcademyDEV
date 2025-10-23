# ChallengeXAcademyDEV

API desarrollada con **Node.js**, **Express** y **Sequelize** para la gestión y consulta de jugadores del dataset FIFA.

---
## Ejecutar aplicación
Para ejecutar la aplicacion siga los siguientes pasos:

1. **Inicie la base de datos utilizando Docker Compose**
    
   ```bash
   docker compose up -d db
   
2. **Inicie el backend**
   
   ```bash
   cd backend/src
   node app.js
   
  El backend se ejecuta en el puerto 8080
  
3. **Abra una nueva terminal e inicie el frontend**

   ```bash
   cd ../../frontend
   ng serve
   
  El frontend se ejecuta en http://localhost:4200.

Asegurese de tener Node.js, Angular CLI y Docker instalados.
---

## Configuración técnica

- **Base de datos:** MySQL  
- **ORM:** Sequelize  
- **Estructura:** arquitectura por capas (`routes`, `services`, `providers`, `models`)  
- **Servidor:** Express.js corriendo en el puerto `8080`  

---

## Decisiones técnicas y funcionales

### Backend
- Se configuró la base de datos **MySQL** y la conexión mediante Sequelize.  
- Se creó el endpoint `/players` con los filtros:
  - `long_name`
  - `club_name`
  - `player_positions`
  - `fifa_version`
- Se definió el modelo `Player` con los campos más relevantes del dataset.  
- Se manejan las consultas con Sequelize y se devuelven los resultados en formato JSON.

#### Endpoints disponibles

| Método | Ruta | Descripción |
|:-------|:------|:-------------|
| **GET** | `/players?queryParams` | Devuelve un listado de jugadores con posibilidad de filtrar por `long_name`, `club_name`, `player_positions` o `fifa_version`. |
| **GET** | `/players/:id` | Devuelve los datos de un jugador específico por su ID, incluyendo sus estadísticas y skills. |
| **PUT** | `/players/:id` | Permite editar la información de un jugador (nombre, posición, club, nacionalidad y skills). |
|**Post** | `/players/:id` | Permite crear un jugador|
| **GET** | `/players/export/csv` | Exporta listado de jugadores filtrado en formato CSV |
| **POST** | `/users/register` | Registra un nuevo usuario | 
| **POST** | `/users/login` | Inicia sesión y devuelve token JWT | 
| **GET** | `/players/proxy-image` | Proxy para imágenes de jugadores | 
 
---

## Frontend
- Se creó una **Landing Page** con un diseño simple y funcional, que introduce la aplicación y permite iniciar sesión.  
- Se implementó un **header** con navegación principal:
  - `[Home]`: botón que redirige a la página principal (Landing Page).  
  - `[Jugadores]`: redirige al listado `/players`.  
  - `[Estadísticas]`: redirige a `/stats`.  
  - `[Crear jugador]`: redirige a `/create`.
  - `[Editar Jugador]`: redirige a `/edit`.
- Se desarrollaron los componentes Login y Sign Up con Reactive Forms.
- Los formularios envían las credenciales al backend mediante el servicio UserServices.
- El token devuelto se guarda en localStorage y se utiliza para acceder a /players.
- Si el token no existe o es inválido, el frontend bloquea la visualización de los jugadores.

### Exportación CSV

#### Características de la Exportación

- **Formato estándar** CSV compatible con Excel, Google Sheets, etc.
- **Filtros aplicados** igual que en el listado visual
- **Timestamp en nombre** para evitar sobrescritura
- **Descarga automática** en el navegador
- **Datos completos** con todas las estadísticas

#### Campos Incluidos en el CSV

| Campo | Descripción | Ejemplo |
|-------|-------------|---------|
| `long_name` | Nombre completo del jugador | "Lionel Andrés Messi Cuccittini" |
| `player_positions` | Posiciones que puede jugar | "CF" |
| `club_name` | Club actual | "FC Barcelona" |
| `nationality_name` | Nacionalidad | "Argentina" |
| `overall` | Puntuación general | 93 |
| `potential` | Potencial máximo | 95 |
| `age` | Edad del jugador | 27 |
| `skill_dribbling` | Habilidad de regate | 96 |
| `skill_curve` | Habilidad de curvas | 89 |
| `skill_fk_accuracy` | Precisión en tiros libres | 90 |
| `skill_long_passing` | Pases largos | 76 |
| `skill_ball_control` | Control del balón | 96 |
| `skill_moves` | Estrellas de habilidades | 4 |


#### Estadisticas
En la ruta `/stats`
- Se utiliza Chart.js para graficar un radar chart con las habilidades principales del jugador:
  - `Dribbling`
  - `Curve`
  - `FK Accuracy`
  - `Long Passing`
  - `Ball Control`
  - `Moves`
- El gráfico se actualiza dinámicamente al seleccionar un jugador mediante su ID, mostrando tanto el radar chart como la información textual (nombre, club, país).
- Se implementó un formulario reactivo para ingresar el ID del jugador y obtener las estadísticas.
- Se utilizó `ChangeDetectorRef` de Angular para forzar la detección de cambios y asegurar que el radar chart y la información del jugador se actualicen correctamente al primer click.

#### Creación de jugadores
En la ruta `/create`
- Permite crear un nuevo jugador en la base de datos.
- El formulario del frontend envía los datos al backend usando el servicio `PlayersServices.createPlayer`.
- Campos principales

| Campo | Descripción | Obligatorio |
|-------|------------|-------------|
| `long_name` | Nombre completo del jugador | Sí |
| `player_positions` | Posición(es) del jugador | Sí |
| `club_name` | Club del jugador | No |
| `nationality_name` | Nacionalidad del jugador | No |
| `overall` | Overall del jugador | Sí |
| `potential` | Potencial del jugador | Sí |
| `age` | Edad del jugador | Sí |
| `height_cm` | Altura en centímetros | No |
| `weight_kg` | Peso en kilogramos | No |
| `skill_dribbling` | Habilidad dribbling | No |
| `skill_curve` | Habilidad curve | No |
| `skill_fk_accuracy` | Habilidad free kick accuracy | No |
| `skill_long_passing` | Habilidad long passing | No |
| `skill_ball_control` | Habilidad ball control | No |
| `skill_moves` | Habilidad skill moves | No |

#### Edición de jugadores
En la ruta `/edit`
- Envia los datos al backend usando el servicio `PlayersServices.updatePlayer.
- El formulario precarga los datos del jugador seleccionado y permite editar:
  - Nombre (`long_name`)
  - Posición (`player_positions`).
  - Club (`club_name`).
  - Nacionalidad (`nationality_name`).
  - Overall y Skills (`overall`, `skill_dribbling`, `skill_curve`, `skill_fk_accuracy`, `skill_long_passing`, `skill_ball_control`, `skill_moves`).
- Al enviar el formulario se hace un PUT al backend para actualizar la información del jugador.
  
---
### Autenticación y Seguridad (JWT + Passport)

- Se implementó autenticación basada en JWT (JSON Web Token) para proteger los endpoints del backend.
- Solo los usuarios autenticados pueden acceder a los recursos como /players.
- Se creó el modelo User con los campos:
  - `[id]`
  - `[username]`
  - `[password` (encriptada con bcrypt)
- Se añadió la capa completa de autenticación en el backend:
  - `[userProvider]`: manejo de consultas a la tabla users.
  - `[userService]`: lógica de registro, login y validación de token.
  - `[userRoute]`: define las rutas /users/register y /users/login.
  - `[userMiddleware]`: valida el token JWT en cada petición protegida.
  - `[passport.js`: configuración base para estrategias de autenticación.

#### Flujo de autenticación
1. El usuario se registra enviando username y password a /users/register.
2. La contraseña se encripta con bcrypt antes de guardarse en MySQL.
3. Al iniciar sesión (/users/login), se valida la contraseña y se genera un JWT con duración de 1 hora.
4. El frontend almacena el token en localStorage y lo envía en el header Authorization al consultar /players.

#### Middleware authenticateToken
- Intercepta todas las solicitudes al backend que requieren autenticación.
- Verifica el token enviado por el cliente y, si es válido, permite continuar con la ejecución del endpoint.
---
## Pruebas de la API (Postman)

Se puede probar la API utilizando Postman.

1. **Importar la colección**:

   - La colección de Postman se encuentra incluida en el repositorio en:  
     ```
     /docs/ChallengeXAcademy.postman_collection.json
     ```
   - Importar este archivo en Postman.

2. **Realizar solicitudes**:

   - Levantar el backend y la base de datos como se indicó anteriormente.
   - Utilizar la colección importada para probar todos los endpoints disponibles:
     - `/players`  
     - `/players/:id`  
     - `/players/export/csv`  
     - `/users/register`  
     - `/users/login`  
     - `/players/proxy-image`  

3. **Autorización con JWT**:

   - Para rutas protegidas, establecer el header `Authorization` como `Bearer <tu_token>` usando el token devuelto desde `/users/login`.
---

## Imágenes de la aplicación

A continuación se muestran capturas de las principales secciones de la aplicación en funcionamiento:

### Landing Page
![Landing Page](docs/screenshots/LandingPage.png)

### Listado de Jugadores
![Jugadores](docs/screenshots/Jugadores.png)

### Estadísticas
![Estadísticas](docs/screenshots/Estadisticas.png)

### Crear Jugador
![Crear Jugador](docs/screenshots/CrearJugador.png)

### Jugador Creado
![Jugador Creado](docs/screenshots/JugadorCreado.png)

### Estadísticas del Jugador Creado
![Estadísticas del Jugador Creado](docs/screenshots/EstadisticasCreado.png)

### Mi Jugador
![Mi Jugador](docs/screenshots/MiJugador.png)

---


