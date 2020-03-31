import { Address, NewAddress } from './address';
import { User } from './user';

export interface AddPropertyModel {
    id: string;
    Title: string;
    Description: string;
    Address: Address;
    Owner: User;
}

export const NewAddProperty = (): AddPropertyModel => ({
    id: '',
    Owner: null,
    Title: '',
    Description: '',
    Address: NewAddress(),
});
