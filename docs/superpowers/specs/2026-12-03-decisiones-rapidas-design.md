# Más decisiones rápidas: sustos y oportunidades con reloj

Alessandro, 3-dic-2026. Aprobado en la conversación.

## Para qué

«Súbele un poco el porcentaje de aparición de las decisiones rápidas, ya sean
buenas o malas, como secuestros, ultimátums, cierres de ventas que tengas que
decidir rápido. Basate en cosas que hayan pasado en la vida real, busca
influencia de otros juegos. Ve más allá.»

Hoy hay 3 sustos (asalto, lunes negro, la llamada del «banco»), 16% por etapa
desde la etapa 2, cada uno una vez por vida, y ninguno bueno. En una vida de 20
a 65 salen 2 o 3.

## Qué se construye

- **Frecuencia:** 16% → 33% por etapa (`SUSTO_PROB`), una como mucho por etapa,
  ninguna repetida en la misma vida. Meta: unas 6 por vida de 20 a 65.
- **18 nuevas** (ids 9870-9887), mitad buenas y mitad malas, inspiradas en
  casos reales con nombres inventados:
  - Malas: secuestro virtual, corrida bancaria (corralito 2001, SVB 2023),
    el jefe falso por videollamada (Hong Kong 2024), la app que congela los
    retiros (FTX 2022), firmar con fecha atrasada (Enron, backdating 2006), la
    coima en el control, el terremoto en el piso 14 (Chile 2010, México 2017),
    el secuestro de datos (Colonial Pipeline, NotPetya), el choque con efectivo
    para no llamar al seguro.
  - Buenas o tentadoras: la acción que sube 300% (GameStop 2021), el dato del
    amigo (Martha Stewart, ImClone), el remate, la ronda de la startup de un
    amigo, el ascensor con el dueño de la empresa más grande, la oferta que
    vence antes de colgar, la billetera con 2.000 dólares, alguien que se
    desmaya frente a ti, el vuelo sobrevendido (United 2017).
- **Influencias de otros juegos:**
  - Telltale (*The Walking Dead*): un tercio deja una consecuencia que vuelve
    años después, con el `luego` que ya existe (ids 7801-7812 en
    CONSECUENCIAS). Algunas se sortean (la startup puede valer 20 veces más o
    quebrar).
  - *Mass Effect*, interrupciones: en las buenas, no decidir no castiga; solo
    pierdes la oportunidad (`bueno: true`, `porTi` neutro).
  - *Detroit* / *Until Dawn*: el reloj de 4 a 9 segundos según la urgencia;
    resultados inciertos con `azar` y `chk`, que ya existen.
- **Condiciones:** `cartera` (ya existe), `conJefe`, `familia`. Una escena que
  no tiene sentido para tu vida no te toca.
- **Dibujos:** en vez de 18 nuevos, 7 escenarios reutilizables (calle,
  pantallas, casa con teléfono, oficina, auto, edificio, aeropuerto) que cada
  susto arma con sus detalles (`escena: { fondo, ... }`). Los 3 actuales
  siguen igual.

## Enfoques considerados

1. **Un dibujo propio por susto**, como los 3 de hoy. Más vistoso, pero 18
   dibujos son la mayor parte del trabajo y del peso del archivo.
2. **Escenarios reutilizables con detalles** (elegido). Cada escenario lleva
   lo que cambia (texto en pantalla, cifra, persona, objeto); el archivo
   crece poco y sumar un susto nuevo es solo datos.
3. **Sin dibujo, solo la tarjeta con reloj.** Lo más barato, pero pierde la
   cinemática, que es lo que hace sentir el susto.

## Lo que no cambia

- El componente `SustoRapido` y su reloj; los 3 sustos actuales.
- El contrato con SurEconomics: ni imports, ni claves de `localStorage`, ni
  estilos fuera de `.ea-root`, ni temporizadores nuevos.
- Los guardados: los ids nuevos entran por `IDS_SUSTO` y `IDS_CONSEC`, que ya
  se sanean.

## Decisiones mías (Claude)

- La plata de la billetera y del vuelo no escala con el cargo (`PLATA_FIJA`):
  2.000 dólares son 2.000 dólares para un pasante y para un socio.
- La oferta que vence reusa la cadena del headhunter (`mudaFirma`, huellas
  `saltaste` y `leal`, consecuencias 7101 y 7105).
- Prueba nueva `npm run sustos`: datos válidos, ids sin choques, consecuencias
  que existen, condiciones, y cuántas salen por vida.
