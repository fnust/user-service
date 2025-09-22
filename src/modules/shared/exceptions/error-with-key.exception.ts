import { HttpException, HttpStatus } from '@nestjs/common';

import type { ErrorCodeEnum } from '@shared/enums';

export class ErrorWithKeyException extends HttpException {
    constructor(code: ErrorCodeEnum, message: string | null = null) {
        const response = {
            message,
            code,
        };
        super(response, HttpStatus.BAD_REQUEST);
    }
}
