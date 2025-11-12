import { Injectable } from '@angular/core';
import { Game } from '../../pages/games/games'; // Importa a interface Game
import { Observable, Subject } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { tap } from 'rxjs/operators'; // Importa o 'tap' para efeitos colaterais

@Injectable({
  providedIn: 'root'
})
export class GameService {

  private apiUrl = 'http://localhost:3000/games'; 

  private gamesMustBeReloadedSubject: Subject<boolean> = new Subject();

  constructor(private http: HttpClient) {}

  public productsMustBeReloaded(): Observable<boolean> {
    return this.gamesMustBeReloadedSubject.asObservable();
  }

  private reloadProductList() {
    this.gamesMustBeReloadedSubject.next(true);
  }

  getAllGames(): Observable<Game[]> {
    return this.http.get<Game[]>(this.apiUrl);
  }

  public getGameById(id: number): Observable<Game> {
    return this.http.get<Game>(`${this.apiUrl}/${id}`);
  }

  public deleteProductById(id: number): Observable<object> {
    return this.http.delete<object>(`${this.apiUrl}/${id}`).pipe(
      tap(() => {
        this.reloadProductList();
      })
    );
  }

  public addProduct(value: Partial<Game>): Observable<Game> {
    return this.http.post<Game>(this.apiUrl, value).pipe(
      tap(() => {
        this.reloadProductList();
      })
    );
  }
}