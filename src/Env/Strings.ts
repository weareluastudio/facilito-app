export interface Strings {
    es: Es;
}

export interface Es {
    components: Components;
    newForm:    NewForm;
    signing:    Signing;
    business:   Business;
    login:      Login;
    forms:      Forms;
    summary:    Summary;
    answers:    Answers;
    visitor:    Visitor;
    form_edit:  FormEdit;
}

export interface Answers {
    list:    string;
    name:    string;
    send:    string;
    state:   string;
    actions: string;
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

export interface FormEdit {
    view_visitor:      string;
    change_perfil:     string;
    select_tema:       string;
    edit_info:         string;
    name_business:     string;
    descript_business: string;
    cat_business:      string;
    url_business1:     string;
    url_business2:     string;
    saving_business:   string;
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
    formInputs: Category[];
}

export interface NewForm {
    cloud:      string;
    title:      string;
    topbarBtns: string[];
    publish:    string;
}

export interface Signing {
    nameInput: string;
    create:    string;
}

export interface Summary {
    title: string;
    desc:  string;
}

export interface Visitor {
    edit: string;
}
