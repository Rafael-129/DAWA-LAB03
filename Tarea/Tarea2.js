// server.js
const http = require('http');
const ExcelJS = require('exceljs');

const PORT = 3000;

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);

  if (url.pathname === '/reporte') {
    try {
      // 1) Crear workbook y hoja "Ventas"
      const workbook = new ExcelJS.Workbook();
      workbook.creator = 'Servidor Node.js';
      workbook.created = new Date();

      const sheet = workbook.addWorksheet('Ventas');
      sheet.columns = [
        { header: 'Producto', key: 'producto', width: 30 },
        { header: 'Cantidad', key: 'cantidad', width: 12 },
        { header: 'Precio',   key: 'precio',   width: 12 },
      ];

      // 2) Agregar 20 filas de ejemplo
      const rows = [];
      for (let i = 1; i <= 20; i++) {
        rows.push({
          producto: `Producto ${i}`,
          cantidad: Math.floor(Math.random() * 10) + 1,
          precio: Number((Math.random() * 100 + 1).toFixed(2)),
        });
      }
      sheet.addRows(rows);

      // (opcional) formato numérico para precio
      sheet.getColumn('precio').numFmt = '0.00';

      // 3) Encabezados para forzar descarga
      const filename = `reporte_ventas_${Date.now()}.xlsx`;
      res.statusCode = 200;
      res.setHeader(
        'Content-Type',
        'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
      );
      res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
      res.setHeader('Cache-Control', 'no-store');

      // 4) Enviar el Excel en streaming
      await workbook.xlsx.write(res);

      // 5) Cerrar el stream correctamente
      res.end();
    } catch (err) {
      console.error('Error generando el Excel:', err);

      // Buenas prácticas: manejar errores y cerrar respuesta
      if (!res.headersSent) {
        res.statusCode = 500;
        res.setHeader('Content-Type', 'text/plain; charset=utf-8');
      }
      res.end('Error al generar el Excel.');
    }
    return;
  }

  // Validación de rutas (cualquier ruta ≠ /reporte)
  res.statusCode = 200;
  res.setHeader('Content-Type', 'text/plain; charset=utf-8');
  res.end('Visita /reporte para descargar el Excel');
});

// Manejo básico de errores del servidor/cliente
server.on('clientError', (err, socket) => {
  socket.end('HTTP/1.1 400 Bad Request\r\n\r\n');
});

server.listen(PORT, () => {
  console.log(`Servidor escuchando en http://localhost:${PORT}`);
});
