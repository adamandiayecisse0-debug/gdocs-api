import { Injectable,ConflictException,UnauthorizedException } from "@nestjs/common";    
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { JwtService } from "@nestjs/jwt";
import * as bcrypt from 'bcryptjs';
import { Utilisateur } from "../utilisateur/utilisateur.entity";
import { LoginDto } from "./dto/login.dto";
import { RegisterDto } from "./dto/register.dto";

@Injectable()   
export class AuthService {
    constructor(
        @InjectRepository(Utilisateur) 
        private userRepo: Repository<Utilisateur>,
        private jwtService: JwtService,
    ) {}
    async register(dto: RegisterDto) {
        // Vérifier si l'email existe déjà
        const exists = await this.userRepo.findOne({
            where: { email: dto.email }
        });
        if (exists) throw new ConflictException('Cet email déjà utilisé.');
        // Hasher le mot de passe
        const hash = await bcrypt.hash(dto.motDePasse, 10);
        // Créer l'utilisateur
        const user = this.userRepo.create({
            nom: dto.nom,
            prenom: dto.prenom,
            email: dto.email,
            motDePasse: hash,
            role: dto.role,
        });
        const saved = await this.userRepo.save(user);
        const { motDePasse, ...result } = saved;
        return {message: 'Compte créé avec succès', Utilisateur: result};
    }
    async login(dto: LoginDto) {
        //vérifier si l'utilisateur existe
        const user = await this.userRepo.findOne({
            where: { email: dto.email, estactif: true }
        });
        if (!user) throw new UnauthorizedException('Email ou mot de passe incorrect');
        // Vérifier le mot de passe
        const match = await bcrypt.compare(dto.motDePasse, user.motDePasse);
        if (!match) throw new UnauthorizedException('Email ou mot de passe incorrect');
        // Générer le token JWT
        const token = this.jwtService.sign({ sub: user.id, email: user.email, role: user.role });
        const { motDePasse, ...userSafe } = user;
        return { message: 'Connexion réussie', token, Utilisateur: userSafe };
    }
    async getMe(userId: number) {
        const user = await this.userRepo.findOne({
            where: { id: userId }
        });
        const { motDePasse, ...result } = user;
        return result;
    }   
} 