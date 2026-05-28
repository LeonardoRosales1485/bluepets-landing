import { Component, signal } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
  imports: [ReactiveFormsModule],
})
export class ContactComponent {
  contactForm: FormGroup;
  submitted = signal(false);
  whatsappUrl = 'https://wa.me/5491136041441?text=Hola!';

  constructor(private fb: FormBuilder) {
    this.contactForm = this.fb.group({
      nombre: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      telefono: [''],
      tipoNegocio: ['', Validators.required],
      mensaje: ['', [Validators.required, Validators.minLength(10)]],
    });
  }

  onSubmit() {
    if (this.contactForm.valid) {
      this.submitted.set(true);
      setTimeout(() => {
        this.submitted.set(false);
        this.contactForm.reset();
      }, 5000);
    } else {
      this.contactForm.markAllAsTouched();
    }
  }
}
