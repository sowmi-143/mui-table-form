import { useEffect, useState } from 'react';
import {
  Table, TableHead, TableRow, TableCell, TableBody,
  IconButton, Paper, Typography, Button, TextField, Stack,
  TablePagination, TableSortLabel
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import EmployeeFormDialog from './EmployeeFormDialog';
import type { Employee } from '../types/Employee';

type Order = 'asc' | 'desc';

export default function EmployeeTable() {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [open, setOpen] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState<Employee | null>(null);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [order, setOrder] = useState<Order>('asc');
  const [orderBy, setOrderBy] = useState<keyof Employee>('Name');

  useEffect(() => {
    const saved = localStorage.getItem('employees');
    if (saved) {
      setEmployees(JSON.parse(saved));
    }
  }, []);

  const saveToLocalStorage = (data: Employee[]) => {
    setEmployees(data);
    localStorage.setItem('employees', JSON.stringify(data));
  };

  const handleAdd = (employee: Employee) => {
    const updated = [...employees, employee];
    saveToLocalStorage(updated);
  };

  const handleUpdate = (updatedEmployee: Employee) => {
    const updated = employees.map(emp =>
      emp.EmployeeId === updatedEmployee.EmployeeId ? updatedEmployee : emp
    );
    saveToLocalStorage(updated);
  };

  const handleDelete = (id: string) => {
    const updated = employees.filter(emp => emp.EmployeeId !== id);
    saveToLocalStorage(updated);
  };

  const handleEdit = (employee: Employee) => {
    setEditingEmployee(employee);
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setEditingEmployee(null);
  };

  // ✅ Filter employees by search text
  const filteredEmployees = employees.filter(emp =>
    emp.Name.toLowerCase().includes(search.toLowerCase()) ||
    emp.Department.toLowerCase().includes(search.toLowerCase()) ||
    emp.Status.toLowerCase().includes(search.toLowerCase())
  );

  // ✅ Sorting function
  const sortedEmployees = [...filteredEmployees].sort((a, b) => {
    const aVal = a[orderBy] || '';
    const bVal = b[orderBy] || '';
    if (aVal < bVal) return order === 'asc' ? -1 : 1;
    if (aVal > bVal) return order === 'asc' ? 1 : -1;
    return 0;
  });

  // ✅ Slice employees for pagination
  const paginatedEmployees = sortedEmployees.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  );

  const handleRequestSort = (property: keyof Employee) => {
    const isAsc = orderBy === property && order === 'asc';
    setOrder(isAsc ? 'desc' : 'asc');
    setOrderBy(property);
  };

  return (
    <Paper sx={{ mt: 4, p: 2 }}>
      <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2}>
        <Typography variant="h5">Employee List</Typography>
        <TextField
          label="Search"
          variant="outlined"
          size="small"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </Stack>

      <Table>
        <TableHead>
          <TableRow>
            <TableCell>
              <TableSortLabel
                active={orderBy === 'EmployeeId'}
                direction={orderBy === 'EmployeeId' ? order : 'asc'}
                onClick={() => handleRequestSort('EmployeeId')}
              >
                Employee ID
              </TableSortLabel>
            </TableCell>
            <TableCell>Avatar</TableCell>
            <TableCell>
              <TableSortLabel
                active={orderBy === 'Name'}
                direction={orderBy === 'Name' ? order : 'asc'}
                onClick={() => handleRequestSort('Name')}
              >
                Name
              </TableSortLabel>
            </TableCell>
            <TableCell>Email</TableCell>
            <TableCell>Phone</TableCell>
            <TableCell>DOB</TableCell>
            <TableCell>Gender</TableCell>
            <TableCell>Bio</TableCell>
            <TableCell>Department</TableCell>
            <TableCell>Designation</TableCell>
            <TableCell>
              <TableSortLabel
                active={orderBy === 'JoiningDate'}
                direction={orderBy === 'JoiningDate' ? order : 'asc'}
                onClick={() => handleRequestSort('JoiningDate')}
              >
                Joining Date
              </TableSortLabel>
            </TableCell>
            <TableCell>Address</TableCell>
            <TableCell>Location</TableCell>
            <TableCell>Status</TableCell>
            <TableCell>Resume</TableCell>
            <TableCell>Certificate</TableCell>
            <TableCell>Action</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {paginatedEmployees.map((emp) => (
            <TableRow key={emp.EmployeeId}>
              <TableCell>{emp.EmployeeId}</TableCell>
              <TableCell>
                {emp.AvatarUrl && (
                  <img
                    src={emp.AvatarUrl}
                    alt="avatar"
                    width={40}
                    height={40}
                    style={{ borderRadius: '50%' }}
                  />
                )}
              </TableCell>
              <TableCell>{emp.Name}</TableCell>
              <TableCell>{emp.Email}</TableCell>
              <TableCell>{emp.Phone}</TableCell>
              <TableCell>{emp.DOB}</TableCell>
              <TableCell>{emp.Gender}</TableCell>
              <TableCell>{emp.Bio}</TableCell>
              <TableCell>{emp.Department}</TableCell>
              <TableCell>{emp.Designation}</TableCell>
              <TableCell>{emp.JoiningDate}</TableCell>
              <TableCell>{emp.Address}</TableCell>
              <TableCell>{emp.Location}</TableCell>
              <TableCell>{emp.Status}</TableCell>
              <TableCell>
                {emp.ResumeUrl && (
                  <a href={emp.ResumeUrl} target="_blank" rel="noopener noreferrer">View</a>
                )}
              </TableCell>
              <TableCell>
                {emp.CertificateUrl && (
                  <a href={emp.CertificateUrl} target="_blank" rel="noopener noreferrer">View</a>
                )}
              </TableCell>
              <TableCell>
                <IconButton onClick={() => handleEdit(emp)}>
                  <EditIcon />
                </IconButton>
                <IconButton onClick={() => handleDelete(emp.EmployeeId)}>
                  <DeleteIcon />
                </IconButton>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      {/* ✅ Pagination controls */}
      <TablePagination
        component="div"
        count={filteredEmployees.length}
        page={page}
        onPageChange={(e, newPage) => setPage(newPage)}
        rowsPerPage={rowsPerPage}
        onRowsPerPageChange={(e) => {
          setRowsPerPage(parseInt(e.target.value, 10));
          setPage(0);
        }}
        rowsPerPageOptions={[5, 10, 25]}
      />

      <Button variant="contained" sx={{ mt: 2 }} onClick={() => setOpen(true)}>
        Add Employee
      </Button>

      <EmployeeFormDialog
        open={open}
        onClose={handleClose}
        onSave={(emp) => {
          if (editingEmployee) {
            handleUpdate(emp);
          } else {
            handleAdd(emp);
          }
        }}
      />
    </Paper>
  );
}