import React from 'react';
import { InputBase } from '@mui/material';
import { Search as SearchIcon } from '@mui/icons-material';

const SearchBar = () => {
  return (
    <div style={{ position: 'relative', marginRight: 'auto' }}>
      <SearchIcon style={{ position: 'absolute', pointerEvents: 'none', marginLeft: 10, marginTop: 10 }} />
      <InputBase
        placeholder="Search…"
        inputProps={{ 'aria-label': 'search' }}
        style={{ color: 'inherit', paddingLeft: 40, width: '100%' }}
      />
    </div>
  );
};

export default SearchBar;