using Azure.Messaging.ServiceBus;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.Logging;

namespace FalzoniNetCreditosNf.Service
{
    public class PublisherService
    {
        private readonly IConfiguration _configuration;
        private readonly ILogger<PublisherService> _logger;

        public PublisherService(IConfiguration configuration, ILogger<PublisherService> logger)
        {
            _configuration = configuration;
            _logger = logger;
        }

        public async Task PublishAsync(string messageContent)
        {
            await using var client = new ServiceBusClient(_configuration.GetConnectionString("ServiceBusConnection"));
            ServiceBusSender sender = client.CreateSender("log.sender");

            try
            {
                ServiceBusMessage message = new ServiceBusMessage(messageContent);
                await sender.SendMessageAsync(message);
            }
            catch (Exception ex)
            {
                // Handle exceptions (logging, rethrowing, etc.)
                _logger.LogError($"An error occurred while publishing the message: {ex.Message}");
            }
            finally
            {
                await sender.DisposeAsync();
            }
        }
    }
}
