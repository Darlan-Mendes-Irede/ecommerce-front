import { httpClient } from '../config/config'

export class ProductRest {
  getAll(params: any) {
    const path = '/products'
    return httpClient.get(path, params)
  }
}
