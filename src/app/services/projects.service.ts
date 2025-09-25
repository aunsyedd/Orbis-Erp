import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProjectsService {

  private apiUrl = 'http://localhost:3000/projects';
  constructor(private http: HttpClient) { }

  // GET all projects
  getProjects(): Observable<any> {
    return this.http.get<any>(this.apiUrl);
  }

  // ADD new project
  addProject(project: any): Observable<any> {
    return this.http.post<any>(this.apiUrl, project);
  }

  // UPDATE project
  updateProject(id: number, project: any): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/${id}`, project);
  }

  // DELETE project
  deleteProject(id: number): Observable<any> {
    return this.http.delete<any>(`${this.apiUrl}/${id}`);
  }
}
