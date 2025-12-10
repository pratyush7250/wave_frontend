import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class IssueService {
  private baseUrl="http://localhost:5000/api"
  private subApiLogUrl="http://localhost:5000/api/sublogs"

  constructor(private http: HttpClient) { }

  // POST: create relationship
  fetchRelationship(body: any): Observable<any> {
    return this.http.post(this.baseUrl+"/create-relationship", body);
  }

  // GET: fetch api logs
  fetchApiLogs(): Observable<any> {
    return this.http.get(this.baseUrl+"/system-logs");
  }

  // POST: create member
  fetchTestResult(body: any): Observable<any> {
    return this.http.post(this.baseUrl+"/add-user-test", body);
  }



  //fetch subscription data
  fetchSubscriptionData(body: any): Observable<any> {
    return this.http.post(this.baseUrl+"/subscription_details", body);
  }
  //fetch subscription test data
  fetchSubscriptionTest(body: any): Observable<any> {
    return this.http.post(this.baseUrl+"/subtest", body);
  }
  fetchSubscriptionApiLogs(): Observable<any> {
    return this.http.get(this.baseUrl+"/sublogs");
  }


}
