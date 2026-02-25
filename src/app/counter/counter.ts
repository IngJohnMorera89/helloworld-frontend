import { Component, computed, signal } from '@angular/core';

@Component({
  selector: 'app-counter',
  imports: [],
  templateUrl: './counter.html',
  styleUrl: './counter.css',
})
export class Counter {
  protected readonly count = signal(0);
  protected readonly isPar = computed(() => (this.count() % 2 === 0 ? 'Es Par' : 'Es Impar'));

  onIncrement() {
    this.count.update((value) => value + 1);
  }

  onDecrement() {
    this.count.update((value) => value - 1);
  }

  onClear() {
    this.count.set(0);
  }
}
