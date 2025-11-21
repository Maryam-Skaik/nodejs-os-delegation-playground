const fs = require('fs');

const readStream = fs.createReadStream('largefile.tmp');
readStream.on('data', chunk => console.log('chunk', chunk.length));
readStream.on('end', () => console.log('stream finished'));

