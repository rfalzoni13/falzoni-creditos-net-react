using FalzoniNetCreditosNf.Data.Context;
using FalzoniNetCreditosNf.Data.Repositories;
using FalzoniNetCreditosNf.Test.Fixtures;

namespace FalzoniNetCreditosNf.Test.Repositories
{
    public class CreditoRepositoryTest : IClassFixture<FalzoniDatabaseFixture>
    {
        private readonly FalzoniCreditosContext _context;
        private readonly CreditoRepository _repository;

        public CreditoRepositoryTest(FalzoniDatabaseFixture fixture)
        {
            _context = fixture.DbContext;
            _repository = new CreditoRepository(_context);
        }

        [Theory]
        [InlineData("7891011")]
        [InlineData("1122334")]
        public async Task GetAllByNumeroNfseAsync_Valid_ReturnList(string numeroNfse)
        {
            // Act
            var result = await _repository.GetAllByNumeroNfseAsync(numeroNfse);

            // Assert
            Assert.NotNull(result);
            Assert.NotEmpty(result);
            Assert.True(result.Count > 0);
            Assert.All(result, credito => Assert.Equal(numeroNfse, credito.NumeroNfse));
        }

        [Theory]
        [InlineData("123456")]
        [InlineData("1212121")]
        public async Task GetAllByNumeroNfseAsync_Invalid_ReturnEmpty(string numeroNfse)
        {
            // Act
            var result = await _repository.GetAllByNumeroNfseAsync(numeroNfse);

            // Assert
            Assert.NotNull(result);
            Assert.Empty(result);
            Assert.False(result.Count > 0);
            Assert.All(result, credito => Assert.NotEqual(numeroNfse, credito.NumeroNfse));
        }

        [Theory]
        [InlineData("123456")]
        [InlineData("789012")]
        public async Task GetByByNumeroCreditoAsync_Valid_ReturnContent(string numeroCredito)
        {
            // Act
            var result = await _repository.GetByByNumeroCreditoAsync(numeroCredito);

            // Assert
            Assert.NotNull(result);
            Assert.Equal(numeroCredito, result.NumeroCredito);
        }

        [Theory]
        [InlineData("21212121")]
        [InlineData("12121212")]
        public async Task GetByByNumeroCreditoAsync_Invalid_ReturnNull(string numeroCredito)
        {
            // Act
            var result = await _repository.GetByByNumeroCreditoAsync(numeroCredito);

            // Assert
            Assert.Null(result);
        }
    }
}
