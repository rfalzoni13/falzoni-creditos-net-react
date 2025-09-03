import React from 'react'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import CreditDetail from '@/components/CreditDetail'
import { mockCredito } from '../mocks/creditoData'

describe('CreditDetail Component', () => {
  const mockOnBack = jest.fn()
  const defaultProps = {
    credito: mockCredito,
    onBack: mockOnBack
  }

  beforeEach(() => {
    jest.clearAllMocks()
  })

  describe('renderização inicial', () => {
    it('deve renderizar o título principal', () => {
      render(<CreditDetail {...defaultProps} />)
      
      expect(screen.getByText('Detalhes do Crédito')).toBeInTheDocument()
    })

    it('deve renderizar o número do crédito no subtítulo', () => {
      render(<CreditDetail {...defaultProps} />)
      
      expect(screen.getByText(`Número do Crédito: ${mockCredito.numeroCredito}`)).toBeInTheDocument()
    })

    it('deve renderizar o botão Voltar', () => {
      render(<CreditDetail {...defaultProps} />)
      
      expect(screen.getByRole('button', { name: 'Voltar' })).toBeInTheDocument()
    })
  })

  describe('renderização das informações básicas', () => {
    it('deve renderizar os labels das informações básicas', () => {
      render(<CreditDetail {...defaultProps} />)
      
      expect(screen.getByText('Número do Crédito:')).toBeInTheDocument()
      expect(screen.getByText('Número da NFSe:')).toBeInTheDocument()
      expect(screen.getByText('Data de Constituição:')).toBeInTheDocument()
      expect(screen.getByText('Tipo de Crédito:')).toBeInTheDocument()
      expect(screen.getByText('Simples Nacional:')).toBeInTheDocument()
    })

    it('deve renderizar os valores das informações básicas', () => {
      render(<CreditDetail {...defaultProps} />)
      
      expect(screen.getByText(mockCredito.numeroNfse)).toBeInTheDocument()
      expect(screen.getByText(mockCredito.tipoCredito)).toBeInTheDocument()
    })

    it('deve mostrar SIM para Simples Nacional quando verdadeiro', () => {
      render(<CreditDetail {...defaultProps} />)
      
      expect(screen.getByText('SIM')).toBeInTheDocument()
    })

    it('deve mostrar NÃO para Simples Nacional quando falso', () => {
      const creditoComSimplesNacionalFalso = {
        ...mockCredito,
        simplesNacional: false
      }
      
      render(<CreditDetail credito={creditoComSimplesNacionalFalso} onBack={mockOnBack} />)
      
      expect(screen.getByText('NÃO')).toBeInTheDocument()
    })
  })

  describe('seção de resumo financeiro', () => {
    it('deve renderizar os labels financeiros', () => {
      render(<CreditDetail {...defaultProps} />)
      
      expect(screen.getByText('Valor ISSQN:')).toBeInTheDocument()
      expect(screen.getByText('Alíquota:')).toBeInTheDocument()
      expect(screen.getByText('Valor Faturado:')).toBeInTheDocument()
      expect(screen.getByText('Valor Dedução:')).toBeInTheDocument()
      expect(screen.getByText('Base de Cálculo:')).toBeInTheDocument()
    })

    it('deve renderizar elementos da fórmula de cálculo', () => {
      render(<CreditDetail {...defaultProps} />)
      
      // Verificar se existe um elemento que contém a fórmula completa
      const formulaElements = screen.getAllByText((content, element) => {
        const textContent = element?.textContent || ''
        return textContent.includes('Base de Cálculo') && 
               textContent.includes('×') && 
               textContent.includes('=')
      })
      
      // Deve haver pelo menos um elemento com a fórmula completa
      expect(formulaElements.length).toBeGreaterThan(0)
      
      // Verificar se os valores aparecem na interface (usando getAllByText para elementos duplicados)
      expect(screen.getAllByText(/R\$ 4\.900,00/)).toHaveLength(2) // aparece no label e na fórmula
      expect(screen.getAllByText(/5\.00%/)).toHaveLength(2) // aparece no label e na fórmula
      expect(screen.getAllByText(/R\$ 250,50/)).toHaveLength(2) // aparece no label e na fórmula
    })
  })

  describe('interações do usuário', () => {
    it('deve chamar onBack quando o botão Voltar é clicado', async () => {
      const user = userEvent.setup()
      render(<CreditDetail {...defaultProps} />)
      
      const voltarButton = screen.getByRole('button', { name: 'Voltar' })
      await user.click(voltarButton)
      
      expect(mockOnBack).toHaveBeenCalledTimes(1)
    })
  })

  describe('casos extremos', () => {
    it('deve renderizar com valores zerados', () => {
      const creditoZerado = {
        ...mockCredito,
        valorIssqn: 0,
        aliquota: 0,
        valorFaturado: 0,
        valorDeducao: 0,
        baseCalculo: 0
      }
      
      render(<CreditDetail credito={creditoZerado} onBack={mockOnBack} />)
      
      expect(screen.getByText('Detalhes do Crédito')).toBeInTheDocument()
    })
  })

  describe('acessibilidade', () => {
    it('deve ter um botão com role apropriado', () => {
      render(<CreditDetail {...defaultProps} />)
      
      const button = screen.getByRole('button', { name: 'Voltar' })
      expect(button).toBeInTheDocument()
      expect(button).toHaveAttribute('type', 'button')
    })

    it('deve ter labels associados aos valores', () => {
      render(<CreditDetail {...defaultProps} />)
      
      // Verificar se existem labels descritivos
      expect(screen.getByText('Número do Crédito:')).toBeInTheDocument()
      expect(screen.getByText('Tipo de Crédito:')).toBeInTheDocument()
    })
  })
})
