# Digital Library API

This project is a simple REST API built with Express.js.

## Features

- Create book
- Get all books
- Get single book
- Update book
- Delete book
- Error handling

## Installation

Clone repository:

git clone https://github.com/yourusername/digital-library-api

Install dependencies:

npm install

Run the server:

node server.js

Server runs on:

http://localhost:3000

## Routes

POST /books  
Create a book

GET /books  
Get all books

GET /books/:id  
Get book by ID

PUT /books/:id  
Update book

DELETE /books/:id  
Delete book

## Error Handling

- 404 route
- central error middleware