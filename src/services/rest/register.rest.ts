import type { st } from 'vue-router/dist/index-DFCq6eJK.js'
import { HttpClient, type IHttp } from '../config/config'

export class RegisterRest {
  constructor(private httpClient: IHttp = new HttpClient()) {}
  async registerUser(body: { name: string; email: string; password: string }): Promise<any> {
    const path = '/auth/register'
    return await this.httpClient.post(path, body)
  }
}
