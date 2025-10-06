import { Component } from '@angular/core';
import { FormGroup, FormControl } from '@angular/forms';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
})
export class AppComponent {
  reactiveFormData: any[] = [];
  userRegistratonData: any[] = [];
  editUser: any = null;

  handleFormSubmit(userData: any) {
    if (this.editUser) {
      const index = this.userRegistratonData.indexOf(this.editUser);
      this.userRegistratonData[index] = userData;
      this.editUser = null;
    } else {
      this.userRegistratonData.push(userData);
    }
  }

  onEdit(user: any) {
    this.editUser = user;
  }

  // When delete button clicked
  onDelete(user: any) {
    this.userRegistratonData = this.userRegistratonData.filter(
      (u) => u !== user
    );
  }
}
