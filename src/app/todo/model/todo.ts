import {signal, WritableSignal} from "@angular/core";

export type TodoStatus = 'waiting' | 'in progress' | 'done';

export class Todo {
  constructor(public name = '', public content = '', public status: WritableSignal<TodoStatus> = signal('waiting')) {}
}
