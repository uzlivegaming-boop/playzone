import { CanActivate, ExecutionContext, UnauthorizedException } from "@nestjs/common";


export class AuthGuard implements CanActivate {
    canActivate(context: ExecutionContext): boolean {
        const request = context.switchToHttp().getRequest()
        const [type, token] = request.headers.authorization?.split(' ') ?? [];
        if (!token || type !== 'Bearer') {
            throw new UnauthorizedException('Ro\'yhatdan o\'tish kerek!')
        }
        return true;
    }
}