# CLAUDE.md — Proyecto: web zonapeligros.com

> Contexto técnico de la **web pública** de ZonaPeligros Tech.
> Aquí solo vive el producto. La estrategia de carrera, el CV, el roadmap y las
> notas de búsqueda de empleo están en `C:\dev\marca-personal` y **no deben
> entrar nunca en este repositorio**: esta carpeta se publica en GitHub.

---

## Regla de separación

> **Si se despliega, va aquí. Si se piensa, va en `marca-personal`.**

Prueba rápida antes de crear un archivo en esta carpeta: *¿esto lo vería un cliente?*
Si la respuesta es no, va en la otra carpeta.

---

## Stack

```
Tipo:        Sitio estático. HTML + CSS puros, sin framework, sin build.
Alojamiento: Vercel (plan gratuito)
Dominio:     zonapeligros.com — compra prevista el 10 de agosto de 2026 en Webempresa
Formulario:  Web3Forms (servicio externo, sin backend propio)
Analítica:   Ninguna. Sin cookies, por tanto sin banner de consentimiento.
Fuentes:     Google Fonts — Roboto Slab (titulares) y Roboto (cuerpo)
```

**Por qué sin framework:** el sitio son cuatro páginas de contenido que cambia poco.
Meter Next.js aquí añadiría dependencias, tiempo de compilación y actualizaciones
a cambio de nada. Si algún día hay blog o contenido dinámico, se revisa.

---

## Estructura

```
zonapeligros/
├── index.html          Portada: hero, servicios, sobre mí, caso práctico,
│                       proyectos personales y contacto
├── aviso-legal.html    Obligatorio por la LSSI-CE
├── privacidad.html     Obligatorio por el RGPD (hay formulario)
├── assets/
│   ├── foto-david.jpg                        Retrato, 450x600, 68 KB
│   └── cv-david-gonzalez-peligros-2026.pdf   CV descargable
├── CLAUDE.md
└── .gitignore
```

Cada página lleva su CSS embebido en un `<style>`. Es deliberado: con cuatro
páginas, un archivo CSS compartido obliga a una petición extra y a pensar en
caché sin ganar nada a cambio.

---

## Sistema de diseño

Heredado del WordPress original (`localhost/gpeligros`), que David diseñó en
noviembre de 2025. **No cambiar sin motivo:** el rojo sobre negro es la identidad
de la marca y funciona.

| Variable | Valor | Uso |
|---|---|---|
| `--rojo` | `#ff0000` | Acento principal, CTA, enlaces |
| `--rojo-claro` | `#ff8282` | Hover de enlaces |
| `--rojo-oscuro` | `#bb0000` | Hover de botones |
| `--negro` | `#000000` | Fondo base |
| `--gris-oscuro` | `#1a1919` | Tarjetas y secciones alternas |
| `--granate` | `#2a0c0c` | Degradados del hero |
| `--texto-sec` | `#a0a0a0` | Texto de párrafo |
| `--texto-terc` | `#646464` | Texto de apoyo |
| `--borde` | `#373737` | Bordes de tarjetas |

- Titulares en **Roboto Slab**, cuerpo en **Roboto**.
- Contenedor máximo **1140px**. Puntos de ruptura en **1024** y **860px**.
- Escala tipográfica del hero: `clamp(46px, 9vw, 101px)`.

---

## Posicionamiento del contenido

Decidido en agosto de 2026: **doble público**.

1. **Primero lo profesional** — servicios, experiencia y un caso práctico real.
   El público objetivo son clientes de consultoría y equipos de selección.
2. **Después lo personal** — proyectos propios en una sección aparte, bajo la
   etiqueta "Al margen del trabajo".

Lo que **no** se dice en esta web: nada de "en transición hacia el análisis de
datos". David tiene 15+ años en banca y sistemas críticos (Redsys, Santander).
El mensaje es de consultor senior, no de alguien reciclándose.

**Proyectos: no enlazar lo que no existe.** Un enlace roto en el portfolio hace
más daño que no tener el enlace. Estado actual:

| Proyecto | Estado | Enlace |
|---|---|---|
| Mi Mejor Cesta | En línea | `https://mi-mejor-cesta.vercel.app/` |
| Point2Point | Prototipo | `https://mystery-dot-decoder.lovable.app/` |
| Rutas de España | En construcción | Sin enlace hasta que se publique |

---

## Antes de tocar nada

- El formulario necesita la *access key* de Web3Forms en `index.html`.
  Busca `PEGA-AQUI-TU-ACCESS-KEY-DE-WEB3FORMS`.
- **La casilla de consentimiento del RGPD no se quita.** Es obligatoria mientras
  el formulario recoja nombre y correo.
- Si se añade analítica con cookies (por ejemplo Google Analytics), hace falta
  banner de consentimiento y ampliar la política de privacidad. Por eso ahora
  mismo no hay ninguna.
- Ningún dato personal más allá del nombre y el correo público. El teléfono de
  David está en el CV, pero **no debe aparecer en el HTML**: publicar un móvil
  en internet garantiza llamadas comerciales automatizadas.

---

## Despliegue

```
git add .
git commit -m "descripción del cambio"
git push
```

Vercel detecta el push y republica solo en unos 30 segundos. No hay FTP ni panel
de subida. Ver `GUIA_DESPLIEGUE.md` en `C:\dev\marca-personal` para el detalle.

---

## Cómo trabajar con David

```
IDIOMA:   Español siempre
NIVEL:    Tratarlo como junior aunque tenga 15+ años de experiencia
CÓDIGO:   Explicar el razonamiento de cada decisión. Nada de cajas negras.
ESTILO:   Directo, sin rodeos, con ejemplos concretos
```

---

*Creado el 3 de agosto de 2026.*
