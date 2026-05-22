/**
 * fetchModel - Fetch a model from the web server.
 */
function fetchModel(url) {
  return fetch(url, { credentials: "include" }).then((response) => {
    if (!response.ok) {
      throw new Error(`HTTP error ${response.status}`);
    }
    return response.json();
  });
}

export default fetchModel;
