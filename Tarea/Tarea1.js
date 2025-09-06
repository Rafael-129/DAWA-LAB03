// Script: leo un archivo de texto, lo transformo a MAYÚSCULAS y lo guardo.
// (Hecho por mí para practicar streams en Node.js)
const { Transform } = require('stream');
const fs = require('fs');

// Defino un Transform stream que convierte cada chunk a mayúsculas
const transformStream = new Transform({
    transform(chunk, encoding, callback) {
        // Convierto el chunk a string y lo devuelvo en MAYÚSCULAS
        callback(null, chunk.toString().toUpperCase());
    }
});

// Abro un stream de lectura desde 'texto.txt' con codificación UTF-8
const readable = fs.createReadStream('texto.txt', { encoding: 'utf-8' });
// Abro un stream de escritura hacia 'texto_mayusculas.txt'
const writable = fs.createWriteStream('texto_mayusculas.txt');

// Conecto: lectura -> transformación -> escritura
readable.pipe(transformStream).pipe(writable);