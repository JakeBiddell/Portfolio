import { Address } from './address.model';

export interface User {
    ID: string;
    Username: string;
    FirstName: string;
    LastName: string;
    Address: Address;
}
