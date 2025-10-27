import { Client } from "../../client/model/client";
import { Game } from "../../Game/model/Game";

export class Loan{
    id: number;
    game: Game;
    client: Client;
    dateIn: Date;
    dateEnd: Date;
}