import {ApiService} from "./apiService";

export default class AuthService extends ApiService {
    static createUser = (data) => super.post('users', data)

    static createPost = (data) => super.post('blog-posts', data)
}