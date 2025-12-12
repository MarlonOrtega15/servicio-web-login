# Servicio web - Registro e Inicio de sesión (EVIDENCIA GA7-220501096-AA5-EV01)

## Descripción
Este proyecto es un ejemplo de un servicio web que permite el registro y el inicio de sesión de usuarios.
Está hecho con Node.js y Express, guarda usuarios en `users.json` (solo para fines de la evidencia) y usa bcrypt para hashear contraseñas y JWT para tokens.

### Endpoints
- `POST /register` - Registrar nuevo usuario. Body: `{ "username": "usuario", "password": "contraseña" }`
- `POST /login` - Iniciar sesión. Body: `{ "username": "usuario", "password": "contraseña" }`
- `GET /` - Mensaje de estado del servicio.

## Requisitos
- Node.js (v14+ recomendado)
- npm

## Instalación y ejecución
1. Instalar dependencias:
   ```bash
   npm install
   ```
2. Ejecutar el servidor:
   ```bash
   npm start
   ```
3. Probar usando Postman o curl:
   - Registro:
     ```bash
     curl -X POST http://localhost:3000/register -H "Content-Type: application/json" -d '{ "username":"andres", "password":"1234" }'
     ```
   - Login:
     ```bash
     curl -X POST http://localhost:3000/login -H "Content-Type: application/json" -d '{ "username":"andres", "password":"1234" }'
     ```

## Uso de control de versiones (Git)
Se incluye un ejemplo de comandos para crear el repositorio y subirlo a GitHub:
```bash
git init
git add .
git commit -m "Evidencia GA7-220501096-AA5-EV01 - servicio registro/login"
# Crear el repositorio en GitHub y luego:
git remote add origin https://github.com/USUARIO/REPO.git
git branch -M main
git push -u origin main
```

## Nota sobre el nombre del ZIP
La evidencia debe entregarse en un archivo comprimido con el nombre: `NOMBRE_APELLIDO_AA5_EV01.zip`.
Este directorio ya está preparado con ese nombre; si necesitas cambiar "NOMBRE_APELLIDO" por tu nombre real, renombra el ZIP antes de entregarlo.

## Comentarios en el código
El archivo `app.js` contiene comentarios explicativos en español en cada parte importante del flujo (lectura/escritura de usuarios, hashing, comparación de contraseñas, generación de token).
