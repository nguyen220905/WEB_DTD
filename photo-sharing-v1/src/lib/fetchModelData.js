import models from '../modelData/models';

/**
 * fetchModel - Fetch a model from the web server.
 *
 * @param {string} url      The URL to issue the GET request.
 *
 */
function fetchModel(url) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (url === '/test/info') {
        resolve(models.schemaInfo());
      } else if (url === '/user/list') {
        resolve(models.userListModel());
      } else if (url.startsWith('/user/')) {
        const id = url.split('/')[2];
        const user = models.userModel(id);
        if (user) resolve(user);
        else reject(new Error('User not found'));
      } else if (url.startsWith('/photosOfUser/')) {
        const id = url.split('/')[2];
        const photos = models.photoOfUserModel(id);
        if (photos) resolve(photos);
        else reject(new Error('Photos not found'));
      } else {
        reject(new Error('Not Found'));
      }
    }, 100);
  });
}

export default fetchModel;
