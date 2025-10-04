import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReactiveFormsModule } from '@angular/forms';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { RegisterComponent } from './register';
import { RegisterService } from '../../services/register.service';

describe('RegisterComponent', () => {
  let component: RegisterComponent;
  let fixture: ComponentFixture<RegisterComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ReactiveFormsModule, RegisterComponent],
      providers: [RegisterService, provideHttpClientTesting()]
    })
      .compileComponents();

    fixture = TestBed.createComponent(RegisterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have a valid form when all fields are filled', () => {
    component.registerForm.setValue({
      nombre: 'Juan',
      email: 'test@example.com',
      contrasena: 'password123',
      confirmarContrasena: 'password123',
      rol: 'jugador'
    });
    expect(component.registerForm.valid).toBeTruthy();
  });
});
