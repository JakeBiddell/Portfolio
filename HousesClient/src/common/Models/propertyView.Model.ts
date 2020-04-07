import { Address, NewAddress } from './address';

export interface PropertyViewModel {
    ID: string;
    Title: string;
    Description: string;

    Address: Address;
    Images: string[];
}

export const NewPropertyViewModel = (): PropertyViewModel => ({
    ID: '',
    Title: '',
    Description: '',

    Address: NewAddress(),
    Images: [],
});
