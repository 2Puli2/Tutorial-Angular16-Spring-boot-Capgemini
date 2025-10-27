import { Component, OnInit } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { LoanService } from '../loan.service';
import { MatDialog } from '@angular/material/dialog';
import { PageEvent } from '@angular/material/paginator';
import { Pageable } from '../../core/model/page/Pageable';
import { Loan } from '../model/Loan';
import { LoanEditComponent } from '../loan-edit/loan-edit.component';
import { DialogConfirmationComponent } from '../../core/dialog-confirmation/dialog-confirmation.component';
import { Game } from '../../Game/model/Game';
import { Client } from '../../client/model/client';
import { GameService } from '../../Game/game.service';
import { ClientService } from '../../client/client.service';



@Component({
  selector: 'app-loan-list',
  templateUrl: './loan-list.component.html',
  styleUrls: ['./loan-list.component.scss']
  
})
export class LoanListComponent implements OnInit {

  pageNumber: number = 0;
  pageSize: number = 5;
  totalElements: number = 0;

  dataSource = new MatTableDataSource<Loan>();
  displayedColumns: string[] = ['id', 'gameTitle', 'clientName', 'dateIn', 'dateEnd', 'action'];

  loans: Loan[];
  games: Game[];
  clients: Client[];

  filterGame: Game;
  filterClient: Client;
  filterDate: Date;
  

  constructor(
    private loanService: LoanService,
    private gameService: GameService,
    private clientService: ClientService,
    public dialog: MatDialog,
  ) { }

  ngOnInit(): void {
    this.loadPage();

    this.gameService.getGames().subscribe(
      games => this.games = games
    );
    this.clientService.getClients().subscribe(
      clients => this.clients = clients
    );

  }

  
  onSearch(): void {
    
    this.pageNumber = 0;
    this.loadPage();
    
    
  }
  onCleanFilter(): void {
    this.filterGame = null;
    this.filterClient = null;
    this.filterDate = null;

    this.onSearch();
  }
  
  
  loadPage(event?: PageEvent) {

    let pageable: Pageable = {
      pageNumber: this.pageNumber,
      pageSize: this.pageSize,
      sort: [{
        property: 'id',
        direction: 'ASC'
      }]
    }

    if (event != null) {
      pageable.pageSize = event.pageSize;
      pageable.pageNumber = event.pageIndex;
    }

    const gameTitle = this.filterGame ? this.filterGame.title : null;
    const clientName = this.filterClient ? this.filterClient.name : null;
    const date = this.filterDate ? this.filterDate : null;

    this.loanService.getLoans( pageable, gameTitle, clientName, date ).subscribe(data => {
      this.dataSource.data = data.content;
      this.pageNumber = data.pageable.pageNumber;
      this.pageSize = data.pageable.pageSize;
      this.totalElements = data.totalElements;
    });

  }

  createLoan() {
    const dialogRef = this.dialog.open(LoanEditComponent, {
      data: {}

    });
    dialogRef.afterClosed().subscribe(result => {
      this.ngOnInit();
    });
  }

  editLoan(loan: Loan) {
    const dialogRef = this.dialog.open(LoanEditComponent, {
      data: { loan: loan }
    });
    dialogRef.afterClosed().subscribe(result => {
      this.ngOnInit();
    });
  }

  deleteLoan(loan: Loan) {
    const dialogRef = this.dialog.open(DialogConfirmationComponent, {
      data: { title: "Eliminar préstamo", description: "Atención si borra el préstamo se perderán sus datos. <br> ¿Desea eliminar el préstamo?" }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.loanService.deleteLoan(loan.id).subscribe(result => {
          this.ngOnInit();
        });
      }
    });
  }
}
