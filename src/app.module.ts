import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Utilisateur } from './utilisateur/utilisateur.entity';
import { Categorie } from './categorie/categorie.entity';   

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: 'localhost',
      port: 3306,
      username: 'root',
      password: '',
      database: 'gdocs-db',
      entities: [Utilisateur, Categorie],
      synchronize: true,
    }),
  ],
})
export class AppModule {}