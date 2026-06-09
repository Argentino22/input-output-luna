import { Component } from '@angular/core';
import { Producto } from '../../models/producto/producto';
import { Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-producto-card',
  imports: [],
  templateUrl: './product-card.html',
  styleUrl: './product-card.css',
})
export class ProductCard {
  @Input() producto!: Producto;
  @Output() eliminado = new EventEmitter<number>();

onEliminar(): void {
  this.eliminado.emit(this.producto.id);
}
}

