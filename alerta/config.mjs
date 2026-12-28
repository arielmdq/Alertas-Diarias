// =====================================================================
//  CONFIGURACIÓN DE LAS ALERTAS
//  Este es el único archivo que necesitás tocar para cambiar valores.
//  (Los horarios de los chequeos están en el workflow: buscaolas-alerta.yml)
//
//  Cómo editarlo en GitHub: abrí este archivo en tu repo, tocá el
//  lápiz ✏️, cambiá lo que quieras y tocá "Commit changes".
//  Cuidado: dejá las comillas, las comas y las llaves como están.
// =====================================================================

export const CONFIG = {
  // Link de la app (se usa en los mensajes de prueba)
  appUrl: "https://buscaolas.netlify.app/",

  // ───────────────────────── OLAS Y LLUVIA ─────────────────────────
  olas: {
    // Lugar del pronóstico (Mar del Plata). Cambiá estos dos números si querés otro spot.
    lat: -38.0055,
    lon: -57.5426,

    // Cuántos días hacia adelante mira, contando desde hoy (0 = solo hoy).
    // Máximo 6, pero pasando de 4 el viento no tiene pronóstico confiable.
    diasAdelante: 4,

    // Horas del día que se evalúan para las ventanas (hora argentina). La app usa de 5 a 19.
    horaInicio: 5,
    horaFin: 19,

    // 🟢 VENTANA = viento bueno + olas con energía suficiente.
    // Cuántas horas seguidas hacen falta para que cuente como ventana:
    minHorasVentana: 2,
    // Energía mínima de las olas para que una hora cuente como 🟢.
    // Energía = altura² × período × 10. Referencia: 40 débil, 70 media, 150 fuerte.
    energiaMinimaVerde: 70,

    // 🌧️ LLUVIA
    // true = avisa los días y horarios de lluvia, con los milímetros. false = no avisa lluvia.
    avisarLluvia: true,
    // Horas del día en que se busca lluvia (hora argentina):
    lluviaHoraInicio: 5,
    lluviaHoraFin: 23,
    // Lluvia total mínima (en mm, sumando los tramos que se juntan) para que se avise. Sirve para ignorar garúas
    // de 0,1 o 0,2 mm. Poné 0 si querés que avise cualquier lluvia, por mínima que sea.
    lluviaMinMm: 0.5,
    // Si entre dos tramos de lluvia del mismo día hay hasta esta cantidad de horas SIN lluvia,
    // se juntan en una sola línea (con el promedio de los mm de cada tramo). Ej: con 4, lluvia de 7–9h y de 11–15h
    // y de 18–21h sale "7–21h". Poné 0 para no juntar nada, o 24 para una sola línea por día.
    lluviaUnirHuecoHoras: 4,

    // true  = te escribe solo cuando aparece algo NUEVO (una ventana o una lluvia que antes no estaba).
    // false = te escribe en cada chequeo (5 veces por día) con todo lo que haya.
    soloSiHayNovedad: true,

    // FORMATO DE LOS MENSAJES: una línea por ventana 🟢 y una por lluvia 🌧️.
    // Podés cambiar el texto y mover o borrar los {marcadores}.
    // Marcadores para las dos:
    //   {dia}     Dom, Lun, Mar...    {fecha}   8/11 (no se usa por defecto)
    //   {horas}   5–7                 {desde} {hasta}   hora de inicio y de fin
    // Solo para la ventana 🟢:
    //   {energia} 73–78               {clase}   Media, Fuerte...
    //   {viento}  NO/NNO/N (direcciones)   {vel}  18–23 (en km/h)
    //   {swell}   SSE (dirección del swell)   {altura}  1,2–1,5 (en m)   {periodo}  11.0 (en s)
    // Solo para la lluvia 🌧️:
    //   {mm}      1,2 (milímetros del tramo; si se juntaron varios tramos, el promedio de ellos)
    mensajes: {
      ventana: "{dia} 🟢 {horas}h energía {energia}",
      lluvia: "{dia} 🌧️ lluvia {horas}h {mm}mm",
      // Marca que se agrega adelante de lo nuevo, solo cuando el mensaje mezcla cosas nuevas y viejas
      marcaNuevo: "🆕 ",
    },

    // Qué se considera VIENTO BUENO para una ventana. Es la misma regla que usa la app (script.js).
    // Si algún día la cambiás en la app, cambiala también acá.
    //   direcciones: de dónde sopla
    //   maxKmh: velocidad máxima en km/h, inclusive (19 = "menos de 20", 11 = "menos de 12")
    reglasViento: [
      { direcciones: ["N", "SO", "SSO"], maxKmh: 19 },
      { direcciones: ["NNO", "NO", "ONO", "O", "OSO"], maxKmh: 45 },
      { direcciones: ["NE", "ENE", "E", "ESE", "SE", "SSE"], maxKmh: 11 },
    ],
  },

  // ───────────────────────── PRECIOS ─────────────────────────
  precios: {
    // Avisa cuando un activo se mueve este porcentaje (hacia arriba o hacia abajo).
    // Ejemplo: 2 = avisa a ±2%. Si sigue moviéndose, avisa de nuevo a ±4%, ±6%, etc.
    // Como máximo una vez por nivel por día. Cambiá este número cuando quieras.
    umbralPorcentaje: 2,

    // Si un activo no se puede leer (símbolo mal escrito o la fuente no responde):
    // true  = te manda un aviso "⚠️ No pude leer este activo" (una vez por día).
    // false = no te avisa nada (el activo simplemente se saltea).
    avisarErrores: false,

    // Lista de activos. Para AGREGAR uno copiá una línea entera y cambiá los datos
    // (cada línea termina con coma). Para SACAR uno borrá su línea (o ponele // adelante).
    //
    //   nombre : cómo aparece en el mensaje (cualquier texto, sin repetir)
    //   fuente : "coingecko" para cripto, "yahoo" para acciones y CEDEARs
    //   id     : coingecko -> el id de la moneda (ej: "bitcoin", "ethereum", "solana")
    //            yahoo     -> el símbolo de Yahoo Finance (ej: "SPY.BA" es el CEDEAR en pesos,
    //                         "SPY" sería el ETF en dólares)
    //   moneda : "USD" o "ARS" (solo para mostrar el precio con el signo correcto)
    //
    // Variación que se mide: cripto = últimas 24 hs. Acciones = contra el cierre anterior.
    activos: [
      { nombre: "BTC", fuente: "coingecko", id: "bitcoin", moneda: "USD" },
      { nombre: "ETH", fuente: "coingecko", id: "ethereum", moneda: "USD" },
      { nombre: "SPY", fuente: "yahoo", id: "SPY.BA", moneda: "ARS" },
      { nombre: "GLD", fuente: "yahoo", id: "GLD.BA", moneda: "ARS" },
      { nombre: "VIST", fuente: "yahoo", id: "VIST.BA", moneda: "ARS" },
      { nombre: "YPFD", fuente: "yahoo", id: "YPFD.BA", moneda: "ARS" },
    ],
  },
};
