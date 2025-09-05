import { Injectable, inject, signal } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { tap, map } from 'rxjs/operators';
import { Router } from '@angular/router';
import { AuthApiService } from './auth-api.service';
import { User, LoginRequest, RegisterRequest, AuthState } from '../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private router = inject(Router);
  private authApiService = inject(AuthApiService);

  // Use signals for modern state management
  private authState = signal<AuthState>({
    user: null,
    token: null,
    isAuthenticated: false,
    isLoading: false
  });

  // Keep BehaviorSubject for backward compatibility
  private currentUserSubject = new BehaviorSubject<User | null>(null);
  public currentUser$ = this.currentUserSubject.asObservable();

  constructor() {
    this.initializeAuth();
  }

  // Get current auth state
  getAuthState() {
    return this.authState();
  }

  // Get current user
  getCurrentUser(): User | null {
    return this.authState().user;
  }

  // Check if user is authenticated
  isAuthenticated(): boolean {
    return this.authState().isAuthenticated;
  }

  // Get auth token
  getToken(): string | null {
    return this.authState().token;
  }

  // Initialize auth state from localStorage
  private initializeAuth(): void {
    if (typeof window !== 'undefined') {
      const token = localStorage.getItem('auth_token');
      const userData = localStorage.getItem('user_data');
      
      if (token && userData) {
        try {
          const user = JSON.parse(userData);
          this.setAuthState({
            user,
            token,
            isAuthenticated: true,
            isLoading: false
          });
        } catch (error) {
          this.clearAuthData();
        }
      }
    }
  }

  // Set auth state
  setAuthState(state: AuthState): void {
    this.authState.set(state);
    this.currentUserSubject.next(state.user);
  }

  // Set user
  setUser(user: User): void {
    const currentState = this.authState();
    this.setAuthState({
      ...currentState,
      user,
      isAuthenticated: true
    });

    if (typeof window !== 'undefined') {
      localStorage.setItem('user_data', JSON.stringify(user));
    }
  }

  // Set token
  setToken(token: string): void {
    const currentState = this.authState();
    this.setAuthState({
      ...currentState,
      token,
      isAuthenticated: true
    });

    if (typeof window !== 'undefined') {
      localStorage.setItem('auth_token', token);
    }
  }

  // Login
  login(request: LoginRequest): Observable<any> {
    this.setAuthState({
      ...this.authState(),
      isLoading: true
    });
    
    return this.authApiService.login(request).pipe(
      // Handle response
      tap((response: any) => {
             
        if (response && response.user && response.token) {
          this.setUser(response.user);
          this.setToken(response.token);
        }
        
        this.setAuthState({
          ...this.authState(),
          isLoading: false
        });
      })
    );
  }

  // Register
  register(request: RegisterRequest): Observable<any> {
    this.setAuthState({
      ...this.authState(),
      isLoading: true
    });

    return this.authApiService.register(request).pipe(
      // Handle response
      (response: any) => {
        this.setAuthState({
          ...this.authState(),
          isLoading: false
        });

        return response;
      }
    );
  }

  // Logout
  logout(): void {
    this.authApiService.logout().subscribe({
      next: () => {
        this.clearAuthData();
        this.router.navigate(['/login']);
      },
      error: () => {
        // Even if logout API fails, clear local data
        this.clearAuthData();
        this.router.navigate(['/login']);
      }
    });
  }

  // Clear auth data
  private clearAuthData(): void {
    this.setAuthState({
      user: null,
      token: null,
      isAuthenticated: false,
      isLoading: false
    });

    if (typeof window !== 'undefined') {
      localStorage.removeItem('auth_token');
      localStorage.removeItem('user_data');
    }
  }

  // Refresh user profile
  refreshProfile(): Observable<User> {
    return this.authApiService.getProfile().pipe(
      // Handle response
      (response: any) => {
        if (response.success && response.data) {
          this.setUser(response.data);
        }
        return response.data;
      }
    );
  }

  // Update profile
  updateProfile(userData: Partial<User>): Observable<User> {
    return this.authApiService.updateProfile(userData).pipe(
      // Handle response
      (response: any) => {
        if (response.success && response.data) {
          this.setUser(response.data);
        }
        return response.data;
      }
    );
  }
}