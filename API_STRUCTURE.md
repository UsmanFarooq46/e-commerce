# 🚀 Angular 19 E-Commerce API Structure

## 📋 Overview

This document outlines the comprehensive API structure for the Angular 19 e-commerce application, following modern best practices and Angular 19 features.

## 🏗️ Architecture Components

### 1. **Typed Models** (`src/app/core/models/user.model.ts`)
```typescript
// User interface
export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  dateOfBirth?: string;
  gender?: string;
  profileImage?: string;
  createdAt: string;
  updatedAt: string;
}

// API Request/Response interfaces
export interface RegisterRequest {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  phone?: string;
  dateOfBirth?: string;
  gender?: string;
  profileImage?: File;
}

export interface RegisterResponse {
  success: boolean;
  message: string;
  user: User;
  token?: string;
}
```

### 2. **Environment Configuration**
```typescript
// environment.ts
export const environment = {
  production: false,
  apiBaseUrl: 'http://localhost:3200',
  apiEndpoints: {
    register: '/register',
    login: '/login',
    logout: '/logout',
    profile: '/profile',
    refreshToken: '/refresh-token'
  }
};
```

### 3. **Centralized API Service** (`src/app/core/services/api.service.ts`)
- **HTTP Methods**: GET, POST, PUT, DELETE, PATCH
- **FormData Support**: For file uploads
- **Auth Token Management**: Automatic token injection
- **SSR-Safe**: Platform checks for localStorage

### 4. **Auth API Service** (`src/app/core/services/auth-api.service.ts`)
- **Register**: Handles both JSON and FormData requests
- **Login**: Standard authentication
- **Profile Management**: Get/Update user profile
- **Token Refresh**: Automatic token renewal

### 5. **Interceptors**

#### **Auth Interceptor** (`src/app/features/interceptors/auth.interceptor.ts`)
- ✅ Automatic token injection
- ✅ Token refresh on 401 errors
- ✅ Automatic logout on refresh failure

#### **Error Interceptor** (`src/app/features/interceptors/error.interceptor.ts`)
- ✅ Global error handling
- ✅ HTTP status code mapping
- ✅ Error logging and debugging

#### **Loading Interceptor** (`src/app/features/interceptors/loading.interceptor.ts`)
- ✅ Global loading state management
- ✅ Request counting
- ✅ Loading spinner control

### 6. **Auth Service** (`src/app/core/services/auth.service.ts`)
- ✅ **Signals**: Modern state management
- ✅ **BehaviorSubject**: Backward compatibility
- ✅ **SSR-Safe**: Platform checks
- ✅ **Token Management**: Secure storage
- ✅ **State Persistence**: localStorage integration

## 🔧 API Endpoints

### **Register User**
```http
POST http://localhost:3200/register
Content-Type: multipart/form-data

Form Data:
- firstName: "John"
- lastName: "Doe"
- email: "john.doe@example.com"
- password: "password123"
- phone: "+1234567890" (optional)
- dateOfBirth: "1990-01-01" (optional)
- gender: "male" (optional)
- profileImage: [file upload] (optional)
```

**Response:**
```json
{
  "success": true,
  "message": "User registered successfully",
  "user": {
    "id": "user_123",
    "firstName": "John",
    "lastName": "Doe",
    "email": "john.doe@example.com",
    "phone": "+1234567890",
    "dateOfBirth": "1990-01-01",
    "gender": "male",
    "profileImage": "https://example.com/images/profile.jpg",
    "createdAt": "2024-01-01T00:00:00Z",
    "updatedAt": "2024-01-01T00:00:00Z"
  },
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

### **Login User**
```http
POST http://localhost:3200/login
Content-Type: application/json

{
  "email": "john.doe@example.com",
  "password": "password123",
  "rememberMe": true
}
```

### **Get Profile**
```http
GET http://localhost:3200/profile
Authorization: Bearer <token>
```

### **Update Profile**
```http
PUT http://localhost:3200/profile
Authorization: Bearer <token>
Content-Type: application/json

{
  "firstName": "John",
  "lastName": "Smith",
  "phone": "+1234567890"
}
```

### **Logout**
```http
POST http://localhost:3200/logout
Authorization: Bearer <token>
```

### **Refresh Token**
```http
POST http://localhost:3200/refresh-token
Authorization: Bearer <token>
```

## 🛡️ Security Features

### **Token Management**
- JWT tokens for authentication
- Automatic token refresh
- Secure localStorage storage
- SSR-safe implementation

### **Error Handling**
- Global error interceptor
- HTTP status code mapping
- User-friendly error messages
- Error logging for debugging

### **Validation**
- Client-side form validation
- Server-side validation support
- File upload validation
- Email format validation

## 📱 Usage Examples

### **Register Component**
```typescript
// Create RegisterRequest
const registerRequest: RegisterRequest = {
  firstName: formData.firstName,
  lastName: formData.lastName,
  email: formData.email,
  password: formData.password,
  phone: formData.phone || undefined,
  dateOfBirth: formData.dateOfBirth || undefined,
  gender: formData.gender || undefined,
  profileImage: formData.profileImage || undefined
};

// Call API
this.authService.register(registerRequest).subscribe({
  next: (response) => {
    if (response.success) {
      this.router.navigate(['/login']);
    }
  },
  error: (error) => {
    this.errorMessage = error.message;
  }
});
```

### **Login Component**
```typescript
// Create LoginRequest
const loginRequest: LoginRequest = {
  email: formData.email,
  password: formData.password,
  rememberMe: formData.rememberMe
};

// Call API
this.authService.login(loginRequest).subscribe({
  next: (response) => {
    if (response.success) {
      this.router.navigate(['/']);
    }
  },
  error: (error) => {
    this.errorMessage = error.message;
  }
});
```

## 🔄 State Management

### **Auth State Signal**
```typescript
private authState = signal<AuthState>({
  user: null,
  token: null,
  isAuthenticated: false,
  isLoading: false
});
```

### **State Updates**
```typescript
// Set user
this.authService.setUser(user);

// Set token
this.authService.setToken(token);

// Get current state
const state = this.authService.getAuthState();

// Check authentication
const isAuth = this.authService.isAuthenticated();
```

## 🚀 Best Practices Implemented

### ✅ **Angular 19 Features**
- Standalone components
- Signals for state management
- Functional interceptors
- Modern dependency injection

### ✅ **Type Safety**
- Typed interfaces for all API calls
- Generic API responses
- Strict TypeScript configuration

### ✅ **Error Handling**
- Global error interceptor
- User-friendly error messages
- Error logging and debugging
- Graceful fallbacks

### ✅ **Security**
- JWT token management
- Automatic token refresh
- Secure storage handling
- SSR-safe implementation

### ✅ **Performance**
- Lazy loading of components
- HTTP interceptors for optimization
- Efficient state management
- Minimal bundle size

### ✅ **Maintainability**
- Centralized API service
- Environment-based configuration
- Clear separation of concerns
- Comprehensive documentation

## 📦 Installation & Setup

1. **Install Dependencies**
```bash
npm install
```

2. **Environment Configuration**
```bash
# Update src/environments/environment.ts with your API URL
apiBaseUrl: 'http://localhost:3200'
```

3. **Start Development Server**
```bash
ng serve
```

4. **Build for Production**
```bash
ng build --configuration production
```

## 🔧 Configuration

### **Environment Variables**
- `apiBaseUrl`: Base URL for API calls
- `apiEndpoints`: API endpoint paths
- `production`: Environment flag

### **Interceptors Order**
1. Loading Interceptor
2. Auth Interceptor
3. Error Interceptor

### **Storage Keys**
- `auth_token`: JWT authentication token
- `user_data`: User profile data

## 🐛 Troubleshooting

### **Common Issues**
1. **CORS Errors**: Ensure API server allows requests from Angular app
2. **Token Issues**: Check token format and expiration
3. **SSR Errors**: Verify platform checks for localStorage
4. **File Upload**: Ensure proper FormData handling

### **Debug Mode**
```typescript
// Enable detailed error logging
console.log('API Error:', {
  url: request.url,
  method: request.method,
  status: error.status,
  message: errorMessage,
  error: error.error
});
```

## 📚 Additional Resources

- [Angular 19 Documentation](https://angular.dev/)
- [Angular HTTP Client](https://angular.dev/guide/http)
- [Angular Signals](https://angular.dev/guide/signals)
- [JWT Authentication](https://jwt.io/)

---

**🎉 Your API structure is now ready for production use!**
