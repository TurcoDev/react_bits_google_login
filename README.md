# React Bits - Fondo WebGL con Autenticación Google

Una aplicación React que presenta una animación de fondo WebGL dinámica con integración de autenticación Google OAuth.

## Características

- **Fondo WebGL Dinámico**: Animación personalizada basada en shaders usando la librería OGL
- **Integración Google OAuth**: Funcionalidad de inicio de sesión usando `@react-oauth/google`
- **Efectos Personalizables**: Cambio de matiz, ruido, líneas de escaneo y efectos de distorsión configurables
- **Configuración React Moderna**: Construido con Vite para desarrollo rápido y recarga en caliente

## Stack Tecnológico

- **React 19** - Framework de interfaz de usuario
- **Vite** - Herramienta de construcción y servidor de desarrollo
- **OGL** - Librería WebGL ligera para renderizado personalizado con shaders
- **@react-oauth/google** - Integración Google OAuth
- **ESLint** - Linting y formateo de código

## Componentes

### DarkVeil
Un componente de fondo potenciado por WebGL que renderiza animaciones procedurales usando shaders personalizados. Las características incluyen:
- Cambio de matiz de color
- Efectos de ruido
- Simulación de líneas de escaneo
- Distorsión warp
- Velocidad y resolución personalizables

### App
Componente principal de la aplicación que combina el fondo WebGL con la funcionalidad de inicio de sesión Google OAuth.

## Comenzando

1. Instalar dependencias:
```bash
npm install
```

2. Configurar variables de entorno:
Crear un archivo `.env` con tu ID de cliente Google OAuth:
```
VITE_CLIENT_ID=tu-google-oauth-client-id
```

3. Ejecutar el servidor de desarrollo:
```bash
npm run dev
```

4. Construir para producción:
```bash
npm run build
```

## Scripts Disponibles

- `npm run dev` - Iniciar servidor de desarrollo
- `npm run build` - Construir para producción
- `npm run lint` - Ejecutar ESLint
- `npm run preview` - Previsualizar construcción de producción

## Estructura del Proyecto

```
src/
├── App.jsx          # Componente principal de la aplicación
├── DarkVeil.tsx     # Componente de fondo WebGL
├── main.jsx         # Punto de entrada de la aplicación
├── index.css        # Estilos globales
├── App.css          # Estilos específicos de App
└── DarkVeil.css     # Estilos del canvas WebGL
```

## Configuración

El componente `DarkVeil` acepta las siguientes propiedades para personalización:

- `hueShift` - Ajuste del matiz de color
- `noiseIntensity` - Cantidad de ruido visual
- `scanlineIntensity` - Intensidad del efecto de líneas de escaneo
- `speed` - Velocidad de animación
- `scanlineFrequency` - Frecuencia de líneas de escaneo
- `warpAmount` - Cantidad de distorsión
- `resolutionScale` - Escala de resolución de renderizado

## Variables de Entorno

Asegúrate de crear un archivo `.env` en la raíz del proyecto con:

```
VITE_CLIENT_ID=tu-google-oauth-client-id-aqui
```

**Nota:** El archivo `.env` está incluido en `.gitignore` para mantener segura tu información sensible.

## Licencia

Este proyecto es privado y no está destinado para distribución pública.
