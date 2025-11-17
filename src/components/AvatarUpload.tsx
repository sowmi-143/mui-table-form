import React, { useState } from 'react';
import { Avatar, Button, Stack } from '@mui/material';

interface Props {
  onUpload?: (url: string) => void;
}

export default function AvatarUpload({ onUpload }: Props) {
  const [image, setImage] = useState<string | null>(null);
const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
  const file = e.target.files?.[0];
  if (file) {
    const reader = new FileReader();
    reader.onloadend = () => {
      const base64 = reader.result as string;
      setImage(base64);
      onUpload?.(base64); // ✅ send base64 to parent
    };
    reader.readAsDataURL(file);
  }
};

  return (
    <Stack direction="row" spacing={2} alignItems="center">
      <Avatar src={image || ''} sx={{ width: 64, height: 64 }} />
      <Button component="label" variant="outlined">
        Upload Avatar
        <input type="file" hidden accept="image/*" onChange={handleChange} />
      </Button>
    </Stack>
  );
}