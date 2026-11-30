import { APIResponse } from "@playwright/test";
import { BaseApiService } from "./base-api.service";
import { AuthCredentials } from "../types/auth.types";

export class AuthService extends BaseApiService {
  async createToken(credentials: AuthCredentials): Promise<APIResponse> {
    return this.request.post("/auth", {
      data: credentials,
    });
  }

  async authenticate(credentials: AuthCredentials): Promise<string> {
    const response = await this.createToken(credentials);
    const body = await response.json();

    if (!body.token) {
      throw new Error(`Authentication failed: ${JSON.stringify(body)}`);
    }

    return body.token;
  }
}
