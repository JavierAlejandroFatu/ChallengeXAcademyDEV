# ChallengeXAcademyDEV

API desarrollada con **Node.js**, **Express** y **Sequelize** para la gestión y consulta de jugadores del dataset FIFA.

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

---

### Frontend
- Se creó una **Landing Page** con un diseño simple y funcional, que introduce la aplicación y permite iniciar sesión.  
- Se implementó un **header** con navegación principal:
  - `[Home]`: botón que redirigirá a la página principal (Landing Page).  
  - `[Jugadores]`: opción planificada para el listado `/players`.  
  - `[Estadísticas]`: opción planificada para `/stats` (visualización de datos y gráficos).  
  - `[Crear jugador]`: opción planificada para `/create-player`.
---
