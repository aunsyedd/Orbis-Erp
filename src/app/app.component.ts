import { Component } from '@angular/core';
import { Router, NavigationEnd, Event } from '@angular/router';
import { filter } from 'rxjs/operators'
import { NetworkService } from './services/network.service';
import Swal from 'sweetalert2'
import {
  trigger,
  style,
  transition,
  animate,
} from '@angular/animations';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
  animations: [
    // Fade + slide for content
    trigger('fadeSlideIn', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateY(15px)' }),
        animate('500ms ease-out', style({ opacity: 1, transform: 'translateY(0)' })),
      ]),
      transition(':leave', [
        animate('300ms ease-in', style({ opacity: 0, transform: 'translateY(15px)' })),
      ]),
    ]),

    // Slide in from left for sidenav
    trigger('slideInLeft', [
      transition(':enter', [
        style({ transform: 'translateX(-100%)' }),
        animate('400ms ease-out', style({ transform: 'translateX(0)' })),
      ]),
      transition(':leave', [
        animate('300ms ease-in', style({ transform: 'translateX(-100%)' })),
      ]),
    ]),
  ],
})
export class AppComponent {
  title = 'Orbis';
  showSidenav = true;

  constructor(private router: Router, private networkService: NetworkService) {
    this.router.events
      .pipe(filter((event: Event): event is NavigationEnd => event instanceof NavigationEnd))
      .subscribe((event: NavigationEnd) => {
        this.showSidenav = event.urlAfterRedirects !== '/login';
      });
  }

  ngOnInit(): void {
    this.networkService.getNetworkStatus().subscribe(isOnline => {
      if (!isOnline) {
        Swal.fire({
          icon: 'error',
          title: 'No Internet Connection',
          text: 'Please check your Wi-Fi or network connection!',
          showConfirmButton: false,
          allowOutsideClick: false,
          backdrop: true
        });
      } else {
        Swal.close(); // close popup once reconnected
      }
    });
  }
  
    logout(): void {
      localStorage.clear();
      this.router.navigate(['/login']);
    }
}

