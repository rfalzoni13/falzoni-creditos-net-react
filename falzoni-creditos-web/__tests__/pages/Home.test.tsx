import React from 'react'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Home from '@/app/page'
import { mockCredito, mockCreditos } from '../mocks/creditoData'

// Mock dos componentes
jest.mock('@/components/SearchForm', () => {
  return function MockSearchForm({ onSearch }: any) {
    return (
      <div data-testid="search-form">
        <button onClick={() => onSearch('nfse', '789012')}>
          Buscar NFSe
        </button>
        <button onClick={() => onSearch('credito', '123456')}>
          Buscar Crédito
        </button>
      </div>
    )
  }
})

jest.mock('@/components/Grid', () => {
  return function MockGrid({ creditos, onBack }: any) {
    return (
      <div data-testid="grid">
        <div>Grid com {creditos.length} créditos</div>
        <button onClick={onBack}>Voltar do Grid</button>
      </div>
    )
  }
})

jest.mock('@/components/CreditDetail', () => {
  return function MockCreditDetail({ credito, onBack }: any) {
    return (
      <div data-testid="credit-detail">
        <div>Detalhe do crédito {credito?.numeroCredito}</div>
        <button onClick={onBack}>Voltar do Detalhe</button>
      </div>
    )
  }
})

jest.mock('@/components/CustomDialog', () => {
  return function MockCustomDialog({ open, onClose, data }: any) {
    if (!open) return null
    return (
      <div data-testid="custom-dialog">
        <div>{data?.title}</div>
        <div>{data?.message}</div>
        <button onClick={onClose}>Fechar Dialog</button>
      </div>
    )
  }
})

// Mock do fetch
const mockFetch = jest.fn()
global.fetch = mockFetch

// Mock das variáveis de ambiente
process.env.NEXT_PUBLIC_API_URL = 'http://localhost:3000/api'

describe('Home Page Integration Tests', () => {
  beforeEach(() => {
    jest.clearAllMocks()
    mockFetch.mockClear()
  })

  describe('renderização inicial', () => {
    it('deve renderizar o formulário de busca inicialmente', () => {
      render(<Home />)
      
      expect(screen.getByTestId('search-form')).toBeInTheDocument()
      expect(screen.queryByTestId('grid')).not.toBeInTheDocument()
      expect(screen.queryByTestId('credit-detail')).not.toBeInTheDocument()
    })
  })

  describe('busca por NFSe', () => {
    it('deve exibir o Grid quando a busca por NFSe retorna resultados', async () => {
      const user = userEvent.setup()
      
      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: async () => mockCreditos
      })

      render(<Home />)
      
      const buscarNfseButton = screen.getByText('Buscar NFSe')
      await user.click(buscarNfseButton)

      await waitFor(() => {
        expect(screen.getByTestId('grid')).toBeInTheDocument()
        expect(screen.getByText('Grid com 3 créditos')).toBeInTheDocument()
      })

      expect(mockFetch).toHaveBeenCalledWith('http://localhost:3000/api/creditos/789012')
      expect(screen.queryByTestId('search-form')).not.toBeInTheDocument()
    })

    it('deve exibir dialog de erro quando a busca por NFSe não retorna resultados', async () => {
      const user = userEvent.setup()
      
      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: async () => []
      })

      render(<Home />)
      
      const buscarNfseButton = screen.getByText('Buscar NFSe')
      await user.click(buscarNfseButton)

      await waitFor(() => {
        expect(screen.getByTestId('custom-dialog')).toBeInTheDocument()
      }, { timeout: 2000 })

      expect(screen.getByText('Ocorreu um erro')).toBeInTheDocument()
    })

    it('deve exibir dialog de erro quando a busca por NFSe falha', async () => {
      const user = userEvent.setup()
      
      mockFetch.mockRejectedValueOnce(new Error('Network error'))

      render(<Home />)
      
      const buscarNfseButton = screen.getByText('Buscar NFSe')
      await user.click(buscarNfseButton)

      await waitFor(() => {
        expect(screen.getByTestId('custom-dialog')).toBeInTheDocument()
      })

      expect(screen.getByText('Ocorreu um erro')).toBeInTheDocument()
    })
  })

  describe('busca por número do crédito', () => {
    it('deve exibir os detalhes do crédito quando a busca retorna resultado', async () => {
      const user = userEvent.setup()
      
      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: async () => mockCredito
      })

      render(<Home />)
      
      const buscarCreditoButton = screen.getByText('Buscar Crédito')
      await user.click(buscarCreditoButton)

      await waitFor(() => {
        expect(screen.getByTestId('credit-detail')).toBeInTheDocument()
        expect(screen.getByText('Detalhe do crédito 123456')).toBeInTheDocument()
      })

      expect(mockFetch).toHaveBeenCalledWith('http://localhost:3000/api/creditos/credito/123456')
      expect(screen.queryByTestId('search-form')).not.toBeInTheDocument()
    })

    it('deve exibir dialog de erro quando a busca por crédito não retorna resultado', async () => {
      const user = userEvent.setup()
      
      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: async () => null
      })

      render(<Home />)
      
      const buscarCreditoButton = screen.getByText('Buscar Crédito')
      await user.click(buscarCreditoButton)

      await waitFor(() => {
        expect(screen.getByTestId('custom-dialog')).toBeInTheDocument()
      }, { timeout: 2000 })

      expect(screen.getByText('Ocorreu um erro')).toBeInTheDocument()
    })

    it('deve exibir dialog de erro quando a busca por crédito falha', async () => {
      const user = userEvent.setup()
      
      mockFetch.mockRejectedValueOnce(new Error('Network error'))

      render(<Home />)
      
      const buscarCreditoButton = screen.getByText('Buscar Crédito')
      await user.click(buscarCreditoButton)

      await waitFor(() => {
        expect(screen.getByTestId('custom-dialog')).toBeInTheDocument()
      })

      expect(screen.getByText('Ocorreu um erro')).toBeInTheDocument()
    })
  })

  describe('navegação entre telas', () => {
    it('deve voltar ao formulário de busca ao clicar em Voltar no Grid', async () => {
      const user = userEvent.setup()
      
      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: async () => mockCreditos
      })

      render(<Home />)
      
      // Navegar para o Grid
      const buscarNfseButton = screen.getByText('Buscar NFSe')
      await user.click(buscarNfseButton)

      await waitFor(() => {
        expect(screen.getByTestId('grid')).toBeInTheDocument()
      })

      // Voltar ao formulário
      const voltarButton = screen.getByText('Voltar do Grid')
      await user.click(voltarButton)

      expect(screen.getByTestId('search-form')).toBeInTheDocument()
      expect(screen.queryByTestId('grid')).not.toBeInTheDocument()
    })

    it('deve voltar ao formulário de busca ao clicar em Voltar no CreditDetail', async () => {
      const user = userEvent.setup()
      
      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: async () => mockCredito
      })

      render(<Home />)
      
      // Navegar para os detalhes
      const buscarCreditoButton = screen.getByText('Buscar Crédito')
      await user.click(buscarCreditoButton)

      await waitFor(() => {
        expect(screen.getByTestId('credit-detail')).toBeInTheDocument()
      })

      // Voltar ao formulário
      const voltarButton = screen.getByText('Voltar do Detalhe')
      await user.click(voltarButton)

      expect(screen.getByTestId('search-form')).toBeInTheDocument()
      expect(screen.queryByTestId('credit-detail')).not.toBeInTheDocument()
    })
  })

  describe('gerenciamento de estado', () => {
    it('deve limpar estado ao fazer nova busca', async () => {
      const user = userEvent.setup()
      
      // Primeira busca - NFSe
      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: async () => mockCreditos
      })

      render(<Home />)
      
      const buscarNfseButton = screen.getByText('Buscar NFSe')
      await user.click(buscarNfseButton)

      await waitFor(() => {
        expect(screen.getByTestId('grid')).toBeInTheDocument()
      })

      // Voltar e fazer segunda busca - Crédito
      const voltarButton = screen.getByText('Voltar do Grid')
      await user.click(voltarButton)

      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: async () => mockCredito
      })

      const buscarCreditoButton = screen.getByText('Buscar Crédito')
      await user.click(buscarCreditoButton)

      await waitFor(() => {
        expect(screen.getByTestId('credit-detail')).toBeInTheDocument()
      })

      expect(screen.queryByTestId('grid')).not.toBeInTheDocument()
    })

    it('deve resetar estado corretamente ao fazer nova busca', async () => {
      const user = userEvent.setup()
      
      // Simular duas chamadas consecutivas
      mockFetch
        .mockResolvedValueOnce({
          ok: true,
          json: async () => mockCreditos
        })
        .mockResolvedValueOnce({
          ok: true,
          json: async () => mockCredito
        })

      render(<Home />)
      
      // Primeira busca
      const buscarNfseButton = screen.getByText('Buscar NFSe')
      await user.click(buscarNfseButton)

      await waitFor(() => {
        expect(screen.getByTestId('grid')).toBeInTheDocument()
      })

      // Voltar e segunda busca
      const voltarButton = screen.getByText('Voltar do Grid')
      await user.click(voltarButton)

      const buscarCreditoButton = screen.getByText('Buscar Crédito')
      await user.click(buscarCreditoButton)

      await waitFor(() => {
        expect(screen.getByTestId('credit-detail')).toBeInTheDocument()
      })

      // Verificar que apenas o componente correto está sendo exibido
      expect(screen.queryByTestId('grid')).not.toBeInTheDocument()
      expect(screen.queryByTestId('search-form')).not.toBeInTheDocument()
    })
  })

  describe('tratamento de loading', () => {
    it('deve limpar creditos antes de fazer nova busca por NFSe', async () => {
      const user = userEvent.setup()
      
      mockFetch.mockImplementation(() => 
        new Promise((resolve) => {
          setTimeout(() => {
            resolve({
              ok: true,
              json: async () => mockCreditos
            })
          }, 100)
        })
      )

      render(<Home />)
      
      const buscarNfseButton = screen.getByText('Buscar NFSe')
      await user.click(buscarNfseButton)

      // Durante o loading, o formulário ainda deve estar visível
      expect(screen.getByTestId('search-form')).toBeInTheDocument()

      await waitFor(() => {
        expect(screen.getByTestId('grid')).toBeInTheDocument()
      })
    })

    it('deve limpar credito antes de fazer nova busca por número de crédito', async () => {
      const user = userEvent.setup()
      
      mockFetch.mockImplementation(() => 
        new Promise((resolve) => {
          setTimeout(() => {
            resolve({
              ok: true,
              json: async () => mockCredito
            })
          }, 100)
        })
      )

      render(<Home />)
      
      const buscarCreditoButton = screen.getByText('Buscar Crédito')
      await user.click(buscarCreditoButton)

      // Durante o loading, o formulário ainda deve estar visível
      expect(screen.getByTestId('search-form')).toBeInTheDocument()

      await waitFor(() => {
        expect(screen.getByTestId('credit-detail')).toBeInTheDocument()
      })
    })
  })
})
