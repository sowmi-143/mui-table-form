import {
  Dialog, DialogTitle, DialogContent, DialogActions,
  Button, TextField, MenuItem, Stack
} from '@mui/material';
import { useState, useEffect } from 'react';
import type { Employee } from '../types/Employee';

interface Props {
  open: boolean;
  onClose: () => void;
  onSave: (employee: Employee) => void;
  employee?: Employee | null;
}

export default function EmployeeFormDialog({ open, onClose, onSave, employee }: Props) {
  const [form, setForm] = useState<Employee>({
    EmployeeId: '',
    Name: '',
    Email: '',
    Phone: '',
    DOB: '',
    Gender: '',
    Bio: '',
    Department: '',
    Designation: '',
    JoiningDate: '',
    Address: '',
    Location: '',
    Status: 'Active',
    AvatarUrl: '',
    ResumeUrl: '',
    CertificateUrl: ''
  });

  useEffect(() => {
    if (employee) {
      setForm(employee);
    } else {
      setForm({
        EmployeeId: '',
        Name: '',
        Email: '',
        Phone: '',
        DOB: '',
        Gender: '',
        Bio: '',
        Department: '',
        Designation: '',
        JoiningDate: '',
        Address: '',
        Location: '',
        Status: 'Active',
        AvatarUrl: '',
        ResumeUrl: '',
        CertificateUrl: ''
      });
    }
  }, [employee]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // ✅ Handle file uploads (convert to local URL for preview)
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, files } = e.target;
    if (files && files[0]) {
      const fileUrl = URL.createObjectURL(files[0]);
      setForm({ ...form, [name]: fileUrl });
    }
  };

  const handleSubmit = () => {
    onSave(form);
    onClose();
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="md">
      <DialogTitle>{employee ? 'Edit Employee' : 'Add Employee'}</DialogTitle>
      <DialogContent>
        <Stack spacing={2} mt={1}>
          <TextField
            name="EmployeeId"
            label="Employee ID"
            value={form.EmployeeId}
            onChange={handleChange}
            fullWidth
            
          />
          <TextField name="Name" label="Name" value={form.Name} onChange={handleChange} fullWidth />
          <TextField name="Email" label="Email" value={form.Email} onChange={handleChange} fullWidth />
          <TextField name="Phone" label="Phone" value={form.Phone} onChange={handleChange} fullWidth />
          <TextField name="DOB" label="Date of Birth" type="date" value={form.DOB} onChange={handleChange} fullWidth InputLabelProps={{ shrink: true }} />
          <TextField name="Gender" label="Gender" value={form.Gender} onChange={handleChange} fullWidth />
          <TextField name="Bio" label="Bio" value={form.Bio} onChange={handleChange} fullWidth multiline />
          <TextField name="Department" label="Department" value={form.Department} onChange={handleChange} fullWidth />
          <TextField name="Designation" label="Designation" value={form.Designation} onChange={handleChange} fullWidth />
          <TextField name="JoiningDate" label="Joining Date" type="date" value={form.JoiningDate} onChange={handleChange} fullWidth InputLabelProps={{ shrink: true }} />
          <TextField name="Address" label="Address" value={form.Address} onChange={handleChange} fullWidth multiline />
          <TextField name="Location" label="Location" value={form.Location} onChange={handleChange} fullWidth />
          <TextField
            name="Status"
            label="Status"
            select
            value={form.Status}
            onChange={handleChange}
            fullWidth
          >
            <MenuItem value="Active">Active</MenuItem>
            <MenuItem value="Onboarding">Onboarding</MenuItem>
            <MenuItem value="Inactive">Inactive</MenuItem>
          </TextField>

          {/* ✅ File Uploads */}
          <Button variant="outlined" component="label">
            Upload Avatar
            <input type="file" hidden name="AvatarUrl" accept="image/*" onChange={handleFileUpload} />
          </Button>
          {form.AvatarUrl && <img src={form.AvatarUrl} alt="avatar preview" width={60} style={{ borderRadius: '50%' }} />}

          <Button variant="outlined" component="label">
            Upload Resume
            <input type="file" hidden name="ResumeUrl" accept=".pdf,.doc,.docx" onChange={handleFileUpload} />
          </Button>
          {form.ResumeUrl && <a href={form.ResumeUrl} target="_blank" rel="noopener noreferrer">View Resume</a>}

          <Button variant="outlined" component="label">
            Upload Certificate
            <input type="file" hidden name="CertificateUrl" accept=".pdf,.jpg,.png" onChange={handleFileUpload} />
          </Button>
          {form.CertificateUrl && <a href={form.CertificateUrl} target="_blank" rel="noopener noreferrer">View Certificate</a>}
        </Stack>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button variant="contained" onClick={handleSubmit}>
          {employee ? 'Update' : 'Save'}
        </Button>
      </DialogActions>
    </Dialog>
  );
}