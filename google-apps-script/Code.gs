/**
 * TI.MO SOLUTIONS — recibe los envíos del formulario de contacto y de la
 * suscripción de novedades del sitio web, y los guarda en Google Sheets.
 *
 * Instalación: ver README.md en esta misma carpeta.
 */

var CONTACT_SHEET_NAME = "Contactos";
var NEWSLETTER_SHEET_NAME = "Suscripciones";

var CONTACT_HEADERS = [
  "Fecha",
  "Hora",
  "Nombre",
  "Apellido",
  "Correo",
  "Celular",
  "Ciudad",
  "Servicio",
  "Mensaje",
  "IP",
];

var NEWSLETTER_HEADERS = ["Fecha", "Hora", "Correo"];

function doPost(e) {
  try {
    var payload = JSON.parse(e.postData.contents);

    if (payload.type === "newsletter") {
      appendNewsletterRow(payload);
    } else {
      appendContactRow(payload);
    }

    return jsonResponse({ result: "success" });
  } catch (error) {
    return jsonResponse({ result: "error", message: error.message });
  }
}

function appendContactRow(payload) {
  var sheet = getOrCreateSheet(CONTACT_SHEET_NAME, CONTACT_HEADERS);
  sheet.appendRow([
    texto(payload.date),
    texto(payload.time),
    texto(payload.firstName),
    texto(payload.lastName),
    texto(payload.email),
    texto(payload.phone),
    texto(payload.city),
    texto(payload.equipmentType),
    texto(payload.message),
    texto(payload.ip),
  ]);
}

/**
 * Deja cada dato como texto simple. Sin esto, alguien podría escribir en el
 * formulario algo que empiece por "=" y la hoja lo ejecutaría como fórmula.
 * También limita el largo, para que un envío abusivo no llene la hoja.
 */
function texto(valor) {
  var limpio = String(valor || "").slice(0, 3000);
  return /^[=+\-@\t\r]/.test(limpio) ? "'" + limpio : limpio;
}

function appendNewsletterRow(payload) {
  var sheet = getOrCreateSheet(NEWSLETTER_SHEET_NAME, NEWSLETTER_HEADERS);
  sheet.appendRow([texto(payload.date), texto(payload.time), texto(payload.email)]);
}

function getOrCreateSheet(name, headers) {
  var spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = spreadsheet.getSheetByName(name);

  if (!sheet) {
    sheet = spreadsheet.insertSheet(name);
    sheet.appendRow(headers);
    sheet.getRange(1, 1, 1, headers.length).setFontWeight("bold");
  }

  return sheet;
}

function jsonResponse(data) {
  return ContentService.createTextOutput(JSON.stringify(data)).setMimeType(
    ContentService.MimeType.JSON
  );
}
