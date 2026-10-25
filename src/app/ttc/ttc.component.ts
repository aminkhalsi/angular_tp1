import {Component, computed, signal} from '@angular/core';
import {FormsModule} from "@angular/forms";
import {DecimalPipe} from "@angular/common";

@Component({
  imports: [
    FormsModule,
    DecimalPipe
  ],
  selector: 'app-ttc',
  styleUrl: './ttc.component.css',
  templateUrl: './ttc.component.html',
})
export class TtcComponent {
  prixHT = signal(0);
  quantite = signal(1);
  tva = signal(18);
  discount = computed(() =>
    (this.quantite() <= 10 ? 0 :
      this.quantite() <= 15 ? 0.20 : 0.30) * this.prixHT()
  );
  prix_unitaire = computed(() => (this.prixHT() - this.discount()) * (1 + this.tva() / 100));
  prix_total = computed(() => this.prix_unitaire() * this.quantite());
}
