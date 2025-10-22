# Thekelo — Dating Web App

This repository contains a minimal, functional dating web app called **Thekelo**.

## Setup

1. Install dependencies:
```
npm install
```

2. Create a `.env` file in the project root with:
```
MONGO_URI=mongodb://localhost:27017/thekelo
JWT_SECRET=your_secret_here
PORT=5000
```

3. Start the server:
```
npm start
```
The app serves frontend at `/frontend` and API at `/api`.

## Notes for cPanel deployment

- Ensure Node.js app support is enabled in your cPanel.
- Upload the project folder, set environment variables in cPanel, install dependencies on the server, and start the app.
- Alternatively, use a managed MongoDB (Atlas) and put its URI in `MONGO_URI`.

## Features included

- JWT authentication
- Profile CRUD (avatar upload stored in backend/uploads)
- Simple discover & like/dislike
- Matches creation on mutual like
- Messaging (stored in MongoDB) and basic realtime broadcast via socket.io

## Limitations / Next steps

- Add pagination and more robust image handling (Cloudinary)
- Add input validation, rate limiting, and CSRF protection for production
- Improve UI and add tests

