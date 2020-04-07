import { Address, NewAddress } from './address';
import { User } from './user';

export interface Property {
    id: string;
    Title: string;
    Description: string;
    Address: Address;
    Owner: User;
}

export const NewProperty = (): Property => ({
    id: '',
    Owner: null,
    Title: '',
    Description: '',
    Address: NewAddress()
});
