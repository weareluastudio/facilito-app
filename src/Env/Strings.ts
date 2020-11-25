export interface Strings {
    es: Es;
}

export interface Es {
    components: Components;
    signing:    Signing;
    business:   Business;
    login:      Login;
}

export interface Business {
    wait:     Wait;
    errors:   string;
    steps:    string[];
    next:     string;
    yetBrand: YetBrand;
    newBrand: NewBrand;
}

export interface NewBrand {
    altBtn:   string;
    title:    string;
    info:     string;
    inputs:   Category[];
    category: Category;
}

export interface Category {
    label:         string;
    name:          string;
    type:          string;
    data?:         string[];
    field:         string;
    autocomplete?: string;
}

export interface Wait {
    title: string;
    body:  string;
}

export interface YetBrand {
    onSend:   Wait;
    emailMsg: string[];
    altBtn:   string;
    title:    string;
    info:     string;
    inputs:   Category[];
    category: Category;
}

export interface Components {
    stepper: Stepper;
}

export interface Stepper {
    next: string;
    back: string;
}

export interface Login {
    facebook:   string;
    google:     string;
    welcome:    string;
    forgot:     string;
    signing:    string;
    remember:   string;
    cta:        string;
    formInputs: Category[];
}

export interface Signing {
    nameInput: string;
    create:    string;
}
