import { Body, Controller, Post } from '@nestjs/common';
import { GeneratorService } from './generator.service';
import { MModel } from '../metamodel/metamodel.types';

@Controller('generator')
export class GeneratorController {
  constructor(private readonly generatorService: GeneratorService) {}

  @Post('typescript')
  generate(@Body() model: MModel): { code: string } {
    const code = this.generatorService.generate(model);
    return { code };
  }
}
