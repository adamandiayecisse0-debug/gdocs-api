import {IsEmail, IsNotEmpty,IsEnum, MinLength} from 'class-validator';
import { Role } from '../../utilisateur/utilisateur.entity';

export class RegisterDto {
    @IsNotEmpty({ message: 'Le nom est obligatoire' })
    nom: string;
    @IsNotEmpty({ message: 'Le prénom est obligatoire' })
    prenom: string;
    @IsEmail({}, { message: 'Email invalide' })
    email: string;
    @MinLength(6, { message: 'Le mot de passe doit contenir au moins 6 caractères' })
    motDePasse: string;
    @IsEnum(Role)
    role: Role;
}