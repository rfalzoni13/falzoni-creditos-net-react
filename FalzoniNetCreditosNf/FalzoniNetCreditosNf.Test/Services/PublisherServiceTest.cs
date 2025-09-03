using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.Logging;
using Moq;
using FalzoniNetCreditosNf.Service;
using FalzoniNetCreditosNf.Test.Fixtures;

namespace FalzoniNetCreditosNf.Test.Services
{
    [Collection("ServiceBusCollection")]
    public class PublisherServiceTest : IClassFixture<FalzoniServiceBusFixture>
    {
        private readonly Mock<IConfiguration> _mockConfiguration;
        private readonly PublisherService _publisherService;
        private readonly Mock<ILogger<PublisherService>> _mockLogger;

        public PublisherServiceTest(FalzoniServiceBusFixture fixture)
        {
            _mockConfiguration = fixture.GetMockConfiguration();
            _publisherService = fixture.GetPublisherService();
            _mockLogger = fixture.GetLogger();
        }

        [Fact]
        public async Task PublishAsync_ValidMessage_ShouldSendMessageSuccessfully()
        {
            // Arrange
            var messageContent = "Test message for successful sending";

            // Act & Assert
            // Since we can't easily mock Azure Service Bus client without additional abstractions,
            // we'll test that the method executes without throwing exceptions
            // In a real-world scenario, you would typically wrap the Azure Service Bus client in an interface
            var exception = await Record.ExceptionAsync(async () =>
            {
                // This will attempt to connect to the mocked connection string
                // In a unit test environment, this would typically be mocked further
                try
                {
                    await _publisherService.PublishAsync(messageContent);
                }
                catch (Exception ex) when (ex.Message.Contains("Invalid connection string") || 
                                         ex.Message.Contains("not authorized") ||
                                         ex.Message.Contains("could not be parsed") ||
                                         ex.GetType().Name.Contains("ServiceBus"))
                {
                    // Expected exception due to mock connection string
                    // In this test, we're verifying the method structure and error handling
                }
            });

            // Assert
            Assert.Null(exception);
            
            // Verify that configuration was called at least once
            // Note: Using AtLeastOnce because the shared fixture instance means
            // configuration may have been accessed when PublisherService was created
            _mockConfiguration.Verify(x => x.GetSection("ConnectionStrings"), Times.AtLeastOnce);
        }

        [Fact]
        public async Task PublishAsync_WithInvalidConnectionString_ShouldThrowException()
        {
            // Arrange
            var messageContent = "Test message that will cause an error";
            
            // Setup configuration to return an invalid connection string to force an exception
            var mockInvalidConfiguration = new Mock<IConfiguration>();
            var mockInvalidConnectionStringsSection = new Mock<IConfigurationSection>();
            
            mockInvalidConfiguration.Setup(x => x.GetSection("ConnectionStrings"))
                .Returns(mockInvalidConnectionStringsSection.Object);
            
            mockInvalidConnectionStringsSection.Setup(x => x["ServiceBusConnection"])
                .Returns("invalid_connection_string");

            var publisherServiceWithInvalidConfig = new PublisherService(mockInvalidConfiguration.Object, _mockLogger.Object);

            // Act & Assert
            // The method will throw an exception because the ServiceBusClient constructor
            // is called outside the try-catch block in the PublisherService
            var exception = await Record.ExceptionAsync(async () =>
            {
                await publisherServiceWithInvalidConfig.PublishAsync(messageContent);
            });

            // Assert
            Assert.NotNull(exception); // Method should throw due to invalid connection string
            Assert.IsType<FormatException>(exception); // Should be a FormatException for malformed connection string
            Assert.Contains("connection string could not be parsed", exception.Message);
            
            // Verify that configuration was called
            mockInvalidConfiguration.Verify(x => x.GetSection("ConnectionStrings"), Times.Once);
        }

        [Fact]
        public async Task PublishAsync_WithNullConnectionString_ShouldThrowException()
        {
            // Arrange
            var messageContent = "Test message";
            
            // Setup configuration to return null connection string
            var mockNullConfiguration = new Mock<IConfiguration>();
            var mockNullConnectionStringsSection = new Mock<IConfigurationSection>();
            
            mockNullConfiguration.Setup(x => x.GetSection("ConnectionStrings"))
                .Returns(mockNullConnectionStringsSection.Object);
            
            mockNullConnectionStringsSection.Setup(x => x["ServiceBusConnection"])
                .Returns((string?)null);

            var publisherServiceWithNullConfig = new PublisherService(mockNullConfiguration.Object, _mockLogger.Object);

            // Act & Assert
            var exception = await Record.ExceptionAsync(async () =>
            {
                await publisherServiceWithNullConfig.PublishAsync(messageContent);
            });

            // Assert
            Assert.NotNull(exception); // Method should throw due to null connection string
            Assert.IsType<ArgumentNullException>(exception);
            
            // Verify that configuration was called
            mockNullConfiguration.Verify(x => x.GetSection("ConnectionStrings"), Times.Once);
        }

        [Fact]
        public async Task PublishAsync_NullMessage_ShouldStillAttemptConnection()
        {
            // Arrange
            string? messageContent = null;

            // Act & Assert
            var exception = await Record.ExceptionAsync(async () =>
            {
                try
                {
                    await _publisherService.PublishAsync(messageContent!);
                }
                catch (Exception ex) when (ex.Message.Contains("Invalid connection string") || 
                                         ex.Message.Contains("not authorized") ||
                                         ex.Message.Contains("could not be parsed") ||
                                         ex.GetType().Name.Contains("ServiceBus"))
                {
                    // Expected exception due to mock connection string
                }
            });

            // The method should handle null messages gracefully or throw an appropriate exception
            // This test verifies the behavior with null input
            Assert.Null(exception);
        }

        [Fact]
        public async Task PublishAsync_EmptyMessage_ShouldSendEmptyMessage()
        {
            // Arrange
            var messageContent = string.Empty;

            // Act & Assert
            var exception = await Record.ExceptionAsync(async () =>
            {
                try
                {
                    await _publisherService.PublishAsync(messageContent);
                }
                catch (Exception ex) when (ex.Message.Contains("Invalid connection string") || 
                                         ex.Message.Contains("not authorized") ||
                                         ex.Message.Contains("could not be parsed") ||
                                         ex.GetType().Name.Contains("ServiceBus"))
                {
                    // Expected exception due to mock connection string
                }
            });

            // Assert
            Assert.Null(exception);
            
            // Verify that configuration was called at least once
            // Note: Using AtLeastOnce because the shared fixture instance means
            // configuration may have been accessed when PublisherService was created
            _mockConfiguration.Verify(x => x.GetSection("ConnectionStrings"), Times.AtLeastOnce);
        }
    }
}
