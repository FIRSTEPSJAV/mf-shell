import { Component } from '@angular/core';
import { HeaderHome } from '../layouts/header-home/header-home';
import { LucideAngularModule, Search } from 'lucide-angular';
import { Footer } from '../layouts/footer/footer';

@Component({
  selector: 'app-home',
  imports: [HeaderHome, LucideAngularModule, Footer],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {
  readonly SearchIcon = Search;

}
