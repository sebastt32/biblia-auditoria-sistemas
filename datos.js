/*
 * Contenido de la Biblia de Auditoría de Sistemas.
 * Marco: ISO/IEC 27001:2022 e ISO/IEC 27002:2022.
 *
 * Cada ficha tiene los cinco campos de la guía:
 *   norma + numeral, objetivo, evidencia, prueba y riesgo.
 * "claves" alimenta el índice de palabras clave.
 * "alias" son términos de búsqueda alternativos que no se muestran.
 */

window.BLOQUES = [
  { id: "sgsi", nombre: "Sistema de gestión", detalle: "ISO/IEC 27001, cláusulas 4 a 10" },
  { id: "org", nombre: "Controles organizacionales", detalle: "ISO/IEC 27002, capítulo 5" },
  { id: "per", nombre: "Controles de personas", detalle: "ISO/IEC 27002, capítulo 6" },
  { id: "fis", nombre: "Controles físicos", detalle: "ISO/IEC 27002, capítulo 7" },
  { id: "tec", nombre: "Controles tecnológicos", detalle: "ISO/IEC 27002, capítulo 8" }
];

const N27001 = "ISO/IEC 27001:2022";
const N27002 = "ISO/IEC 27002:2022";

window.FICHAS = [
  /* ---------- ISO/IEC 27001: sistema de gestión ---------- */
  {
    n: "4.3", norma: N27001, tipo: "cláusula", bloque: "sgsi",
    titulo: "Alcance del sistema de gestión",
    objetivo: "Delimitar qué procesos, sedes, sistemas e interfaces con terceros quedan cubiertos por el sistema de gestión.",
    evidencia: [
      "Documento de alcance aprobado",
      "Mapa de procesos e interfaces con terceros",
      "Justificación de las exclusiones"
    ],
    prueba: "Inspección documental y recorrido para contrastar el alcance declarado con la operación real.",
    riesgo: "Procesos críticos quedan por fuera del sistema y nadie gestiona sus riesgos.",
    claves: ["Alcance"],
    alias: "sgsi limites fronteras exclusiones"
  },
  {
    n: "5.2", norma: N27001, tipo: "cláusula", bloque: "sgsi",
    titulo: "Política de seguridad de la información",
    objetivo: "Fijar el compromiso de la alta dirección y el marco para definir los objetivos de seguridad.",
    evidencia: [
      "Política firmada y vigente",
      "Acta de aprobación por la dirección",
      "Registro de divulgación al personal"
    ],
    prueba: "Inspección de la política e indagación con una muestra de empleados sobre su contenido.",
    riesgo: "La seguridad queda sin apoyo de la dirección y cada área actúa con criterio propio.",
    claves: ["Política"],
    alias: "liderazgo compromiso direccion"
  },
  {
    n: "6.1.2", norma: N27001, tipo: "cláusula", bloque: "sgsi",
    titulo: "Evaluación de riesgos de seguridad de la información",
    objetivo: "Identificar, analizar y valorar los riesgos con un método definido que dé resultados comparables.",
    evidencia: [
      "Metodología de riesgos aprobada",
      "Matriz de riesgos con dueño asignado",
      "Criterios de aceptación del riesgo"
    ],
    prueba: "Re-ejecución de la valoración sobre una muestra de riesgos para comprobar que el método da el mismo resultado.",
    riesgo: "Amenazas relevantes sin detectar y controles asignados sin una prioridad real.",
    claves: ["Riesgos"],
    alias: "analisis valoracion matriz amenazas probabilidad impacto"
  },
  {
    n: "6.1.3", norma: N27001, tipo: "cláusula", bloque: "sgsi",
    titulo: "Tratamiento de riesgos y Declaración de aplicabilidad",
    objetivo: "Decidir cómo se trata cada riesgo y justificar qué controles aplican y cuáles se excluyen.",
    evidencia: [
      "Plan de tratamiento aprobado por los dueños del riesgo",
      "Declaración de aplicabilidad vigente",
      "Aceptación formal de los riesgos residuales"
    ],
    prueba: "Trazabilidad de una muestra de riesgos hasta su control en la Declaración de aplicabilidad y verificación de que está implementado.",
    riesgo: "Controles declarados que no existen en la práctica y riesgos residuales que nadie aceptó.",
    claves: ["Riesgos", "Declaración de aplicabilidad"],
    alias: "soa anexo a riesgo residual plan de tratamiento"
  },
  {
    n: "7.3", norma: N27001, tipo: "cláusula", bloque: "sgsi",
    titulo: "Toma de conciencia",
    objetivo: "Lograr que el personal conozca la política, su aporte al sistema y las consecuencias de incumplir.",
    evidencia: [
      "Plan anual de sensibilización",
      "Listas de asistencia y evaluaciones",
      "Resultados de simulacros de phishing"
    ],
    prueba: "Indagación mediante entrevistas a una muestra de empleados de distintas áreas.",
    riesgo: "Errores humanos e ingeniería social que prosperan por desconocimiento.",
    claves: ["Concienciación"],
    alias: "sensibilizacion capacitacion cultura phishing"
  },
  {
    n: "9.2", norma: N27001, tipo: "cláusula", bloque: "sgsi",
    titulo: "Auditoría interna",
    objetivo: "Comprobar a intervalos planificados que el sistema cumple la norma y se mantiene eficaz.",
    evidencia: [
      "Programa anual de auditoría",
      "Informes de auditoría con sus hallazgos",
      "Soporte de independencia y competencia de los auditores"
    ],
    prueba: "Inspección del programa y de los informes para verificar la cobertura del alcance y la independencia del auditor.",
    riesgo: "Incumplimientos que persisten sin detección hasta la auditoría externa o un incidente.",
    claves: ["Auditoría interna"],
    alias: "programa de auditoria hallazgos auditor"
  },
  {
    n: "9.3", norma: N27001, tipo: "cláusula", bloque: "sgsi",
    titulo: "Revisión por la dirección",
    objetivo: "Asegurar que la alta dirección evalúa el desempeño del sistema y decide mejoras y recursos.",
    evidencia: [
      "Actas de revisión con las entradas exigidas",
      "Indicadores presentados a la dirección",
      "Decisiones con responsable y fecha"
    ],
    prueba: "Inspección de las actas frente a las entradas del numeral 9.3.2 y seguimiento de las decisiones tomadas.",
    riesgo: "El sistema opera sin dirección ni recursos y pierde alineación con el negocio.",
    claves: ["Revisión por la dirección"],
    alias: "gerencia comite indicadores desempeño"
  },
  {
    n: "10.2", norma: N27001, tipo: "cláusula", bloque: "sgsi",
    titulo: "No conformidad y acción correctiva",
    objetivo: "Corregir las no conformidades y eliminar su causa para que no vuelvan a ocurrir.",
    evidencia: [
      "Registro de no conformidades",
      "Análisis de causa raíz",
      "Cierre con verificación de eficacia"
    ],
    prueba: "Seguimiento de una muestra de hallazgos desde su apertura hasta la verificación de eficacia.",
    riesgo: "Los mismos fallos reaparecen porque solo se corrigió el síntoma.",
    claves: ["No conformidades", "Auditoría interna"],
    alias: "accion correctiva causa raiz mejora continua plan de accion"
  },

  /* ---------- ISO/IEC 27002, capítulo 5: organizacionales ---------- */
  {
    n: "5.1", norma: N27002, tipo: "control", bloque: "org",
    titulo: "Políticas de seguridad de la información",
    objetivo: "Mantener políticas por tema aprobadas, comunicadas y revisadas de forma periódica.",
    evidencia: [
      "Listado de políticas con versión y fecha",
      "Registro de la revisión periódica",
      "Constancia de aceptación por el personal"
    ],
    prueba: "Inspección documental de la vigencia y aprobación de una muestra de políticas.",
    riesgo: "Reglas desactualizadas o desconocidas que no se pueden exigir.",
    claves: ["Política"],
    alias: "normas internas lineamientos directrices"
  },
  {
    n: "5.3", norma: N27002, tipo: "control", bloque: "org",
    titulo: "Segregación de funciones",
    objetivo: "Separar las tareas incompatibles para que nadie pueda cometer y ocultar un fraude o un error.",
    evidencia: [
      "Matriz de funciones incompatibles",
      "Listado de roles por usuario",
      "Excepciones aprobadas con control compensatorio"
    ],
    prueba: "Análisis de datos con CAATs sobre los perfiles para detectar usuarios con roles en conflicto.",
    riesgo: "Fraude o errores sin detección por concentrar funciones en una sola persona.",
    claves: ["Segregación de funciones", "Control de acceso"],
    alias: "sod separacion de tareas conflicto de roles incompatibles"
  },
  {
    n: "5.9", norma: N27002, tipo: "control", bloque: "org",
    titulo: "Inventario de información y otros activos asociados",
    objetivo: "Conocer qué activos existen y quién responde por cada uno.",
    evidencia: [
      "Inventario actualizado con propietario",
      "Procedimiento de alta y baja de activos",
      "Resultado de la última conciliación"
    ],
    prueba: "Muestreo en dos sentidos: del inventario al activo físico y del activo observado al inventario.",
    riesgo: "Activos sin dueño quedan sin protección, sin parches y fuera del análisis de riesgos.",
    claves: ["Inventario de activos"],
    alias: "cmdb propietario equipos hardware software"
  },
  {
    n: "5.12", norma: N27002, tipo: "control", bloque: "org",
    titulo: "Clasificación de la información",
    objetivo: "Dar a la información un nivel de protección acorde con su confidencialidad, integridad y disponibilidad.",
    evidencia: [
      "Esquema de clasificación aprobado",
      "Inventario con el nivel asignado",
      "Documentos etiquetados según el esquema"
    ],
    prueba: "Inspección de una muestra de documentos y repositorios para verificar que el nivel asignado coincide con el esquema.",
    riesgo: "Información sensible tratada como pública y expuesta a divulgación.",
    claves: ["Clasificación de la información"],
    alias: "etiquetado confidencial publica reservada niveles"
  },
  {
    n: "5.15", norma: N27002, tipo: "control", bloque: "org",
    titulo: "Control de acceso",
    objetivo: "Limitar el acceso a la información y a los sistemas según la necesidad del negocio.",
    evidencia: [
      "Política de control de acceso",
      "Matriz de roles y perfiles",
      "Reglas de acceso configuradas en los sistemas"
    ],
    prueba: "Inspección de la política y comparación con los permisos reales de una muestra de usuarios.",
    riesgo: "Usuarios con más permisos de los necesarios consultan o alteran información.",
    claves: ["Control de acceso"],
    alias: "permisos minimo privilegio necesidad de saber perfiles"
  },
  {
    n: "5.17", norma: N27002, tipo: "control", bloque: "org",
    titulo: "Información de autenticación",
    objetivo: "Controlar la entrega y el manejo de contraseñas y otros secretos para que solo los use su titular.",
    evidencia: [
      "Procedimiento de entrega y restablecimiento de credenciales",
      "Parámetros de longitud, bloqueo y vigencia",
      "Cambio obligatorio de la clave inicial"
    ],
    prueba: "Inspección de los parámetros de contraseña y re-ejecución de un restablecimiento para verificar que se valida la identidad.",
    riesgo: "Suplantación de usuarios por claves débiles, compartidas o entregadas sin verificar identidad.",
    claves: ["Contraseñas"],
    alias: "password clave credenciales autenticacion secretos"
  },
  {
    n: "5.18", norma: N27002, tipo: "control", bloque: "org",
    titulo: "Derechos de acceso",
    objetivo: "Otorgar, revisar, modificar y retirar los accesos conforme a la política y a los cambios del personal.",
    evidencia: [
      "Solicitudes de acceso aprobadas",
      "Actas de revisión periódica de accesos",
      "Listado de retirados frente a cuentas activas"
    ],
    prueba: "Cruce con CAATs de la nómina de retirados contra las cuentas activas y muestreo de altas frente a su aprobación.",
    riesgo: "Cuentas huérfanas o permisos acumulados que se usan para accesos indebidos.",
    claves: ["Control de acceso", "Retiro de personal"],
    alias: "altas bajas recertificacion revision de usuarios cuentas huerfanas"
  },
  {
    n: "5.19", norma: N27002, tipo: "control", bloque: "org",
    titulo: "Seguridad de la información en las relaciones con proveedores",
    objetivo: "Gestionar los riesgos que aparecen cuando un proveedor accede a la información o presta un servicio.",
    evidencia: [
      "Política de seguridad para proveedores",
      "Listado de proveedores por criticidad",
      "Evaluación de riesgo previa a la contratación"
    ],
    prueba: "Inspección de la evaluación de riesgo de una muestra de proveedores críticos.",
    riesgo: "Un tercero con controles débiles se convierte en la puerta de entrada a la organización.",
    claves: ["Proveedores"],
    alias: "terceros contratistas outsourcing cadena de suministro"
  },
  {
    n: "5.22", norma: N27002, tipo: "control", bloque: "org",
    titulo: "Seguimiento, revisión y gestión de cambios de los servicios de proveedores",
    objetivo: "Verificar de forma continua que el proveedor cumple lo pactado en seguridad y en niveles de servicio.",
    evidencia: [
      "Informes de niveles de servicio",
      "Informes de aseguramiento del proveedor, como SOC 2",
      "Actas de las reuniones de seguimiento"
    ],
    prueba: "Inspección de los informes del período y verificación del seguimiento dado a los incumplimientos.",
    riesgo: "El servicio se degrada o el proveedor incumple sin que la organización lo advierta.",
    claves: ["Proveedores"],
    alias: "sla ans terceros contrato desempeño"
  },
  {
    n: "5.23", norma: N27002, tipo: "control", bloque: "org",
    titulo: "Seguridad de la información para el uso de servicios en la nube",
    objetivo: "Definir cómo se adquieren, usan, administran y abandonan los servicios en la nube.",
    evidencia: [
      "Política de uso de servicios en la nube",
      "Contrato con las responsabilidades de cada parte",
      "Configuración de seguridad de las cuentas"
    ],
    prueba: "Inspección de la configuración de almacenamiento público, doble factor y registros frente a la política.",
    riesgo: "Datos expuestos por una mala configuración o dependencia del proveedor sin plan de salida.",
    claves: ["Nube", "Proveedores"],
    alias: "cloud aws azure saas responsabilidad compartida"
  },
  {
    n: "5.24", norma: N27002, tipo: "control", bloque: "org",
    titulo: "Planificación y preparación de la gestión de incidentes",
    objetivo: "Tener procesos, roles y canales definidos para responder a los incidentes de seguridad.",
    evidencia: [
      "Procedimiento de gestión de incidentes",
      "Roles y contactos del equipo de respuesta",
      "Registros de simulacros"
    ],
    prueba: "Inspección del procedimiento e indagación con el equipo de respuesta sobre su rol.",
    riesgo: "Respuesta improvisada y tardía que amplía el daño del incidente.",
    claves: ["Incidentes"],
    alias: "csirt plan de respuesta escalamiento brecha"
  },
  {
    n: "5.26", norma: N27002, tipo: "control", bloque: "org",
    titulo: "Respuesta a incidentes de seguridad de la información",
    objetivo: "Atender cada incidente siguiendo los procedimientos documentados.",
    evidencia: [
      "Bitácora de incidentes con tiempos de atención",
      "Soporte de contención y recuperación",
      "Informe posterior con lecciones aprendidas"
    ],
    prueba: "Seguimiento de una muestra de incidentes desde el reporte hasta el cierre, midiendo los tiempos frente a lo definido.",
    riesgo: "Incidentes mal contenidos que se repiten o se extienden a otros sistemas.",
    claves: ["Incidentes"],
    alias: "contencion erradicacion recuperacion brecha lecciones aprendidas"
  },
  {
    n: "5.30", norma: N27002, tipo: "control", bloque: "org",
    titulo: "Preparación de las TIC para la continuidad del negocio",
    objetivo: "Asegurar que la tecnología se recupere dentro de los tiempos que el negocio necesita.",
    evidencia: [
      "Análisis de impacto con RTO y RPO",
      "Plan de recuperación ante desastres",
      "Informes de las pruebas de recuperación"
    ],
    prueba: "Inspección de la última prueba de recuperación y comparación del tiempo obtenido con el RTO definido.",
    riesgo: "Interrupción prolongada de servicios críticos por planes inexistentes o nunca probados.",
    claves: ["Continuidad del negocio"],
    alias: "drp bcp bia contingencia desastre recuperacion"
  },
  {
    n: "5.31", norma: N27002, tipo: "control", bloque: "org",
    titulo: "Requisitos legales, estatutarios, reglamentarios y contractuales",
    objetivo: "Identificar y cumplir las obligaciones legales y contractuales en seguridad de la información.",
    evidencia: [
      "Matriz de requisitos legales actualizada",
      "Responsable asignado por obligación",
      "Evaluación periódica de cumplimiento"
    ],
    prueba: "Inspección de la matriz y verificación del cumplimiento de una muestra de obligaciones.",
    riesgo: "Sanciones, demandas o pérdida de contratos por incumplimiento.",
    claves: ["Cumplimiento legal"],
    alias: "normatividad regulacion leyes contratos matriz legal"
  },
  {
    n: "5.34", norma: N27002, tipo: "control", bloque: "org",
    titulo: "Privacidad y protección de datos personales",
    objetivo: "Proteger los datos personales conforme a la ley y a los contratos aplicables.",
    evidencia: [
      "Política de tratamiento de datos",
      "Autorizaciones de los titulares",
      "Inventario de bases de datos personales"
    ],
    prueba: "Inspección de una muestra de autorizaciones y de la atención dada a consultas y reclamos de titulares.",
    riesgo: "Sanciones del regulador y daño reputacional por uso indebido de datos personales.",
    claves: ["Datos personales", "Cumplimiento legal"],
    alias: "habeas data ley 1581 pii privacidad titulares"
  },

  /* ---------- ISO/IEC 27002, capítulo 6: personas ---------- */
  {
    n: "6.1", norma: N27002, tipo: "control", bloque: "per",
    titulo: "Selección",
    objetivo: "Verificar los antecedentes de los candidatos antes de vincularlos, en proporción al riesgo del cargo.",
    evidencia: [
      "Procedimiento de selección",
      "Soportes de verificación de antecedentes",
      "Lista de cargos críticos"
    ],
    prueba: "Inspección de las carpetas de una muestra de ingresos recientes en cargos críticos.",
    riesgo: "Ingreso de personal no idóneo con acceso a información sensible.",
    claves: ["Selección de personal"],
    alias: "contratacion antecedentes referencias recursos humanos"
  },
  {
    n: "6.3", norma: N27002, tipo: "control", bloque: "per",
    titulo: "Concienciación, educación y formación en seguridad de la información",
    objetivo: "Dar al personal formación periódica en seguridad acorde con su función.",
    evidencia: [
      "Plan de formación por rol",
      "Registros de asistencia y evaluación",
      "Material actualizado de las campañas"
    ],
    prueba: "Inspección de los registros para calcular la cobertura e indagación con una muestra de asistentes.",
    riesgo: "Personal que no reconoce las amenazas ni sabe a quién reportarlas.",
    claves: ["Concienciación"],
    alias: "capacitacion sensibilizacion entrenamiento phishing induccion"
  },
  {
    n: "6.5", norma: N27002, tipo: "control", bloque: "per",
    titulo: "Responsabilidades después de la terminación o el cambio de empleo",
    objetivo: "Mantener las obligaciones de seguridad cuando una persona se retira o cambia de cargo.",
    evidencia: [
      "Lista de verificación de retiro",
      "Acta de devolución de activos",
      "Retiro de accesos con fecha"
    ],
    prueba: "Comparación de la fecha de retiro con la fecha de desactivación de cuentas en una muestra de retirados.",
    riesgo: "Exempleados que conservan accesos o información de la organización.",
    claves: ["Retiro de personal", "Control de acceso"],
    alias: "desvinculacion paz y salvo baja exempleado traslado"
  },
  {
    n: "6.6", norma: N27002, tipo: "control", bloque: "per",
    titulo: "Acuerdos de confidencialidad o no divulgación",
    objetivo: "Formalizar por escrito la obligación de proteger la información de la organización.",
    evidencia: [
      "Modelo de acuerdo vigente",
      "Acuerdos firmados por empleados y contratistas",
      "Registro de revisión del modelo"
    ],
    prueba: "Inspección de los acuerdos firmados en una muestra de empleados y terceros.",
    riesgo: "Divulgación de información sin base contractual para reclamar.",
    claves: ["Confidencialidad", "Proveedores"],
    alias: "nda no divulgacion reserva secreto"
  },
  {
    n: "6.7", norma: N27002, tipo: "control", bloque: "per",
    titulo: "Trabajo remoto",
    objetivo: "Proteger la información que se consulta, procesa o guarda fuera de las instalaciones.",
    evidencia: [
      "Política de trabajo remoto",
      "Configuración de VPN y doble factor",
      "Listado de equipos autorizados"
    ],
    prueba: "Inspección de la configuración de acceso remoto y observación de una conexión real.",
    riesgo: "Fuga o acceso no autorizado desde redes y equipos que la organización no controla.",
    claves: ["Teletrabajo"],
    alias: "vpn trabajo en casa remoto home office"
  },

  /* ---------- ISO/IEC 27002, capítulo 7: físicos ---------- */
  {
    n: "7.2", norma: N27002, tipo: "control", bloque: "fis",
    titulo: "Entrada física",
    objetivo: "Permitir el ingreso a las áreas seguras solo a las personas autorizadas.",
    evidencia: [
      "Registros del sistema de control de ingreso",
      "Bitácora de visitantes",
      "Listado de autorizados por área"
    ],
    prueba: "Observación del ingreso al centro de datos y cruce del listado de autorizados con los registros de entrada.",
    riesgo: "Ingreso de personas no autorizadas con posibilidad de robo o sabotaje.",
    claves: ["Seguridad física"],
    alias: "centro de datos datacenter porteria tarjetas biometrico visitantes"
  },
  {
    n: "7.4", norma: N27002, tipo: "control", bloque: "fis",
    titulo: "Seguimiento de la seguridad física",
    objetivo: "Vigilar las instalaciones de forma continua para detectar accesos físicos no autorizados.",
    evidencia: [
      "Cobertura y ubicación de las cámaras",
      "Tiempo de retención de las grabaciones",
      "Registro de alarmas atendidas"
    ],
    prueba: "Observación de la cobertura y solicitud de una grabación de fecha pasada para comprobar la retención.",
    riesgo: "Intrusiones físicas sin detección ni evidencia para investigarlas.",
    claves: ["Seguridad física"],
    alias: "cctv camaras alarmas vigilancia"
  },
  {
    n: "7.7", norma: N27002, tipo: "control", bloque: "fis",
    titulo: "Escritorio y pantalla limpios",
    objetivo: "Evitar que documentos y pantallas desatendidas dejen información a la vista.",
    evidencia: [
      "Política de escritorio y pantalla limpios",
      "Configuración del bloqueo automático de sesión",
      "Resultados de las rondas de verificación"
    ],
    prueba: "Observación mediante un recorrido por los puestos de trabajo fuera del horario laboral.",
    riesgo: "Información vista o sustraída por visitantes o personal no autorizado.",
    claves: ["Escritorio limpio"],
    alias: "pantalla bloqueo de sesion puesto de trabajo papeles"
  },
  {
    n: "7.10", norma: N27002, tipo: "control", bloque: "fis",
    titulo: "Medios de almacenamiento",
    objetivo: "Gestionar los medios durante su adquisición, uso, transporte y eliminación.",
    evidencia: [
      "Procedimiento de gestión de medios",
      "Registro de medios removibles autorizados",
      "Configuración de bloqueo o cifrado de puertos USB"
    ],
    prueba: "Inspección de la configuración de puertos y prueba de conexión de un medio no autorizado.",
    riesgo: "Pérdida o robo de información guardada en medios portátiles sin cifrar.",
    claves: ["Medios de almacenamiento", "Fuga de datos"],
    alias: "usb discos externos memorias removibles cintas"
  },
  {
    n: "7.14", norma: N27002, tipo: "control", bloque: "fis",
    titulo: "Eliminación o reutilización segura de equipos",
    objetivo: "Garantizar que no quede información ni software licenciado en un equipo antes de darlo de baja o reasignarlo.",
    evidencia: [
      "Procedimiento de borrado seguro",
      "Actas o certificados de borrado y destrucción",
      "Registro de equipos dados de baja"
    ],
    prueba: "Inspección de los certificados y verificación de un equipo listo para reasignar.",
    riesgo: "Recuperación de datos sensibles desde equipos desechados, vendidos o donados.",
    claves: ["Disposición de equipos", "Medios de almacenamiento"],
    alias: "borrado seguro destruccion baja de activos reciclaje sanitizacion"
  },

  /* ---------- ISO/IEC 27002, capítulo 8: tecnológicos ---------- */
  {
    n: "8.2", norma: N27002, tipo: "control", bloque: "tec",
    titulo: "Derechos de acceso privilegiado",
    objetivo: "Restringir y controlar la asignación y el uso de las cuentas con privilegios de administración.",
    evidencia: [
      "Listado de cuentas privilegiadas con responsable",
      "Aprobación de cada asignación",
      "Registros de uso de las cuentas de administrador"
    ],
    prueba: "Extracción del listado directamente del sistema, comparación con las aprobaciones y revisión de cuentas genéricas.",
    riesgo: "Abuso de privilegios o toma de control total del sistema por un atacante.",
    claves: ["Accesos privilegiados", "Control de acceso"],
    alias: "administrador root superusuario pam cuentas genericas"
  },
  {
    n: "8.5", norma: N27002, tipo: "control", bloque: "tec",
    titulo: "Autenticación segura",
    objetivo: "Verificar la identidad con mecanismos acordes con la sensibilidad de la información.",
    evidencia: [
      "Configuración del doble factor de autenticación",
      "Parámetros de bloqueo por intentos fallidos",
      "Sistemas sin doble factor y su justificación"
    ],
    prueba: "Re-ejecución de un inicio de sesión para comprobar el segundo factor y el bloqueo por intentos fallidos.",
    riesgo: "Ingreso con credenciales robadas por depender de un solo factor.",
    claves: ["Contraseñas", "Control de acceso"],
    alias: "mfa 2fa doble factor inicio de sesion login token"
  },
  {
    n: "8.7", norma: N27002, tipo: "control", bloque: "tec",
    titulo: "Protección contra malware",
    objetivo: "Prevenir y detectar el software malicioso, y recuperarse cuando logra entrar.",
    evidencia: [
      "Consola del antimalware con la cobertura",
      "Fecha de actualización de las firmas",
      "Detecciones del período y su tratamiento"
    ],
    prueba: "Inspección de la consola para comparar los equipos protegidos con el inventario de activos.",
    riesgo: "Secuestro de datos o robo de información a través de equipos sin protección.",
    claves: ["Malware"],
    alias: "antivirus ransomware virus edr codigo malicioso"
  },
  {
    n: "8.8", norma: N27002, tipo: "control", bloque: "tec",
    titulo: "Gestión de vulnerabilidades técnicas",
    objetivo: "Identificar las vulnerabilidades técnicas y tratarlas a tiempo según su criticidad.",
    evidencia: [
      "Informes de escaneo de vulnerabilidades",
      "Plan de remediación con plazos",
      "Soporte de los parches aplicados"
    ],
    prueba: "Comparación de dos escaneos consecutivos para verificar que las vulnerabilidades críticas se cerraron dentro del plazo.",
    riesgo: "Explotación de fallos conocidos que ya tenían parche disponible.",
    claves: ["Vulnerabilidades"],
    alias: "parches actualizaciones escaneo pentest cve"
  },
  {
    n: "8.9", norma: N27002, tipo: "control", bloque: "tec",
    titulo: "Gestión de la configuración",
    objetivo: "Definir, aplicar y vigilar configuraciones seguras de equipos, programas y redes.",
    evidencia: [
      "Líneas base de configuración aprobadas",
      "Informes de cumplimiento de la línea base",
      "Registro de desviaciones autorizadas"
    ],
    prueba: "Inspección de la configuración de una muestra de servidores frente a la línea base.",
    riesgo: "Servicios innecesarios y valores por defecto que facilitan un ataque.",
    claves: ["Configuración segura", "Vulnerabilidades"],
    alias: "hardening linea base endurecimiento valores por defecto"
  },
  {
    n: "8.12", norma: N27002, tipo: "control", bloque: "tec",
    titulo: "Prevención de fuga de datos",
    objetivo: "Detectar y evitar la salida no autorizada de información sensible.",
    evidencia: [
      "Reglas de la herramienta de prevención de fuga",
      "Alertas generadas y su gestión",
      "Canales vigilados: correo, web y USB"
    ],
    prueba: "Prueba controlada de envío de un archivo de ensayo con datos sensibles para verificar el bloqueo.",
    riesgo: "Extracción de información confidencial por correo, nube o medios removibles.",
    claves: ["Fuga de datos"],
    alias: "dlp exfiltracion filtracion perdida de datos"
  },
  {
    n: "8.13", norma: N27002, tipo: "control", bloque: "tec",
    titulo: "Copias de seguridad de la información",
    objetivo: "Contar con copias de la información, los programas y los sistemas, y probarlas con regularidad.",
    evidencia: [
      "Política de respaldo con frecuencia y retención",
      "Registros de ejecución de las copias",
      "Actas de las pruebas de restauración"
    ],
    prueba: "Re-ejecución de una restauración de muestra y revisión de los registros de copias fallidas.",
    riesgo: "Pérdida definitiva de información por copias inexistentes, fallidas o que no se pueden restaurar.",
    claves: ["Respaldos", "Continuidad del negocio"],
    alias: "backup copia de seguridad restauracion rpo retencion"
  },
  {
    n: "8.15", norma: N27002, tipo: "control", bloque: "tec",
    titulo: "Registro de eventos",
    objetivo: "Generar, proteger y analizar los registros de actividad, excepciones y fallos.",
    evidencia: [
      "Política de registros con tiempo de retención",
      "Configuración de auditoría en sistemas críticos",
      "Protección de los registros contra alteración"
    ],
    prueba: "Inspección de la configuración y solicitud de los registros de una fecha pasada para comprobar la retención.",
    riesgo: "Imposibilidad de investigar un incidente o de atribuir una acción a su autor.",
    claves: ["Registros de eventos"],
    alias: "logs bitacoras pistas de auditoria trazabilidad siem"
  },
  {
    n: "8.16", norma: N27002, tipo: "control", bloque: "tec",
    titulo: "Actividades de seguimiento",
    objetivo: "Vigilar redes, sistemas y aplicaciones para detectar comportamientos anómalos.",
    evidencia: [
      "Reglas de la herramienta de monitoreo",
      "Alertas del período y su tratamiento",
      "Procedimiento de escalamiento"
    ],
    prueba: "Seguimiento de una muestra de alertas desde que se generan hasta su cierre.",
    riesgo: "Ataques en curso que pasan inadvertidos durante semanas.",
    claves: ["Registros de eventos", "Incidentes"],
    alias: "monitoreo siem soc alertas anomalias deteccion"
  },
  {
    n: "8.20", norma: N27002, tipo: "control", bloque: "tec",
    titulo: "Seguridad de redes",
    objetivo: "Proteger las redes y sus dispositivos para resguardar la información que circula por ellas.",
    evidencia: [
      "Diagrama de red actualizado",
      "Reglas del cortafuegos con su justificación",
      "Registro de la revisión periódica de reglas"
    ],
    prueba: "Inspección de las reglas del cortafuegos para identificar permisos amplios, como cualquier origen hacia cualquier puerto.",
    riesgo: "Accesos no autorizados desde internet o entre segmentos internos.",
    claves: ["Redes"],
    alias: "firewall cortafuegos router switch wifi perimetro"
  },
  {
    n: "8.22", norma: N27002, tipo: "control", bloque: "tec",
    titulo: "Segregación de redes",
    objetivo: "Separar en redes distintas los grupos de servicios, usuarios y sistemas.",
    evidencia: [
      "Diagrama de segmentos y VLAN",
      "Reglas de filtrado entre segmentos",
      "Configuración de la red de invitados"
    ],
    prueba: "Prueba de conectividad desde la red de invitados o de usuarios hacia un servidor crítico.",
    riesgo: "Un equipo comprometido permite moverse lateralmente por toda la red.",
    claves: ["Redes"],
    alias: "vlan segmentacion dmz subredes invitados"
  },
  {
    n: "8.24", norma: N27002, tipo: "control", bloque: "tec",
    titulo: "Uso de criptografía",
    objetivo: "Definir y aplicar reglas para el uso del cifrado y la gestión de las claves.",
    evidencia: [
      "Política de criptografía",
      "Inventario de certificados y claves con vencimiento",
      "Configuración de cifrado en tránsito y en reposo"
    ],
    prueba: "Inspección de la configuración TLS de una aplicación y del cifrado de disco en una muestra de portátiles.",
    riesgo: "Datos legibles cuando se interceptan o cuando se pierde un equipo.",
    claves: ["Cifrado"],
    alias: "encriptacion criptografia tls https certificados llaves claves"
  },
  {
    n: "8.25", norma: N27002, tipo: "control", bloque: "tec",
    titulo: "Ciclo de vida de desarrollo seguro",
    objetivo: "Aplicar reglas de seguridad en todas las etapas del desarrollo de programas y sistemas.",
    evidencia: [
      "Metodología de desarrollo con actividades de seguridad",
      "Requisitos de seguridad de un proyecto",
      "Resultados de las pruebas de seguridad"
    ],
    prueba: "Seguimiento de un proyecto reciente por cada etapa para verificar que se ejecutaron las actividades de seguridad.",
    riesgo: "Aplicaciones en producción con fallos de seguridad desde el diseño.",
    claves: ["Desarrollo seguro"],
    alias: "sdlc software aplicaciones devsecops requisitos"
  },
  {
    n: "8.28", norma: N27002, tipo: "control", bloque: "tec",
    titulo: "Codificación segura",
    objetivo: "Aplicar principios de codificación segura para reducir las vulnerabilidades del software.",
    evidencia: [
      "Guía de codificación segura",
      "Informes de análisis estático de código",
      "Registros de revisión por pares"
    ],
    prueba: "Inspección de los informes de análisis de código y verificación de que los hallazgos críticos se corrigieron antes del despliegue.",
    riesgo: "Inyección de código, fallos de autenticación y otras debilidades explotables.",
    claves: ["Desarrollo seguro", "Vulnerabilidades"],
    alias: "owasp sast revision de codigo inyeccion sql programacion"
  },
  {
    n: "8.31", norma: N27002, tipo: "control", bloque: "tec",
    titulo: "Separación de los entornos de desarrollo, prueba y producción",
    objetivo: "Mantener separados y protegidos los entornos de desarrollo, prueba y producción.",
    evidencia: [
      "Diagrama de entornos",
      "Usuarios con acceso a producción",
      "Datos de prueba enmascarados o ficticios"
    ],
    prueba: "Comparación con CAATs de los usuarios de desarrollo frente a los usuarios con permiso de escritura en producción.",
    riesgo: "Cambios sin probar o hechos directamente en producción por los desarrolladores.",
    claves: ["Desarrollo seguro", "Gestión de cambios", "Segregación de funciones"],
    alias: "ambientes qa pruebas produccion paso a produccion"
  },
  {
    n: "8.32", norma: N27002, tipo: "control", bloque: "tec",
    titulo: "Gestión de cambios",
    objetivo: "Someter a un procedimiento formal los cambios en los sistemas y en las instalaciones de procesamiento.",
    evidencia: [
      "Procedimiento de gestión de cambios",
      "Solicitudes con aprobación, pruebas y plan de reversa",
      "Registro de cambios de emergencia"
    ],
    prueba: "Muestreo desde los cambios desplegados en producción hacia su solicitud aprobada.",
    riesgo: "Caídas del servicio o cambios no autorizados sin posibilidad de reversa.",
    claves: ["Gestión de cambios"],
    alias: "control de cambios rfc despliegue paso a produccion reversa rollback"
  }
];
