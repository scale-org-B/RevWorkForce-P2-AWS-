import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map } from 'rxjs/operators';
import { environment } from '../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class ActivityService {

  private api = environment.apiUrl;

  constructor(private http: HttpClient) {}

  getAllActivities() {
    return this.http.get<any>(`${this.api}/activity`)
      .pipe(map((res: any) => res.data || res));
  }

  getUserActivities(userId: number) {
    return this.http.get<any>(`${this.api}/activity/${userId}`)
      .pipe(map((res: any) => res.data || res));
  }
}