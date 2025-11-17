import { Container, Typography, Box } from '@mui/material';
import EmployeeTable from './components/EmployeeTable';
 


function App() {
  return (
    <Container maxWidth="lg">
      <Box sx={{ py: 4 }}>
        <div className="container"></div>
        <Typography variant="h4" gutterBottom>
            EMPLOYEE JOB JOINING FORM
        </Typography>
        <EmployeeTable />
      </Box>
    </Container>
  );
}

export default App;