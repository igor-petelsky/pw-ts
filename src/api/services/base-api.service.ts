import { APIRequestContext } from '@playwright/test';

export class BaseApiService {
  constructor(protected readonly request: APIRequestContext) {}

  protected getAuthHeaders(token: string) {
    return {
      Cookie: `token=${token}`,
    };
  }
}
