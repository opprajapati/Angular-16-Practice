import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-reactive-form-data',
  templateUrl: './reactive-form-data.component.html',
  styleUrls: ['./reactive-form-data.component.css'],
})
export class ReactiveFormDataComponent {
  @Input() userList: any[] = [];
  @Output() editUserEvent = new EventEmitter<any>();
  @Output() deleteUserEvent = new EventEmitter<any>();
  onEdit(user: any) {
    this.editUserEvent.emit(user);
  }

  onDelete(user: any) {
    if (confirm(`Are you sure you want to delete ${user.userName}?`)) {
      this.deleteUserEvent.emit(user);
    }
  }
}
