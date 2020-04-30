import { Address, NewAddress } from './address.model';
import { User } from './user.model';

export interface Property {
    ID: string;
    Title: string;
    Description: string;
    Address: Address;
    Owner?: User;
    Images: string[];
}

export const NewProperty = (): Property => ({
    ID: '',
    Title: '',
    Description: '',
    Address: NewAddress(),
    Images: []
});
