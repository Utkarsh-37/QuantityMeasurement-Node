# QuantityMeasurement-Node

A backend REST API application for handling quantity measurement conversions and management operations using Node.js, Express, PostgreSQL, and Sequelize ORM.

This project follows a modular backend architecture with separate layers for routes, controllers, services, middleware, models, configuration, and utility functions.

---

## 🚀 Features

* RESTful API architecture
* Modular Express.js backend structure
* PostgreSQL database integration
* Sequelize ORM support
* Environment-based configuration
* Middleware support for request handling and validations
* Service layer abstraction for business logic
* Organized route-controller-service flow
* Scalable project structure for enterprise-style backend applications

---

## 🛠️ Tech Stack

| Technology | Purpose                     |
| ---------- | --------------------------- |
| Node.js    | Runtime environment         |
| Express.js | Backend framework           |
| PostgreSQL | Relational database         |
| Sequelize  | ORM for database operations |
| JavaScript | Core programming language   |
| npm        | Package management          |

---

## 📁 Project Structure

```bash
QuantityMeasurement-Node/
│
├── src/
│   ├── config/         # Database and application configuration
│   ├── controllers/    # Request handling logic
│   ├── middleware/     # Custom middleware functions
│   ├── models/         # Sequelize models
│   ├── routes/         # API route definitions
│   ├── services/       # Business logic layer
│   ├── utils/          # Utility/helper functions
│   └── app.js          # Express app configuration
│
├── server.js           # Application entry point
├── package.json        # Project metadata and dependencies
├── package-lock.json   # Dependency lock file
└── .gitignore          # Ignored files and folders
```

---

## ⚙️ Installation

### 1. Clone the Repository

```bash
git clone https://github.com/Utkarsh-37/QuantityMeasurement-Node.git
```

### 2. Navigate to the Project Directory

```bash
cd QuantityMeasurement-Node
```

### 3. Install Dependencies

```bash
npm install
```

---

## 🔧 Environment Variables

Create a `.env` file in the root directory and configure the required environment variables.

Example:

```env
PORT=3000
DB_HOST=localhost
DB_PORT=5432
DB_NAME=quantity_measurement
DB_USER=postgres
DB_PASSWORD=your_password
JWT_SECRET=your_secret_key
```

---

## ▶️ Running the Application

### Development Mode

```bash
npm run dev
```

### Production Mode

```bash
npm start
```

---

## 🔄 Backend Request Flow

The application follows a layered backend architecture:

```text
Client Request
      ↓
Routes
      ↓
Controllers
      ↓
Services
      ↓
Models (Sequelize)
      ↓
PostgreSQL Database
```

### Layer Responsibilities

#### Routes

Defines API endpoints and maps them to controllers.

#### Controllers

Handles incoming requests and outgoing responses.

#### Services

Contains core business logic and reusable operations.

#### Models

Defines database schema and Sequelize interactions.

#### Middleware

Executes reusable request-processing logic such as validation, authentication, logging, or error handling.

#### Utils

Contains helper functions and reusable utility methods.

---

## 🗄️ Database

This project uses PostgreSQL as the primary database along with Sequelize ORM for:

* Model definitions
* Query abstraction
* Relationship management
* Database synchronization
* Migration support

---

## 📌 API Architecture Highlights

* Clean separation of concerns
* Scalable folder structure
* Reusable service layer
* Centralized middleware handling
* Maintainable controller logic
* ORM-based database abstraction

---

## 📦 Scripts

| Command     | Description                               |
| ----------- | ----------------------------------------- |
| npm start   | Start the production server               |
| npm run dev | Start development server with auto reload |
| npm install | Install project dependencies              |

---

## 🧪 Future Improvements

Potential enhancements for the project:

* JWT authentication and authorization
* API documentation using Swagger
* Unit and integration testing
* Docker containerization
* CI/CD pipeline integration
* Logging and monitoring support

---

## 🤝 Contributing

Contributions are welcome.

### Steps to contribute:

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push the branch
5. Open a Pull Request

---

## 👨‍💻 Author

Developed by Utkarsh Pathak.

GitHub Repository:

[https://github.com/Utkarsh-37/QuantityMeasurement-Node](https://github.com/Utkarsh-37/QuantityMeasurement-Node)

