import { Employee } from './Employee';

/**
 * Teacher class
 * Extends Employee and adds the qualification attribute
 * 
 * OOP concepts applied:
 * - Inheritance: extends Employee
 * - Polymorphism: overrides the getInfo() method
 * - Encapsulation: private qualification attribute with getters and setters
 */
export class Teacher extends Employee {
  private qualification: string;

  constructor(name: string, age: number, cpf: string, qualification: string) {
    super(name, age, cpf);
    this.qualification = qualification;
  }

  getQualification(): string {
    return this.qualification;
  }

  setQualification(qualification: string): void {
    this.qualification = qualification;
  }

  override getInfo(): string {
    return `${super.getInfo()}, Qualification: ${this.qualification}`;
  }
}

