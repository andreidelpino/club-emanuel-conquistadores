# Club de Conquistadores “Emanuel”

Página del club (Tacna, Perú): banca de pioneros, tienda y subasta, ranking con podio, unidades con sus cargos, asistencia de los domingos, requisitos de clase con “lo trabajado”, clase bíblica, especialidades, preguntas del día, dudas frecuentes, elecciones, tesorería con Yape e informes.

## Archivos

- `index.html`: estructura y estilos de la página.
- `app.js`: toda la lógica.
- `logo.png`, `qr.png`: logo del club y QR de Yape de la tesorería.
- `img/`: mascotas de las unidades y el emblema del pin de clase.
- `tarjetas.json`: requisitos de las tarjetas de clase (para cargar la base de datos).

- `backend.js`: conexión con Google Firebase (base de datos e inicio de sesión).
- `firebase-config.js`: datos públicos del proyecto Firebase `club-emanuel`.
- `firestore.rules`: reglas de seguridad (quién puede ver y cambiar cada cosa).

**Dirección de la app:** https://club-emanuel.web.app (también en https://andreidelpino.github.io/club-emanuel-conquistadores/). Para publicar cambios: `firebase deploy --only hosting`.

Los datos (miembros, pioneros, asistencia, usuarios) viven en Firebase, protegidos por las reglas, no en este repositorio. El director entra con Google; conquistadores y líderes con su usuario y contraseña.

Las contraseñas de los usuarios **no** están aquí: el Word con usuarios y contraseñas está excluido en `.gitignore`.
