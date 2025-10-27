import { defaultAxios } from "./axiosConfig";

export class ApiService {
    static post = (url, data, config = {}) => defaultAxios.post(url, data, config);

    static get = (url, config = {}) => defaultAxios.get(url, config);

    static delete = (url, config = {}) => defaultAxios.delete(url, config);

    static put = (url, data, config = {}) => defaultAxios.put(url, data, config);
}