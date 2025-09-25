// network.service.ts
import { Injectable, NgZone } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class NetworkService {
  private onlineStatus$ = new BehaviorSubject<boolean>(navigator.onLine);

  constructor(private zone: NgZone) {
    window.addEventListener('online', () =>
      this.updateStatus(true)
    );
    window.addEventListener('offline', () =>
      this.updateStatus(false)
    );
  }

  private updateStatus(status: boolean) {
    this.zone.run(() => this.onlineStatus$.next(status));
  }

  getNetworkStatus() {
    return this.onlineStatus$.asObservable();
  }
}
