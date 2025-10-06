import { Component, EventEmitter, Output } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-reactive-form',
  templateUrl: './reactive-form.component.html',
  styleUrls: ['./reactive-form.component.css'],
})
export class ReactiveFormComponent {
  @Output() formSubmit = new EventEmitter();
  reactiveForm = new FormGroup({
    userName: new FormControl('', Validators.required),
    userAge: new FormControl('', Validators.required),
    userGender: new FormControl('', Validators.required),
    experience: new FormControl('', Validators.required),
    userConsent: new FormControl(false, Validators.requiredTrue),
  });

  onSubmit() {
    if (this.reactiveForm.valid) {
      this.formSubmit.emit(this.reactiveForm.value)
      this.reactiveForm.reset();
    }
  }
}
