import { SetMetadata } from '@nestjs/common';

import type { RoleNameEnum } from '@shared/enums';

export const ROLES_KEY = 'roles';

export const RolesHasAccess = (...roles: RoleNameEnum[]) => SetMetadata(ROLES_KEY, roles);
