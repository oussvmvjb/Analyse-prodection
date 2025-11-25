import { Component, HostListener, OnInit } from '@angular/core';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss']
})
export class NavbarComponent implements OnInit {
  menuOpen = false;
  isSmallScreen = false;

  @HostListener('window:resize', [])
  onResize() {
    this.isSmallScreen = window.innerWidth < 768; // تحديد الشاشة الصغيرة أقل من 768 بكسل
    if (!this.isSmallScreen) {
      this.menuOpen = false;
    }
  }

  ngOnInit() {
    this.onResize();
  }

  toggleMenu() {
    this.menuOpen = !this.menuOpen;
  }
}
