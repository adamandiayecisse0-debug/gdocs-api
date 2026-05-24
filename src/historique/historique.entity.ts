import { Entity,PrimaryGeneratedColumn,Column,CreateDateColumn,ManyToOne,JoinColumn } from "typeorm";
import { Document } from "../document/document.entity";
import { Utilisateur } from "../utilisateur/utilisateur.entity";    
export enum ActionType {
   UPLOAD = 'upload',
   SUPPRESSION = 'suppression',
   MODIFICATION = 'modification',
    PARTAGE = 'partage',
    TELECHARGEMENT = 'telechargement',
} 
@Entity('historique')
export class Historique {
    @PrimaryGeneratedColumn()
    id: number;
   @Column({ type: 'enum', enum: ActionType })
    action: ActionType;
    @CreateDateColumn({name: 'date'})
    date: Date;
    @ManyToOne(() => Utilisateur)
    @JoinColumn({ name: 'utilisateur_id' })
    utilisateur: Utilisateur ;
    @ManyToOne(() => Document, { nullable: true ,onDelete: 'SET NULL'})
    @JoinColumn({ name: 'document_id' })
    document: Document;
}
  
