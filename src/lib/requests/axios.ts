import axios from 'axios';

export const setBearerToken = (bearerToken?:string) => {
    if(!bearerToken) return;

    axios.defaults.headers.common['Authorization'] = `Bearer ${bearerToken}`;
    axios.defaults.headers.post['Content-Type'] = 'application/json';
}