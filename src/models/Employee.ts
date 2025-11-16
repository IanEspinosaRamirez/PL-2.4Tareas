/**
 * Base class Employee
 * Represents an employee with basic attributes: name, age, cpf
 * 
 * OOP concepts applied:
 * - Encapsulation: protected attributes with getters and setters
 * - Abstraction: defines the common structure for all employees
 */
export class Employee {
  protected name: string;
  protected age: number;
  protected cpf: string;

  constructor(name: string, age: number, cpf: string) {
    this.name = name;
    this.age = age;
    this.cpf = cpf;
  }

  // Getters - Encapsulation
  getName(): string {
    return this.name;
  }

  getAge(): number {
    return this.age;
  }

  getCpf(): string {
    return this.cpf;
  }

  // Setters - Encapsulation
  setName(name: string): void {
    this.name = name;
  }

  setAge(age: number): void {
    this.age = age;
  }

  setCpf(cpf: string): void {
    this.cpf = cpf;
  }

  // Method to get employee information
  getInfo(): string {
    return `Employee: ${this.name}, Age: ${this.age}, CPF: ${this.cpf}`;
  }
}

