
import http from 'http';
import fs from 'fs';

const logFile = 'debug_output.txt';
const log = (msg) => {
    fs.appendFileSync(logFile, msg + '\n');
};

// Clear file
fs.writeFileSync(logFile, 'Starting debug...\n');

const req = http.get('http://localhost:5000/api/meals', (res) => {
    let data = '';

    res.on('data', (chunk) => {
        data += chunk;
    });

    res.on('end', () => {
        try {
            log('Status: ' + res.statusCode);
            const parsedData = JSON.parse(data);

            if (Array.isArray(parsedData)) {
                log('Data count: ' + parsedData.length);
                if (parsedData.length > 0) {
                    log('First meal sample: ' + JSON.stringify(parsedData[0], null, 2));
                    const categories = new Set(parsedData.map(m => m.type));
                    log('Unique types in DB: ' + JSON.stringify([...categories]));
                }
            } else {
                log('Data is not an array: ' + JSON.stringify(parsedData));
            }
        } catch (e) {
            log('Error parsing JSON: ' + e.message);
            log('Raw data snippet: ' + data.substring(0, 100));
        }
    });
});

req.on('error', (e) => {
    log('Request error: ' + e.message);
});
