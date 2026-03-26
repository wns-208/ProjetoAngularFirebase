export interface IProdutos{
    nome: string;
    empresa: string;
    consoles: string;
    memoria: string;
    tipo: Itipo[];
}

export interface Itipo{
    nome: string;
}