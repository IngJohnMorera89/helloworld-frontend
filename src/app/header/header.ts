import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-header',
  imports: [],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  protected readonly title = signal('Mi Contador');

  protected onApssClick(): void {
    //alert('Presionaron el Botòn Apps');
    this.title.set('Mi Tienda Principal');
  }

  protected onAcountClick(): void {
    //alert('Presionaron el Boton Cuentas');
    this.title.update((value) => value + '1');
  }
}
