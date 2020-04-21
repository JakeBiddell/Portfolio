import { Address, NewAddress } from './address.model';

export interface RegisterModel {
  FirstName: string;
  LastName: string;
  UserName: string;
  Password: string;
  ConfirmPassword: string;
  Email: string;
  Address: Address;
}

export const NewRegisterModel = (): RegisterModel => ({
  FirstName: '',
  LastName: '',
  UserName: '',
  Password: '',
  ConfirmPassword: '',
  Email: '',
  Address: NewAddress(),
})
