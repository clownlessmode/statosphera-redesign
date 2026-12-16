import { api } from "@shared/api/api";

export class SendStoreAccountService {
  static async sendStoreAccount(id: number) {
    const response = await api.post<void>(`store/${id}/account`);
    return response.data;
  }
}
