import { ValidationOptions } from '../ValidationOptions';
import { buildMessage, ValidateBy } from '../common/ValidateBy';
import isISO31661NumericValidator from 'validator/lib/isISO31661Numeric';

export const IS_ISO31661_NUMERIC = 'isISO31661Numeric';

/**
 * Check if the string is a valid [ISO 3166-1 numeric](https://en.wikipedia.org/wiki/ISO_3166-1_numeric) officially assigned country code.
 */
export function isISO31661Numeric(value: unknown): boolean {
    throw new Error("STUB");
}

/**
 * Check if the string is a valid [ISO 3166-1 numeric](https://en.wikipedia.org/wiki/ISO_3166-1_numeric) officially assigned country code.
 */
export function IsISO31661Numeric(validationOptions?: ValidationOptions): PropertyDecorator {
    throw new Error("STUB");
}
