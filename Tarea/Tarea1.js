const { Transform } = require('stream');
const fs = require('fs');

const transformStream = new Transform({
    transform(chunk, encoding, callback) {
        callback(null, chunk.toString().toUpperCase());
    }
});

const readable = fs.createReadStream('texto.txt', { encoding: 'utf-8' });
const writable = fs.createWriteStream('texto_mayusculas.txt');

readable.pipe(transformStream).pipe(writable);