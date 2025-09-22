import { plainToInstance } from 'class-transformer';
import { IsNotEmpty, IsNumber, IsOptional, IsString, validateSync } from 'class-validator';

class EnvironmentVariables {
    @IsString()
    @IsNotEmpty()
    DB_HOST: string;

    @IsNumber()
    DB_PORT: number;

    @IsString()
    @IsNotEmpty()
    DB_LOGIN: string;

    @IsString()
    @IsNotEmpty()
    DB_PASSWORD: string;

    @IsString()
    @IsNotEmpty()
    DB_NAME: string;

    @IsString()
    @IsNotEmpty()
    SWAGGER_LOGIN: string;

    @IsString()
    @IsNotEmpty()
    SWAGGER_PASSWORD: string;

    @IsOptional()
    @IsString()
    SWAGGER_PATH?: string;

    @IsOptional()
    @IsString()
    SCALAR_PATH?: string;

    @IsOptional()
    @IsNumber()
    THROTTLER_TTL?: number;

    @IsOptional()
    @IsNumber()
    THROTTLER_LIMIT?: number;

    @IsOptional()
    @IsString()
    JWT_ACCESS_TTL?: string;

    @IsString()
    @IsNotEmpty()
    JWT_ACCESS_SECRET_KEY: string;

    @IsOptional()
    @IsString()
    JWT_REFRESH_TTL?: string;

    @IsString()
    @IsNotEmpty()
    JWT_REFRESH_SECRET_KEY: string;

    @IsOptional()
    @IsString()
    AWS_ACCESS_KEY_ID?: string;

    @IsOptional()
    @IsString()
    AWS_SECRET_ACCESS_KEY?: string;

    @IsOptional()
    @IsString()
    AWS_BUCKET?: string;

    @IsOptional()
    @IsString()
    AWS_ENDPOINT?: string;
}

export function validate(config: Record<string, unknown>) {
    const validatedConfig = plainToInstance(EnvironmentVariables, config, {
        enableImplicitConversion: true,
    });

    const errors = validateSync(validatedConfig, {
        skipMissingProperties: false,
    });

    if (errors.length > 0) {
        throw new Error(
            'Invalid environment variables:\n' +
                errors.map((e) => Object.values(e.constraints ?? {}).join(', ')).join('\n'),
        );
    }

    return validatedConfig;
}
