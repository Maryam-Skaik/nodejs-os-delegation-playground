const fs = require('fs');
const start = Date.now();

for (let i = 0; i < 8; i++) {
  fs.readFile('largefile.tmp', (err, data) => {
    console.log(`done ${i}`, Date.now() - start);
  });
}

