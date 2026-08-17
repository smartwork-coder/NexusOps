import { createParamDecorator, ExecutionContext } from '@nestjs/common';

export interface TenantContextData {
  user: { userId: string; email: string };
  organization: any; // OrganizationDocument
  role: string;
}

export const TenantContext = createParamDecorator(
  (data: unknown, ctx: ExecutionContext): TenantContextData => {
    const request = ctx.switchToHttp().getRequest();
    return request.tenantContext;
  },
);
