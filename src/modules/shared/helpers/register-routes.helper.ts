import type { Type } from '@nestjs/common';
import { RouterModule } from '@nestjs/core';

export function registerRoutes(
    basePath: string,
    modules: Array<Type<any> | { path: string; module: Type<any> }>,
) {
    const routes = modules.map((item) => {
        if (typeof item === 'object' && 'path' in item && 'module' in item) {
            return { path: item.path, module: item.module };
        }
        return { path: '/', module: item as Type<any> };
    });

    return RouterModule.register([{ path: basePath, children: routes }]);
}
