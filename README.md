# Express Testing Server

Simple Express server for testing with random response delays.

## Usage

```bash
npm install
node server.js
```

Server runs on `http://localhost:8090`

## Endpoint

**POST** `/notify`
- Body: Plain text string (1-100 characters)
- Content-Type: `text/plain`
- Response: JSON with status and delay (0.1-2 seconds)

Example:
```bash
curl -X POST http://localhost:8090/notify \
  -H "Content-Type: text/plain" \
  -d "test message"
```
