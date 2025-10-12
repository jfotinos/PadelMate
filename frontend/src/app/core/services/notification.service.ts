import { Injectable } from '@angular/core';
import { Observable, Subject } from 'rxjs';

export type ToastType = 'success' | 'error' | 'info' | 'warning';

export interface Toast {
  id: string;
  type: ToastType;
  title?: string;
  message: string;
  ttl?: number; // en milisegundos
}

@Injectable({ providedIn: 'root' })
export class NotificationService {
  private readonly subject = new Subject<Toast>();
  private readonly dismissSubject = new Subject<string>();

  get toasts$(): Observable<Toast> {
    return this.subject.asObservable();
  }
  get dismiss$(): Observable<string> {
    return this.dismissSubject.asObservable();
  }

  notify(toast: Omit<Toast, 'id'>): string {
    const id = Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
    this.subject.next({ id, ...toast });
    return id;
  }

  success(message: string, title?: string, ttl = 4000): string {
    return this.notify({ type: 'success', title, message, ttl });
  }
  error(message: string, title?: string, ttl = 6000): string {
    return this.notify({ type: 'error', title, message, ttl });
  }
  info(message: string, title?: string, ttl = 4000): string {
    return this.notify({ type: 'info', title, message, ttl });
  }
  warn(message: string, title?: string, ttl = 5000): string {
    return this.notify({ type: 'warning', title, message, ttl });
  }

  dismiss(id: string): void {
    this.dismissSubject.next(id);
  }
}