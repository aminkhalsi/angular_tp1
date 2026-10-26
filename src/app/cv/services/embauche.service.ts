import { Injectable, signal } from '@angular/core';
import { Cv } from '../model/cv';

@Injectable({
  providedIn: 'root',
})
export class EmbaucheService {
  #embauchees = signal<Cv[]>([]);

  /**
   * La liste des embauchees, exposée en lecture seule
   */
  embauchees = this.#embauchees.asReadonly();

  /**
   *
   * Embauche une personne si elle ne l'est pas encore
   * Sinon il retourne false
   *
   * @param cv : Cv
   * @returns boolean
   */
  embauche(cv: Cv): boolean {
    if (this.#embauchees().includes(cv)) return false;
    this.#embauchees.update((embauchees) => [...embauchees, cv]);
    return true;
  }
}
