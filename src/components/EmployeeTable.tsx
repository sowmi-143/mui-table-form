import {
  Table, TableHead, TableRow, TableCell, TableBody,
  Button, Paper, TableContainer, IconButton
} from '@mui/material';
import { Edit, Delete } from '@mui/icons-material';
import { useState, useEffect } from 'react';
import EmployeeFormDialog from './EmployeeFormDialog';
import type { Employee } from '../types/Employee';

export default function EmployeeTable() {
  const [data, setData] = useState<Employee[]>([]);
  const [open, setOpen] = useState(false);
  const [editIndex, setEditIndex] = useState<number | null>(null);

  useEffect(() => {
    const stored = localStorage.getItem('employeeData');
    if (stored) setData(JSON.parse(stored));
  }, []);

  const saveData = (entry: Employee) => {
    const updated = editIndex !== null
      ? data.map((d, i) => i === editIndex ? entry : d)
      : [...data, entry];
    setData(updated);
    localStorage.setItem('employeeData', JSON.stringify(updated));
    setEditIndex(null);
  };

  const handleDelete = (index: number) => {
    const updated = data.filter((_, i) => i !== index);
    setData(updated);
    localStorage.setItem('employeeData', JSON.stringify(updated));
  };

  return (
    <>
      <Button variant="contained" onClick={() => setOpen(true)} sx={{ mb: 5 }}>
        Add Employee
      </Button>
      <TableContainer component={Paper} elevation={3}>
        <Table size="small">
          <TableHead sx={{ backgroundColor: '#ab3838ff' }}>
            <TableRow>
              {Object.keys(data[0] || {}).map((key) => (
                <TableCell key={key}>{key}</TableCell>
              ))}
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {data.map((row, i) => (
              <TableRow
                key={i}
                hover
                sx={{
                  backgroundColor: i % 2 === 0 ? '#f2bebeff' :" pink",
                  '&:hover': { backgroundColor: '#c54949ff' }
                }}
              >
                {Object.values(row).map((val, j) => (
                  <TableCell key={j}>{val}</TableCell>
                ))}
                <TableCell>
                  <IconButton onClick={() => { setEditIndex(i); setOpen(true); }} color="primary">
                    <Edit />
                  </IconButton>
                  <IconButton onClick={() => handleDelete(i)} color="error">
                    <Delete />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
      <EmployeeFormDialog
        open={open}
        onClose={() => { setOpen(false); setEditIndex(null); }}
        onSave={saveData}
        initialData={editIndex !== null ? data[editIndex] : null}
      />
      
    </>
  );
}