(function () {
  "use strict";

  var BLOQUES = window.BLOQUES;
  var FICHAS = window.FICHAS;

  var campoBusqueda = document.getElementById("busqueda");
  var botonLimpiar = document.getElementById("limpiar");
  var listaBloques = document.getElementById("bloques");
  var listaClaves = document.getElementById("claves");
  var zonaFichas = document.getElementById("fichas");
  var lineaEstado = document.getElementById("estado");

  var estado = { q: "", clave: null, bloque: null };

  /* ---------- Texto ---------- */

  // Quita tildes y pasa a minúsculas conservando la longitud del texto,
  // para que las posiciones sirvan al resaltar sobre el texto original.
  function plegar(texto) {
    var salida = "";
    for (var i = 0; i < texto.length; i++) {
      var letra = texto[i].normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
      salida += letra.length === 1 ? letra : letra.charAt(0) || " ";
    }
    return salida;
  }

  function escapar(texto) {
    return texto
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function terminos(consulta) {
    return plegar(consulta).split(/\s+/).filter(Boolean);
  }

  function resaltar(texto, lista) {
    if (!lista.length) return escapar(texto);
    var plano = plegar(texto);
    var tramos = [];
    lista.forEach(function (termino) {
      var desde = 0;
      var pos;
      while ((pos = plano.indexOf(termino, desde)) !== -1) {
        tramos.push([pos, pos + termino.length]);
        desde = pos + termino.length;
      }
    });
    if (!tramos.length) return escapar(texto);

    tramos.sort(function (a, b) { return a[0] - b[0]; });
    var unidos = [tramos[0]];
    for (var i = 1; i < tramos.length; i++) {
      var ultimo = unidos[unidos.length - 1];
      if (tramos[i][0] <= ultimo[1]) {
        ultimo[1] = Math.max(ultimo[1], tramos[i][1]);
      } else {
        unidos.push(tramos[i]);
      }
    }

    var html = "";
    var cursor = 0;
    unidos.forEach(function (tramo) {
      html += escapar(texto.slice(cursor, tramo[0]));
      html += "<mark>" + escapar(texto.slice(tramo[0], tramo[1])) + "</mark>";
      cursor = tramo[1];
    });
    return html + escapar(texto.slice(cursor));
  }

  /* ---------- Preparación de los datos ---------- */

  var bloquePorId = {};
  BLOQUES.forEach(function (bloque, orden) {
    bloque.orden = orden;
    bloquePorId[bloque.id] = bloque;
  });

  function compararNumerales(a, b) {
    var pa = a.split(".").map(Number);
    var pb = b.split(".").map(Number);
    for (var i = 0; i < Math.max(pa.length, pb.length); i++) {
      var diferencia = (pa[i] || 0) - (pb[i] || 0);
      if (diferencia) return diferencia;
    }
    return 0;
  }

  FICHAS.forEach(function (ficha) {
    ficha.referencia = ficha.norma + ", " + ficha.tipo + " " + ficha.n;
    ficha.pajar = plegar([
      ficha.n, ficha.norma, ficha.tipo, ficha.titulo, ficha.objetivo,
      ficha.evidencia.join(" "), ficha.prueba, ficha.riesgo,
      ficha.claves.join(" "), bloquePorId[ficha.bloque].nombre, ficha.alias || ""
    ].join(" "));
    ficha.tituloPlano = plegar(ficha.titulo);
    ficha.clavesPlanas = plegar(ficha.claves.join(" "));
  });

  FICHAS.sort(function (a, b) {
    return bloquePorId[a.bloque].orden - bloquePorId[b.bloque].orden ||
      compararNumerales(a.n, b.n);
  });

  var conteoClaves = {};
  var conteoBloques = {};
  FICHAS.forEach(function (ficha) {
    conteoBloques[ficha.bloque] = (conteoBloques[ficha.bloque] || 0) + 1;
    ficha.claves.forEach(function (clave) {
      conteoClaves[clave] = (conteoClaves[clave] || 0) + 1;
    });
  });
  var CLAVES = Object.keys(conteoClaves).sort(function (a, b) {
    return a.localeCompare(b, "es");
  });

  /* ---------- Filtro ---------- */

  // Las coincidencias más directas van primero: numeral exacto,
  // luego título o palabra clave, luego el resto del texto.
  function puntaje(ficha, lista, consultaPlana) {
    if (ficha.n === consultaPlana) return 0;
    if (ficha.n.indexOf(consultaPlana) === 0) return 1;
    var enTitulo = lista.every(function (t) {
      return ficha.tituloPlano.indexOf(t) !== -1 || ficha.clavesPlanas.indexOf(t) !== -1;
    });
    return enTitulo ? 2 : 3;
  }

  function filtrar() {
    var lista = terminos(estado.q);
    var consultaPlana = lista.join(" ");
    var resultado = FICHAS.filter(function (ficha) {
      if (estado.bloque && ficha.bloque !== estado.bloque) return false;
      if (estado.clave && ficha.claves.indexOf(estado.clave) === -1) return false;
      return lista.every(function (t) { return ficha.pajar.indexOf(t) !== -1; });
    });
    if (lista.length) {
      resultado = resultado
        .map(function (ficha, i) { return { ficha: ficha, p: puntaje(ficha, lista, consultaPlana), i: i }; })
        .sort(function (a, b) { return a.p - b.p || a.i - b.i; })
        .map(function (item) { return item.ficha; });
    }
    return { fichas: resultado, terminos: lista };
  }

  /* ---------- Pintado ---------- */

  function pintarBloques() {
    listaBloques.innerHTML = BLOQUES.map(function (bloque) {
      var activo = estado.bloque === bloque.id;
      return '<li><button type="button" class="bloque" data-bloque="' + bloque.id +
        '" aria-pressed="' + activo + '">' +
        '<span class="bloque__nombre">' + escapar(bloque.nombre) + "</span>" +
        '<span class="bloque__cuenta" aria-label="' + (conteoBloques[bloque.id] || 0) + ' fichas">' +
        (conteoBloques[bloque.id] || 0) + "</span>" +
        '<span class="bloque__detalle">' + escapar(bloque.detalle) + "</span>" +
        "</button></li>";
    }).join("");
  }

  function pintarClaves() {
    listaClaves.innerHTML = CLAVES.map(function (clave) {
      var activa = estado.clave === clave;
      return '<li><button type="button" class="clave" data-clave="' + escapar(clave) +
        '" aria-pressed="' + activa + '">' + escapar(clave) +
        '<span aria-label="' + conteoClaves[clave] + ' fichas">' + conteoClaves[clave] + "</span>" +
        "</button></li>";
    }).join("");
  }

  function pintarFicha(ficha, lista) {
    var bloque = bloquePorId[ficha.bloque];
    var evidencias = ficha.evidencia.map(function (item) {
      return "<li>" + resaltar(item, lista) + "</li>";
    }).join("");
    var etiquetas = ficha.claves.map(function (clave) {
      return '<button type="button" class="clave" data-clave="' + escapar(clave) +
        '" aria-pressed="' + (estado.clave === clave) + '">' + resaltar(clave, lista) + "</button>";
    }).join("");

    return '<article class="ficha" data-bloque="' + ficha.bloque + '">' +
      '<div class="ficha__margen">' +
        '<p class="ficha__numeral">' + resaltar(ficha.n, lista) + "</p>" +
        '<p class="ficha__norma">' + escapar(ficha.norma) + "</p>" +
      "</div>" +
      '<div class="ficha__contenido">' +
        '<h3 class="ficha__titulo">' + resaltar(ficha.titulo, lista) + "</h3>" +
        '<dl class="campos">' +
          "<dt>Norma y numeral</dt><dd>" + escapar(ficha.referencia) + ". " + escapar(bloque.nombre) + ".</dd>" +
          "<dt>Objetivo de control</dt><dd>" + resaltar(ficha.objetivo, lista) + "</dd>" +
          "<dt>Evidencia esperada</dt><dd><ul>" + evidencias + "</ul></dd>" +
          "<dt>Prueba recomendada</dt><dd>" + resaltar(ficha.prueba, lista) + "</dd>" +
          "<dt>Riesgo asociado</dt><dd>" + resaltar(ficha.riesgo, lista) + "</dd>" +
        "</dl>" +
        '<div class="ficha__claves" aria-label="Palabras clave de esta ficha">' + etiquetas + "</div>" +
      "</div>" +
    "</article>";
  }

  function describirFiltros() {
    var partes = [];
    if (estado.q.trim()) partes.push("la búsqueda «" + estado.q.trim() + "»");
    if (estado.clave) partes.push("la palabra clave «" + estado.clave + "»");
    if (estado.bloque) partes.push("el bloque «" + bloquePorId[estado.bloque].nombre + "»");
    if (!partes.length) return "";
    if (partes.length === 1) return partes[0];
    return partes.slice(0, -1).join(", ") + " y " + partes[partes.length - 1];
  }

  function pintarResultados() {
    var resultado = filtrar();
    var total = resultado.fichas.length;
    var filtros = describirFiltros();

    if (!total) {
      lineaEstado.textContent = "Ninguna ficha coincide con " + filtros + ".";
      zonaFichas.innerHTML = '<div class="vacio">' +
        "<p>No hay fichas para esa consulta.</p>" +
        "<p>Pruebe con un numeral, como 8.13, con una palabra del índice o quite los filtros.</p>" +
        "</div>";
    } else {
      var cuenta = total === 1 ? "1 ficha" : total + " fichas";
      lineaEstado.textContent = filtros ? cuenta + " para " + filtros + "." : cuenta + " en total.";
      zonaFichas.innerHTML = resultado.fichas.map(function (ficha) {
        return pintarFicha(ficha, resultado.terminos);
      }).join("");
    }

    botonLimpiar.hidden = !filtros;
  }

  function guardarEnDireccion() {
    var datos = new URLSearchParams();
    if (estado.q.trim()) datos.set("q", estado.q.trim());
    if (estado.clave) datos.set("clave", estado.clave);
    if (estado.bloque) datos.set("bloque", estado.bloque);
    var cadena = datos.toString();
    try {
      history.replaceState(null, "", cadena ? "#" + cadena : location.pathname + location.search);
    } catch (error) {
      /* Abierto como archivo local en un navegador restrictivo: se omite. */
    }
  }

  function leerDeDireccion() {
    var datos = new URLSearchParams(location.hash.replace(/^#/, ""));
    estado.q = datos.get("q") || "";
    estado.clave = CLAVES.indexOf(datos.get("clave")) !== -1 ? datos.get("clave") : null;
    estado.bloque = bloquePorId[datos.get("bloque")] ? datos.get("bloque") : null;
    campoBusqueda.value = estado.q;
  }

  function actualizar(soloResultados) {
    if (!soloResultados) {
      pintarBloques();
      pintarClaves();
    }
    pintarResultados();
    guardarEnDireccion();
  }

  /* ---------- Eventos ---------- */

  campoBusqueda.addEventListener("input", function () {
    estado.q = campoBusqueda.value;
    actualizar(true);
  });

  listaBloques.addEventListener("click", function (evento) {
    var boton = evento.target.closest("[data-bloque]");
    if (!boton) return;
    estado.bloque = estado.bloque === boton.dataset.bloque ? null : boton.dataset.bloque;
    actualizar();
  });

  function alElegirClave(evento) {
    var boton = evento.target.closest("[data-clave]");
    if (!boton) return;
    var desdeFicha = zonaFichas.contains(boton);
    estado.clave = estado.clave === boton.dataset.clave ? null : boton.dataset.clave;
    actualizar();
    if (desdeFicha) window.scrollTo({ top: 0 });
  }
  listaClaves.addEventListener("click", alElegirClave);
  zonaFichas.addEventListener("click", alElegirClave);

  botonLimpiar.addEventListener("click", function () {
    estado.q = "";
    estado.clave = null;
    estado.bloque = null;
    campoBusqueda.value = "";
    actualizar();
    campoBusqueda.focus();
  });

  document.addEventListener("keydown", function (evento) {
    if (evento.key === "/" && document.activeElement !== campoBusqueda) {
      evento.preventDefault();
      campoBusqueda.focus();
      campoBusqueda.select();
    }
  });

  window.addEventListener("hashchange", function () {
    leerDeDireccion();
    actualizar();
  });

  leerDeDireccion();
  actualizar();
})();
