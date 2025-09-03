CREATE DATABASE FalzoniCredito
GO
USE FalzoniCredito
GO

IF OBJECT_ID(N'dbo.Credito', N'U') IS NULL
BEGIN

CREATE TABLE Credito(
	[Id] [bigint] IDENTITY PRIMARY KEY NOT NULL,
	[NumeroCredito] [varchar](50) NOT NULL,
	[NumeroNfse] [varchar](50) NOT NULL,
	[DataConstituicao] [date] NOT NULL,
	[ValorIssqn] [decimal](15, 2) NOT NULL,
	[TipoCredito] [varchar](50) NOT NULL,
	[SimplesNacional] [bit] NOT NULL,
	[Aliquota] [decimal](5, 2) NOT NULL,
	[ValorFaturado] [decimal](15, 2) NOT NULL,
	[ValorDeducao] [decimal](15, 2) NOT NULL,
	[BaseCalculo] [decimal](15, 2) NOT NULL,)
END

ELSE
BEGIN
	PRINT 'Tabela já existe'
END

GO

IF NOT EXISTS (SELECT 1 FROM Credito)
BEGIN
INSERT INTO Credito(
	NumeroCredito,
	NumeroNfse,
	DataConstituicao,
	ValorIssqn,
	TipoCredito,
	SimplesNacional,
	Aliquota,
	ValorFaturado,
	ValorDeducao,
	BaseCalculo)
VALUES
('123456', '7891011', '2024-02-25', 1500.75, 'ISSQN', 1, 5.0, 30000.00, 5000.00, 25000.00),
('789012', '7891011', '2024-02-26', 1200.50, 'ISSQN', 0, 4.5, 25000.00, 4000.00, 21000.00),
('654321', '1122334', '2024-01-15', 800.50, 'Outros', 1, 3.5, 20000.00, 3000.00, 17000.00);
END
ELSE
BEGIN
	PRINT 'Tabela já contém dados'
END