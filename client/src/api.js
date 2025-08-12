import axios from 'axios';

const api = axios.create ({
    baseURL : ProcessingInstruction.env.NODE_ENV === 'production'
    ?'https://job-board-backend-6j4w.onrender.com'
    : 'http://loaclhost:5000'
});

export default api;