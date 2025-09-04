import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { ApiService } from './api.service';
import { 
  RegisterRequest, 
  RegisterResponse, 
  LoginRequest, 
  LoginResponse, 
  User 
} from '../models/user.model';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class AuthApiService {
  constructor(private apiService: ApiService) {}

  // Register user
  register(request: RegisterRequest): Observable<RegisterResponse> {
    const endpoint = environment.apiEndpoints.register;
    
    // If profile image is provided, use FormData
    if (request.profileImage) {
      const formData = new FormData();
      formData.append('firstName', request.firstName);
      formData.append('lastName', request.lastName);
      formData.append('email', request.email);
      formData.append('password', request.password);
      
      if (request.phone) {
        formData.append('phone', request.phone);
      }
      if (request.dateOfBirth) {
        formData.append('dateOfBirth', request.dateOfBirth);
      }
      if (request.gender) {
        formData.append('gender', request.gender);
      }
      if (request.profileImage) {
        formData.append('profileImage', request.profileImage);
      }

      return this.apiService.postFormData<RegisterResponse>(endpoint, formData).pipe(
        map(response => response.data!)
      );
    } else {
      // Remove profileImage from request if not provided
      const { profileImage, ...requestData } = request;
      return this.apiService.post<RegisterResponse>(endpoint, requestData).pipe(
        map(response => response.data!)
      );
    }
  }

  // Login user
  login(request: LoginRequest): Observable<LoginResponse> {
    const endpoint = environment.apiEndpoints.login;
    return this.apiService.post<LoginResponse>(endpoint, request).pipe(
      map(response => response.data!)
    );
  }

  // Logout user
  logout(): Observable<any> {
    const endpoint = environment.apiEndpoints.logout;
    return this.apiService.post<any>(endpoint, {}).pipe(
      map(response => response.data!)
    );
  }

  // Get user profile
  getProfile(): Observable<User> {
    const endpoint = environment.apiEndpoints.profile;
    return this.apiService.get<User>(endpoint).pipe(
      map(response => response.data!)
    );
  }

  // Refresh token
  refreshToken(): Observable<LoginResponse> {
    const endpoint = environment.apiEndpoints.refreshToken;
    return this.apiService.post<LoginResponse>(endpoint, {}).pipe(
      map(response => response.data!)
    );
  }

  // Update user profile
  updateProfile(userData: Partial<User>): Observable<User> {
    const endpoint = environment.apiEndpoints.profile;
    return this.apiService.put<User>(endpoint, userData).pipe(
      map(response => response.data!)
    );
  }
}
