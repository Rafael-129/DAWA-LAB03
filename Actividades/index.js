const fs = require('fs');
const path = require('path');
const zlib = require('zlib');
const stream = require('stream');

// Actividad 1
const readable = fs.createReadStream('datos.txt', { encoding: 'utf-8' });
// readable.on('data', (chunk) => { console.log('Fragmento recibido:', chunk); });
// readable.on('end', () => { console.log('Lectura completada.'); });
// readable.on('error', err => { console.error('Error:', err); });

// Actividad 2
const writable = fs.createWriteStream('salida.txt');
// writable.write('Este es un mensaje de prueba.\n');
// writable.end('Fin del mensaje.\n');
// writable.on('finish', () => { console.log('Escritura completada.'); });

// Actiidad 3
// const zlib = require('zlib');
// const readStream = fs.createReadStream('entrada.txt');
// const writeStream = fs.createWriteStream('entrada.txt.gz');
// const gzip = zlib.createGzip();
// readStream.pipe(gzip).pipe(writeStream);

// Actividad 4
readable.on('data', (chunk) => {
    if (!writable.write(chunk)) {
        readable.pause();
    } });
writable.on('drain', () => { readable.resume(); });