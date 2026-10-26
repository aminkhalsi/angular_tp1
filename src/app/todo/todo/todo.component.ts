import { Component, ChangeDetectionStrategy, inject, signal } from '@angular/core';
import { TodoStatus } from '../model/todo';
import { TodoService } from '../service/todo.service';
import { FormsModule } from '@angular/forms';
import { RainbowDirective } from "@src/app/directives/rainbow.directive";

@Component({
  selector: 'app-todo',
  templateUrl: './todo.component.html',
  styleUrls: ['./todo.component.css'],
  providers: [TodoService],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [FormsModule, RainbowDirective]
})
export class TodoComponent {
  todoService = inject(TodoService);

  name = signal('');
  content = signal('');

  addTodo() {
    this.todoService.addTodo(this.name().trim(), this.content().trim());
    this.name.set('');
    this.content.set('');
  }

  changeStatus(id: number, status: TodoStatus) {
    this.todoService.changeStatus(id, status);
  }

  deleteTodo(id: number) {
    this.todoService.deleteTodo(id);
  }
}
