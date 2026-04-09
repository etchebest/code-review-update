import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { IUserResponse } from '../interfaces/user.interface';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class UsersService {
  private readonly http = inject(HttpClient);
  private readonly URL = environment.baseUrl;

  getUsers(): Observable<IUserResponse[]> {
    return this.http.get<IUserResponse[]>(`${this.URL}/users`);
  }
}
