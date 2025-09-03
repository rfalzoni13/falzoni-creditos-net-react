import { http, HttpResponse } from 'msw'
import { setupServer } from 'msw/node'
import { mockCredito, mockCreditos } from './creditoData'

// Configurar handlers para a API
export const handlers = [
  // GET /creditos/:nfse - Busca por NFSe
  http.get('http://localhost:3000/api/creditos/:nfse', ({ params }) => {
    const { nfse } = params
    
    // Simular diferentes cenários baseados no número da NFSe
    if (nfse === '789012') {
      return HttpResponse.json(mockCreditos)
    }
    
    if (nfse === 'empty') {
      return HttpResponse.json([])
    }
    
    if (nfse === 'error') {
      return HttpResponse.json({ error: 'Internal Server Error' }, { status: 500 })
    }
    
    // Por padrão, retorna créditos mock
    return HttpResponse.json(mockCreditos)
  }),

  // GET /creditos/credito/:numero - Busca por número do crédito
  http.get('http://localhost:3000/api/creditos/credito/:numero', ({ params }) => {
    const { numero } = params
    
    // Simular diferentes cenários baseados no número do crédito
    if (numero === '123456') {
      return HttpResponse.json(mockCredito)
    }
    
    if (numero === 'notfound') {
      return HttpResponse.json(null)
    }
    
    if (numero === 'error') {
      return HttpResponse.json({ error: 'Internal Server Error' }, { status: 500 })
    }
    
    // Por padrão, retorna crédito mock
    return HttpResponse.json(mockCredito)
  }),
]

// Configurar o servidor MSW
export const server = setupServer(...handlers)
