import { Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { HttpHeaders } from "@angular/common/http";
import { Employee } from "../shared//employee";
import { Observable } from "rxjs";
import { throwError } from "rxjs";
import { retry } from "rxjs";
import { catchError } from "rxjs";


@Injectable({
        providedIn:'root'
    })

export class RestApiService{

   apiURL = 'http://localhost:3000';
 
  constructor(private http: HttpClient) {}
 
  httpOptions = {
    headers: new HttpHeaders({
      'Content-Type': 'application/json'
    })
  };
 
  handleError(error: any) {
    let errorMessage = '';
    if (error.error instanceof ErrorEvent) {
      errorMessage = error.error.message;
    } else {
      errorMessage = `Error Code: ${error.status}\nMessage: ${error.message}`;
    }
    window.alert(errorMessage);
    return throwError(errorMessage);
  }
 
  getEmployees(): Observable<Employee[]> {
    return this.http.get<Employee[]>(
        'http://localhost:3000/employees', this.httpOptions)
      .pipe(
        retry(1),
        catchError(this.handleError)
      );
  }
 
  getEmployee(id: number): Observable<Employee> {
    return this.http.get<Employee>(this.apiURL + '/employees/' + id, this.httpOptions)
      .pipe(
        retry(1),
        catchError(this.handleError)
      );
  }
 
  createEmployee(employee:any): Observable<Employee> {
    return this.http.post<Employee>(this.apiURL + '/employees', JSON.stringify(employee), this.httpOptions)
      .pipe(
        retry(1),
        catchError(this.handleError)
      );
  }
 
  updateEmployee(id:number, employee:any): Observable<Employee> {
    return this.http.put<Employee>(this.apiURL + '/employees/' + id, JSON.stringify(employee), this.httpOptions)
      .pipe(
        retry(1),
        catchError(this.handleError)
      );
  }
 
  deleteEmployee(id: number){
    return this.http.delete<Employee>(this.apiURL + '/employees/' + id, this.httpOptions)
      .pipe(
        retry(1),
        catchError(this.handleError)
      );
  }
}