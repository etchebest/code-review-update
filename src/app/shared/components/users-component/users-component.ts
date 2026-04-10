import {
  ChangeDetectionStrategy,
  Component,
  effect,
  inject,
  OnInit,
  signal,
} from '@angular/core';
import { UserCard } from './components/user-card/user-card';
import { UsersService } from '../../../core/service/users-service';
import { IUserResponse } from '../../../core/interfaces/user.interface';

@Component({
  selector: 'app-users-component',
  imports: [UserCard],
  templateUrl: './users-component.html',
  styleUrl: './users-component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UsersComponent {
  private usersService = inject(UsersService);

  public loading = signal(false);
  public users = signal<IUserResponse[]>([]);
  public usersFiltered = signal<IUserResponse[]>(this.users());
  public searchTerm = signal('');
  debouncedTerm = signal('');

  private debounceTimer: any;

  filterEfect = effect(() => {
    const term = this.debouncedTerm().toLowerCase();

    if (!term) {
      this.usersFiltered.set(this.users());
      return;
    }

    const filtered = this.users().filter((user) => {
      return user.name.toLowerCase().includes(term) || user.email.toLowerCase().includes(term);
    });

    this.usersFiltered.set(filtered);
  });

  constructor() {
    this.fetchUsers();

    effect(() => {
      const term = this.searchTerm();
      clearTimeout(this.debounceTimer);

      this.debounceTimer = setTimeout(() => {
        this.debouncedTerm.set(term);
        // this.userFiltered(term);
      }, 300);
    });
  }


  private fetchUsers(): void {
    this.loading.set(true);
    this.usersService.getUsers().subscribe({
      next: (response) => {
        this.users.set(response);
        this.usersFiltered.set(this.users());
        this.loading.set(false);
      },
      error: () => {
        this.loading.set(false);
      },
    });
  }

  // userFiltered(filteredUsers: string): void {
  //   this.usersFiltered.set(
  //     this.users().filter((user) => {
  //       return (
  //         user.name.toLowerCase().includes(filteredUsers.toLowerCase()) ||
  //         user.email.toLowerCase().includes(filteredUsers.toLowerCase())
  //       );
  //     }),
  //   );
  // }
}
