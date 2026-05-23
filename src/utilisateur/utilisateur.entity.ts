 import {Entity, Column, PrimaryGeneratedColumn, CreateDateColumn,UpdateDateColumn} from 'typeorm';

 export enum Role {
    ADMIN = 'administrateur',
    EMPLOYE = 'employe',
    ETUDIANT = 'etudiant',
    PROFESSEUR = 'professeur',
    ENTREPRISE = 'entreprise',
    SERVICE_ADMIN = 'service_administratif',
}

@Entity('utilisateurs')
export class Utilisateur{
    @PrimaryGeneratedColumn()
    id: number;
    @Column()
    nom: string;
    @Column()
    prenom: string  ;
    @Column({ unique: true })
    email: string   ; 
    @Column()
    motDePasse: string;
    @Column({
        type: 'enum',
        enum: Role,
        default: Role.ETUDIANT,
    })
    role: Role;
    @Column({ default: true })
    estactif: boolean;
    @CreateDateColumn()
    dateCreation: Date;
    @UpdateDateColumn()
    dateModification: Date;
}