import { Injectable } from '@angular/core';
import { Pageable } from '../core/model/page/Pageable';
import { Observable, of } from 'rxjs';
import { LoanPage } from './model/LoanPage';
import { Loan } from './model/Loan';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class LoanService {

  constructor(
    private http: HttpClient
  ) { }

 getLoans(pageable: Pageable, gameTitle?: string, clientName?: string, date?: Date): Observable<LoanPage> {
    const body = {
      pageable,
      gameTitle: gameTitle || null,
      clientName: clientName || null,
      filterDate: date || null, 
    };

    return this.http.post<LoanPage>('http://localhost:8080/loan', body);
  }

  saveLoan(loan: Loan): Observable<void> {
    let url = 'http://localhost:8080/loan';

    if (loan.id != null) {
      url += '/' + loan.id;
    }

    return this.http.put<void>(url, loan);
  }

  deleteLoan(idLoan: number): Observable<void> {
    return this.http.delete<void>('http://localhost:8080/loan/' + idLoan);
  }

  getAllLoans(): Observable<Loan[]> {
    return this.http.get<Loan[]>('http://localhost:8080/loan');
  }
}
