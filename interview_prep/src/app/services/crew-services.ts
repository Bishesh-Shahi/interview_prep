import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http'; // how would you use this ? in service or component
import {Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class CrewServices {
  apiUrl = 'https://api.spacexdata.com/v4/crew';
  http = inject(HttpClient) 

  getCrew(): Observable<any[]>{
    return this.http.get<any[]>(this.apiUrl);
  }
}

// now inject this service into app compnent
