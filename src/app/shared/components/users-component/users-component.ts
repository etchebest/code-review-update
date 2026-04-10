import {
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
  effect,
  inject,
  signal,
} from '@angular/core';
import { UserCard } from './components/user-card/user-card';
import { UsersService } from '../../../core/service/users-service';
import { IUserResponse } from '../../../core/interfaces/user.interface';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-users-component',
  imports: [UserCard],
  templateUrl: './users-component.html',
  styleUrl: './users-component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UsersComponent {
  private usersService = inject(UsersService);
  private destroyRef = inject(DestroyRef);

  public loading = signal(false);
  public users = signal<IUserResponse[]>([]);
  public searchTerm = signal('');
  debouncedTerm = signal('');

  private debounceTimer: ReturnType<typeof setTimeout> | null = null;

  public usersFiltered = computed(() => {
    const term = this.debouncedTerm().toLowerCase();

    if (!term) return this.users();

    return this.users().filter(
      (user) => user.name.toLowerCase().includes(term) || user.email.toLowerCase().includes(term),
    );
  });

  private debounceEffect = effect(() => {
    const term = this.searchTerm();
    clearTimeout(this.debounceTimer!);

    this.debounceTimer = setTimeout(() => {
      this.debouncedTerm.set(term);
    }, 300);
  });

  constructor() {
    this.fetchUsers();
  }

  private fetchUsers(): void {
    this.loading.set(true);
    this.usersService
      .getUsers()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (response) => {
          this.users.set(response);
          this.loading.set(false);
        },
        error: () => {
          this.loading.set(false);
        },
      });
  }
}
