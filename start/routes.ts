/*
|--------------------------------------------------------------------------
| Routes file
|--------------------------------------------------------------------------
|
| The routes file is used for defining the HTTP routes.
|
*/

import Route from '@ioc:Adonis/Core/Route'


// Rota de teste
Route.get('/', async () => ({ hello: 'world' }))

// Usuários
Route.resource('users', 'UsersController')

// Livros
Route.resource('books', 'BooksController')
Route.get('books/search', 'BooksController.search')

// Empréstimos
Route.resource('loans', 'LoansController')
Route.put('loans/:id/return', 'LoansController.return')

// Multas
Route.get('fines', 'FinesController.index')
Route.put('fines/:id/pay', 'FinesController.pay')
