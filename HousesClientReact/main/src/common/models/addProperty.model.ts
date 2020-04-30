import { Address, NewAddress } from './address.model';
import { User } from './user.model';

export interface AddPropertyModel {
    id: string;
    Title: string;
    Description: string;
    Address: Address;
    Owner?: User;
}

export const NewAddProperty = (): AddPropertyModel => ({
    id: '',
    Title: '',
    Description: '',
    Address: NewAddress(),
});
