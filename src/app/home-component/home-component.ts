import { Component } from '@angular/core';
import { UsersComponent } from '../shared/components/users-component/users-component';

@Component({
  selector: 'app-home-component',
  imports: [UsersComponent],
  templateUrl: './home-component.html',
  styleUrl: './home-component.scss',
})
export class HomeComponent {

}
