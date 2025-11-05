import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReactiveFormsModule } from '@angular/forms';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { LoginComponent } from './login';
import { LoginService } from '../../services/login.service';

describe('LoginComponent', () => {
    let component: LoginComponent;
    let fixture: ComponentFixture<LoginComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
        imports: [ReactiveFormsModule, LoginComponent],
        providers: [LoginService, provideHttpClientTesting()]
        }).compileComponents();

        fixture = TestBed.createComponent(LoginComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });

    it('should have a valid form when fields are filled', () => {
        component.loginForm.setValue({ email: 'test@example.com', password: 'password123' });
        expect(component.loginForm.valid).toBeTrue();
    });
});