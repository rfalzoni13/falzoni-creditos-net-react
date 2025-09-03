using FalzoniNetCreditosNf.Service;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.Logging;
using Moq;

namespace FalzoniNetCreditosNf.Test.Fixtures
{

    public class FalzoniServiceBusFixture
    {
        private readonly Mock<IConfiguration> _mockConfiguration;
        private readonly Mock<IConfigurationSection> _mockConnectionStringsSection;
        private readonly Mock<ILogger<PublisherService>> _mockLogger;
        private readonly PublisherService _publisherService;

        public FalzoniServiceBusFixture()
        {
            _mockConfiguration = new Mock<IConfiguration>();
            _mockConnectionStringsSection = new Mock<IConfigurationSection>();
            _mockLogger = new Mock<ILogger<PublisherService>>();

            // Setup mock configuration to return connection strings section
            _mockConfiguration.Setup(x => x.GetSection("ConnectionStrings"))
                .Returns(_mockConnectionStringsSection.Object);

            _mockConnectionStringsSection.Setup(x => x["ServiceBusConnection"])
                    .Returns("Endpoint=sb://test.servicebus.windows.net/;SharedAccessKeyName=RootManageSharedAccessKey;SharedAccessKey=testkey");

            _publisherService = new PublisherService(_mockConfiguration.Object, _mockLogger.Object);
        }

        public Mock<ILogger<PublisherService>> GetLogger() => _mockLogger;

        public Mock<IConfiguration> GetMockConfiguration() => _mockConfiguration;

        public PublisherService GetPublisherService() => _publisherService;
    }
}
