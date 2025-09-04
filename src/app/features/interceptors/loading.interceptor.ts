import { Injectable } from '@angular/core';
import {
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpInterceptor
} from '@angular/common/http';
import { Observable } from 'rxjs';
import { finalize } from 'rxjs/operators';

@Injectable()
export class LoadingInterceptor implements HttpInterceptor {
  private totalRequests = 0;

  intercept(request: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
    this.totalRequests++;
    this.showLoading();

    return next.handle(request).pipe(
      finalize(() => {
        this.totalRequests--;
        if (this.totalRequests === 0) {
          this.hideLoading();
        }
      })
    );
  }

  private showLoading(): void {
    // Add loading state management here
    // For example, update a global loading state or show a loading spinner
    
    // Example: You could inject a loading service here
    // this.loadingService.show();
    
    // Or update a global loading state
    // this.loadingService.setLoading(true);
  }

  private hideLoading(): void {
    // Hide loading state
    // this.loadingService.hide();
    // this.loadingService.setLoading(false);
  }
}
