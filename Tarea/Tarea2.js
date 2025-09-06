// Servidor HTTP que genera y descarga un Excel de ejemplo.
// (Hecho por mí para practicar generación de Excel en Node.js con ExcelJS)
// server.js
const http = require('http');
const ExcelJS = require('exceljs');

const PORT = 3000;

const server = http.createServer(async (req, res) => {
  // Construyo la URL completa para analizar ruta y query params
  const url = new URL(req.url, `http://${req.headers.host}`);

  if (url.pathname === '/reporte') {
    try {
      // 1) Creo un workbook (archivo Excel) y una hoja llamada "Ventas"
      const workbook = new ExcelJS.Workbook();
      workbook.creator = 'Servidor Node.js';
      workbook.created = new Date();

      const sheet = workbook.addWorksheet('Ventas');
      // Defino columnas con sus encabezados, claves y anchos
      sheet.columns = [
        { header: 'Producto', key: 'producto', width: 30 },
        { header: 'Cantidad', key: 'cantidad', width: 12 },
        { header: 'Precio',   key: 'precio',   width: 12 },
      ];

      // 2) Genero 20 filas de datos de ejemplo
      const rows = [];
      for (let i = 1; i <= 20; i++) {
        rows.push({
          producto: `Producto ${i}`,
          cantidad: Math.floor(Math.random() * 10) + 1,
          precio: Number((Math.random() * 100 + 1).toFixed(2)),
        });
      }
      sheet.addRows(rows);

      // (Opcional) Aplico formato numérico a la columna precio
      sheet.getColumn('precio').numFmt = '0.00';

      // 3) Configuro encabezados HTTP para forzar la descarga del Excel
      const filename = `reporte_ventas_${Date.now()}.xlsx`;
      res.statusCode = 200;
      res.setHeader(
        'Content-Type',
        'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
      );
      res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
      res.setHeader('Cache-Control', 'no-store');

      // 4) Escribo el Excel en la respuesta usando streaming
      await workbook.xlsx.write(res);

      // 5) Cierro la respuesta correctamente
      res.end();
    } catch (err) {
      console.error('Error generando el Excel:', err);

      // Manejo de errores y aseguro cerrar la respuesta
      if (!res.headersSent) {
        res.statusCode = 500;
        res.setHeader('Content-Type', 'text/plain; charset=utf-8');
      }
      res.end('Error al generar el Excel.');
    }
    return;
  }

  // Ruta por defecto si no es /reporte
  res.statusCode = 200;
  res.setHeader('Content-Type', 'text/plain; charset=utf-8');
  res.end('Visita /reporte para descargar el Excel');
});

// Manejo de errores de conexión de cliente
server.on('clientError', (err, socket) => {
  socket.end('HTTP/1.1 400 Bad Request\r\n\r\n');
});

server.listen(PORT, () => {
  console.log(`Servidor escuchando en http://localhost:${PORT}`);
});
