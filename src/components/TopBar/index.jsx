import React, { useState, useEffect } from 'react';
import { AppBar, Toolbar, Typography } from '@mui/material';
import { useLocation, useParams } from 'react-router-dom';
import fetchModel from '../../lib/fetchModelData';

function TopBar() {
  const location = useLocation();
  const { userId } = useParams();
  const [userName, setUserName] = useState("");

  useEffect(() => {
    // Problem 2: Dùng fetchModel để lấy tên user mỗi khi userId thay đổi
    if (userId) {
      fetchModel(`/user/${userId}`)
        .then((response) => {
          setUserName(`${response.data.first_name} ${response.data.last_name}`);
        })
        .catch(() => setUserName(""));
    } else {
      setUserName("");
    }
  }, [userId]);

  let contextText = "";
  if (location.pathname.includes("/users/")) {
    contextText = `Details of ${userName}`;
  } else if (location.pathname.includes("/photos/")) {
    contextText = `Photos of ${userName}`;
  }

  return (
    <AppBar position="absolute">
      <Toolbar style={{ display: 'flex', justifyContent: 'space-between' }}>
        <Typography variant="h6" color="inherit">
          Vũ Chiến Thắng - B23DCVT393
        </Typography>
        <Typography variant="h6">
          {contextText}
        </Typography>
      </Toolbar>
    </AppBar>
  );
}

export default TopBar;