import {
  Dialog, DialogTitle, DialogContent, TextField, MenuItem, Button, Grid, Snackbar, Alert,
} from '@mui/material';
import { useState, useEffect } from 'react';
import type { Employee } from '../types/Employee';

const initialForm: Employee = {
  Name: '', Email: '', Phone: '', DOB: '', Gender: '',
  Department: '', Designation: '', JoiningDate: '',
  Location: '', Address: '', EmployeeId: '', Status: ''
};

const genders = ['Male', 'Female', 'Other'];
const statuses = ['Active', 'Onboarding', 'Inactive'];

interface Props {
  open: boolean;
  onClose: () => void;
  onSave: (data: Employee) => void;
  initialData: Employee | null;
}

export default function EmployeeFormDialog({ open, onClose, onSave, initialData }: Props) {
  const [form, setForm] = useState<Employee>(initialForm);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [showSuccess, setShowSuccess] = useState(false);

  useEffect(() => {
    setForm(initialData || initialForm);
    setErrors({});
  }, [initialData]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    if (name === "Phone") {
      const digitsOnly = value.replace(/\D/g, "").slice(0, 10);
      setForm({ ...form, [name]: digitsOnly });
    } else {
      setForm({ ...form, [name]: value });
    }
  };

  const validate = () => {
    const tempErrors: { [key: string]: string } = {};
    if (!form.Name.trim()) tempErrors.Name = "Required field*";
    if (!form.EmployeeId.trim()) tempErrors.EmployeeId = "Employee ID required*";
    if (!form.Email.trim()) tempErrors.Email = "Email required*";
    if (!form.DOB) tempErrors.DOB = "DOB required*";
    if (!form.JoiningDate) tempErrors.JoiningDate = "Required field*";
    if (!form.Department.trim()) tempErrors.Department = "Required field*";
    if (!form.Gender) tempErrors.Gender = "Required field*";
    if (!/^\d{10}$/.test(form.Phone)) tempErrors.Phone = "Phone no required*";
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = () => {
    if (validate()) {
      onSave(form);
      setShowSuccess(true);
      onClose();
    }
  };

  return (
    <>
      <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
        <DialogTitle>{initialData ? 'Edit Employee' : 'Add Employee'}</DialogTitle>
        <DialogContent>
          <Grid container spacing={2} sx={{ mt: 1 }} >
            <Grid >
              <TextField fullWidth label="Name" name="Name" value={form.Name} onChange={handleChange}
                error={!!errors.Name} helperText={errors.Name} />
            </Grid>
            <Grid >
              <TextField fullWidth label="Email" name="Email" type="email" value={form.Email} onChange={handleChange}
                error={!!errors.Email} helperText={errors.Email}/>
            </Grid>
            <Grid>
              <TextField fullWidth label="Phone" name="Phone" type="tel" value={form.Phone} onChange={handleChange}
                error={!!errors.Phone} helperText={errors.Phone} />
            </Grid>
            <Grid >
              <TextField fullWidth label="Date of Birth" name="DOB" type="date" value={form.DOB} onChange={handleChange}
                InputLabelProps={{ shrink: true }} error={!!errors.DOB} helperText={errors.DOB} />
            </Grid>
            <Grid >
              <TextField select fullWidth label="Gender" name="Gender" value={form.Gender} onChange={handleChange}
                error={!!errors.Gender} helperText={errors.Gender}>
                {genders.map((opt) => (
                  <MenuItem key={opt} value={opt}>{opt}</MenuItem>
                ))}
              </TextField>
            </Grid>
            <Grid>
              <TextField fullWidth label="Department" name="Department" value={form.Department} onChange={handleChange}
                error={!!errors.Department} helperText={errors.Department} />
            </Grid>
            <Grid >
              <TextField fullWidth label="Designation" name="Designation" value={form.Designation} onChange={handleChange}/>
            </Grid>
            <Grid >
              <TextField fullWidth label="Joining Date" name="JoiningDate" type="date" value={form.JoiningDate} onChange={handleChange}
                InputLabelProps={{ shrink: true }} error={!!errors.JoiningDate} helperText={errors.JoiningDate} />
            </Grid>
            <Grid >
              <TextField fullWidth multiline rows={3} label="Address" name="Address" value={form.Address} onChange={handleChange} />
            </Grid>
            <Grid >
              <TextField fullWidth label="Location" name="Location" value={form.Location} onChange={handleChange} />
            </Grid>
            <Grid >
              <TextField fullWidth label="Employee ID" name="EmployeeId" value={form.EmployeeId} onChange={handleChange}
                error={!!errors.EmployeeId} helperText={errors.EmployeeId} />
            </Grid>
            <Grid>
              <TextField select fullWidth label="Status" name="Status" value={form.Status} onChange={handleChange}>
                {statuses.map((opt) => (
                  <MenuItem key={opt} value={opt}>{opt}</MenuItem>
                ))}
              </TextField>
            </Grid>
          </Grid>
          <Button onClick={handleSubmit} variant="contained" sx={{ mt: 3 }}>
            Save
          </Button>
        </DialogContent>
      </Dialog>
      <Snackbar
        open={showSuccess}
        autoHideDuration={3000}
        onClose={() => setShowSuccess(false)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert severity="success" sx={{ width: '100%' }} onClose={() => setShowSuccess(false)}>
          Employee form saved successfully!
        </Alert>
      </Snackbar>
    </>
  );
}