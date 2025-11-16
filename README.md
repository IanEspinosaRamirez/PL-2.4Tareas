# Employee Management System - OOP Project

**Student:** Ian Ramirez  
**Professor:** Santiago Henn  
**University:** Jala University

A TypeScript project that implements an Employee Management System using Object-Oriented Programming principles. The system manages different types of employees (Teachers and Administrative staff) with a Terminal User Interface (TUI) and SQLite database persistence.

## Table of Contents

- [Project Overview](#project-overview)
- [Project Structure](#project-structure)
- [Classes Implemented](#classes-implemented)
- [OOP Concepts](#oop-concepts)
- [Features](#features)
- [Installation](#installation)
- [Usage](#usage)
- [Technologies](#technologies)
- [Project Evaluation](#project-evaluation)

## Project Overview

This project demonstrates the implementation of Object-Oriented Programming concepts through an employee management system. It includes:

- **Base class** (`Employee`) with common attributes
- **Derived classes** (`Teacher` and `Administrative`) with specific attributes
- **Terminal User Interface** for interactive management
- **SQLite database** for data persistence
- **Repository pattern** for data access

## Project Structure

```
.
├── src/
│   ├── models/
│   │   ├── Employee.ts          # Base class Employee
│   │   ├── Teacher.ts           # Teacher class (extends Employee)
│   │   └── Administrative.ts    # Administrative class (extends Employee)
│   ├── db/
│   │   └── db.ts                # Database initialization
│   ├── repositories/
│   │   └── EmployeeRepository.ts # Data access layer
│   ├── types/
│   │   └── bun.d.ts             # TypeScript definitions for bun:sqlite
│   ├── tui/
│   │   └── app.ts               # Terminal User Interface
│   └── index.ts                 # Application entry point
├── package.json
├── tsconfig.json
├── .gitignore
└── README.md
```

## Classes Implemented

### Employee (Base Class)
The base class that represents a common employee with basic attributes.

**Attributes:**
- `name`: string - Employee's name
- `age`: number - Employee's age
- `cpf`: string - Employee's CPF (unique identifier)

**Methods:**
- `getName()`, `getAge()`, `getCpf()` - Getters
- `setName()`, `setAge()`, `setCpf()` - Setters
- `getInfo()` - Returns formatted employee information

### Teacher (Extends Employee)
Represents a teacher employee with additional qualification information.

**Additional Attributes:**
- `qualification`: string - Teacher's academic qualification

**Methods:**
- `getQualification()`, `setQualification()` - Qualification getter/setter
- `getInfo()` - Overrides parent method to include qualification

### Administrative (Extends Employee)
Represents an administrative employee with sector information.

**Additional Attributes:**
- `sector`: string - Administrative sector/department

**Methods:**
- `getSector()`, `setSector()` - Sector getter/setter
- `getInfo()` - Overrides parent method to include sector

## OOP Concepts

### 1. Encapsulation
- Attributes are protected/private
- Controlled access through getters and setters
- Attributes cannot be modified directly from outside the class

**Example:**
```typescript
const teacher = new Teacher('John Doe', 35, '12345678901', 'PhD in Science');
teacher.setName('John Smith'); // Using setter
console.log(teacher.getName()); // Using getter
```

### 2. Inheritance
- `Teacher` and `Administrative` extend `Employee`
- Code reuse through inheritance
- Child classes inherit all attributes and methods from parent class

**Example:**
```typescript
class Teacher extends Employee {
  // Inherits name, age, cpf
  // Adds qualification
}
```

### 3. Polymorphism
- The `getInfo()` method is overridden in child classes
- Same method, different behavior depending on the class
- Allows treating objects of different classes uniformly

**Example:**
```typescript
const employees: Employee[] = [
  new Teacher('John Doe', 35, '12345678901', 'PhD'),
  new Administrative('Mary Johnson', 28, '98765432100', 'HR')
];

employees.forEach(e => console.log(e.getInfo())); // Polymorphism
```

### 4. Abstraction
- The `Employee` class defines the common structure
- Not instantiated directly, only used as base class
- Defines the contract that child classes must follow

## Features

### Terminal User Interface (TUI)
- **Interactive menus** with keyboard navigation
- **Color-coded display** for different employee types
- **Formatted output** with clear separation of information
- **Confirmation dialogs** for critical operations

### Database Persistence
- **SQLite database** for data storage
- **Automatic initialization** with test data
- **Repository pattern** for clean data access
- **Data migration** support for schema updates

### Functionality
- Add new employees (Teachers or Administrative)
- Delete employees with confirmation
- View detailed employee information
- List all employees with formatted display
- Persistent data storage

## Installation

### Prerequisites
- [Bun](https://bun.sh/) runtime installed

### Steps

1. **Install Bun** (if not already installed):
```bash
curl -fsSL https://bun.sh/install | bash
```

2. **Clone the repository**:
```bash
git clone git@github.com:IanEspinosaRamirez/PL-2.4Tareas.git
cd PL-2.4Tareas
```

3. **Install dependencies**:
```bash
bun install
```

## Usage

### Running the Application

Start the Terminal User Interface:
```bash
bun run dev
```

### TUI Features

The interface provides the following options:

1. **Add Employee**
   - Select employee type (Teacher or Administrative)
   - Enter employee details through interactive prompts
   - Automatic validation and database storage

2. **Delete Employee**
   - View list of all employees
   - Select employee to delete
   - Confirmation dialog before deletion

3. **View Details**
   - Browse all employees
   - Select an employee to view complete information
   - Formatted display of all attributes

4. **Exit**
   - Confirmation dialog before exiting
   - Graceful application termination

### Example Code

```typescript
import { Teacher } from './models/Teacher';
import { Administrative } from './models/Administrative';

// Create a teacher
const teacher = new Teacher('John Doe', 35, '12345678901', 'PhD in Science');
console.log(teacher.getInfo());
// Output: Employee: John Doe, Age: 35, CPF: 12345678901, Qualification: PhD in Science

// Create an administrative employee
const admin = new Administrative('Mary Johnson', 28, '98765432100', 'Human Resources');
console.log(admin.getInfo());
// Output: Employee: Mary Johnson, Age: 28, CPF: 98765432100, Sector: Human Resources

// Demonstrate polymorphism
const employees: Employee[] = [teacher, admin];
employees.forEach(e => console.log(e.getInfo()));
```

### Test Data

The application automatically loads test data on first run:
- 3 Teachers with different qualifications
- 2 Administrative employees from different sectors

This allows you to test all functionalities immediately without manually adding employees.

## Technologies

- **Bun** - JavaScript runtime and package manager
- **TypeScript** - Typed programming language
- **SQLite** - Embedded database (via `bun:sqlite`)
- **@inquirer/prompts** - Interactive terminal prompts
- **Chalk** - Terminal string styling
- **Figures** - Unicode symbols and icons

## Project Evaluation

This project fulfills all evaluation criteria:

### Class Design and Abstraction
- Clear and complete class design
- Proper use of protected/private attributes
- Encapsulation through getters and setters
- Abstraction through base Employee class

### Inheritance, Interfaces, and Polymorphism
- **Inheritance**: Teacher and Administrative extend Employee
- **Polymorphism**: `getInfo()` method overridden in child classes
- Practical demonstration of advanced OOP concepts

### Code Clarity, Organization, and Coherence
- Clean and well-organized code
- Descriptive comments in each class
- Meaningful and descriptive names
- Correct execution without errors
- Proper separation of concerns (models, repository, TUI)

## License

ISC

## Author

**Ian Ramirez**  
Jala University
