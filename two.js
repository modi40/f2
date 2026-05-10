const http = require('http');
const fs = require('fs');
const url = require('url');

http.createServer((req, res) => {

    if (req.url === '/') {
        res.writeHead(200, { 'Content-Type': 'text/html' });

        res.write(`
            <html>
            <body>
                <form action="/append" method="get">
                    First File Name:
                    <input type="text" name="file1"><br><br>

                    Second File Name:
                    <input type="text" name="file2"><br><br>

                    <input type="submit" value="Append">
                </form>
            </body>
            </html>
        `);

        res.end();
    }

    else if (req.url.startsWith('/append')) {

        const q = url.parse(req.url, true).query;

        fs.readFile(q.file1, 'utf8', (err, data) => {

            if (err) {
                res.write("Error reading first file");
                return res.end();
            }

            fs.appendFile(q.file2, data, (err) => {

                if (err) {
                    res.write("Error appending file");
                    return res.end();
                }

                res.write("Content appended successfully");
                res.end();
            });
        });
    }

}).listen(3000);

console.log("Server running at http://localhost:3000");