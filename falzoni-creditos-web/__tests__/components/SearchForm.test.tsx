import React from 'react'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import SearchForm from '@/components/SearchForm'

// Mock do Material-UI theme provider se necessário
const renderWithTheme = (component: React.ReactElement) => {
  return render(component)
}

describe('SearchForm Component', () => {
  const mockOnSearch = jest.fn()

  beforeEach(() => {
    jest.clearAllMocks()
  })

  describe('renderização inicial', () => {
    it('deve renderizar todos os elementos básicos', () => {
      renderWithTheme(<SearchForm onSearch={mockOnSearch} />)
      
      expect(screen.getByText('Pesquisa de Créditos')).toBeInTheDocument()
      expect(screen.getByText('Busque por número de NFSe ou número do crédito')).toBeInTheDocument()
      expect(screen.getByRole('combobox')).toBeInTheDocument()
      expect(screen.getByPlaceholderText('Digite o número...')).toBeInTheDocument()
      expect(screen.getByRole('button', { name: 'Pesquisar' })).toBeInTheDocument()
      expect(screen.getByRole('button', { name: 'Limpar' })).toBeInTheDocument()
    })

    it('deve ter o botão Pesquisar desabilitado inicialmente', () => {
      renderWithTheme(<SearchForm onSearch={mockOnSearch} />)
      
      const searchButton = screen.getByRole('button', { name: 'Pesquisar' })
      expect(searchButton).toBeDisabled()
    })

    it('deve renderizar as opções de busca no select', async () => {
      const user = userEvent.setup()
      renderWithTheme(<SearchForm onSearch={mockOnSearch} />)
      
      const selectElement = screen.getByRole('combobox')
      await user.click(selectElement)
      
      expect(screen.getByText('Número de NFSe')).toBeInTheDocument()
      expect(screen.getByText('Número do Crédito')).toBeInTheDocument()
    })
  })

  describe('interações do usuário', () => {
    it('deve permitir seleção do tipo de busca', async () => {
      const user = userEvent.setup()
      renderWithTheme(<SearchForm onSearch={mockOnSearch} />)
      
      const selectElement = screen.getByRole('combobox')
      await user.click(selectElement)
      await user.click(screen.getByText('Número de NFSe'))
      
      // Verificar se o valor foi selecionado
      const hiddenInput = document.querySelector('input[value="nfse"]')
      expect(hiddenInput).toBeInTheDocument()
    })

    it('deve permitir inserção de valor de busca', async () => {
      const user = userEvent.setup()
      renderWithTheme(<SearchForm onSearch={mockOnSearch} />)
      
      const inputElement = screen.getByPlaceholderText('Digite o número...')
      await user.type(inputElement, '123456')
      
      expect(inputElement).toHaveValue('123456')
    })

    it('deve habilitar botão Pesquisar quando ambos os campos estão preenchidos', async () => {
      const user = userEvent.setup()
      renderWithTheme(<SearchForm onSearch={mockOnSearch} />)
      
      // Selecionar tipo de busca
      const selectElement = screen.getByRole('combobox')
      await user.click(selectElement)
      await user.click(screen.getByText('Número de NFSe'))
      
      // Inserir valor
      const inputElement = screen.getByPlaceholderText('Digite o número...')
      await user.type(inputElement, '123456')
      
      const searchButton = screen.getByRole('button', { name: 'Pesquisar' })
      expect(searchButton).toBeEnabled()
    })
  })

  describe('submissão do formulário', () => {
    it('deve chamar onSearch com os parâmetros corretos ao submeter', async () => {
      const user = userEvent.setup()
      renderWithTheme(<SearchForm onSearch={mockOnSearch} />)
      
      // Preencher formulário
      const selectElement = screen.getByRole('combobox')
      await user.click(selectElement)
      await user.click(screen.getByText('Número de NFSe'))
      
      const inputElement = screen.getByPlaceholderText('Digite o número...')
      await user.type(inputElement, '123456')
      
      // Submeter
      const searchButton = screen.getByRole('button', { name: 'Pesquisar' })
      await user.click(searchButton)
      
      expect(mockOnSearch).toHaveBeenCalledWith('nfse', '123456')
    })

    it('não deve chamar onSearch se campos obrigatórios estão vazios', async () => {
      renderWithTheme(<SearchForm onSearch={mockOnSearch} />)
      
      const searchButton = screen.getByRole('button', { name: 'Pesquisar' })
      expect(searchButton).toBeDisabled()
      
      expect(mockOnSearch).not.toHaveBeenCalled()
    })
  })

  describe('funcionalidade de limpar', () => {
    it('deve limpar todos os campos ao clicar em Limpar', async () => {
      const user = userEvent.setup()
      renderWithTheme(<SearchForm onSearch={mockOnSearch} />)
      
      // Preencher formulário
      const selectElement = screen.getByRole('combobox')
      await user.click(selectElement)
      await user.click(screen.getByText('Número do Crédito'))
      
      const inputElement = screen.getByPlaceholderText('Digite o número...')
      await user.type(inputElement, '789012')
      
      // Limpar
      const clearButton = screen.getByRole('button', { name: 'Limpar' })
      await user.click(clearButton)
      
      // Verificar se campos foram limpos
      expect(inputElement).toHaveValue('')
      
      // Verificar se botão Pesquisar está desabilitado novamente
      const searchButton = screen.getByRole('button', { name: 'Pesquisar' })
      expect(searchButton).toBeDisabled()
    })
  })

  describe('acessibilidade', () => {
    it('deve ter combobox para seleção de tipo', () => {
      renderWithTheme(<SearchForm onSearch={mockOnSearch} />)
      
      const selectElement = screen.getByRole('combobox')
      expect(selectElement).toBeInTheDocument()
      expect(selectElement).toHaveAttribute('aria-labelledby', 'search-type-label')
    })

    it('deve ter placeholders apropriados', () => {
      renderWithTheme(<SearchForm onSearch={mockOnSearch} />)
      
      const inputElement = screen.getByPlaceholderText('Digite o número...')
      expect(inputElement).toBeInTheDocument()
    })

    it('deve ter botões com roles apropriados', () => {
      renderWithTheme(<SearchForm onSearch={mockOnSearch} />)
      
      expect(screen.getByRole('button', { name: 'Pesquisar' })).toBeInTheDocument()
      expect(screen.getByRole('button', { name: 'Limpar' })).toBeInTheDocument()
    })
  })

  describe('validação de formulário', () => {
    it('deve mostrar botão desabilitado quando campos não estão preenchidos', () => {
      renderWithTheme(<SearchForm onSearch={mockOnSearch} />)
      
      const searchButton = screen.getByRole('button', { name: 'Pesquisar' })
      expect(searchButton).toBeDisabled()
    })

    it('deve manter botão desabilitado com apenas um campo preenchido', async () => {
      const user = userEvent.setup()
      renderWithTheme(<SearchForm onSearch={mockOnSearch} />)
      
      // Preencher apenas o input
      const inputElement = screen.getByPlaceholderText('Digite o número...')
      await user.type(inputElement, '123456')
      
      const searchButton = screen.getByRole('button', { name: 'Pesquisar' })
      expect(searchButton).toBeDisabled()
    })
  })
})
