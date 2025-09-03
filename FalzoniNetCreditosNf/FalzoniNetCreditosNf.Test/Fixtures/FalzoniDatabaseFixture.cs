using FalzoniNetCreditosNf.Data.Context;
using FalzoniNetCreditosNf.Data.Models;
using Microsoft.EntityFrameworkCore;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace FalzoniNetCreditosNf.Test.Fixtures
{
    public class FalzoniDatabaseFixture : IDisposable
    {
        public FalzoniCreditosContext DbContext {get; private set; }

        public FalzoniDatabaseFixture()
        {
            DbContextOptions<FalzoniCreditosContext> options =
                new DbContextOptionsBuilder<FalzoniCreditosContext>()
                .UseInMemoryDatabase(databaseName: Guid.NewGuid().ToString())
                .Options;

            DbContext = new FalzoniCreditosContext(options);

            SeedData();
        }

        private void SeedData()
        {
            // Arrange
            var creditos = new List<Credito>
            {
                new Credito
                {
                    NumeroCredito = "123456",
                    NumeroNfse = "7891011",
                    DataConstituicao = DateTime.UtcNow,
                    ValorIssqn = 100.00m,
                    TipoCredito = "Tipo1",
                    SimplesNacional = true,
                    Aliquota = 5.00m,
                    ValorFaturado = 1000.00m,
                    ValorDeducao = 50.00m,
                    BaseCalculo = 950.00m
                },
                new Credito
                {
                    NumeroCredito = "654321",
                    NumeroNfse = "7891011",
                    DataConstituicao = DateTime.UtcNow,
                    ValorIssqn = 150.00m,
                    TipoCredito = "Tipo2",
                    SimplesNacional = false,
                    Aliquota = 7.50m,
                    ValorFaturado = 2000.00m,
                    ValorDeducao = 100.00m,
                    BaseCalculo = 1900.00m
                },
                new Credito
                {
                    NumeroCredito = "789012",
                    NumeroNfse = "1122334",
                    DataConstituicao = DateTime.UtcNow,
                    ValorIssqn = 200.00m,
                    TipoCredito = "Tipo3",
                    SimplesNacional = true,
                    Aliquota = 10.00m,
                    ValorFaturado = 3000.00m,
                    ValorDeducao = 150.00m,
                    BaseCalculo = 2850.00m
                }
            };

            DbContext.Credito.AddRange(creditos);
            DbContext.SaveChanges();
        }

        public void Dispose()
        {
            DbContext.Dispose();
        }
    }
}
