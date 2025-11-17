import { Container, Typography } from '@mui/material';
import EmployeeTable from './components/EmployeeTable';

function App() {
  return (
    <Container maxWidth="lg" sx={{ mt: 4 }}>
      <Typography variant="h4" gutterBottom align="center">
        Employee Management
      </Typography>
      <EmployeeTable />
    </Container>
  );
}

export default App;