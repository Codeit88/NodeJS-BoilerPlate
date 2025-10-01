# Bright Future API

## Overview
The Bright Future API is a RESTful API designed for managing various entities related to educational institutions. This API provides endpoints for managing users, schedules, todos, departments, universities, subjects, students, courses, and entity counts.

## Features
- **User Management**: Create, retrieve, update, and delete users.
- **Schedule Management**: Manage schedules for users and courses.
- **Todo Management**: Keep track of tasks and todos for users.
- **Department Management**: Manage departments within universities.
- **University Management**: Handle university-related data.
- **Subject Management**: Manage subjects offered by universities.
- **Student Management**: Manage student records and information.
- **Course Management**: Handle courses offered by universities.
- **Entity Count Management**: Manage counts of various entities for reporting purposes.

## Project Structure
```
bright-future-api
├── controllers
│   ├── userController.js
│   ├── scheduleController.js
│   ├── todoController.js
│   ├── departmentController.js
│   ├── universityController.js
│   ├── subjectController.js
│   ├── studentController.js
│   ├── courseController.js
│   └── entityCountController.js
├── models
│   ├── User.js
│   ├── Schedule.js
│   ├── Todo.js
│   ├── Department.js
│   ├── University.js
│   ├── Subject.js
│   ├── Student.js
│   └── Course.js
├── routes
│   ├── userRoutes.js
│   ├── scheduleRoutes.js
│   ├── todoRoutes.js
│   ├── departmentRoutes.js
│   ├── universityRoutes.js
│   ├── subjectRoutes.js
│   ├── studentRoutes.js
│   ├── courseRoutes.js
│   └── entityCountRoutes.js
├── services
│   ├── userService.js
│   ├── scheduleService.js
│   ├── todoService.js
│   ├── departmentService.js
│   ├── universityService.js
│   ├── subjectService.js
│   ├── studentService.js
│   └── courseService.js
├── services
│   ├── responseService.js
│   └── validationService.js
├── app.js
├── package.json
└── README.md
```

## Getting Started
1. Clone the repository:
   ```
   git clone <repository-url>
   ```
2. Navigate to the project directory:
   ```
   cd bright-future-api
   ```
3. Install dependencies:
   ```
   npm install
   ```
4. Start the application:
   ```
   npm start
   ```

## API Documentation
Refer to the individual controller files for detailed API endpoints and their usage.

## Contributing
Contributions are welcome! Please submit a pull request or open an issue for any enhancements or bug fixes.

## License
This project is licensed under the MIT License.