import { Injectable, computed, inject, signal } from '@angular/core';
import { CredentialsDto } from '../dto/credentials.dto';
import { LoginResponseDto } from '../dto/login-response.dto';
import { ConnectedUserDto } from '../dto/connected-user.dto';
import { HttpClient } from '@angular/common/http';
import { API } from '../../../config/api.config';
import { Observable, tap } from 'rxjs';

const TOKEN_KEY = 'token';
const USER_KEY = 'user';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private http = inject(HttpClient);

  /**
   * L'utilisateur connecté, rechargé depuis le localStorage au chargement de l'application
   */
  #user = signal<ConnectedUserDto | null>(this.restoreUser());
  user = this.#user.asReadonly();
  isAuthenticated = computed(() => !!this.#user());

  login(credentials: CredentialsDto): Observable<LoginResponseDto> {
    return this.http.post<LoginResponseDto>(API.login, credentials).pipe(
      tap((response) => {
        const user = { id: response.userId, email: credentials.email };
        localStorage.setItem(TOKEN_KEY, response.id);
        localStorage.setItem(USER_KEY, JSON.stringify(user));
        this.#user.set(user);
      })
    );
  }

  getToken(): string | null {
    return localStorage.getItem(TOKEN_KEY);
  }

  logout() {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    this.#user.set(null);
  }

  private restoreUser(): ConnectedUserDto | null {
    const user = localStorage.getItem(USER_KEY);
    if (!this.getToken() || !user) return null;
    try {
      return JSON.parse(user);
    } catch {
      return null;
    }
  }
}
