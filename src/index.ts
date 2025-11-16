import EmployeesApp from './tui/app';

const app = new EmployeesApp();
app.run().catch((error) => {
  console.error('Error:', error);
  process.exit(1);
});
