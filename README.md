# Project X API

Backend API for Project X — a mock AI platform.  
Built with **Node.js**, **TypeScript**, **Express**, and **DynamoDB (Dynamoose)**.

---

## Table of Contents

- [Features](#features)
- [Project Structure](#project-structure)
- [Environment Variables](#environment-variables)
- [Getting Started](#getting-started)
- [Running the App](#running-the-app)
- [Running Tests](#running-tests)
- [Docker](#docker)
- [API Endpoints](#api-endpoints)
- [License](#license)

---

## Features

- CRUD operations for users
- DynamoDB integration using Dynamoose
- TypeScript-first approach
- Dockerized for local and production usage
- Health check endpoint

---

## Project Structure

```

project-x-api/
├── docker/                 # Docker configuration
│   └── Dockerfile
├── src/
│   ├── app.ts              # Express app setup
│   ├── server.ts           # Entry point
│   ├── config/             # Environment/configuration
│   │   └── index.ts
│   ├── controllers/        # Route controllers
│   │   └── userController.ts
│   ├── routes/             # Express routes
│   │   └── userRoutes.ts
│   ├── services/           # Business logic
│   │   └── userService.ts
│   ├── models/             # DynamoDB models
│   │   └── User.ts
│   ├── utils/              # Utility functions
│   │   └── dynamoClient.ts
│   └── tests/              # Unit tests
│       └── user.test.ts
├── package.json
├── tsconfig.json
└── README.md

````

---

## Environment Variables

Create a `.env` file at the project root:

```env
NODE_ENV=local
PORT=4000

AWS_REGION=us-east-1
AWS_ACCESS_KEY_ID=your_access_key
AWS_SECRET_ACCESS_KEY=your_secret_key

DYNAMO_LOCAL_ENDPOINT=http://localhost:8000
DYNAMODB_TABLE_PREFIX=projectx_

JWT_SECRET=myjwtsecret
````

---

## Getting Started

1. Clone the repo:

```bash
git clone <repo-url>
cd project-x-api
```

2. Install dependencies:

```bash
npm ci
```

3. Configure `.env` as shown above.

---

## Running the App

### Local Development

```bash
npm run dev
```

The API will be available at `http://localhost:4000`.

### Production

```bash
npm run build
npm start
```

---

## Running Tests

```bash
npm test
```

* Tests are written with **Jest**.
* All DynamoDB interactions are mocked.

---

## Docker

### Build and Run

```bash
docker build -t project-x-api -f docker/Dockerfile .
docker run -p 4000:3000 --env-file .env project-x-api
```

* The API will be available at `http://localhost:4000`.
* Multi-stage Dockerfile ensures a small production image.

---

## API Endpoints

| Method | Endpoint     | Description       |
| ------ | ------------ | ----------------- |
| GET    | `/health`    | Health check      |
| POST   | `/users`     | Create a new user |
| GET    | `/users`     | List all users    |
| GET    | `/users/:id` | Get user by ID    |
| PUT    | `/users/:id` | Update user by ID |
| DELETE | `/users/:id` | Delete user by ID |

---



