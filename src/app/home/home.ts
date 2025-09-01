import { Component } from '@angular/core';
import { HeaderHome } from '../layouts/header-home/header-home';
import { LucideAngularModule, Search } from 'lucide-angular';

@Component({
  selector: 'app-home',
  imports: [HeaderHome, LucideAngularModule],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {
  readonly SearchIcon = Search;

}
