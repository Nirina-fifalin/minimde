import { Module } from '@nestjs/common';
import { EditorController } from './editor.controller';
import { EditorService } from './editor.service';
import { StorageModule } from '../storage/storage.module';
import { MetamodelModule } from '../metamodel/metamodel.module';

@Module({
  imports: [StorageModule, MetamodelModule],
  controllers: [EditorController],
  providers: [EditorService],
})
export class EditorModule {}
