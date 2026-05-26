# 🚀 Guía Completa: Desplegar en Vercel (GRATIS)

## ⏱️ Tiempo estimado: 10 minutos

---

## MÉTODO 1: VERCEL + GITHUB (Recomendado)

### Paso 1: Crear cuenta en GitHub
1. Ve a https://github.com
2. Haz click en "Sign up"
3. Completa tu email, contraseña y nombre de usuario
4. Verifica tu email

### Paso 2: Crear repositorio
1. En GitHub, haz click en "+" (arriba a la derecha)
2. Selecciona "New repository"
3. Nombre: `buscaminas-game`
4. Descripción: "Juego de Buscaminas online"
5. Selecciona "Public"
6. NO marques "Add README file"
7. Click en "Create repository"

### Paso 3: Subir archivos
1. Abre tu terminal/CMD en la carpeta donde están los archivos
2. Ejecuta estos comandos:

```bash
# Inicializar Git
git init

# Agregar todos los archivos
git add .

# Primer commit
git commit -m "Buscaminas Game - Inicial"

# Cambiar rama a main
git branch -M main

# Agregar remoto (REEMPLAZA TU_USUARIO)
git remote add origin https://github.com/TU_USUARIO/buscaminas-game.git

# Subir archivos
git push -u origin main
```

### Paso 4: Desplegar en Vercel
1. Ve a https://vercel.com/signup
2. Haz click en "Continue with GitHub"
3. Autoriza Vercel
4. Click en "New Project"
5. Selecciona `buscaminas-game`
6. Haz click en "Deploy"
7. **¡LISTO!** Tu app estará en línea en 30 segundos

### Tu URL será:
```
https://buscaminas-game.vercel.app
```

---

## MÉTODO 2: VERCEL CLI (Más rápido)

### Paso 1: Instalar Node.js
1. Ve a https://nodejs.org
2. Descarga la versión LTS
3. Instálalo siguiendo los pasos

### Paso 2: Instalar Vercel CLI
```bash
npm install -g vercel
```

### Paso 3: Desplegar
```bash
# En la carpeta de tu proyecto
vercel
```

### Paso 4: Seguir las instrucciones
- Selecciona "Y" para crear una nueva cuenta en Vercel
- O inicia sesión si ya tienes una
- Acepta los términos por defecto
- **¡LISTO!**

---

## MÉTODO 3: VERCEL WEB (Sin terminal)

### Paso 1: Crear archivo ZIP
1. Selecciona todos los archivos
2. Click derecho → "Comprimir" o "Send to" → "Compressed (zipped) folder"
3. Guarda como `buscaminas-game.zip`

### Paso 2: Desplegar en Vercel
1. Ve a https://vercel.com/new
2. Haz click en "Deploy" (en la sección "Quick Start")
3. Arrastra y suelta tu ZIP
4. **¡LISTO!**

---

## ✅ Verificar que funciona

1. Abre tu URL de Vercel en el navegador
2. Deberías ver la pantalla de login
3. Prueba con usuario: `demo`, contraseña: `demo123`
4. Juega un juego para verificar que todo funciona

---

## 🎯 ARCHIVOS NECESARIOS

Asegúrate de tener TODOS estos archivos:

```
✅ index.html
✅ styles.css
✅ app.js
✅ auth.js
✅ game.js
✅ sw.js
✅ package.json
✅ vercel.json
✅ .gitignore
✅ README.md
✅ DEPLOY.md (este archivo)
```

---

## 🔧 Solucionar problemas

### Error: "No puedo acceder a mi repositorio en GitHub"
**Solución**: 
- Verifica que escribiste bien tu usuario en el comando `git remote`
- Intenta de nuevo con el HTTPS correcto

### Error: "Vercel no encuentra mis archivos"
**Solución**:
- Asegúrate de hacer `git push` ANTES de desplegar en Vercel
- Espera 30 segundos después de push
- Actualiza la página de Vercel

### El juego no funciona después de desplegar
**Solución**:
- Abre las DevTools (F12) y revisa la consola
- Limpia el caché: Ctrl+F5 (Windows) o Cmd+Shift+R (Mac)
- Los datos se guardan en localStorage, así que deberían funcionar

### Quiero actualizar mi app
**Solución**:
1. Modifica los archivos
2. En la terminal:
   ```bash
   git add .
   git commit -m "Descripción de cambios"
   git push
   ```
3. Vercel automáticamente redesplegará los cambios

---

## 🌐 Usar dominio personalizado (OPCIONAL)

### Con Vercel Pro (Pago):
1. En Vercel, ve a tu proyecto
2. Settings → Domains
3. Agrega tu dominio personalizado

### Con dominio gratis:
- Usa `freenom.com` para dominios .tk, .ml, .ga (gratis por 1 año)
- O usa Vercel con tu dominio por defecto (sin costo adicional)

---

## 📊 Monitor tu app

1. Ve a https://vercel.com/dashboard
2. Haz click en tu proyecto `buscaminas-game`
3. Aquí puedes ver:
   - Análiticas
   - Logs
   - Configuración
   - Redesplegues

---

## 💪 Próximos pasos

1. **Personaliza tu app**:
   - Cambia los colores en `styles.css`
   - Ajusta la dificultad en `game.js`
   - Modifica el título y descripción en `index.html`

2. **Comparte tu app**:
   - Tu URL: `https://buscaminas-game.vercel.app`
   - Muéstrasela a tus amigos
   - Comparte en redes sociales

3. **Mejora tu app**:
   - Agrega más características
   - Haz una tabla de clasificación
   - Integra con una base de datos

---

## 🎓 Aprender más

- **Vercel Docs**: https://vercel.com/docs
- **JavaScript**: https://developer.mozilla.org
- **GitHub**: https://guides.github.com

---

## 📞 Soporte

¿Problemas? 
- Vercel Support: https://vercel.com/support
- GitHub Help: https://help.github.com
- Stack Overflow: https://stackoverflow.com

---

## ✨ ¡Felicidades!

**Tu app está en VIVO y disponible para todo el mundo.** 🌍

Visita tu URL y comparte con todos:
```
https://buscaminas-game.vercel.app
```

**¡Que disfrutes tu juego! 🎉**
