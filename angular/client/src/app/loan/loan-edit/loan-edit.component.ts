import { Component, Inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { AuthorEditComponent } from '../../author/author-edit/author-edit.component';
import { LoanService } from '../loan.service';
import { Loan } from '../model/Loan';
import { FormsModule } from '@angular/forms';
import { ClientService } from '../../client/client.service';
import { GameService } from '../../Game/game.service';
import { Game } from '../../Game/model/Game';
import { Client } from '../../client/model/client';

@Component({
  selector: 'app-loan-edit',
  templateUrl: './loan-edit.component.html',
  styleUrls: ['./loan-edit.component.scss'],
  
})
export class LoanEditComponent implements OnInit{

    
  loan: Loan;
  clients: Client[] = [];
  games: Game[] = [];
  today: Date = new Date();
  allLoans: Loan[] = [];

  errorFechas = '';
  errorJuego = '';
  errorCliente = '';

   constructor(
    public dialogRef: MatDialogRef<LoanEditComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private loanService: LoanService,
    private clientService: ClientService,
    private gameService: GameService
  ) { }

    ngOnInit(): void {
      if (this.data.loan) {
      this.loan = Object.assign({}, this.data.loan);
      if (!this.loan.client) this.loan.client = new Client();
      if (!this.loan.game) this.loan.game = new Game();
    } else {
      this.loan = new Loan();
      this.loan.client = new Client();
      this.loan.game = new Game();
    }

    this.clientService.getClients().subscribe(clients => this.clients = clients);
    this.gameService.getGames().subscribe(games => this.games = games);
  }

    onSave() {
      if (!this.loan.client || !this.loan.client.name || !this.loan.game || !this.loan.game.title) {
      this.errorCliente = 'Todos los campos son obligatorios';
      return;
    }

    if (!this.loan.dateIn || !this.loan.dateEnd) {
      this.errorFechas = 'Ambas fechas son obligatorias';
      return;
    }

    if (this.loan.dateEnd < this.loan.dateIn) {
      this.errorFechas = 'La fecha de fin no puede ser anterior a la de inicio';
      return;
    }

    const diff = (this.loan.dateEnd.getTime() - this.loan.dateIn.getTime()) / (1000 * 60 * 60 * 24);
    if (diff > 14) {
      this.errorFechas = 'El préstamo no puede superar los 14 días';
      return;
    }


    this.errorFechas = '';
    this.loanService.saveLoan(this.loan).subscribe(() => {
      this.dialogRef.close();
    });
  }

    onClose() {
      this.dialogRef.close();
    }
}
