import { SetMetadata } from '@nestjs/common';

export const IS_PUBLIC = 'isPublic';

// Marca un endpoint o controller como libre de token.
export const Public = () => SetMetadata(IS_PUBLIC, true);