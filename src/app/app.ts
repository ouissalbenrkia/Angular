import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  title = 'TaskFlow';
  canDelete = false;
  toggleTask(task: any) {
  task.completed = !task.completed;

}
deleteTask(taskName: string) {
  this.tasks = this.tasks.filter(
    task => task.name !== taskName
  );
}

  tasks = [
  { name: 'Apprendre Angular', completed: true },
  { name: 'Comprendre @if', completed: false },
  { name: 'Maîtriser @for', completed: true },
  { name: 'Créer une application', completed: false }
];

  rename() {
    this.title = 'Mes tâches';
  }

  deletePermission() {
    this.canDelete = !this.canDelete;
  }
}