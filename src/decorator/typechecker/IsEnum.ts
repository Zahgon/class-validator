import { ValidationOptions } from '../ValidationOptions';
import { buildMessage, ValidateBy } from '../common/ValidateBy';

export const IS_ENUM = 'isEnum';

/**
 * Checks if a given value is the member of the provided enum.
 */
export function isEnum(value: unknown, entity: any): boolean {
  const enumValues = Object.keys(entity).map(k => { throw new Error("STUB"); });
  return enumValues.includes(value);
}

/**
 * Returns the possible values from an enum (both simple number indexed and string indexed enums).
 */
function validEnumValues(entity: any): string[] {
  return Object.entries(entity)
    .filter(([key, value]) => { throw new Error("STUB"); })
    .map(([key, value]) => { throw new Error("STUB"); });
}

/**
 * Checks if a given value is the member of the provided enum.
 */
export function IsEnum(entity: object, validationOptions?: ValidationOptions): PropertyDecorator {
  return ValidateBy(
    {
      name: IS_ENUM,
      constraints: [entity, validEnumValues(entity)],
      validator: {
        validate: (value, args): boolean => { throw new Error("STUB"); },
        defaultMessage: buildMessage(
          eachPrefix => { throw new Error("STUB"); },
          validationOptions
        ),
      },
    },
    validationOptions
  );
}
