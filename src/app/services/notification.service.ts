import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface Notification {
  id: number;
  message: string;
  type: 'success' | 'error' | 'warning' | 'info';
}

@Injectable({
  providedIn: 'root'
})
export class NotificationService {
  private notifications = new BehaviorSubject<Notification[]>([]);
  notifications$ = this.notifications.asObservable();
  private nextId = 1;

  constructor() {}

  showNotification(message: string, type: Notification['type'] = 'info'): void {
    const currentNotifications = this.notifications.value;
    const newNotification: Notification = {
      id: this.nextId++,
      message,
      type
    };

    this.notifications.next([...currentNotifications, newNotification]);

    // Auto remove after 5 seconds
    setTimeout(() => {
      this.removeNotification(newNotification.id);
    }, 5000);
  }

  removeNotification(id: number): void {
    const currentNotifications = this.notifications.value;
    this.notifications.next(
      currentNotifications.filter(notification => notification.id !== id)
    );
  }

  clearNotifications(): void {
    this.notifications.next([]);
  }
} 