const http = require('http');
const os = require('os');
const fs = require('fs');
const path = require('path');

const PORT = 3000;
const HOST = '0.0.0.0';

const server = http.createServer((req, res) => {
    // 1. 루트 경로 (/) - HTML 템플릿에 데이터 채워서 응답
    if (req.url === '/' || req.url === '/index.html') {
        const filePath = path.join(__dirname, 'week1.html');

        fs.readFile(filePath, 'utf8', (err, data) => {
            if (err) {
                res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
                res.end('HTML 파일을 읽을 수 없습니다.');
                return;
            }

            // OS 데이터 준비
            const osData = {
                type: os.type(),
                hostname: os.hostname(),
                cpu_num: os.cpus().length,
                total_mem: Math.floor(os.totalmem() / 1024 / 1024) + ' MB',
                uptime_hours: (os.uptime() / 3600).toFixed(2) + ' hours'
            };

            // HTML 코드 내의 {{변수}}를 실제 데이터로 치환
            let renderedHtml = data
                .replace('{{type}}', osData.type)
                .replace('{{hostname}}', osData.hostname)
                .replace('{{cpu_num}}', osData.cpu_num)
                .replace('{{total_mem}}', osData.total_mem)
                .replace('{{uptime_hours}}', osData.uptime_hours);

            res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
            res.end(renderedHtml);
        });

    // 2. 상태 확인 엔드포인트 (/health)
    } else if (req.url === '/health') {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ status: "ok" }));

    } else {
        res.writeHead(404);
        res.end("Not Found");
    }
});

server.listen(PORT, HOST, () => {
    console.log(`서버 실행 중: http://localhost:${PORT}`);
});
