// Servicio web simple para registro e inicio de sesión
// Requisitos:
// - Recibir usuario y contraseña
// - Si la autenticación es correcta devolver mensaje de autenticación satisfactoria
// - Si falla devolver error de autenticación
//
// NOTA: Este ejemplo almacena usuarios en un archivo JSON para simplificar la evidencia.
// En un entorno real se debe usar una base de datos (MySQL, PostgreSQL, MongoDB, etc.).

const express = require('express');
const fs = require('fs');
const path = require('path');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const app = express();
const PORT = process.env.PORT || 3000;

// Clave secreta para firmar JWT (en producción usar variable de entorno segura)
const JWT_SECRET = process.env.JWT_SECRET || 'mi_secreto_para_ejemplo_2025';

// Middleware para parsear JSON
app.use(express.json());

// Ruta al archivo donde guardamos usuarios (solo para este ejemplo)
const USERS_FILE = path.join(__dirname, 'users.json');

// Función auxiliar: leer usuarios del archivo (devuelve array)
function readUsers() {
  if (!fs.existsSync(USERS_FILE)) {
    return [];
  }
  const raw = fs.readFileSync(USERS_FILE, 'utf8');
  try {
    return JSON.parse(raw || '[]');
  } catch (err) {
    console.error('Error al parsear users.json:', err);
    return [];
  }
}

// Función auxiliar: guardar usuarios (array) en el archivo
function writeUsers(users) {
  fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2), 'utf8');
}

// Endpoint: registro de usuario
// Método: POST
// Body esperado: { "username": "usuario", "password": "contraseña" }
app.post('/register', async (req, res) => {
  try {
    const { username, password } = req.body;
    if (!username || !password) {
      return res.status(400).json({ error: 'Se requiere username y password' });
    }

    const users = readUsers();
    // Verificar si el usuario ya existe
    if (users.find(u => u.username === username)) {
      return res.status(409).json({ error: 'El usuario ya existe' });
    }

    // Hashear la contraseña antes de guardar
    const hashed = await bcrypt.hash(password, 10);
    const newUser = { username, password: hashed };
    users.push(newUser);
    writeUsers(users);

    // Responder que el registro fue exitoso
    return res.status(201).json({ message: 'Usuario registrado correctamente' });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Error interno del servidor' });
  }
});

// Endpoint: inicio de sesión (login)
// Método: POST
// Body esperado: { "username": "usuario", "password": "contraseña" }
app.post('/login', async (req, res) => {
  try {
    const { username, password } = req.body;
    if (!username || !password) {
      return res.status(400).json({ error: 'Se requiere username y password' });
    }

    const users = readUsers();
    const user = users.find(u => u.username === username);
    if (!user) {
      // No revelar si el usuario no existe - devolver error genérico de autenticación
      return res.status(401).json({ error: 'Error en la autenticación' });
    }

    // Comparar contraseña con el hash almacenado
    const match = await bcrypt.compare(password, user.password);
    if (!match) {
      return res.status(401).json({ error: 'Error en la autenticación' });
    }

    // Si la autenticación es correcta, generamos un token JWT (opcional)
    const token = jwt.sign({ username }, JWT_SECRET, { expiresIn: '1h' });

    // Respuesta de éxito
    return res.json({ message: 'Autenticación satisfactoria', token });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Error interno del servidor' });
  }
});

// Ruta de prueba para verificar que el servidor está corriendo
app.get('/', (req, res) => {
  res.send('Servicio web activo. Usa POST /register y POST /login');
});

// Iniciar el servidor
app.listen(PORT, () => {
  console.log(`Servidor escuchando en http://localhost:${PORT}`);
});
