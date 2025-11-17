import React from 'react';
import { TextField, IconButton, Stack } from '@mui/material';
import InsertEmoticonIcon from '@mui/icons-material/InsertEmoticon';
import Picker from '@emoji-mart/react';

interface EmojiBioProps {
  bio: string;
  setBio: (value: string) => void;
}

export default function EmojiBio({ bio, setBio }: EmojiBioProps) {
  const [showPicker, setShowPicker] = React.useState(false);

  const handleEmojiSelect = (emoji: { native: string }) => {
    setBio(bio + emoji.native);
    setShowPicker(false);
  };

  return (
    <Stack spacing={2}>
      <Stack direction="row" spacing={1} alignItems="center">
        <TextField
          label="Bio"
          fullWidth
          value={bio}
          onChange={(e) => setBio(e.target.value)}
        />
        <IconButton onClick={() => setShowPicker(!showPicker)}>
          <InsertEmoticonIcon />
        </IconButton>
      </Stack>
      {showPicker && (
        <Picker onEmojiSelect={handleEmojiSelect} />
      )}
    </Stack>
  );
}