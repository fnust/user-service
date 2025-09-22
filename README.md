## Installation

```bash
$ npm install
```

## Running the app

```bash
# development
$ npm run start

# watch mode
$ npm run start:dev

# production mode
$ npm run start:prod
```

## Migrations

### Generate migration

```bash
$  npm run migrations:generate --name=create-application-type
```

### Run migrations

```bash
$ npm run migrations:run
```

### Undo migration

```bash
$ npm run migrations:revert
```

## Variables

| **Parameter Name**       | **Description**                                 |
|--------------------------|-------------------------------------------------|
| `DB_HOST`                | Адрес базы данных                               |
| `DB_PORT`                | Порт базы данных                                |
| `DB_LOGIN`               | Логин для подключения к базе данных             |
| `DB_PASSWORD`            | Пароль для подключения к базе данных            |
| `DB_NAME`                | Название базы данных                            |
| `SWAGGER_LOGIN`          | Логин для доступа к документации в Swagger      |
| `SWAGGER_PASSWORD`       | Пароль для доступа к документации в Swagger     |
| `SWAGGER_PATH`           | Адрес Swagger                                   |
| `SCALAR_PATH`            | Адрес Scalar                                    |
| `THROTTLER_TTL`          | Время между запросами                           |
| `THROTTLER_LIMIT`        | Лимит запросов между TTL                        |
| `JWT_ACCESS_TTL`         | Срок действия AccessToken                       |
| `JWT_ACCESS_SECRET_KEY`  | Секретный ключ AccessToken                      |
| `JWT_REFRESH_TTL`        | Срок действия RefreshToken                      |
| `JWT_REFRESH_SECRET_KEY` | Секретный ключ RefreshToken                     |
| `AWS_ACCESS_KEY_ID`      | Ключ доступа к AWS                              |
| `AWS_SECRET_ACCESS_KEY`  | Секретный ключ AWS                              |
| `AWS_ENDPOINT`           | Эндпоинт AWS                                    |
| `AWS_BUCKET`             | Название бакета в AWS                           |
