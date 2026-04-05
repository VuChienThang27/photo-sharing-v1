import models from '../modelData/models'; // Import dữ liệu cũ làm nguồn

/**
 * fetchModel - Giả lập việc fetch dữ liệu từ server
 */
function fetchModel(url) {
  return new Promise((resolve, reject) => {
    console.log("Mock fetching from:", url);
    
    setTimeout(() => {
      if (url === "/user/list") {
        resolve({ data: models.userListModel() });
      } else if (url.startsWith("/user/")) {
        const id = url.split("/")[2];
        resolve({ data: models.userModel(id) });
      } else if (url.startsWith("/photosOfUser/")) {
        const id = url.split("/")[2];
        resolve({ data: models.photoOfUserModel(id) });
      } else {
        reject({ status: 404, statusText: "Not Found" });
      }
    }, 500);
  });
}

export default fetchModel;