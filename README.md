# Bidding Tool

Full-stack bidding tool with a Node/Express/MongoDB server and React client.

## Setup

1. Install dependencies for server and client:

```bash
# in server/
cd server
npm install

# in client/
cd ../client
npm install
```

2. Seed sample items (optional):

```bash
cd server
npm run seed
```

3. Run server and client:

```bash
# start server (default port 3000)
cd server
npm start

# start client (vite dev server)
cd ../client
npm run dev
```

API base URL: `http://localhost:3000/api`
Socket server: `http://localhost:3000` (events: `newBid`)

## Notes

- Server uses `MONGODB_URI` env var; default is `mongodb://127.0.0.1:27017/bidding-tool`.
- Client expects Vite; you can set `VITE_API_URL` or `VITE_SOCKET_URL` in `.env`.

**_ End_**
