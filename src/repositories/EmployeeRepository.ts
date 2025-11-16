import { Database } from 'bun:sqlite';
import { Employee } from '../models/Employee';
import { Teacher } from '../models/Teacher';
import { Administrative } from '../models/Administrative';


export class EmployeeRepository {
  private db: Database;

  constructor(db: Database) {
    this.db = db;
  }


  getAll(): Employee[] {
    const query = this.db.query('SELECT * FROM employees ORDER BY id');
    const rows = query.all() as Array<{
      id: number;
      type: string;
      name: string;
      age: number;
      cpf: string;
      qualification: string | null;
      sector: string | null;
    }>;

    return rows.map((row) => {
      if (row.type === 'teacher') {
        return new Teacher(row.name, row.age, row.cpf, row.qualification || '');
      } else {
        return new Administrative(row.name, row.age, row.cpf, row.sector || '');
      }
    });
  }

  getById(id: number): Employee | null {
    const query = this.db.query('SELECT * FROM employees WHERE id = ?');
    const row = query.get(id) as {
      id: number;
      type: string;
      name: string;
      age: number;
      cpf: string;
      qualification: string | null;
      sector: string | null;
    } | null;

    if (!row) {
      return null;
    }

    if (row.type === 'teacher') {
      return new Teacher(row.name, row.age, row.cpf, row.qualification || '');
    } else {
      return new Administrative(row.name, row.age, row.cpf, row.sector || '');
    }
  }

  
  save(employee: Employee): number {
    if (employee instanceof Teacher) {
      const query = this.db.query(
        'INSERT INTO employees (type, name, age, cpf, qualification) VALUES (?, ?, ?, ?, ?)'
      );
      const result = query.run('teacher', employee.getName(), employee.getAge(), employee.getCpf(), employee.getQualification());
      return result.lastInsertRowid as number;
    } else if (employee instanceof Administrative) {
      const query = this.db.query(
        'INSERT INTO employees (type, name, age, cpf, sector) VALUES (?, ?, ?, ?, ?)'
      );
      const result = query.run('administrative', employee.getName(), employee.getAge(), employee.getCpf(), employee.getSector());
      return result.lastInsertRowid as number;
    }
    throw new Error('Unknown employee type');
  }

  deleteById(id: number): boolean {
    const query = this.db.query('DELETE FROM employees WHERE id = ?');
    const result = query.run(id);
    return (result.changes || 0) > 0;
  }

  getIdByCpf(cpf: string): number | null {
    const query = this.db.query('SELECT id FROM employees WHERE cpf = ?');
    const row = query.get(cpf) as { id: number } | null;
    return row ? row.id : null;
  }

  isEmpty(): boolean {
    const query = this.db.query('SELECT COUNT(*) as count FROM employees');
    const row = query.get() as { count: number };
    return row.count === 0;
  }

  initializeTestData(): void {
    if (!this.isEmpty()) {
      return;
    }

    const testEmployees: Employee[] = [
      new Teacher('John Doe', 35, '12345678901', 'PhD in Science'),
      new Teacher('Jane Smith', 40, '11122233344', 'Master in Education'),
      new Administrative('Mary Johnson', 28, '98765432100', 'Human Resources'),
      new Administrative('Carlos Rodriguez', 32, '55566677788', 'Accounting'),
      new Teacher('Peter Martinez', 45, '99988877766', 'PhD in Mathematics')
    ];

    testEmployees.forEach((employee) => {
      this.save(employee);
    });
  }
}

