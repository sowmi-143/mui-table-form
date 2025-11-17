import React from 'react';
import { Button } from '@mui/material';

interface Props {
  onUpload?: (url: string) => void;
}

export default function ResumeUpload({ onUpload }: Props) {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      onUpload?.(url);
    }
  };

  return (
    <Button component="label" variant="outlined">
      Upload Resume
      <input type="file" hidden accept=".pdf,.doc,.docx" onChange={handleChange} />
    </Button>
  );
}