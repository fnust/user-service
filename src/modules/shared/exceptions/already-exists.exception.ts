import type { Type } from '@nestjs/common';
import { HttpException, HttpStatus } from '@nestjs/common';

import { ErrorCodeEnum } from '@shared/enums';

export class AlreadyExistsException extends HttpException {
    constructor(entity: Type | string, fieldValue: string, field: string) {
        const entityName = typeof entity === 'string' ? entity : entity.name;

        const response = {
            message: `${entityName} with ${field} = '${fieldValue}' already exists`,
            code: ErrorCodeEnum.ALREADY_EXISTS,
        };
        super(response, HttpStatus.BAD_REQUEST);
    }
}
