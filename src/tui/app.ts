import { select, input, confirm } from '@inquirer/prompts';
import chalk from 'chalk';
import figures from 'figures';
import { Employee } from '../models/Employee';
import { Teacher } from '../models/Teacher';
import { Administrative } from '../models/Administrative';
import { initDatabase } from '../db/db';
import { EmployeeRepository } from '../repositories/EmployeeRepository';

class EmployeesApp {
  private repository: EmployeeRepository;

  constructor() {
    const db = initDatabase();
    this.repository = new EmployeeRepository(db);
    this.repository.initializeTestData();
  }

  private getEmployees(): Employee[] {
    return this.repository.getAll();
  }

  private clearScreen(): void {
    console.clear();
  }

  private showHeader(): void {
    console.log(chalk.bold.cyan('╔═══════════════════════════════════════════════════════╗'));
    console.log(chalk.bold.cyan('║') + chalk.bold.white('     Employee Management System') + chalk.bold.cyan('                    ║'));
    console.log(chalk.bold.cyan('╚═══════════════════════════════════════════════════════╝'));
    console.log();
  }

  private showEmployees(): void {
    const employees = this.getEmployees();
    if (employees.length === 0) {
      console.log(chalk.yellow(`   ${figures.warning} No employees registered.\n`));
      return;
    }

    console.log(chalk.bold('   Employee List:\n'));
    employees.forEach((employee, index) => {
      const type = employee instanceof Teacher 
        ? chalk.green('[Teacher]') 
        : chalk.blue('[Administrative]');
      
      console.log(chalk.gray(`   ${index + 1}.`) + ` ${type}`);
      console.log(chalk.gray('      Name:') + ` ${employee.getName()}`);
      console.log(chalk.gray('      Age:') + ` ${employee.getAge()}`);
      console.log(chalk.gray('      CPF:') + ` ${employee.getCpf()}`);
      
      if (employee instanceof Teacher) {
        console.log(chalk.gray('      Qualification:') + ` ${employee.getQualification()}`);
      } else if (employee instanceof Administrative) {
        console.log(chalk.gray('      Sector:') + ` ${employee.getSector()}`);
      }
      
      console.log(); // Empty line between employees
    });
  }

  private async addEmployee(): Promise<void> {
    this.clearScreen();
    this.showHeader();

    const type = await select({
      message: 'Select employee type:',
      choices: [
        { name: 'Teacher', value: 'teacher' },
        { name: 'Administrative', value: 'administrative' },
        { name: 'Cancel', value: 'cancel' }
      ]
    });

    if (type === 'cancel') {
      return;
    }

    const name = await input({ message: 'Name:' });
    const ageStr = await input({ message: 'Age:' });
    const age = parseInt(ageStr, 10);
    const cpf = await input({ message: 'CPF:' });

    if (type === 'teacher') {
      const qualification = await input({ message: 'Qualification:' });
      const teacher = new Teacher(name, age, cpf, qualification);
      this.repository.save(teacher);
      console.log(chalk.green(`\n${figures.tick} Teacher added successfully!`));
    } else {
      const sector = await input({ message: 'Sector:' });
      const administrative = new Administrative(name, age, cpf, sector);
      this.repository.save(administrative);
      console.log(chalk.green(`\n${figures.tick} Administrative employee added successfully!`));
    }

    await input({ message: '\nPress Enter to continue...' });
  }

  private async deleteEmployee(): Promise<void> {
    this.clearScreen();
    this.showHeader();

    const employees = this.getEmployees();
    if (employees.length === 0) {
      console.log(chalk.yellow(`   ${figures.warning} No employees to delete.\n`));
      await input({ message: 'Press Enter to continue...' });
      return;
    }

    this.showEmployees();

    const choices = employees
      .map((employee, index) => {
        const type = employee instanceof Teacher ? '[Teacher]' : '[Administrative]';
        const id = this.repository.getIdByCpf(employee.getCpf());
        if (id === null) return null;
        return {
          name: `${index + 1}. ${type} - ${employee.getName()} (CPF: ${employee.getCpf()})`,
          value: id
        };
      })
      .filter((choice): choice is { name: string; value: number } => choice !== null);

    choices.push({ name: 'Cancel', value: -1 });

    const id = await select({
      message: 'Select employee to delete:',
      choices
    });

    if (id === -1) {
      return;
    }

    const employee = this.repository.getById(id as number);
    if (!employee) {
      console.log(chalk.red(`\n${figures.cross} Employee not found!`));
      await input({ message: 'Press Enter to continue...' });
      return;
    }

    const confirmDelete = await confirm({
      message: `Are you sure you want to delete ${employee.getName()}?`,
      default: false
    });

    if (confirmDelete) {
      const deleted = this.repository.deleteById(id as number);
      if (deleted) {
        console.log(chalk.red(`\n${figures.cross} ${employee.getName()} deleted successfully!`));
      } else {
        console.log(chalk.red(`\n${figures.cross} Failed to delete employee!`));
      }
      await input({ message: 'Press Enter to continue...' });
    }
  }

  private async showDetails(): Promise<void> {
    this.clearScreen();
    this.showHeader();

    const employees = this.getEmployees();
    if (employees.length === 0) {
      console.log(chalk.yellow(`   ${figures.warning} No employees registered.\n`));
      await input({ message: 'Press Enter to continue...' });
      return;
    }

    this.showEmployees();

    const choices = employees
      .map((employee, index) => {
        const type = employee instanceof Teacher ? '[Teacher]' : '[Administrative]';
        const id = this.repository.getIdByCpf(employee.getCpf());
        if (id === null) return null;
        return {
          name: `${index + 1}. ${type} ${employee.getName()}`,
          value: id
        };
      })
      .filter((choice): choice is { name: string; value: number } => choice !== null);

    choices.push({ name: 'Back', value: -1 });

    const id = await select({
      message: 'Select an employee to view details:',
      choices
    });

    if (id === -1) {
      return;
    }

    const employee = this.repository.getById(id as number);
    if (!employee) {
      console.log(chalk.red(`\n${figures.cross} Employee not found!`));
      await input({ message: 'Press Enter to continue...' });
      return;
    }

    this.clearScreen();
    this.showHeader();

    console.log(chalk.bold('\n   Employee Details:\n'));
    console.log(chalk.cyan('   Type:') + ` ${employee instanceof Teacher ? 'Teacher' : 'Administrative'}`);
    console.log(chalk.cyan('   Name:') + ` ${employee.getName()}`);
    console.log(chalk.cyan('   Age:') + ` ${employee.getAge()}`);
    console.log(chalk.cyan('   CPF:') + ` ${employee.getCpf()}`);

    if (employee instanceof Teacher) {
      console.log(chalk.cyan('   Qualification:') + ` ${employee.getQualification()}`);
    } else if (employee instanceof Administrative) {
      console.log(chalk.cyan('   Sector:') + ` ${employee.getSector()}`);
    }

    console.log(chalk.cyan('\n   Complete Information:') + ` ${employee.getInfo()}\n`);

    await input({ message: 'Press Enter to continue...' });
  }

  async run(): Promise<void> {
    while (true) {
      this.clearScreen();
      this.showHeader();
      this.showEmployees();

      const action = await select({
        message: 'Select an option:',
        choices: [
          { name: `${figures.pointer} Add employee`, value: 'add' },
          { name: `${figures.cross} Delete employee`, value: 'delete' },
          { name: `${figures.bullet} View details`, value: 'details' },
          { name: `${figures.arrowRight} Exit`, value: 'exit' }
        ]
      });

      switch (action) {
        case 'add':
          await this.addEmployee();
          break;
        case 'delete':
          await this.deleteEmployee();
          break;
        case 'details':
          await this.showDetails();
          break;
        case 'exit':
          const confirmExit = await confirm({
            message: 'Are you sure you want to exit?',
            default: false
          });
          if (confirmExit) {
            this.clearScreen();
            console.log(chalk.bold.cyan(`\n   ${figures.heart} Goodbye!\n`));
            process.exit(0);
          }
          break;
      }
    }
  }
}

export default EmployeesApp;
