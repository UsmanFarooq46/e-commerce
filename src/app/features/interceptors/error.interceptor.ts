import { Injectable } from '@angular/core';
import {
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpInterceptor,
  HttpErrorResponse
} from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';

@Injectable()
export class ErrorInterceptor implements HttpInterceptor {
  intercept(request: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
    return next.handle(request).pipe(
      catchError((error: HttpErrorResponse) => {
        let errorMessage = 'An unexpected error occurred';

        if (error.error instanceof ErrorEvent) {
          // Client-side error
          errorMessage = error.error.message;
        } else {
          // Server-side error
          switch (error.status) {
            case 400:
              errorMessage = error.error?.message || 'Bad request';
              break;
            case 401:
              errorMessage = 'Unauthorized access';
              break;
            case 403:
              errorMessage = 'Access forbidden';
              break;
            case 404:
              errorMessage = 'Resource not found';
              break;
            case 409:
              errorMessage = error.error?.message || 'Conflict occurred';
              break;
            case 422:
              errorMessage = error.error?.message || 'Validation failed';
              break;
            case 500:
              errorMessage = 'Internal server error';
              break;
            case 503:
              errorMessage = 'Service unavailable';
              break;
            default:
              errorMessage = error.error?.message || `Error ${error.status}`;
          }
        }

        // Log error for debugging
        console.error('API Error:', {
          url: request.url,
          method: request.method,
          status: error.status,
          message: errorMessage,
          error: error.error
        });

        // You can add global error handling here (e.g., show toast notification)
        this.handleGlobalError(errorMessage, error.status);

        return throwError(() => new Error(errorMessage));
      })
    );
  }

  private handleGlobalError(message: string, status: number): void {
    // Add global error handling logic here
    // For example, show a toast notification or update a global error state
    
    // Example: You could inject a notification service here
    // this.notificationService.showError(message);
    
    // Or update a global error state
    // this.errorService.setError({ message, status });
  }
}
