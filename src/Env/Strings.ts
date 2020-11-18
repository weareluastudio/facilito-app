export interface Strings {
    es: Es;
}

export interface Es {
    hola:  string;
    login: Login;
}

export interface Login {
    formInputs: FormInput[];
}

export interface FormInput {
    label: string;
    name:  string;
    type:  string;
    field: string;
}
