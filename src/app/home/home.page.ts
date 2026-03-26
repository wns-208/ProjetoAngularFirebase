import { Component } from '@angular/core';
import { AuthenticateService } from '../services/auth.service';
import { CrudService } from '../services/crud.service';
import { Storage, getDownloadURL, ref, uploadBytesResumable } from '@angular/fire/storage';
import { MessageService } from '../services/message.service';
import { Router } from '@angular/router';
import { ILivro } from './acervo.interface';
import { IProdutos } from './produtos.interface';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
})
export class HomePage {

produtos: IProdutos[] =[{
nome: 'dont stave',
empresa: 'Não sei',
consoles: 'Pc, ps4, xbox',
memoria: '60gb',
tipo: [
 {nome: 'terror'} 
]
}
];

livros: ILivro[] =[{
  isbn: '123', 
  titulo: 'Uma breve história do tempo',
  categoria: [
    {nome: 'científico'},
    {nome: 'romance'},
    {nome: 'terror'}
  ]
},
{
  isbn: '124', 
  titulo: 'O Universo numa Casca de Noz',
  categoria: [
    {nome: 'científico'},
    {nome: 'tecnologia'}
  ]
},
{
  isbn: '125', 
  titulo: 'Dom Casmurro',
  categoria: [
    {nome: 'romance'},
    {nome: 'clássico'}
  ]
},
{
  isbn: '126', 
  titulo: 'O Iluminado',
  categoria: [
    {nome: 'terror'},
    {nome: 'suspense'}
  ]
},
{
  isbn: '127', 
  titulo: 'A Origem das Espécies',
  categoria: [
    {nome: 'científico'},
    {nome: 'biologia'}
  ]
},
{
  isbn: '128', 
  titulo: 'Orgulho e Preconceito',
  categoria: [
    {nome: 'romance'},
    {nome: 'clássico'}
  ]
},
{
  isbn: '129', 
  titulo: 'Drácula',
  categoria: [
    {nome: 'terror'},
    {nome: 'fantasia'}
  ]
},
{
  isbn: '130', 
  titulo: '1984',
  categoria: [
    {nome: 'ficção'},
    {nome: 'distopia'}
  ]
},
{
  isbn: '131', 
  titulo: 'Admirável Mundo Novo',
  categoria: [
    {nome: 'ficção'},
    {nome: 'distopia'}
  ]
},
{
  isbn: '132', 
  titulo: 'O Código Da Vinci',
  categoria: [
    {nome: 'suspense'},
    {nome: 'mistério'}
  ]
},
{
  isbn: '133', 
  titulo: 'O Hobbit',
  categoria: [
    {nome: 'fantasia'},
    {nome: 'aventura'}
  ]
},
{
  isbn: '134', 
  titulo: 'Harry Potter e a Pedra Filosofal',
  categoria: [
    {nome: 'fantasia'},
    {nome: 'aventura'}
  ]
},
{
  isbn: '135', 
  titulo: 'O Senhor dos Anéis',
  categoria: [
    {nome: 'fantasia'},
    {nome: 'épico'}
  ]
},
{
  isbn: '136', 
  titulo: 'It: A Coisa',
  categoria: [
    {nome: 'terror'},
    {nome: 'suspense'}
  ]
},
{
  isbn: '137', 
  titulo: 'O Pequeno Príncipe',
  categoria: [
    {nome: 'infantil'},
    {nome: 'filosofia'}
  ]
},
{
  isbn: '138', 
  titulo: 'A Menina que Roubava Livros',
  categoria: [
    {nome: 'drama'},
    {nome: 'histórico'}
  ]
},
{
  isbn: '139', 
  titulo: 'O Alquimista',
  categoria: [
    {nome: 'ficção'},
    {nome: 'aventura'}
  ]
},
{
  isbn: '140', 
  titulo: 'Percy Jackson e o Ladrão de Raios',
  categoria: [
    {nome: 'fantasia'},
    {nome: 'aventura'}
  ]
},
{
  isbn: '141', 
  titulo: 'Jogos Vorazes',
  categoria: [
    {nome: 'ficção'},
    {nome: 'ação'}
  ]
},
{
  isbn: '142', 
  titulo: 'A Culpa é das Estrelas',
  categoria: [
    {nome: 'romance'},
    {nome: 'drama'}
  ]
},
{
  isbn: '143', 
  titulo: 'Sherlock Holmes: Um Estudo em Vermelho',
  categoria: [
    {nome: 'mistério'},
    {nome: 'detetive'}
  ]
}
]; 

}


