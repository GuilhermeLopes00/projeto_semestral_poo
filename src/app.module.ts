import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AlunosModule } from './alunos/alunos.module';
import { PlanosModule } from './planos/planos.module';
import { MatriculasModule } from './matriculas/matriculas.module';

@Module({
  imports: [AlunosModule, PlanosModule, MatriculasModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
