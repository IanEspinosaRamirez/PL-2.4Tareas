import { Employee } from './Employee';

/**
 * Administrative class
 * Extends Employee and adds the sector attribute
 * 
 * OOP concepts applied:
 * - Inheritance: extends Employee
 * - Polymorphism: overrides the getInfo() method
 * - Encapsulation: private sector attribute with getters and setters
 */
export class Administrative extends Employee {
  private sector: string;

  constructor(name: string, age: number, cpf: string, sector: string) {
    super(name, age, cpf);
    this.sector = sector;
  }

  getSector(): string {
    return this.sector;
  }

  setSector(sector: string): void {
    this.sector = sector;
  }

  override getInfo(): string {
    return `${super.getInfo()}, Sector: ${this.sector}`;
  }
}

