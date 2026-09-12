import axios from 'axios';

export default axios.create({
    baseURL:'http://100.61.125.149:8080',
    headers: {
        'Content-Type': 'application/json',
    },
});
