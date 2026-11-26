# Cinerama Web V24 — Prototipo académico

**Nuevo en V24:** controles de «Vaciar carrito» (elimina únicamente snacks), «Cancelar compra» (descarta asientos y snacks pendientes) y «Modificar asientos» desde Pago. Las dos acciones destructivas requieren una confirmación visual adaptada a modo claro y oscuro. Se muestran subtotales de entradas y confitería. Estas opciones nunca eliminan pedidos finalizados ni comprobantes previos.

# Cinerama Web V19 — Prototipo académico

**Nuevo en V19:** una sola clave de entrada por compra y función, incluso al elegir varios asientos. En pantalla, en «Mis entradas» y en el PDF se muestran todos los asientos juntos. Si hay confitería, mantiene un código de canje diferente y todo aparece en un único comprobante PDF. En el panel de administración los asientos pueden marcarse como utilizados individualmente, sin duplicar el código. Pedidos anteriores de V18 se muestran de forma agrupada utilizando su primer código existente (sin modificar las compras guardadas).

**Nuevo en V18:** recuperación de contraseña simulada tras tres intentos incorrectos con el mismo correo registrado; opción de código por correo o celular (solo demostración en pantalla, NO se envían mensajes); código de seis dígitos que caduca a los cinco minutos, de un uso; límite de cinco intentos para ingresarlo; nueva contraseña con confirmación; campo obligatorio de celular en registros nuevos. Las cuentas creadas antes de V18 que no tengan celular pueden recuperar por correo.

**Privacidad:** usa cuentas y contraseñas ficticias. Todo se guarda localmente en el navegador; no es un servicio seguro de recuperación, ni una autenticación comercial.

# Cinerama Web V17 — Prototipo académico

Actualizaciones V17: centro de ayuda con transición sin recargar; banners administrados desde Películas o Confitería; películas con búsqueda, filtros y orden; eliminación individual y completa de pedidos de demostración previa confirmación.

Los datos se guardan en el navegador. Los pagos y la ocupación son simulados.

# Cinerama · V6 (prototipo UX educativo)

Abre `index.html` en Chrome, Edge o Firefox. No requiere servidor.

## Funcionalidades
- Una sola cartelera; próximos estrenos separados con filtros preventa / próximamente.
- No se muestran películas con póster genérico de referencia.
- Carruseles panorámicos de ancho completo, avance automático y controles manuales.
- Confitería con fondos promocionales de ancho completo.
- Modo claro y oscuro, menú móvil y vistas responsive (vertical/horizontal).
- Compra de prueba: funciones, asientos, snacks, registro simulado, comprobantes PDF.
- Panel de administración de **demostración**: abre el enlace `Administración · demo` del pie de página o la ruta `#/administracion`. Código local **DEMO2026**. Permite alta, edición y eliminación de películas y productos, subir pósteres y banners, cambiar sedes y horarios, visualizar pedidos y marcar los códigos locales como usados.

## Limitaciones importantes
**NO ES UN SERVICIO COMERCIAL**: precios y funciones son ficticios; no se cobran tarjetas ni se valida una entrada contra el cine. El panel no tiene inicio de sesión seguro: es un editor local y se puede abrir con su código público. Los cambios se guardan solo en `localStorage` de este navegador y **no se sincronizan** entre equipos. Las imágenes se comprimen automáticamente a WebP al cargarse; existe un límite de almacenamiento del navegador. Para un sistema real se necesita backend, base de datos, autenticación, pagos y validación centralizada.

Los banners disponibles en la carpeta provienen de los materiales de la versión anterior. Para emplear banners de mejor definición puedes cargarlos individualmente en el panel admin.

## Imágenes incluidas
Se incorporaron 16 películas adicionales a partir de los carteles que proporcionaste y 13 imágenes promocionales de referencia, además de las fotos de confitería. Las imágenes son material de demostración aportado para el curso.


## Ajuste V7
- El carrusel principal ahora toma siempre banners horizontales de `assets/banners/`.
- Ya no reutiliza el póster vertical como fondo del carrusel.
- Se cambiaron las claves de localStorage a `v7` para evitar arrastrar configuraciones viejas del navegador.


## V8 — Registro e inicio de sesión corregidos
1. Crea una cuenta con nombre, correo y contraseña **ficticios**.
2. El registro no abre una sesión automáticamente: se redirige a Iniciar sesión.
3. Un correo no registrado no puede entrar. El sistema comprueba la contraseña de prueba.
4. El nombre mostrado es el que se escribió al registrarse, no la parte inicial del correo.
5. Las cuentas solo existen en este navegador (localStorage); no son seguras para producción.
6. Las sesiones antiguas que no tengan una cuenta registrada se invalidan.

⚠ No introduzcas contraseñas reales: no hay servidor ni autenticación segura.


## Actualización V9: disponibilidad y control de errores
- Un horario sin asientos libres se indica como «AGOTADA» y su selección queda bloqueada.
- Los asientos se vuelven a comprobar antes de ir al pago y justo antes de completar la operación simulada.
- Si una función deja de estar disponible, se muestra un aviso y se permite elegir otra.
- Se notifican productos eliminados y cantidades máximas de demostración.
- El cambio claro/oscuro es un interruptor CSS accesible, sin emojis, tanto en escritorio como en móvil.
- Limitación: ocupación, cuentas y pedidos se almacenan en este navegador; no hay sincronización de asientos en tiempo real con otros dispositivos.


## V10 - Correción móvil
- Cuadrícula de 12 asientos ajustable al ancho del móvil; sin desbordamiento horizontal.
- Carrusel móvil con la imagen original del póster en el área superior, sin composición borrosa lateral.
- Textos, botones y sombras separados del área visual para mantener una lectura clara.
- Se preserva el resto de la aplicación.


## V12 — corrección real del carrusel
El carrusel de Cartelera y Próximos estrenos solo utiliza los banners horizontales originales del estudiante (Pacific Rim, Avengers: Endgame, Rocky Balboa, Street Fighter, Godzilla, Batman y Spider-Verse). No se utilizan las composiciones antiguas que tenían el desenfoque incrustado ni se reutilizan pósteres verticales. En celular el banner se ve completo encima del texto. Los otros títulos siguen en sus catálogos.


## Ajuste V13
- Selección editorial de banners que conservan mejor la composición horizontal.
- Se retiraron Street Fighter y Rocky de las rotaciones publicitarias por recortes de encuadre; permanecen en el catálogo.
- Cartelera: Endgame, Pacific Rim y Godzilla. Próximos estrenos: Batman y Spider-Verse.
- En móvil la imagen se muestra completa sobre el texto; en escritorio se incrementa la altura para reducir el recorte.


## V14
El carrusel móvil conserva la imagen horizontal y el texto superpuesto (sin bloques separados). En el formulario de administración de películas se puede activar la aparición en el carrusel y subir su banner horizontal; el título, género y duración se obtienen de los mismos campos de la película. Las imágenes y ajustes administrativos se guardan en el almacenamiento local del navegador.

## Versión 15: guardar películas con banner

1. Entra en «Administración · demo», código `DEMO2026`.
2. En «Películas», escribe título, género, duración, estado y sinopsis.
3. Adjunta un póster y una imagen horizontal en «Imagen horizontal del banner»; al seleccionar el banner se activa automáticamente «Mostrar esta película en el carrusel publicitario».
4. Haz clic en «Guardar película». Aparecerá el mensaje «Película guardada» y el botón «Ver en la página» para comprobar el banner directamente en Cartelera o Próximos estrenos.
5. Los banners se guardan en IndexedDB (en el propio navegador) y los datos del catálogo en localStorage. Esto evita sobrecargar localStorage con imágenes grandes.

**Importante:** es una administración de demostración local, sin sincronización ni acceso seguro desde otros dispositivos. Si se borran los datos del sitio en el navegador, se pierden también las imágenes cargadas y la configuración.


### Versión V16: avisos mejorados
- Notificaciones enriquecidas con iconos, título, explicación, botón de cierre y barra de duración.
- Diferenciación visual para éxito, advertencia, información y error.
- Adaptación automática a modo claro y oscuro y a pantallas pequeñas.
- Se preservan los disparadores y mensajes existentes en la V15.


V22: Pantalla de bienvenida CINERAMA, con animación cinematográfica responsive que se reproduce al abrir la web y desaparece automáticamente para mostrar la página principal. No se repite al navegar entre secciones. Botón para omitir. Accesibilidad con movimiento reducido.


## V28 – Carrito de confitería
El botón de reducir cantidad se detiene en 1. Un icono de papelera junto a cada producto permite eliminar solo ese producto. Vaciar carrito conserva su función independiente y los asientos no se modifican.


## V33 — Catálogo responsive
En Cartelera y Próximos estrenos: cuatro tarjetas por fila en escritorio, tres en tablets, dos en móviles y una en pantallas muy estrechas. El resto del proyecto no se modifica.
