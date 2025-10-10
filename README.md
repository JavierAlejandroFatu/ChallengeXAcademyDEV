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

- Se configuró la base de datos **MySQL** y la conexión mediante Sequelize.  
- Se creó el endpoint `/players` con los filtros:
  - `long_name`
  - `club_name`
  - `player_positions`
  - `fifa_version`
- Se definió el modelo `Player` con los campos más relevantes del dataset.  
- Se manejan las consultas con Sequelize y se devuelven los resultados en formato JSON.   

---
