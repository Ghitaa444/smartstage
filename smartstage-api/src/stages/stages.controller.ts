
import { Controller, Get, Param, ParseIntPipe } from '@nestjs/common';
import { StagesService } from './stages.service';

@Controller('stages')
export class StagesController {
  constructor(private readonly stagesService: StagesService) {}

  // GET /stages : récupérer tous les stages
  @Get()
  findAll() {
    return this.stagesService.findAll();
  }

  // GET /stages/1 : récupérer un stage par ID
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.stagesService.findOne(id);
  }

  // GET /stages/ville/:ville : récupérer les stages par ville
  @Get('ville/:ville')
  findByVille(@Param('ville') ville: string) {
    return this.stagesService.findByVille(ville);
  }
}
