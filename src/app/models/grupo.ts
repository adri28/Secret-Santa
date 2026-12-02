import { Participante } from "./participante";

export interface Grupo {

    id: number;
    nombre: string;
    dateIntercambio: Date;
    limiteDinero: number;
    participantes: Participante[];
    assignments: { [key: number]: number };

}
