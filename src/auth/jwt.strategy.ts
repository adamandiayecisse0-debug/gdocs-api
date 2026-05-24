import { Injectable,UnauthorizedException } from "@nestjs/common";
import { PassportStrategy } from "@nestjs/passport";
import { ExtractJwt,Strategy } from "passport-jwt";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Utilisateur } from "../utilisateur/utilisateur.entity";

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
    constructor(@InjectRepository(Utilisateur) 
    private userRepo: Repository<Utilisateur>,) {
        super({
            jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
            secretOrKey: 'gdocs-secret-key',
        });
    }
    async validate(payload: { sub: number; email: string ;role: string}) {
        const user = await this.userRepo.findOne({
            where: { id: payload.sub, estactif: true }
        });
        if (!user) throw new UnauthorizedException('Token invalide ');
        return user;
    }
    }

        