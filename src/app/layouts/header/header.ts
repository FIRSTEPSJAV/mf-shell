import { Component } from '@angular/core';
import {LucideAngularModule, Menu} from "lucide-angular";
import { MobileMenu } from '../mobile-menu/mobile-menu';
@Component({
  selector: 'app-header',
  imports: [LucideAngularModule, MobileMenu],
  templateUrl: './header.html',
  styleUrl: './header.css'
})
export class Header {
  readonly Hamburger = Menu;

}
