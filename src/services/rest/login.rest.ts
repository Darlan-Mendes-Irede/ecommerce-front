import type { st } from 'vue-router/dist/index-DFCq6eJK.js'
import { HttpClient, type IHttp } from '../config/config'

export class LoginRest {
  constructor(private httpClient: IHttp = new HttpClient()) {}
  async login(body: { email: string; password: string }): Promise<any> {
    const path = '/auth/login'
    return await this.httpClient.post(path, body)
  }
}
