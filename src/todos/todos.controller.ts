import {
  Controller,
  Get,
  Post,
  Body,
  Put,
  Param,
  Delete,
} from '@nestjs/common';
import { TodosService } from './todos.service';
import { TodoDto } from './dto/todo.dto';

@Controller('todos')
export class TodosController {
  constructor(private readonly todosService: TodosService) {}

  @Post()
  create(@Body() dto: TodoDto) {
    return this.todosService.create(dto);
  }

  @Get()
  list() {
    return this.todosService.list();
  }

  @Get(':id')
  find(@Param('id') id: string) {
    return this.todosService.find({ id });
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() dto: TodoDto) {
    return this.todosService.update({ id, ...dto });
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.todosService.remove(id);
  }
}
