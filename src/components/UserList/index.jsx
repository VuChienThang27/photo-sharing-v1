import React from 'react';
import { Divider, List, ListItem, ListItemText, Typography } from '@mui/material';
import { Link } from 'react-router-dom';
import models from '../../modelData/models'; // Import model hack [cite: 22, 23]
import './styles.css';

function UserList() {
  const users = models.userListModel(); // Lấy danh sách user [cite: 57]

  return (
    <div>
      <Typography variant="h6" style={{ padding: '10px' }}>
        Người dùng
      </Typography>
      <List component="nav">
        {users.map((user) => (
          <React.Fragment key={user._id}>
            <ListItem button component={Link} to={`/users/${user._id}`}>
              <ListItemText primary={`${user.first_name} ${user.last_name}`} />
            </ListItem>
            <Divider />
          </React.Fragment>
        ))}
      </List>
    </div>
  );
}

export default UserList;