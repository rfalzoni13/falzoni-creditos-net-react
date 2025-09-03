import Credito from '@/_interfaces/credito'

export const mockCredito: Credito = {
  numeroCredito: '123456',
  numeroNfse: '789012',
  dataConstituicao: new Date('2024-01-15'),
  valorIssqn: 250.50,
  tipoCredito: 'ISSQN',
  simplesNacional: true,
  aliquota: 5.0,
  valorFaturado: 5000.00,
  valorDeducao: 100.00,
  baseCalculo: 4900.00,
}

export const mockCreditos: Credito[] = [
  mockCredito,
  {
    numeroCredito: '234567',
    numeroNfse: '890123',
    dataConstituicao: new Date('2024-02-10'),
    valorIssqn: 150.75,
    tipoCredito: 'ISSQN',
    simplesNacional: false,
    aliquota: 3.5,
    valorFaturado: 4300.00,
    valorDeducao: 50.00,
    baseCalculo: 4250.00,
  },
  {
    numeroCredito: '345678',
    numeroNfse: '901234',
    dataConstituicao: new Date('2024-03-05'),
    valorIssqn: 375.25,
    tipoCredito: 'ISSQN',
    simplesNacional: true,
    aliquota: 4.5,
    valorFaturado: 8350.00,
    valorDeducao: 75.00,
    baseCalculo: 8275.00,
  }
]
