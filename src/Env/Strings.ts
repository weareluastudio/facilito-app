export interface Strings {
    es: Es;
}

export interface Es {
    signing: Signing;
    login:   Login;
    forms:   Forms;
    summary: Summary;
    answers: Answers;
}

export interface Answers {
    list:    string;
    name:    string;
    send:    string;
    state:   string;
    actions: string;
}

export interface Forms {
    forms:         string;
    "forms-desc":  string;
    filter:        string;
    "create-form": string;
    public:        string;
    answers:       string;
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

export interface Summary {
    title: string;
    desc:  string;
}
