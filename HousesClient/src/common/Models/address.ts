export interface Address {
    Number?: string;
    Street: string;
    Town: string;
    City: string;
    County: string;
    Postcode: string;
}

export const NewAddress = (): Address => ({
    Number: '',
    Street: '',
    Town: '',
    City: '',
    County: '',
    Postcode: '',
})
