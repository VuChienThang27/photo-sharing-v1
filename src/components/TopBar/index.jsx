import React from 'react';
import { AppBar, Toolbar, Typography } from '@mui/material';
import { useLocation, useParams } from 'react-router-dom';
import models from '../../modelData/models';

function TopBar() {
  const location = useLocation();
  const { userId } = useParams();

  // Lấy danh sách tất cả user để tìm tên cho chính xác
  const allUsers = models.userListModel();

  const getInfoName = () => {
    if (!userId) return "";
    // Tìm user có _id khớp với userId trên URL
    const user = allUsers.find((u) => u._id === userId);
    return user ? `${user.first_name} ${user.last_name}` : "";
  };

  let contextText = "";
  // Kiểm tra xem URL có chứa /users/ hay /photos/ không
  if (location.pathname.includes("/users/")) {
    contextText = `Details of ${getInfoName()}`;
  } else if (location.pathname.includes("/photos/")) {
    contextText = `Photos of ${getInfoName()}`;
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