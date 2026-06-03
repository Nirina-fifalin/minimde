import { Module } from '@nestjs/common';
import { MetamodelService } from './metamodel.service';

@Module({
  providers: [MetamodelService],
  exports: [MetamodelService],
})
export class MetamodelModule {}
