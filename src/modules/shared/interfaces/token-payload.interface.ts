import type { RoleNameEnum } from '@shared/enums';

export interface TokenPayload {
    id: string;
    sub?: string;
}
export interface UserTokenPayload {
    id: string;
    role: RoleNameEnum;
}
export interface UserRequest extends Request {
    user: UserTokenPayload;
}
