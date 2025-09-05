import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { IonContent, IonItem, IonHeader, IonTitle, IonToolbar, IonLabel, IonInput, IonButton } from '@ionic/angular/standalone';
import { NgToastService } from 'ng-angular-popup';
import { SpinnerService } from 'src/app/services/spinner-service';
import { SupabaseService } from 'src/app/services/supabase.service';
@Component({
  selector: 'app-register',
  templateUrl: './register.page.html',
  styleUrls: ['./register.page.scss'],
  imports: [IonContent,IonHeader, IonToolbar, IonTitle, IonItem, IonLabel, IonInput, IonButton, ReactiveFormsModule]
})
export class RegisterPage {
  registerForm: FormGroup;
  selectedImageName: string | null = null;

  constructor(private fb: FormBuilder, private router: Router, private toast: NgToastService, private spinner: SpinnerService, private supabase: SupabaseService) {
    this.registerForm = this.fb.group({
      name: ['', Validators.required],
      age: ['', [Validators.required, Validators.min(1)]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required],
      image: [null]
    });
  }

  onFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      const file = input.files[0];
      this.registerForm.patchValue({ image: file });
      this.selectedImageName = file.name;
    }
  }

  async register() {
    if (this.registerForm.invalid) {
      this.toast.warning('Completa todos los campos correctamente');
      return;
    }
    try {
      this.spinner.show();
      if (this.registerForm.valid) {
        const formData = this.registerForm.value;
        const data = await this.supabase.register(formData);
        this.toast.success("Usuario registrado!");
        console.log("data en componente: " + data);
        
        localStorage.setItem('user', JSON.stringify(data));
        this.registerForm.reset();
        this.router.navigate(["/home"]);
      }
    }
    catch(err: any) {
      this.toast.danger("Se produjo un error en el registro: " + err.message);
    }
    finally {
      this.spinner.hide();
    }
    
  }

  goToLogin() {
    this.router.navigate(["/login"])
  }
}