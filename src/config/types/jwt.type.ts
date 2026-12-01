import { UserRole } from "./userRole.type.js"

export interface JwtPayload{
    id: number
    name: string
    role: UserRole
}