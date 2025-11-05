import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ToastComponent } from './components/toast/toast';
import { ReservationTypeModalComponent } from './components/modal/reservation-type-modal.component';

@NgModule({
  imports: [
    CommonModule,
    ToastComponent,
    ReservationTypeModalComponent,
  ],
  exports: [
    ToastComponent,
    ReservationTypeModalComponent,
  ],
})
export class SharedModule {}
