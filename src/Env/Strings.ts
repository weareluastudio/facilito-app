export interface Strings {
    es: Es;
}

export interface Es {
    signing: Signing;
    login:   Login;
}

export interface Login {
    facebook:   string;
    google:     string;
    welcome:    string;
    forgot:     string;
    signing:    string;
    remember:   string;
    cta:        string;
    formInputs: FormInput[];
}

export interface FormInput {
    label:        string;
    name:         string;
    type:         string;
    field:        string;
    autocomplete: string;
}

export interface Signing {
    nameInput: string;
    create:    string;
}
