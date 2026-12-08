
import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class StagesService {
  constructor(private prisma: PrismaService) {}

  // Récupérer tous les stages
  findAll() {
    return this.prisma.stage.findMany();
  }

  // Récupérer un stage par son identifiant
  findOne(id: number) {
    return this.prisma.stage.findUnique({
      where: { id: id },
    });
  }
  // Récupérer les stages par ville
findByVille(ville: string) {
  return this.prisma.stage.findMany({
    where: {
      ville: ville,
    },
  });
}

}
