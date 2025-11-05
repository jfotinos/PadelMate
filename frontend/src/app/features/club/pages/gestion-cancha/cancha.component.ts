import { ChangeDetectorRef, Component, NgModule, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { CanchaService } from '../../../../services/cancha.service';
import { firstValueFrom } from 'rxjs';
import { CommonModule } from '@angular/common';

export interface Cancha {
  id: number;     // obligatorio
  nombre: string;
  tipo: string;
}

@Component({
  selector: 'app-cancha',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './cancha.component.html',
  styleUrls: ['./cancha.component.scss']
})

export class CanchaComponent implements OnInit {
  canchas: Cancha[] = [];
  formCancha!: FormGroup;
  loading = false;
  errorMsg = '';

  constructor(
    private fb: FormBuilder,
    private canchaService: CanchaService,
    private cdr: ChangeDetectorRef
  ) { }

  ngOnInit(): void {
    this.initForm();
    this.loadCanchas();
  }

  initForm() {
    this.formCancha = this.fb.group({
      nombre: ['', [Validators.required, Validators.maxLength(100)]],
      tipo: ['', Validators.required]
    });
  }

  // async loadCanchas() {
  //   this.loading = true;
  //   this.errorMsg = '';
  //   try {
  //     const res = await firstValueFrom(this.canchaService.getCanchas());
  //     this.canchas = res;
  //     this.cdr.detectChanges();
  //   } catch (err) {
  //     this.errorMsg = 'Error al cargar las canchas';
  //   } finally {
  //     this.loading = false;
  //   }
  // }

  async loadCanchas() {
    this.loading = true;
    this.errorMsg = '';
    try {
      const res = await firstValueFrom(this.canchaService.getCanchas());
      this.canchas = [...res];
      console.log('Canchas cargadas:', this.canchas);
      this.cdr.detectChanges();
    } catch (err) {
      this.errorMsg = 'Error al cargar las canchas';
    } finally {
      this.loading = false;
    }
  }

  async createCancha() {
    if (this.formCancha.invalid) return;
    this.loading = true;
    this.errorMsg = '';

    try {
      const data: Cancha = this.formCancha.value;
      const res = await firstValueFrom(this.canchaService.createCancha(data));

      if (res) {
        console.log('Cancha creada:', res.data);
        this.formCancha.reset();
        await this.loadCanchas(); // recarga el listado correctamente
      } else {
        this.errorMsg = res.message || 'Error al crear la cancha';
      }

    } catch (err: any) {
      this.errorMsg = err.error?.message || 'Error al crear la cancha';
    } finally {
      this.loading = false;
    }
  }



  // deleteCancha(id: number) {
  //   if (!confirm('¿Seguro que deseas eliminar esta cancha?')) return;

  //   this.loading = true;
  //   this.errorMsg = '';

  //   this.canchaService.deleteCancha(id).subscribe({
  //     next: () => {
  //       // Solo removemos la cancha después de que la API confirme
  //       this.canchas = this.canchas.filter(c => c.id !== id);
  //       console.log('Cancha eliminada correctamente');
  //       this.loading = false;
  //     },
  //     error: (err) => {
  //       console.error('Error al eliminar la cancha:', err);
  //       this.errorMsg = 'Error al eliminar la cancha';
  //       this.loading = false;
  //     }
  //   });
  // }

  deleteCancha(id: number) {
    // if (!confirm('¿Seguro que deseas eliminar esta cancha?')) return;
    // this.loading = true;
    // this.errorMsg = '';

    this.canchaService.deleteCancha(id).subscribe({
      next: () => {
        this.canchas = this.canchas.filter(c => c.id !== id);
        console.log('Cancha eliminada correctamente');
        this.loading = false;
        this.loadCanchas();
      },
      error: (err) => {
        console.error('Error al eliminar la cancha:', err);
        this.errorMsg = 'Error al eliminar la cancha';
        this.loading = false;
        this.loadCanchas();
      }
    });
  }

  trackById(index: number, cancha: Cancha) {
    return cancha.id;
  }
}
