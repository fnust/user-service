import type { Type } from '@nestjs/common';
import { HttpException, HttpStatus } from '@nestjs/common';

import { ErrorCodeEnum } from '@shared/enums';

export class EntityNotFoundException extends HttpException {
    constructor(entity: Type | string, fieldValue: any = null, field = 'id') {
        const entityName = typeof entity === 'string' ? entity : entity.name;
        const response = {
            message: `${entityName} ${fieldValue ? `with ${field} = '${fieldValue}' ` : ''}not found`,
            code: ErrorCodeEnum.NOT_FOUND,
        };
        super(response, HttpStatus.BAD_REQUEST);
    }
}
