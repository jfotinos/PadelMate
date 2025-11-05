import { HttpInterceptorFn } from '@angular/common/http';

export const credentialsInterceptor: HttpInterceptorFn = (req, next) => {
    console.log('🔐 Interceptor ejecutándose para:', req.url);
    const clonedRequest = req.clone({
        withCredentials: true
    });
    console.log('✅ withCredentials agregado:', clonedRequest.withCredentials);
    
    return next(clonedRequest);
};
