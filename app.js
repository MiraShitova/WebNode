import http from 'http';
import fs from 'fs';

const server = http.createServer((req, res) => {
    let filePath = './pages';

    // Маршрутизація
    if (req.url === '/' || req.url === '/home') {
        filePath += '/home.html';
    } else if (req.url === '/contact') {
        filePath += '/contact.html';
    } else {
        filePath += '/404.html';
        res.statusCode = 404;
    }

    // Читання та вивід файлу
    fs.readFile(filePath, (err, data) => {
        res.writeHead(res.statusCode || 200, { 'Content-Type': 'text/html; charset=utf-8' });
        res.end(data);
    });
});

const PORT = 3000;
server.listen(PORT, () => {
    console.log(`Сервер запущено: http://localhost:${PORT}`);
});