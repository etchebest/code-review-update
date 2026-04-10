import { Component, input } from '@angular/core';
import { IUserResponse } from '../../../../../core/interfaces/user.interface';

@Component({
  selector: 'app-user-card',
  imports: [],
  templateUrl: './user-card.html',
  styleUrl: './user-card.scss',
})
export class UserCard {
  public user = input<IUserResponse>();
}
