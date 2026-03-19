import { Component } from '@angular/core';
import { AuthenticateService } from '../services/auth.service';
import { CrudService } from '../services/crud.service';
import { Storage, getDownloadURL, ref, uploadBytesResumable } from '@angular/fire/storage';
import { MessageService } from '../services/message.service';
import { Router } from '@angular/router';
import { Livro } from './livro.interface';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
})
export class HomePage 
{
  livros: Livro[] = [
    {
      isbn: '123',
      titulo: 'Nunca desista dos seus sonhos',
      sinopse: 'livro de psicanálise',
      paginas: '200',
      autor: [
        { nome: 'Augustu Cury', email: 'augustu@hotmail.com' }
      ],
      categoria: [
        { nome: 'Científico' },
        { nome: 'Auto-ajuda' },
      ],
      editora: { nome: 'Erica', site: 'EditoraErica.com' },
      data_lancamento: '01/02/2000'
    },
    {
      isbn: '124',
      titulo: 'O Poder do Hábito',
      sinopse: 'como hábitos moldam a vida',
      paginas: '320',
      autor: [{ nome: 'Charles Duhigg', email: 'duhigg@email.com' }],
      categoria: [{ nome: 'Auto-ajuda' }],
      editora: { nome: 'Objetiva', site: 'objetiva.com' },
      data_lancamento: '10/03/2012'
    },
    {
      isbn: '125',
      titulo: 'Mindset',
      sinopse: 'a nova psicologia do sucesso',
      paginas: '280',
      autor: [{ nome: 'Carol Dweck', email: 'dweck@email.com' }],
      categoria: [{ nome: 'Psicologia' }],
      editora: { nome: 'Objetiva', site: 'objetiva.com' },
      data_lancamento: '15/05/2006'
    },
    {
      isbn: '126',
      titulo: 'Pai Rico Pai Pobre',
      sinopse: 'educação financeira',
      paginas: '250',
      autor: [{ nome: 'Robert Kiyosaki', email: 'kiyosaki@email.com' }],
      categoria: [{ nome: 'Finanças' }],
      editora: { nome: 'Alta Books', site: 'altabooks.com' },
      data_lancamento: '01/01/1997'
    },
    {
      isbn: '127',
      titulo: 'O Alquimista',
      sinopse: 'jornada espiritual',
      paginas: '208',
      autor: [{ nome: 'Paulo Coelho', email: 'coelho@email.com' }],
      categoria: [{ nome: 'Ficção' }],
      editora: { nome: 'Rocco', site: 'rocco.com' },
      data_lancamento: '01/01/1988'
    },
    {
      isbn: '128',
      titulo: '1984',
      sinopse: 'distopia política',
      paginas: '328',
      autor: [{ nome: 'George Orwell', email: 'orwell@email.com' }],
      categoria: [{ nome: 'Ficção' }],
      editora: { nome: 'Companhia das Letras', site: 'companhiadasletras.com' },
      data_lancamento: '08/06/1949'
    },
    {
      isbn: '129',
      titulo: 'Dom Casmurro',
      sinopse: 'romance clássico brasileiro',
      paginas: '256',
      autor: [{ nome: 'Machado de Assis', email: 'machado@email.com' }],
      categoria: [{ nome: 'Clássico' }],
      editora: { nome: 'Globo', site: 'globo.com' },
      data_lancamento: '01/01/1899'
    },
    {
      isbn: '130',
      titulo: 'A Arte da Guerra',
      sinopse: 'estratégia militar',
      paginas: '160',
      autor: [{ nome: 'Sun Tzu', email: 'suntzu@email.com' }],
      categoria: [{ nome: 'Estratégia' }],
      editora: { nome: 'Jardim dos Livros', site: 'jardimdoslivros.com' },
      data_lancamento: '01/01/500'
    },
    {
      isbn: '131',
      titulo: 'Sapiens',
      sinopse: 'história da humanidade',
      paginas: '450',
      autor: [{ nome: 'Yuval Harari', email: 'harari@email.com' }],
      categoria: [{ nome: 'História' }],
      editora: { nome: 'L&PM', site: 'lpm.com' },
      data_lancamento: '04/09/2011'
    },
    {
      isbn: '132',
      titulo: 'Homo Deus',
      sinopse: 'futuro da humanidade',
      paginas: '430',
      autor: [{ nome: 'Yuval Harari', email: 'harari@email.com' }],
      categoria: [{ nome: 'Futurismo' }],
      editora: { nome: 'L&PM', site: 'lpm.com' },
      data_lancamento: '08/09/2015'
    },
    {
      isbn: '133',
      titulo: 'O Código Da Vinci',
      sinopse: 'suspense religioso',
      paginas: '480',
      autor: [{ nome: 'Dan Brown', email: 'brown@email.com' }],
      categoria: [{ nome: 'Suspense' }],
      editora: { nome: 'Arqueiro', site: 'arqueiro.com' },
      data_lancamento: '18/03/2003'
    },
    {
      isbn: '134',
      titulo: 'Harry Potter e a Pedra Filosofal',
      sinopse: 'fantasia juvenil',
      paginas: '300',
      autor: [{ nome: 'J.K. Rowling', email: 'rowling@email.com' }],
      categoria: [{ nome: 'Fantasia' }],
      editora: { nome: 'Rocco', site: 'rocco.com' },
      data_lancamento: '26/06/1997'
    },
    {
      isbn: '135',
      titulo: 'O Senhor dos Anéis',
      sinopse: 'fantasia épica',
      paginas: '1000',
      autor: [{ nome: 'J.R.R. Tolkien', email: 'tolkien@email.com' }],
      categoria: [{ nome: 'Fantasia' }],
      editora: { nome: 'Martins Fontes', site: 'martinsfontes.com' },
      data_lancamento: '29/07/1954'
    },
    {
      isbn: '136',
      titulo: 'A Revolução dos Bichos',
      sinopse: 'crítica política',
      paginas: '152',
      autor: [{ nome: 'George Orwell', email: 'orwell@email.com' }],
      categoria: [{ nome: 'Fábula' }],
      editora: { nome: 'Companhia das Letras', site: 'companhiadasletras.com' },
      data_lancamento: '17/08/1945'
    },
    {
      isbn: '137',
      titulo: 'O Pequeno Príncipe',
      sinopse: 'filosofia poética',
      paginas: '96',
      autor: [{ nome: 'Antoine de Saint-Exupéry', email: 'antoine@email.com' }],
      categoria: [{ nome: 'Infantil' }],
      editora: { nome: 'Agir', site: 'agir.com' },
      data_lancamento: '06/04/1943'
    },
    {
      isbn: '138',
      titulo: 'A Cabana',
      sinopse: 'drama espiritual',
      paginas: '240',
      autor: [{ nome: 'William Young', email: 'young@email.com' }],
      categoria: [{ nome: 'Drama' }],
      editora: { nome: 'Sextante', site: 'sextante.com' },
      data_lancamento: '01/01/2007'
    },
    {
      isbn: '139',
      titulo: 'Extraordinário',
      sinopse: 'história inspiradora',
      paginas: '320',
      autor: [{ nome: 'R.J. Palacio', email: 'palacio@email.com' }],
      categoria: [{ nome: 'Drama' }],
      editora: { nome: 'Intrínseca', site: 'intrinseca.com' },
      data_lancamento: '14/02/2012'
    },
    {
      isbn: '140',
      titulo: 'A Menina que Roubava Livros',
      sinopse: 'história na guerra',
      paginas: '480',
      autor: [{ nome: 'Markus Zusak', email: 'zusak@email.com' }],
      categoria: [{ nome: 'Histórico' }],
      editora: { nome: 'Intrínseca', site: 'intrinseca.com' },
      data_lancamento: '01/01/2005'
    },
    {
      isbn: '141',
      titulo: 'It: A Coisa',
      sinopse: 'terror psicológico',
      paginas: '1100',
      autor: [{ nome: 'Stephen King', email: 'king@email.com' }],
      categoria: [{ nome: 'Terror' }],
      editora: { nome: 'Suma', site: 'suma.com' },
      data_lancamento: '15/09/1986'
    },
    {
      isbn: '142',
      titulo: 'O Iluminado',
      sinopse: 'terror em hotel isolado',
      paginas: '447',
      autor: [{ nome: 'Stephen King', email: 'king@email.com' }],
      categoria: [{ nome: 'Terror' }],
      editora: { nome: 'Suma', site: 'suma.com' },
      data_lancamento: '28/01/1977'
    },
    {
      isbn: '143',
      titulo: 'Como Fazer Amigos e Influenciar Pessoas',
      sinopse: 'relacionamentos interpessoais',
      paginas: '256',
      autor: [{ nome: 'Dale Carnegie', email: 'carnegie@email.com' }],
      categoria: [{ nome: 'Auto-ajuda' }],
      editora: { nome: 'Sextante', site: 'sextante.com' },
      data_lancamento: '01/01/1936'
    }
  ]
}

 
