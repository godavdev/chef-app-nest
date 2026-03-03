import { Injectable } from '@nestjs/common';
import { Todo } from './entities/todo.entity';
import { TodoDto } from './dto/todo.dto';

const dummyTodos: Todo[] = [
  {
    id: '1',
    title: 'Buy groceries',
    description: 'Milk, Bread, Eggs',
    completed: false,
  },
  {
    id: '2',
    title: 'Read a book',
    description: 'The Great Gatsby',
    completed: true,
  },
];

@Injectable()
export class TodosService {
  private todos: Todo[] = dummyTodos;

  create(dto: TodoDto) {
    const todo: Todo = {
      id: new Date().getTime().toString(),
      title: dto.title,
      description: dto.description,
      completed: dto.completed ?? false,
    };
    this.todos.push(todo);
    return todo;
  }

  list() {
    return this.todos;
  }

  find({ id }: { id: string }) {
    return this.todos.find((todo) => todo.id === id);
  }

  update({ id }: { id: string } & TodoDto) {
    const todoIndex = this.todos.findIndex((todo) => todo.id === id);
    if (todoIndex === -1) {
      throw new Error(`Todo with id ${id} not found`);
    }
    this.todos[todoIndex] = { ...this.todos[todoIndex], ...TodoDto };
    return this.todos[todoIndex];
  }

  remove(id: string) {
    const todoIndex = this.todos.findIndex((todo) => todo.id === id);
    if (todoIndex === -1) {
      throw new Error(`Todo with id ${id} not found`);
    }
    return this.todos.splice(todoIndex, 1)[0];
  }
}
