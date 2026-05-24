import { Entity,PrimaryGeneratedColumn,Column } from "typeorm";

@Entity('categories')
export class Categorie {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ unique: true })
    nom: string;
}