import { Injectable, computed, inject, signal } from '@angular/core';
import { Todo, TodoStatus } from '../model/todo';
import { LoggerService } from '../../services/logger.service';

@Injectable({
  providedIn: 'root',
})
export class TodoService {
  private loggerService = inject(LoggerService);
  private nextId = 1;

  /**
   * L'état : la liste des todos, modifiable uniquement par le service
   */
  #todos = signal<Todo[]>([]);
  todos = this.#todos.asReadonly();

  /**
   * Les listes par statut, recalculées automatiquement à chaque changement
   */
  waitingTodos = computed(() => this.byStatus('waiting'));
  inProgressTodos = computed(() => this.byStatus('in progress'));
  doneTodos = computed(() => this.byStatus('done'));

  /**
   * Ajoute un todo avec le statut waiting
   */
  addTodo(name: string, content: string): void {
    const todo = new Todo(this.nextId++, name, content);
    this.#todos.update((todos) => [...todos, todo]);
  }

  /**
   * Supprime le todo dont l'id est passé en paramètre
   */
  deleteTodo(id: number): void {
    this.#todos.update((todos) => todos.filter((todo) => todo.id !== id));
  }

  /**
   * Change le statut d'un todo : il passe automatiquement dans la bonne liste
   */
  changeStatus(id: number, status: TodoStatus): void {
    this.#todos.update((todos) =>
      todos.map((todo) => (todo.id === id ? { ...todo, status } : todo))
    );
  }

  /**
   * Logger la liste des todos
   */
  logTodos() {
    this.loggerService.logger(this.#todos());
  }

  private byStatus(status: TodoStatus): Todo[] {
    return this.#todos().filter((todo) => todo.status === status);
  }
}
