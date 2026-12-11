# Node.js Server Lab

Install dependencies and start the server:

```sh
npm install
npm start
```

Set the listening port in a local `.env` file. Start from `.env.example`.

| Method | Path | Response |
| --- | --- | --- |
| GET | `/` | `Welcome` |
| GET | `/time` | Current time as JSON |
| GET | `/data` | Contents of `data.json` |
| Other | Any other path | `404 Not Found` |
