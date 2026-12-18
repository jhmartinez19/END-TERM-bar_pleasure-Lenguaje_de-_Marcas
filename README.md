# BAR PLEASURE - END-TERM LENGUAJE DE MARCAS

Página web creada para un bar con terraza.

**Web publicada:** https://bar-pleasure.vercel.app/

## Descripción

Esta página es la web de un restaurante/bar que tiene terraza.
El usuario objetivo es cualquier cliente o interesado que quiera informarse sobre los servicios que ofrece el establecimiento y/o reservar para cenar o tomar algo.

## Planificación

| Requisito | Respuesta |
|---|---|
| **Temática** | Página web de un bar con terraza |
| **Objetivo** | Consultar la carta y los horarios, buscar platos, solicitar una reserva y saber si hace buen tiempo para la terraza |
| **Target** | Vecinos, estudiantes y turistas de 20 a 50 años |
| **Alcance** | Local (Alcalá de Henares) |
| **Nombre del sitio** | Bar Pleasure |
| **Logo del sitio** | `img/logotipo.png` |
| **Paleta de colores** | Fondo `#1C1614`, tarjetas `#2A211E`, burdeos `#7B1E3A`, crema `#F3E9DC`, dorado `#C89B5C` |
| **Nombre y URL de la API externa** | Open-Meteo: https://api.open-meteo.com/v1/forecast |
| **Tipografía principal** | Fraunces (títulos) |
| **Tipografía secundaria** | Figtree (textos), 16px |
| **Repositorio GitHub** | https://github.com/jhmartinez19/END-TERM-bar_pleasure-Lenguaje_de-_Marcas |
| **Despliegue Vercel** | https://bar-pleasure.vercel.app/ |

## Funcionamiento de la web

- **Menú:** lleva a cada sección de la página. Se puede ocultar y volver a mostrar con el botón "Menú".

  ![Portada y menú](img/capturas/portada.png)

- **Modo claro:** un botón cambia los colores de toda la web de oscuro a claro.

  ![Carta en modo claro](img/capturas/modo-claro.png)

- **Carta:** está dividida en tapas, platos principales, postres y bebidas, en desplegables. El buscador muestra solo los productos que coinciden con lo que se escribe.

  ![Carta con desplegables](img/capturas/carta.png)

  ![Buscador filtrando por la palabra vino](img/capturas/buscador.png)

- **Terraza hoy:** muestra la temperatura y la lluvia actuales en Alcalá de Henares. Si hay 10 ºC o más y no llueve, recomienda la terraza. Si no se pueden cargar los datos, aparece un aviso.

  ![Tiempo actual en la terraza](img/capturas/terraza.png)

  ![Aviso cuando no se puede cargar el tiempo](img/capturas/terraza-error.png)

- **Reservas:** formulario con nombre, fecha, hora, personas y zona. La zona es opcional, porque el bar asigna la mesa según la disponibilidad. Es una demostración y no se guardan los datos.

  ![Formulario de reservas](img/capturas/reservas.png)

- **Contacto:** dirección, teléfono, correo y tabla con los horarios.

  ![Contacto y horarios](img/capturas/contacto.png)

- **Versión móvil:** la web se adapta a la pantalla. En el ordenador la terraza está a la derecha y en el móvil pasa arriba.

  ![Web en un móvil](img/capturas/movil.png)


## Tecnologías

- **HTML y CSS:** estructura y diseño de la web.
- **JavaScript:** botones, buscador y conexión con la API.
- **Open-Meteo:** datos del tiempo.
- **GitHub y Vercel:** control de versiones y publicación.

## Declaración transparente de IA

- **Gemini**  Brainstorming de la idea y Generación de las imágenes de la carta y de los dos bocetos.
- **Claude** Ayuda para las fuentes del readme y de insercción de las imágenes y resolución, con ejemplos, de bugs que no he podido resolver.

## Autor

Jorge Hernández Martínez - Lenguajes de Marcas, DAM
