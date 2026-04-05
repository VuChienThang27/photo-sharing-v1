import React, { useState, useEffect } from 'react';
import { List, ListItem, ListItemText, Divider, Typography, Avatar } from '@mui/material';
import { Link, useParams } from 'react-router-dom';
import fetchModel from '../../lib/fetchModelData';

function UserList() {
  const [users, setUsers] = useState([]);
  const { userId } = useParams(); // Lấy ID từ URL để làm trạng thái Active

  useEffect(() => {
    fetchModel("/user/list")
      .then((response) => setUsers(response.data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div>
      <Typography variant="h6" sx={{ p: 2, fontWeight: 'bold' }}>Người dùng</Typography>
      <List component="nav">
        {users.map((user) => (
          <React.Fragment key={user._id}>
            <ListItem 
              button 
              component={Link} 
              to={`/users/${user._id}`}
              selected={userId === user._id} // Điểm cộng: Tự động highlight user đang chọn
              sx={{ 
                "&.Mui-selected": { bgcolor: "primary.light", color: "white" },
                "&.Mui-selected:hover": { bgcolor: "primary.main" }
              }}
            >
              {/* Điểm cộng: Thêm Avatar chữ cái đầu */}
              <Avatar sx={{ mr: 2, bgcolor: userId === user._id ? 'white' : 'primary.main', color: userId === user._id ? 'primary.main' : 'white' }}>
                {user.first_name[0]}
              </Avatar>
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


