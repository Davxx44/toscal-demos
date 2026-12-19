# Demos web · El Toscal / Toscal-Longuera (Los Realejos, Tenerife)

Lote de 5 demos web estáticas multipágina. Todas usan rutas 100% relativas, así que funcionan tanto en la raíz de un dominio (Vercel/Netlify) como bajo una subruta de GitHub Pages (`/<repo>/<slug>/`).

- `index.html`: directorio del lote con enlaces a cada demo.
- `.nojekyll`: desactiva Jekyll en GitHub Pages.

| Demo | Carpeta | Páginas |
|---|---|---|
| Andarife Gastrobar (Gastrobar / Restaurante) | `andarife-gastrobar/` | Inicio, Carta, Nosotros, Contacto |
| Cafetería Paraíso (Cafetería / Bar) | `cafeteria-paraiso/` | Inicio, Carta, Galería, Contacto |
| Moneiba Peluquería y Estética (Peluquería y Estética) | `moneiba-peluqueria-y-estetica/` | Inicio, Servicios, Galería, Contacto |
| Eder barber studios (Barbería) | `eder-barber-studios/` | Inicio, Servicios, Galería, Contacto |
| Clínica Veterinaria Toscal Longuera (Clínica Veterinaria) | `clinica-veterinaria-toscal-longuera/` | Inicio, Servicios, Nosotros, Contacto |

## Estructura de cada demo

```
<slug>/
├── index.html + 3 páginas más (ver tabla)
├── css/styles.css
├── js/main.js
└── images/   (fotos reales del negocio)
```

Archivos por demo: andarife-gastrobar, cafeteria-paraiso, moneiba-peluqueria-y-estetica y eder-barber-studios tienen 10 imágenes; clinica-veterinaria-toscal-longuera tiene 2.

## Ver en local

```bash
python3 -m http.server 8000
# http://localhost:8000/
```
