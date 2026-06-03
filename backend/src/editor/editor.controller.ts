import { Body, Controller, Delete, Get, Param, Post, Put } from '@nestjs/common';
import { EditorService } from './editor.service';
import { MEntity, MModel, MRelation } from '../metamodel/metamodel.types';

@Controller('editor')
export class EditorController {
  constructor(private readonly editorService: EditorService) {}

  @Get('model')
  getModel(): MModel {
    return this.editorService.getModel();
  }

  @Post('model')
  saveModel(@Body() model: MModel) {
    return this.editorService.saveModel(model);
  }

  @Post('entity')
  addEntity(@Body() entity: MEntity) {
    return this.editorService.addEntity(entity);
  }

  @Put('entity/:id')
  updateEntity(@Param('id') id: string, @Body() entity: MEntity) {
    return this.editorService.updateEntity(id, entity);
  }

  @Delete('entity/:id')
  deleteEntity(@Param('id') id: string) {
    return this.editorService.deleteEntity(id);
  }

  @Post('relation')
  addRelation(@Body() relation: MRelation) {
    return this.editorService.addRelation(relation);
  }

  @Delete('relation/:id')
  deleteRelation(@Param('id') id: string) {
    return this.editorService.deleteRelation(id);
  }

  @Post('validate')
  validate(@Body() model: MModel) {
    return this.editorService.validate(model);
  }
}
