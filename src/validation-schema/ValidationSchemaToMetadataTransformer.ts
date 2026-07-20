import { ValidationSchema } from './ValidationSchema';
import { ValidationMetadata } from '../metadata/ValidationMetadata';
import { ValidationMetadataArgs } from '../metadata/ValidationMetadataArgs';
import { ValidationOptions } from '../decorator/ValidationOptions';

/**
 * Used to transform validation schemas to validation metadatas.
 */
export class ValidationSchemaToMetadataTransformer {
  transform(schema: ValidationSchema): ValidationMetadata[] {
      throw new Error("STUB");
  }
}
