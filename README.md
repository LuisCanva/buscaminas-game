# 💣 BUSCAMINAS - Juego Web

Una aplicación web moderna de Buscaminas con autenticación de usuarios, guardado de progreso y estadísticas.

## ✨ Características

- 🔐 **Autenticación de Usuarios**: Login y registro con almacenamiento local seguro
- 🎮 **3 Niveles de Dificultad**:
  - 🌱 Fácil: 8×8 tablero con 10 minas
  - 🔥 Medio: 12×12 tablero con 30 minas
  - 💀 Difícil: 16×16 tablero con 99 minas
- 📊 **Estadísticas del Jugador**:
  - Juegos ganados
  - Racha actual
  - Mejor tiempo
- ⏱️ **Cronómetro**: Registra el tiempo de cada partida
- 🚩 **Sistema de Banderas**: Click derecho para marcar celdas
- 📱 **Responsive Design**: Funciona en móvil, tablet y escritorio
- 🔄 **Guardado Automático**: El progreso se guarda automáticamente
- ⚡ **Offline Ready**: Service Worker para funcionamiento sin conexión

## 🚀 Despliegue en Vercel (GRATIS)

### Opción 1: Con GitHub (Recomendado)

1. **Crear repositorio en GitHub**:
   - Ve a https://github.com/new
   - Crea un repositorio llamado `buscaminas-game`
   - NO inicialices con README

2. **Subir archivos localmente**:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Buscaminas game"
   git branch -M main
   git remote add origin https://github.com/TU_USUARIO/buscaminas-game.git
   git push -u origin main
   ```

3. **Desplegar en Vercel**:
   - Ve a https://vercel.com
   - Haz click en "New Project"
   - Selecciona tu repositorio `buscaminas-game`
   - Haz click en "Deploy"
   - ¡Listo! Tu app estará en línea en segundos

### Opción 2: Deploy directo sin GitHub

1. **Instalar Vercel CLI**:
   ```bash
   npm install -g vercel
   ```

2. **Desplegar**:
   ```bash
   vercel
   ```

3. **Seguir las instrucciones** en la consola

## 📋 Estructura de Archivos

```
buscaminas-game/
├── index.html          # Estructura HTML principal
├── styles.css          # Estilos responsive
├── app.js              # Inicialización
├── auth.js             # Sistema de autenticación
├── game.js             # Lógica del juego
├── sw.js               # Service Worker
├── package.json        # Metadatos del proyecto
├── vercel.json         # Configuración de Vercel
├── .gitignore          # Archivos a ignorar en Git
└── README.md           # Este archivo
```

## 🎮 Cómo Jugar

### Acceso
1. Abre la aplicación en tu navegador
2. **Primera vez**: Haz click en "Regístrate" para crear una cuenta
3. **Usuarios existentes**: Inicia sesión con tu usuario y contraseña

### Demo
- Usuario: `demo`
- Contraseña: `demo123`

### Durante el Juego
- **Click izquierdo**: Revelar celda
- **Click derecho**: Marcar/desmarcar como mina
- **Verde (números)**: Número de minas adyacentes
- **Gris (vacío)**: Sin minas cercanas

## 💾 Almacenamiento de Datos

- **Usuarios**: Se guardan en `localStorage`
- **Estadísticas**: Se actualizan automáticamente
- **Persistencia**: Los datos se mantienen entre sesiones
- **Privacidad**: Todo se almacena localmente en el navegador

## 📱 Compatibilidad

- ✅ Chrome/Chromium
- ✅ Firefox
- ✅ Safari
- ✅ Edge
- ✅ Navegadores móviles
- ✅ Tablets

## 🎨 Personalización

### Cambiar Colores
Edita las variables en `styles.css`:
```css
:root {
    --primary: #ff6b6b;
    --secondary: #4a90e2;
    /* ... más colores ... */
}
```

### Ajustar Dificultades
En `game.js`, modifica:
```javascript
this.difficulties = {
    easy: { rows: 8, cols: 8, mines: 10 },
    medium: { rows: 12, cols: 12, mines: 30 },
    hard: { rows: 16, cols: 16, mines: 99 }
};
```

## 🔧 Desarrollo Local

1. **Clonar/descargar los archivos**
2. **Abrir `index.html`** en tu navegador
3. **No requiere servidor** (funciona completamente en el cliente)

## 📊 Estadísticas Capturadas

Por cada usuario se registra:
- Total de juegos jugados
- Juegos ganados
- Racha actual de victorias
- Mejor tiempo en ganador
- Fecha de creación de cuenta

## 🐛 Solución de Problemas

### Los datos no se guardan
- Verifica que las cookies/localStorage estén habilitadas
- Intenta en modo normal (no incógnito)

### El juego va lento
- Verifica la dificultad seleccionada
- Cierra otras pestañas que usen muchos recursos
- Actualiza tu navegador

### No puedo acceder después de desplegar
- Espera 30-60 segundos para que Vercel termine de procesar
- Limpia el caché del navegador (Ctrl+F5)
- Verifica que la URL sea correcta

## 📈 Futuras Mejoras

- [ ] Tabla de clasificación global
- [ ] Temas personalizables (claro/oscuro)
- [ ] Sonidos y efectos de vibración
- [ ] Guardado en base de datos en la nube
- [ ] Multijugador
- [ ] Logros y medallas

## 📄 Licencia

MIT - Libre para usar, modificar y distribuir

## 👨‍💻 Autor

Creado con ❤️ como un juego web educativo

---

**¿Preguntas o sugerencias?** 
Siéntete libre de abrir un issue o contactarme.

**¡Que disfrutes jugando! 🎉**
