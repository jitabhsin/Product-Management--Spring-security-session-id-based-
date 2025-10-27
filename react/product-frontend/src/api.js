import axios from 'axios';

// Set the global defaults for axios
axios.defaults.baseURL = 'http://localhost:8080/api';
axios.defaults.withCredentials = true;

// Export the configured axios instance
export default axios;