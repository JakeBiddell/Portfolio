import { UserEffects } from './user.effect';
import { PropertyEffects } from './property.effects';
import { PropertyThreadEffects } from './propertyThread.effect';

export const applicationEffects: any[] = [UserEffects, PropertyEffects, PropertyThreadEffects];
