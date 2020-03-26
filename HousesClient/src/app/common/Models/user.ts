import { Address } from './address';

export interface User {
    ID: string;
    Username: string;
    FirstName: string;
    LastName: string;
    Address: Address;
}
