import app from './app.js';

const port = Number(process.env.PORT ?? 3000);

app.listen(port, () => {
  console.log(`API de incidencias escuchando en el puerto ${port}`);
});
