# API de incidencias del aula

API creada a partir del template
[template-node-ts-api-mongo](https://github.com/oriolcortes/template-node-ts-api-mongo).

## Instalación

```bash
pnpm install
cp .env.example .env
pnpm dev
```

## Evidencias de las pruebas

### Alta válida — `201 Created`

![Alta válida](docs/evidencias/01-alta-valida.png)

La incidencia se crea correctamente con un ID nuevo y `resolved: false`.

### Título vacío — `400 Bad Request`

![Título vacío](docs/evidencias/02-titulo-vacio.png)

El servidor rechaza un título vacío.

### Espacios sobrantes — `400 Bad Request`

![Espacios sobrantes](docs/evidencias/03-espacios-sobrantes.png)

El servidor rechaza títulos con espacios al principio o al final.

### Prioridad inválida — `400 Bad Request`

![Prioridad inválida](docs/evidencias/04-prioridad-invalida.png)

Solo se permiten las prioridades `low` y `high`.

### Campo adicional no permitido — `400 Bad Request`

![Campo no permitido](docs/evidencias/05-campo-no-permitido.png)

El cliente no puede enviar campos como `resolved`.

### JSON mal formado — `400 Bad Request`

![JSON mal formado](docs/evidencias/06-json-mal-formado.png)

El middleware devuelve un error cuando el JSON no es válido.

### Título duplicado — `409 Conflict`

![Título duplicado](docs/evidencias/07-duplicado.png)

No se permiten dos incidencias con el mismo título, aunque cambien las mayúsculas.
