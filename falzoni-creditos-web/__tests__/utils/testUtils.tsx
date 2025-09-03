import React from 'react'
import { render, RenderOptions } from '@testing-library/react'
import { ThemeProvider, createTheme } from '@mui/material/styles'
import CssBaseline from '@mui/material/CssBaseline'

// Theme padrão para testes
const theme = createTheme({
  palette: {
    primary: {
      main: '#1976d2',
    },
    secondary: {
      main: '#dc004e',
    },
  },
})

// Provider customizado para testes com Material-UI
const AllTheProviders = ({ children }: { children: React.ReactNode }) => {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {children}
    </ThemeProvider>
  )
}

// Função de render customizada
const customRender = (
  ui: React.ReactElement,
  options?: Omit<RenderOptions, 'wrapper'>,
) => render(ui, { wrapper: AllTheProviders, ...options })

// Re-export everything
export * from '@testing-library/react'
export { customRender as render }

// Helpers para testes
export const createMockCredito = (overrides = {}) => ({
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
  ...overrides,
})

export const createMockCreditoArray = (count = 3) => {
  return Array.from({ length: count }, (_, index) =>
    createMockCredito({
      numeroCredito: `${123456 + index}`,
      numeroNfse: `${789012 + index}`,
      valorIssqn: 250.50 + index * 50,
    })
  )
}

// Mock functions helpers
export const createMockFunctions = () => ({
  onSearch: jest.fn(),
  onBack: jest.fn(),
  onClose: jest.fn(),
  onClick: jest.fn(),
  onChange: jest.fn(),
  onSubmit: jest.fn(),
})

// Async helpers
export const waitForLoadingToFinish = () => 
  new Promise(resolve => setTimeout(resolve, 0))

// Form helpers
export const fillSearchForm = async (user: any, type: string, value: string) => {
  const selectElement = document.querySelector('[data-testid="search-type-select"]') as HTMLElement
  if (selectElement) {
    await user.click(selectElement)
    await user.click(document.querySelector(`[data-value="${type}"]`) as HTMLElement)
  }

  const inputElement = document.querySelector('[data-testid="search-value-input"]') as HTMLElement
  if (inputElement) {
    await user.type(inputElement, value)
  }
}

// API Mock helpers
export const mockApiSuccess = (data: any) => ({
  ok: true,
  status: 200,
  json: async () => data,
})

export const mockApiError = (status = 500, message = 'Internal Server Error') => ({
  ok: false,
  status,
  json: async () => ({ error: message }),
})

export const mockApiEmpty = () => ({
  ok: true,
  status: 200,
  json: async () => [],
})

// Test data generators
export const generateTestData = {
  credito: (partial = {}) => createMockCredito(partial),
  creditos: (count = 3) => createMockCreditoArray(count),
  emptyArray: () => [],
  nullValue: () => null,
  undefinedValue: () => undefined,
}

// Error boundary para testes
export class TestErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('Test Error Boundary caught an error:', error, errorInfo)
  }

  render() {
    if (this.state.hasError) {
      return <h1>Something went wrong.</h1>
    }

    return this.props.children
  }
}

// Wrapper para testes com error boundary
export const renderWithErrorBoundary = (ui: React.ReactElement) => {
  return customRender(
    <TestErrorBoundary>
      {ui}
    </TestErrorBoundary>
  )
}
