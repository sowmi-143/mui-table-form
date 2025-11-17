import { useState } from 'react';
import { Button, Paper, Stack, Typography } from '@mui/material';
import AvatarUpload from './AvatarUpload';
import EmojiBio from './EmojiBio';
import ResumeUpload from './ResumeUpload';
import CertificateUpload from './CertificateUpload';

export default function EmployeeForm() {
  const [bio, setBio] = useState('');


  

  const handleSubmit = () => {
    const formData = {
      Bio: bio,
      // Add avatar/resume/certificate URLs here if needed
    };
    console.log('Form submitted:', formData);
  };



  return (
    <Paper elevation={3} sx={{ p: 4, maxWidth: 600, mx: 'auto' }}>
      <Typography variant="h6" gutterBottom>
        Employee Profile
      </Typography>

      <Stack spacing={3}>
        <AvatarUpload />
        <EmojiBio bio={bio} setBio={setBio} />
        <ResumeUpload />
        <CertificateUpload />

        <Button variant="contained" onClick={handleSubmit}>
          Submit
        </Button>
      </Stack>
    </Paper>
  );
}