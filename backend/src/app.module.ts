import { Module } from '@nestjs/common';
import { EditorModule } from './editor/editor.module';
import { GeneratorModule } from './generator/generator.module';
import { StorageModule } from './storage/storage.module';
import { MetamodelModule } from './metamodel/metamodel.module';

@Module({
  imports: [EditorModule, GeneratorModule, StorageModule, MetamodelModule],
})
export class AppModule {}
