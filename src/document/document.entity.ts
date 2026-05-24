import { Entity,PrimaryGeneratedColumn,Column,CreateDateColumn,UpdateDateColumn,ManyToOne,JoinColumn } from "typeorm";  
import { Categorie } from "../categorie/categorie.entity";
import { Utilisateur } from "../utilisateur/utilisateur.entity";
export enum TypeFichier {
    PDF = 'pdf',
    DOCX = 'docx',
    XLSX = 'xlsx',
    IMAGE = 'image',
    TXT = 'txt',
}
@Entity('documents')
export class Document {
    @PrimaryGeneratedColumn()
    id: number;
    @Column()
    titre: string;
    @Column({type: 'text', nullable: true})
    description: string;
    @Column()
    fichier: string;
    @Column({name: 'date_upload'})
    dateUpload: Date;
    @ManyToOne(() => Categorie)
    @JoinColumn({ name: 'categorie_id' })
    categorie: Categorie;
    @ManyToOne(() => Utilisateur)
    @JoinColumn({ name: 'auteur_id' })
    auteur: Utilisateur;    
}