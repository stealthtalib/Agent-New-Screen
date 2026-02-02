import cookie from "js-cookie"; // Add this library to handle cookies on the client side

type TokenType = "accessToken" | "refreshToken" | "languageToken";

export interface IAuthService {
  isAuthenticated(): boolean;
  getToken(tokenType: TokenType): string | null;
  setToken(tokenType: TokenType, token: string): void;
  removeToken(tokenType: TokenType): void;
}

export class AuthService implements IAuthService {
  public static accessTokenName: string = "accessToken";

  private getTokenName(): string {
    return AuthService.accessTokenName;
  }

  public getToken(): string | null {
    const tokenName = this.getTokenName();
    const token = cookie.get(tokenName); // Read token from cookies
    return token ? token : null;
  }

  public setToken(token: string): void {
    const tokenName = this.getTokenName();
    const expires = new Date();
    expires.setTime(expires.getTime() + 30 * 60 * 60 * 1000);
    cookie.set(tokenName, token, {
      expires, // Expiry for 30 minutes
      secure: false,
      httpOnly: false, // Set `true` for server-side; only accessible on the server
      sameSite: "strict",
    });
  }

  public removeToken(): void {
    const tokenName = this.getTokenName();
    cookie.remove(tokenName);
  }

  public isAuthenticated(): boolean {
    return this.getToken() !== undefined;
  }
}
